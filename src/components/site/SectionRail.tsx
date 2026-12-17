import { useEffect, useState } from 'react';

export interface RailSection {
  id: string;
  label: string;
}

/**
 * Desktop-only navigation indicator: one tick per home section, the current one
 * lit in crimson. Ticks are real links, so the rail also works from the keyboard.
 * Hidden over the hero, where the page has its own scroll cue.
 */
export default function SectionRail({ sections }: { sections: RailSection[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const targets = sections
      .map(section => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));

    // A section is current when it crosses the band 40% from the top of the viewport.
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    targets.forEach(target => observer.observe(target));

    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Sections below the fold are lazy-loaded: observe them once they mount.
    const mutations = new MutationObserver(() => {
      sections.forEach(section => {
        const node = document.getElementById(section.id);
        if (node && !targets.includes(node)) {
          targets.push(node);
          observer.observe(node);
        }
      });
    });
    mutations.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sections]);

  return (
    <nav
      aria-label="Sezioni della pagina"
      className={`fixed right-[clamp(0.75rem,1.6vw,1.75rem)] top-1/2 z-20 hidden -translate-y-1/2 transition-opacity duration-500 xl:block ${
        shown ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <ul className="flex flex-col items-end gap-3">
        {sections.map(section => {
          const current = section.id === active;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={current ? 'true' : undefined}
                tabIndex={shown ? undefined : -1}
                className="group flex items-center gap-3 py-1 text-[0.78rem] font-semibold"
              >
                <span
                  className={`translate-x-1 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${
                    current ? 'text-bone' : 'text-bone/70'
                  }`}
                >
                  {section.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-px w-8 origin-right transition-[transform,background-color,box-shadow] duration-500 ease-cinema ${
                    current ? 'bg-signal shadow-[0_0_10px_1px_rgba(255,0,51,0.8)]' : 'scale-x-50 bg-bone/30 group-hover:scale-x-75 group-hover:bg-bone/70'
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
