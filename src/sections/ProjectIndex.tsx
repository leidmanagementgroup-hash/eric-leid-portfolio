import { useSearchParams, Link } from 'react-router-dom';
import AnimatedContent from '@/components/AnimatedContent';
import GlareHover from '@/components/GlareHover';
import SpotlightCard from '@/components/SpotlightCard';
import ProjectVisual from '@/components/site/ProjectVisual';
import { CATEGORY_LABEL, projects, type Project, type ProjectCategory } from '@/data/projects';
import { useReducedMotion, useVisualTier } from '@/lib/perf';

const FILTERS: (ProjectCategory | 'tutti')[] = ['tutti', 'websites', 'applications', 'ai', 'automation', 'games', 'creative'];
const isCategory = (value: string | null): value is ProjectCategory => !!value && value in CATEGORY_LABEL;

/**
 * Every project, filterable by category. The filter lives in the URL
 * (?categoria=ai) so a filtered view can be shared or bookmarked.
 */
export default function ProjectIndex() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('categoria');
  const active: ProjectCategory | 'tutti' = isCategory(raw) ? raw : 'tutti';
  const shown = active === 'tutti' ? projects : projects.filter(p => p.categories.includes(active));
  const count = (f: ProjectCategory | 'tutti') => (f === 'tutti' ? projects.length : projects.filter(p => p.categories.includes(f)).length);

  const choose = (f: ProjectCategory | 'tutti') => {
    const next = new URLSearchParams(params);
    if (f === 'tutti') next.delete('categoria');
    else next.set('categoria', f);
    setParams(next, { replace: true, preventScrollReset: true, state: { keepScroll: true } });
  };

  return (
    <section id="archivio" aria-labelledby="archivio-title" className="relative py-[clamp(5rem,10vw,9rem)]">
      <div className="wrap">
        <header className="mb-10 grid items-end gap-6 md:grid-cols-12">
          <AnimatedContent distance={60} duration={1.1} className="md:col-span-7">
            <h2 id="archivio-title" className="type-heading">
              Tutti i progetti
            </h2>
          </AnimatedContent>
          <AnimatedContent distance={40} duration={1.1} delay={0.1} className="md:col-span-5">
            <p className="type-lede">Siti, applicazioni, automazioni, giochi e lavori creativi. Ogni scheda porta al case study completo.</p>
          </AnimatedContent>
        </header>

        <div role="group" aria-label="Filtra per categoria" className="mb-4 flex flex-wrap gap-2">
          {FILTERS.map(f => {
            const pressed = f === active;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={pressed}
                onClick={() => choose(f)}
                className={`rounded-full border px-4 py-2 text-[0.92rem] font-semibold transition-[background-color,border-color,color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                  pressed
                    ? 'border-signal bg-crimson text-bone shadow-[0_0_24px_-4px_rgba(255,0,51,0.7)]'
                    : 'border-bone/15 text-bone/80 hover:border-bone/35 hover:text-bone'
                }`}
              >
                {f === 'tutti' ? 'Tutti' : CATEGORY_LABEL[f]}
                <span className="ml-1.5 tabular-nums text-bone/55">{count(f)}</span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mb-8 text-sm text-bone/55">
          {shown.length === 1 ? '1 progetto' : `${shown.length} progetti`}
          {active !== 'tutti' && ` in ${CATEGORY_LABEL[active].toLowerCase()}`}
        </p>

        {/* Keyed by filter: changing it remounts the grid and replays the staggered entrance. */}
        <ul key={active} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((project, i) => (
            <IndexCard key={project.slug} project={project} order={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function IndexCard({ project, order }: { project: Project; order: number }) {
  const reduced = useReducedMotion();
  const tier = useVisualTier();
  const shot = project.media.find(m => m.type === 'image' && !m.mobile);
  const poster = !shot ? project.media.find(m => m.type === 'video')?.poster : undefined;

  return (
    <li>
      <AnimatedContent
        trigger="mount"
        distance={reduced ? 0 : 30}
        duration={0.65}
        delay={reduced ? 0 : Math.min(order, 8) * 0.06}
        initialOpacity={reduced ? 1 : 0}
        className="h-full"
      >
        <SpotlightCard
          spotlightColor="rgba(255, 0, 51, 0.22)"
          spotlightSize={340}
          className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-bone/8 bg-obsidian !p-0 transition-[border-color] duration-300 hover:border-signal/35 focus-within:border-signal/50"
        >
          <div className="relative aspect-[16/10] overflow-hidden border-b border-bone/8 bg-void">
            <GlareHover width="100%" height="100%" borderRadius="0px" glareColor="#FF3355" glareOpacity={tier === 'static' ? 0 : 0.25} glareSize={60} className="!absolute inset-0">
              {shot || poster ? (
                <img
                  src={shot?.src ?? poster}
                  alt=""
                  width={shot?.width ?? 540}
                  height={shot?.height ?? 960}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-[1.1s] ease-cinema group-hover:scale-[1.04]"
                />
              ) : (
                <ProjectVisual kind={project.visual} className="h-full w-full" />
              )}
            </GlareHover>
          </div>
          <div className="flex flex-1 flex-col gap-3 p-5">
            <p className="text-[0.8rem] text-bone/55">{project.categories.map(c => CATEGORY_LABEL[c]).join(', ')}</p>
            <h3 className="text-[1.35rem] font-[750] leading-[1.1] tracking-[-0.015em] [font-stretch:108%]">
              <Link
                to={`/progetti/${project.slug}`}
                viewTransition
                className="after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-signal"
              >
                {project.title}
              </Link>
            </h3>
            <p className="line-clamp-3 text-[0.95rem] leading-[1.55] text-ash">{project.summary}</p>
            <p className="mt-auto flex items-center gap-2 pt-2 text-[0.85rem] font-semibold text-bone/80">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
              {project.status.label}
            </p>
          </div>
        </SpotlightCard>
      </AnimatedContent>
    </li>
  );
}
