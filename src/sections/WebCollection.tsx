import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import AnimatedContent from '@/components/AnimatedContent';
import SpotlightCard from '@/components/SpotlightCard';
import TiltedCard from '@/components/TiltedCard';
import { ArrowUpRight } from '@/components/site/Icons';
import { SITE_STATE_LABEL, websiteProjects, type Project, type SiteState } from '@/data/projects';
import { useMediaQuery, useReducedMotion, useVisualTier } from '@/lib/perf';

const STATE_ORDER: SiteState[] = ['pubblicato', 'collaudo', 'sviluppo', 'prototipo'];

/**
 * Every website Eric designed and built. Desktop: a tab list beside a large live
 * preview. Smaller screens: the same content as stacked cards.
 * Circular Gallery was evaluated and rejected: it would add a second WebGL context
 * to the home page and it captures the mouse wheel while the page scrolls.
 */
export default function WebCollection() {
  const wide = useMediaQuery('(min-width: 1024px)');
  const counts = STATE_ORDER.map(state => ({ state, n: websiteProjects.filter(p => p.site === state).length })).filter(c => c.n);

  return (
    <section id="siti" aria-labelledby="siti-title" className="relative py-[clamp(5rem,10vw,9rem)]">
      <div className="wrap">
        <header className="mb-[clamp(2.5rem,5vw,4rem)] grid items-end gap-6 md:grid-cols-12">
          <AnimatedContent distance={60} duration={1.1} className="md:col-span-7">
            <h2 id="siti-title" className="type-heading">
              Siti web
            </h2>
          </AnimatedContent>
          <AnimatedContent distance={40} duration={1.1} delay={0.1} className="md:col-span-5">
            <p className="type-lede">Tutti i siti che ho progettato e sviluppato, ognuno con il suo stato reale: pubblicato, in collaudo, in sviluppo o prototipo.</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-bone/60" aria-label="Siti per stato">
              {counts.map(({ state, n }) => (
                <li key={state}>
                  {SITE_STATE_LABEL[state]}: <span className="tabular-nums text-bone">{n}</span>
                </li>
              ))}
            </ul>
          </AnimatedContent>
        </header>

        {wide ? <SiteTabs /> : <SiteList />}
      </div>
    </section>
  );
}

function SiteTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const site = websiteProjects[active];

  // Roving focus: arrows move between tabs and select them, Home/End jump to the ends.
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = websiteProjects.length - 1;
    const to =
      event.key === 'ArrowDown' || event.key === 'ArrowRight' ? (active === last ? 0 : active + 1)
      : event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? (active === 0 ? last : active - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (to === null) return;
    event.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="grid grid-cols-12 gap-[clamp(1.5rem,3vw,3rem)]">
      <div role="tablist" aria-label="Siti web" aria-orientation="vertical" className="col-span-4 flex flex-col gap-2">
        {websiteProjects.map((project, index) => {
          const selected = index === active;
          return (
            <button
              key={project.slug}
              ref={el => {
                tabs.current[index] = el;
              }}
              id={`${base}-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
              className={`group relative rounded-[20px] border px-5 py-4 text-left transition-[background-color,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                selected ? 'border-signal/40 bg-crimson/10' : 'border-bone/8 hover:border-bone/20 hover:bg-bone/[0.03]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full bg-signal transition-opacity duration-300 ${selected ? 'opacity-100 shadow-[0_0_12px_rgba(255,0,51,0.9)]' : 'opacity-0'}`}
              />
              <span className="block text-[1.15rem] font-[700] leading-tight [font-stretch:108%]">{project.title}</span>
              <span className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-ash">
                <span>{project.kind}</span>
                <SiteBadge state={project.site!} />
              </span>
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="col-span-8">
        {/* Remounting on change replays the React Bits entrance for the new site. */}
        <SitePanel key={site.slug} project={site} />
      </div>
    </div>
  );
}

function SitePanel({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  return (
    <AnimatedContent trigger="mount" distance={reduced ? 0 : 28} duration={0.7} blur={reduced ? 0 : 6} initialOpacity={reduced ? 1 : 0}>
      <SpotlightCard spotlightColor="rgba(255, 0, 51, 0.22)" spotlightSize={520} className="overflow-hidden rounded-[28px] border border-bone/8 bg-obsidian !p-0">
        <h3 className="sr-only">{project.title}</h3>
        <Preview project={project} />
        <SiteDetails project={project} />
      </SpotlightCard>
    </AnimatedContent>
  );
}

function SiteList() {
  return (
    <ul className="flex flex-col gap-6">
      {websiteProjects.map(project => (
        <li key={project.slug}>
          <AnimatedContent distance={40} duration={0.9}>
            <SpotlightCard spotlightColor="rgba(255, 0, 51, 0.2)" className="overflow-hidden rounded-[24px] border border-bone/8 bg-obsidian !p-0">
              <Preview project={project} />
              <div className="px-[clamp(1.25rem,4vw,2rem)] pt-5">
                <h3 className="text-[1.5rem] font-[750] leading-tight [font-stretch:108%]">{project.title}</h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-ash">
                  <span>{project.kind}</span>
                  <SiteBadge state={project.site!} />
                </p>
              </div>
              <SiteDetails project={project} />
            </SpotlightCard>
          </AnimatedContent>
        </li>
      ))}
    </ul>
  );
}

/** Authentic screenshot of the site on a tilting card; a plain image on weak devices. */
function Preview({ project }: { project: Project }) {
  const tier = useVisualTier();
  const shot = project.media.find(item => item.type === 'image' && !item.mobile);
  if (!shot) return null;
  return (
    <figure className="m-0 p-[clamp(0.75rem,1.6vw,1.25rem)] pb-0">
      <div className="aspect-[16/10] w-full">
        {tier === 'full' ? (
          <TiltedCard
            imageSrc={shot.src}
            altText={shot.alt}
            containerWidth="100%"
            containerHeight="100%"
            imageWidth="100%"
            imageHeight="100%"
            rotateAmplitude={4}
            scaleOnHover={1.01}
            showTooltip={false}
            radius={18}
            glare={0.3}
            glareColor="#FF3355"
            shadow={0.5}
            gyroscope={false}
            flipOnClick={false}
          />
        ) : (
          <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-[18px] border border-bone/10 object-cover object-top"
          />
        )}
      </div>
      <figcaption className="mt-3 px-1 text-[0.8rem] text-bone/55">{shot.caption}</figcaption>
    </figure>
  );
}

function SiteDetails({ project }: { project: Project }) {
  const working = project.features.filter(f => f.state === 'operativa').slice(0, 4);
  return (
    <div className="grid gap-6 p-[clamp(1.25rem,3vw,2.25rem)] md:grid-cols-2">
      <div className="flex flex-col gap-4">
        <p className="text-[1.05rem] leading-[1.6] text-bone/90">{project.summary}</p>
        <dl className="grid gap-3 text-[0.95rem]">
          <div>
            <dt className="font-semibold text-bone/60">Obiettivo</dt>
            <dd className="mt-0.5 text-ash">{project.objective}</dd>
          </div>
          <div>
            <dt className="font-semibold text-bone/60">Stato</dt>
            <dd className="mt-0.5 text-ash">{project.status.detail}</dd>
          </div>
        </dl>
      </div>
      <div className="flex flex-col gap-5">
        <div>
          <h4 className="text-[0.95rem] font-semibold text-bone/60">Funzionalità operative</h4>
          <ul className="mt-2 space-y-1.5 text-[0.95rem] text-bone/85">
            {working.map(f => (
              <li key={f.label} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-signal" />
                {f.label}
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologie">
          {project.stack.map(item => (
            <li key={item} className="rounded-full border border-bone/12 px-3 py-1 text-[0.8rem] text-bone/75">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3">
          <Link to={`/progetti/${project.slug}`} viewTransition className="btn btn-primary">
            Apri il case study
          </Link>
          {project.link && (
            <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {project.link.label}
              <ArrowUpRight />
              <span className="sr-only">(si apre in una nuova scheda)</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function SiteBadge({ state }: { state: SiteState }) {
  const live = state === 'pubblicato' || state === 'collaudo';
  return (
    <span className="inline-flex items-center gap-1.5 text-bone/80">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${live ? 'bg-signal shadow-[0_0_8px_rgba(255,0,51,0.9)]' : 'bg-bone/40'}`} />
      {SITE_STATE_LABEL[state]}
    </span>
  );
}
