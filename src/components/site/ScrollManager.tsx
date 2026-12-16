import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to the top on page changes and to the target section when the
 * URL carries a hash (e.g. "/#lavori" from the menu on a case-study page).
 * Navigations that pass `state: { keepScroll: true }` (the project filters,
 * which only change the query string) leave the scroll position alone.
 */
export default function ScrollManager() {
  const { pathname, hash, key, state } = useLocation();
  const keepScroll = Boolean((state as { keepScroll?: boolean } | null)?.keepScroll);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    if (keepScroll) return;
    // Arriving from another page (a case study to "/#archivio"), jump straight to the
    // section: a long smooth scroll would be lost behind the view transition.
    const fromOtherPage = lastPath.current !== null && lastPath.current !== pathname;
    lastPath.current = pathname;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const instant = 'instant' as ScrollBehavior;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    // Home sections below the fold are lazy-loaded: wait (up to ~3 s) for the target to mount.
    const id = decodeURIComponent(hash.slice(1));
    const started = performance.now();
    let frame = 0;
    const timers: number[] = [];
    const seek = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: reduce || fromOtherPage ? instant : 'smooth', block: 'start' });
        // Lazy sections and images above the target keep growing while the smooth
        // scroll runs, so it can stop short. Once the page settles, land exactly.
        const settle = () => {
          const top = target.getBoundingClientRect().top;
          const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
          if (Math.abs(top - offset) > 40) target.scrollIntoView({ behavior: instant, block: 'start' });
        };
        timers.push(window.setTimeout(settle, fromOtherPage ? 500 : 1100), window.setTimeout(settle, 1600));
        return;
      }
      if (performance.now() - started < 3000) frame = requestAnimationFrame(seek);
    };
    frame = requestAnimationFrame(seek);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
    };
  }, [pathname, hash, key, keepScroll]);

  return null;
}
