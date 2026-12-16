import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import AnimatedContent from '@/components/AnimatedContent';
import GlareHover from '@/components/GlareHover';
import Magnet from '@/components/Magnet';
import ScrollReveal from '@/components/ScrollReveal';
import Silk from '@/components/Silk';
import SpotlightCard from '@/components/SpotlightCard';
import TiltedCard from '@/components/TiltedCard';
import ProjectVisual from '@/components/site/ProjectVisual';
import AutomationMap from '@/components/site/AutomationMap';
import { FEATURE_STATE_LABEL, getProject, nextProject, type FeatureState, type Project, type ProjectMedia } from '@/data/projects';
import { useReducedMotion, useVisualTier } from '@/lib/perf';
import { ArrowUpRight } from '@/components/site/Icons';
import NotFound from './NotFound';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);
  const tier = useVisualTier();
  const reduced = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: headerRef, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    if (project) document.title = `${project.title} — Eric Leid`;
  }, [project]);

  if (!project) return <NotFound />;
  const next = nextProject(project.slug);

  return (
    <article>
      <header ref={headerRef} className="grain relative isolate flex h-[82svh] min-h-[560px] items-end overflow-hidden">
        <motion.div aria-hidden="true" className="absolute inset-0 -z-10" style={reduced ? undefined : { opacity: fade }}>
          {tier === 'static' ? (
            <div className="h-full w-full bg-[radial-gradient(80%_70%_at_70%_20%,#600010,#000_70%)]" />
          ) : (
            <Silk
              color="#600010"
              sheenColor="#FF0033"
              speed={3}
              scale={1.1}
              noiseIntensity={1.1}
              rotation={-0.35}
              sheen={0.55}
              depth={0.65}
              glow={0.35}
              mouseInteraction={tier === 'full'}
              clickRipple={tier === 'full'}
              dpr={tier === 'lite' ? 1 : undefined}
            />
          )}
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,transparent_35%,rgba(0,0,0,0.92)_100%)]" />

        <motion.div className="wrap pb-[clamp(2.5rem,7vh,5rem)]" style={reduced ? undefined : { y: titleY, opacity: fade }}>
          <Link
            to="/#archivio"
            viewTransition
            className="link-line mb-10 inline-flex items-center gap-2 text-sm font-semibold text-bone/80"
          >
            <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M17 10H3M9 4l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Tutti i progetti
          </Link>
          <p className="mb-5 flex flex-wrap gap-x-5 text-sm text-bone/75">
            <span>{project.kind}</span>
            <span className="text-bone/45">{project.year}</span>
          </p>
          <h1
            className="type-display max-w-[16ch] text-[clamp(3rem,9vw,10rem)] max-[639px]:text-[10.5vw] max-[639px]:[font-stretch:104%]"
            style={{ viewTransitionName: `title-${project.slug}` }}
          >
            {project.title}
          </h1>
        </motion.div>
      </header>

      <div className="wrap py-[clamp(4rem,9vw,8rem)]">
        <ScrollReveal
          as="p"
          baseOpacity={0.14}
          enableBlur
          blurStrength={5}
          baseRotation={0}
          containerClassName="!my-0"
          textClassName="max-w-[26ch] !text-[clamp(1.6rem,3.4vw,3rem)] !leading-[1.18] !font-[620] tracking-[-0.025em]"
        >
          {project.summary}
        </ScrollReveal>

        <AnimatedContent distance={50} duration={1} className="mt-[clamp(3rem,6vw,5rem)]">
          <dl className="grid gap-8 border-t border-bone/10 pt-8 md:grid-cols-3">
            <div>
              <dt className="text-sm font-semibold text-signal">Obiettivo</dt>
              <dd className="mt-2 text-bone/85">{project.objective}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-signal">Il mio ruolo</dt>
              <dd className="mt-2 text-bone/85">{project.role}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-signal">Stato</dt>
              <dd className="mt-2 text-bone/85">
                <span className="font-semibold text-bone">{project.status.label}.</span> {project.status.detail}
              </dd>
            </div>
          </dl>
        </AnimatedContent>

        <AnimatedContent distance={80} duration={1.2} scale={0.97} className="mt-[clamp(3rem,7vw,6rem)]">
          <LeadVisual project={project} />
        </AnimatedContent>

        <div className="mt-[clamp(4rem,9vw,8rem)] space-y-[clamp(3rem,6vw,5rem)]">
          {project.sections.map(section => (
            <AnimatedContent key={section.heading} distance={50} duration={1} className="grid gap-4 border-t border-bone/10 pt-8 md:grid-cols-12">
              <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-[700] leading-tight tracking-[-0.02em] [font-stretch:110%] md:col-span-4">
                {section.heading}
              </h2>
              <p className="max-w-[60ch] text-[1.125rem] leading-[1.7] text-ash md:col-span-7 md:col-start-6">{section.body}</p>
            </AnimatedContent>
          ))}

          <Features project={project} />

          {project.interactive === 'automation-map' && <AutomationMap />}

          <MediaGallery project={project} />

          <Credits project={project} />

          <AnimatedContent distance={50} duration={1} className="grid gap-4 border-t border-bone/10 pt-8 md:grid-cols-12">
            <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-[700] leading-tight tracking-[-0.02em] [font-stretch:110%] md:col-span-4">
              Strumenti
            </h2>
            <div className="flex flex-col gap-8 md:col-span-7 md:col-start-6">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map(item => (
                  <li key={item} className="rounded-full border border-bone/15 px-4 py-1.5 text-bone/85">
                    {item}
                  </li>
                ))}
              </ul>
              {project.link && (
                <Magnet padding={60} magnetStrength={4} maxOffset={12} disabled={tier !== 'full'} wrapperClassName="w-fit">
                  <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    {project.link.label}
                    <ArrowUpRight />
                    <span className="sr-only">(si apre in una nuova scheda)</span>
                  </a>
                </Magnet>
              )}
            </div>
          </AnimatedContent>
        </div>
      </div>

      <Link
        to={`/progetti/${next.slug}`}
        viewTransition
        className="group relative block overflow-hidden border-t border-bone/10 py-[clamp(4rem,10vw,8rem)]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_120%,rgba(220,20,60,0.35),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
        <span className="wrap block">
          <span className="mb-4 block text-sm font-semibold text-signal">Prossimo progetto</span>
          <span className="type-display block text-[clamp(2.6rem,8vw,8rem)] max-[639px]:text-[10.5vw] max-[639px]:[font-stretch:104%] transition-colors duration-500 group-hover:text-signal">
            {next.title}
          </span>
        </span>
      </Link>
    </article>
  );
}

