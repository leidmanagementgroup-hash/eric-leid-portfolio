import { useSyncExternalStore } from 'react';

const subscribeQuery = (query: string) => (onChange: () => void) => {
  const list = window.matchMedia(query);
  list.addEventListener('change', onChange);
  return () => list.removeEventListener('change', onChange);
};

/** Live media-query match; re-renders when the query result changes. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    subscribeQuery(query),
    () => window.matchMedia(query).matches,
    () => false
  );
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');
export const useIsCompact = () => useMediaQuery('(max-width: 767px)');

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/**
 * Rendering budget for heavy visuals.
 * - "full": desktop-class device, full WebGL effect.
 * - "lite": phones/tablets, WebGL at reduced resolution without pointer effects.
 * - "static": low-power devices, data saver or no WebGL2: CSS-only fallback.
 */
export type VisualTier = 'full' | 'lite' | 'static';

function detectLowPower(): boolean {
  if (typeof window === 'undefined') return true;
  const nav = navigator as NavigatorHints;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  const saveData = nav.connection?.saveData ?? false;
  const webgl2 = 'WebGL2RenderingContext' in window;
  return saveData || cores <= 2 || memory <= 2 || !webgl2;
}

const lowPower = detectLowPower();

export function useVisualTier(): VisualTier {
  const coarse = useMediaQuery('(pointer: coarse)');
  const compact = useIsCompact();
  if (lowPower) return 'static';
  return coarse || compact ? 'lite' : 'full';
}