/** Main visual: the first real screenshot on a tilting card, or the labelled illustration when no capture exists. */
function LeadVisual({ project }: { project: Project }) {
  const tier = useVisualTier();
  const shot = leadImage(project);
  const clip = shot ? undefined : leadVideo(project);

  if (clip) {
    return (
      <figure className="m-0 flex flex-col items-center" style={{ viewTransitionName: `visual-${project.slug}` }}>
        <video
          className={`h-auto rounded-[24px] border border-bone/10 bg-obsidian ${clip.mobile ? 'w-[min(100%,360px)]' : 'w-full'}`}
          src={clip.src}
          poster={clip.poster}
          width={clip.width}
          height={clip.height}
          controls
          muted
          playsInline
          preload="none"
          aria-label={clip.alt}
        />
        <figcaption className="mt-4 text-sm text-ash">{clip.caption}</figcaption>
      </figure>
    );
  }

  if (!shot) {
    return (
      <figure className="m-0">
        <SpotlightCard spotlightColor="rgba(255, 0, 51, 0.3)" spotlightSize={480} className="overflow-hidden rounded-[28px] !p-0 border border-bone/8 bg-obsidian">
          <GlareHover width="100%" height="auto" borderRadius="0px" glareColor="#FF3355" glareOpacity={0.3} glareSize={40}>
            <ProjectVisual kind={project.visual} className="aspect-[4/3] w-full sm:aspect-[16/8]" style={{ viewTransitionName: `visual-${project.slug}` }} />
          </GlareHover>
        </SpotlightCard>
        <figcaption className="mt-4 text-sm text-ash">
          Illustrazione dell’interfaccia: per questo progetto non ci sono ancora screenshot pubblicabili.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="m-0">
      <div className="aspect-[16/10] w-full" style={{ viewTransitionName: `visual-${project.slug}` }}>
        {tier === 'static' ? (
          <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className="h-full w-full rounded-[24px] border border-bone/10 object-cover object-top" />
        ) : (
          <TiltedCard
            imageSrc={shot.src}
            altText={shot.alt}
            containerWidth="100%"
            containerHeight="100%"
            imageWidth="100%"
            imageHeight="100%"
            rotateAmplitude={5}
            scaleOnHover={1.015}
            showTooltip={false}
            radius={24}
            glare={0.35}
            glareColor="#FF3355"
            shadow={0.6}
            gyroscope={false}
            flipOnClick={false}
          />
        )}
      </div>
      <figcaption className="mt-4 text-sm text-ash">{shot.caption}</figcaption>
    </figure>
  );
}

/** Every other authentic capture: screen recordings with native controls, then remaining screenshots. */
const leadImage = (project: Project) => project.media.find(item => item.type === 'image' && !item.mobile);
const leadVideo = (project: Project) => project.media.find(item => item.type === 'video');

function MediaGallery({ project }: { project: Project }) {
  const lead = leadImage(project) ?? leadVideo(project);
  const rest = project.media.filter(item => item !== lead);
  if (!rest.length) return null;
  const wide = rest.filter(item => !item.mobile);
  const phone = rest.filter(item => item.mobile);

  return (
    <AnimatedContent distance={50} duration={1} className="grid gap-4 border-t border-bone/10 pt-8 md:grid-cols-12">
      <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-[700] leading-tight tracking-[-0.02em] [font-stretch:110%] md:col-span-4">
        Dal progetto reale
      </h2>
      <div className="flex flex-col gap-10 md:col-span-8">
        <p className="max-w-[60ch] text-ash">Screenshot e registrazioni dello schermo catturati dal progetto, senza ritocchi.</p>
        {wide.length > 0 && (
          <div className="grid items-start gap-8">
            {wide.map(item => (
              <MediaItem key={item.src} item={item} />
            ))}
          </div>
        )}
        {phone.length > 0 && (
          <div className={`grid items-start gap-x-5 gap-y-8 ${phone.length === 1 ? 'max-w-[280px]' : 'grid-cols-2 sm:grid-cols-3'}`}>
            {phone.map(item => (
              <MediaItem key={item.src} item={item} />
            ))}
          </div>
        )}
      </div>
    </AnimatedContent>
  );
}

function MediaItem({ item }: { item: ProjectMedia }) {
  const frame = 'w-full rounded-[20px] border border-bone/10 bg-obsidian';
  return (
    <figure className="m-0">
      {item.type === 'video' ? (
        <video
          className={frame}
          src={item.src}
          poster={item.poster}
          width={item.width}
          height={item.height}
          controls
          muted
          playsInline
          preload="none"
          aria-label={item.alt}
        />
      ) : (
        <img className={`${frame} h-auto`} src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
      )}
      <figcaption className={`mt-3 text-ash ${item.mobile ? 'text-[0.8rem]' : 'text-sm'}`}>{item.caption}</figcaption>
    </figure>
  );
}

const STATE_ORDER: FeatureState[] = ['operativa', 'sviluppo', 'progettata'];
const STATE_NOTE: Record<FeatureState, string> = {
  operativa: 'Funziona oggi, verificata nel codice o nel progetto in uso.',
  sviluppo: 'Costruita in parte, oppure pronta ma non ancora rilasciata.',
  progettata: 'Progettata o documentata, senza codice funzionante.'
};

/** Features grouped by their real state, so plans never read as finished work. */
function Features({ project }: { project: Project }) {
  if (!project.features.length) return null;
  const groups = STATE_ORDER.map(state => ({ state, items: project.features.filter(f => f.state === state) })).filter(g => g.items.length);
  return (
    <AnimatedContent distance={50} duration={1} className="grid gap-4 border-t border-bone/10 pt-8 md:grid-cols-12">
      <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-[700] leading-tight tracking-[-0.02em] [font-stretch:110%] md:col-span-4">
        Funzionalità
      </h2>
      <div className={`grid gap-5 md:col-span-8 ${groups.length === 3 ? 'lg:grid-cols-3' : groups.length === 2 ? 'sm:grid-cols-2' : ''}`}>
        {groups.map(({ state, items }) => (
          <section
            key={state}
            aria-labelledby={`feat-${state}`}
            className={`rounded-[20px] border p-5 ${state === 'operativa' ? 'border-signal/30 bg-crimson/[0.06]' : 'border-bone/10'}`}
          >
            <h3 id={`feat-${state}`} className="flex items-center gap-2 font-semibold text-bone">
              <StateDot state={state} />
              {FEATURE_STATE_LABEL[state]}
              <span className="tabular-nums text-bone/50">{items.length}</span>
            </h3>
            <p className="mt-1 text-[0.8rem] leading-snug text-bone/55">{STATE_NOTE[state]}</p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-[1.45] text-bone/85">
              {items.map(f => (
                <li key={f.label}>{f.label}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </AnimatedContent>
  );
}

function StateDot({ state }: { state: FeatureState }) {
  const style =
    state === 'operativa' ? 'bg-signal shadow-[0_0_8px_rgba(255,0,51,0.9)]'
    : state === 'sviluppo' ? 'border border-signal bg-signal/30'
    : 'border border-bone/50';
  return <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${style}`} />;
}

/** Eric's own contribution, kept apart from the work done by AI tools. */
function Credits({ project }: { project: Project }) {
  return (
    <AnimatedContent distance={50} duration={1} className="grid gap-4 border-t border-bone/10 pt-8 md:grid-cols-12">
      <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-[700] leading-tight tracking-[-0.02em] [font-stretch:110%] md:col-span-4">
        Chi ha fatto cosa
      </h2>
      <dl className="grid gap-6 md:col-span-8 sm:grid-cols-2">
        <div>
          <dt className="text-sm font-semibold text-signal">Il mio contributo</dt>
          <dd className="mt-2 leading-[1.65] text-bone/85">{project.credits.me}</dd>
        </div>
        {project.credits.ai && (
          <div>
            <dt className="text-sm font-semibold text-signal">Strumenti di intelligenza artificiale</dt>
            <dd className="mt-2 leading-[1.65] text-ash">{project.credits.ai}</dd>
          </div>
        )}
      </dl>
    </AnimatedContent>
  );
}
