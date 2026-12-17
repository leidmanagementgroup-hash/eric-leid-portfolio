import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import AnimatedContent from '@/components/AnimatedContent';
import ElectricBorder from '@/components/ElectricBorder';
import GlareHover from '@/components/GlareHover';
import ScrollReveal from '@/components/ScrollReveal';
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack';
import SpotlightCard from '@/components/SpotlightCard';
import ProjectVisual from '@/components/site/ProjectVisual';
import { featuredProjects as projects, type Project } from '@/data/projects';
import { useIsCompact, useReducedMotion, useVisualTier } from '@/lib/perf';

const SPOT = 'rgba(255, 0, 51, 0.3)';

// Stack geometry: cards pin just under the header (96px at most), each one 14px lower than the last.
const STACK_TOP = 104;
const STACK_STEP = 14;
// Room kept under the last pinned card so its bottom edge never touches the viewport edge.
const STACK_MARGIN = 16;

/**
 * True while every card fits the viewport once pinned. A card taller than the room
 * left under the header would have its bottom (stack, case-study link) hidden for as
 * long as it stays pinned, so on short screens the section falls back to the list.
 */
function useStackFits(container: RefObject<HTMLDivElement | null>, count: number) {
  const [fits, setFits] = useState(true);
  useLayoutEffect(() => {
    const root = container.current;
    if (!root) return undefined;
    const measure = () => {
      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-work-card]'));
      const tallest = Math.max(0, ...cards.map(card => card.offsetHeight));
      const room = window.innerHeight - STACK_TOP - (count - 1) * STACK_STEP - STACK_MARGIN;
      setFits(tallest <= room);
    };
    measure();
    const observer = new ResizeObserver(measure);
    root.querySelectorAll('[data-work-card]').forEach(card => observer.observe(card));
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  });
  return fits;
}

/**
 * Project gallery. On capable screens the cards stack as you scroll (React Bits
 * ScrollStack, native scrolling kept); on phones, weak devices and with reduced
 * motion it falls back to a plain list with the same cards.
 */
export default function Work() {
  const tier = useVisualTier();
  const compact = useIsCompact();
  const reduced = useReducedMotion();
  const list = useRef<HTMLDivElement>(null);
  const fits = useStackFits(list, projects.length);
  const stacked = tier === 'full' && !compact && !reduced && fits;

  const cards = projects.map((project, index) => (
    <ProjectCard key={project.slug} project={project} index={index} total={projects.length} />
  ));

  return (
    <section id="lavori" aria-labelledby="lavori-title" className="relative overflow-x-clip py-[clamp(5rem,10vw,9rem)]">
      <div className="wrap">
        <header className="mb-[clamp(3rem,6vw,5rem)] grid items-end gap-6 md:grid-cols-12">
          <AnimatedContent distance={60} duration={1.1} className="md:col-span-7">
            <h2 id="lavori-title" className="type-heading">
              Progetti in evidenza
            </h2>
          </AnimatedContent>
          <AnimatedContent distance={40} duration={1.1} delay={0.1} className="md:col-span-5">
            <p className="type-lede">
              Cinque lavori reali: un’attività online, un’app per i suoi clienti, il gestionale che la fa funzionare, un mondo di gioco e un assistente vocale privato.
            </p>
          </AnimatedContent>
        </header>
      </div>

      <div ref={list}>
        {stacked ? (
          <ScrollStack
            useWindowScroll
            smoothScroll={false}
            stackPosition={`${STACK_TOP}px`}
            itemDistance={300}
            itemStackDistance={STACK_STEP}
            itemScale={0.035}
            baseScale={0.9}
            dimAmount={0.45}
            holdDistance={120}
            className="wrap [&>div]:!px-0"
          >
            {cards.map(card => (
              <ScrollStackItem key={card.key} itemClassName="rounded-[30px]">
                {card}
              </ScrollStackItem>
            ))}
          </ScrollStack>
        ) : (
          <div className="wrap flex flex-col gap-6">
            {cards.map(card => (
              <AnimatedContent key={card.key} distance={70} duration={1.05}>
                {card}
              </AnimatedContent>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const tier = useVisualTier();
  // The electric border runs only while the featured card is hovered or focused:
  // continuous canvas drawing at rest measured ~4x slower frames on software GL.
  const [charged, setCharged] = useState(false);
  // Alternating compositions; the game art earns the full-bleed poster.
  const layout = project.slug === 'reincarnation' ? 2 : index % 2;

  const card = (
    <SpotlightCard
      spotlightColor={SPOT}
      spotlightSize={460}
      intensity={0.2}
      data-work-card=""
      className={`group relative grid overflow-hidden rounded-[30px] border bg-obsidian !p-0 ${index === 0 ? 'border-signal/35' : 'border-bone/8'} lg:min-h-[min(600px,calc(100svh-210px))] ${
        layout === 2 ? '' : 'lg:grid-cols-12'
      }`}
    >
      {layout === 2 ? (
        <PosterLayout project={project} index={index} total={total} />
      ) : (
        <>
          <div className={`relative z-10 flex flex-col gap-4 p-[clamp(1.5rem,2.8vw,2.75rem)] lg:col-span-6 ${layout === 1 ? 'lg:order-2' : ''}`}>
            <CardText project={project} index={index} total={total} />
          </div>
          <div className={`relative min-h-[260px] sm:min-h-[360px] lg:col-span-6 lg:min-h-0 ${layout === 1 ? 'lg:order-1' : ''}`}>
            <CardMedia project={project} />
          </div>
        </>
      )}
    </SpotlightCard>
  );

  if (index !== 0 || tier !== 'full') return card;
  return (
    <div
      onPointerEnter={() => setCharged(true)}
      onPointerLeave={() => setCharged(false)}
      onFocus={() => setCharged(true)}
      onBlur={() => setCharged(false)}
    >
    <ElectricBorder
      color="#DC0C26"
      glowColor="#A80E2A"
      coreWhiten={0.06}
      borderRadius={30}
      speed={0.6}
      chaos={0.35}
      strands={1}
      thickness={1.2}
      intensity={0.75}
      glow={0.45}
      arcs={1}
      active={charged}
      intro={false}
      interactive
    >
      {card}
    </ElectricBorder>
    </div>
  );
}

function CardText({ project, index, total, compactTitle = false }: { project: Project; index: number; total: number; compactTitle?: boolean }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="font-semibold tabular-nums text-bone/45">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <Status project={project} />
      </div>
      <h3
        className={`font-[780] leading-[0.92] tracking-[-0.035em] [font-stretch:118%] [text-wrap:balance] ${
          compactTitle ? 'text-[clamp(2.2rem,4.6vw,4.4rem)]' : 'text-[clamp(2rem,3.4vw,3.5rem)]'
        }`}
        style={{ viewTransitionName: `title-${project.slug}` }}
      >
        <Link
          to={`/progetti/${project.slug}`}
          viewTransition
          className="after:absolute after:inset-0 after:z-20 after:rounded-[inherit] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-signal"
        >
          {project.title}
        </Link>
      </h3>
      <p className="text-sm text-ash">{project.kind}</p>
      <ScrollReveal
        as="p"
        mode="enter"
        effect="rise"
        baseOpacity={0}
        enableBlur={false}
        stagger={0.012}
        containerClassName="!my-0"
        textClassName="!text-[1.02rem] !leading-[1.6] !font-normal text-bone/80 max-w-[54ch]"
      >
        {project.summary}
      </ScrollReveal>
      <dl className="grid gap-3 border-t border-bone/10 pt-4 text-[0.92rem] leading-snug">
        <Fact label="Obiettivo">{project.objective}</Fact>
        <Fact label="Il mio ruolo">{project.role}</Fact>
      </dl>
      <div className="mt-auto flex flex-col gap-5 pt-1">
        <StackChips items={project.stack} />
        <OpenCue />
      </div>
    </>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
      <dt className="font-semibold text-bone/55">{label}</dt>
      <dd className="text-ash">{children}</dd>
    </div>
  );
}

function Status({ project }: { project: Project }) {
  const live = project.status.label === 'Online';
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-signal/30 bg-crimson/10 px-3 py-1 font-semibold text-bone" title={project.status.detail}>
      <span aria-hidden="true" className={`size-1.5 rounded-full bg-signal ${live ? 'shadow-[0_0_10px_2px_rgba(255,0,51,0.8)]' : 'opacity-70'}`} />
      {project.status.label}
    </span>
  );
}

/** First authentic image of the project, or the labelled illustration when no capture exists. */
function CardMedia({ project }: { project: Project }) {
  const shot = project.media.find(item => item.type === 'image' && !item.mobile);
  return (
    <GlareHover width="100%" height="100%" borderRadius="0px" glareColor="#FF3355" glareOpacity={0.28} glareSize={45} className="!absolute inset-0">
      {shot ? (
        <figure className="absolute inset-0 m-0" style={{ viewTransitionName: `visual-${project.slug}` }}>
          <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-cinema group-hover:scale-[1.03]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(0,0,0,0.7))]" />
          <figcaption className="absolute bottom-4 left-5 text-[0.78rem] text-bone/75">Screenshot reale</figcaption>
        </figure>
      ) : (
        <figure className="absolute inset-0 m-0">
          <ProjectVisual kind={project.visual} className="h-full w-full" style={{ viewTransitionName: `visual-${project.slug}` }} />
          <figcaption className="absolute bottom-4 left-5 text-[0.78rem] text-bone/60">Illustrazione dell’interfaccia</figcaption>
        </figure>
      )}
    </GlareHover>
  );
}

/** Poster composition: the capture fills the card and the text sits on a dark fade. */
function PosterLayout({ project, index, total }: { project: Project; index: number; total: number }) {
  return (
    <>
      {/* On desktop the capture sits on the right 62%, anchored right, so the game's own logo is cropped or under the solid part of the gradient. */}
      <div className="relative aspect-[16/10] lg:absolute lg:inset-y-0 lg:left-[38%] lg:right-0 lg:aspect-auto [&_img]:lg:!object-[100%_50%]">
        <CardMedia project={project} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#080808_0%,rgba(8,8,8,0.97)_36%,transparent_68%)] lg:block" />
      </div>
      <div className="relative z-10 flex flex-col gap-4 p-[clamp(1.5rem,2.8vw,2.75rem)] lg:max-w-[min(52%,600px)]">
        <CardText project={project} index={index} total={total} compactTitle />
      </div>
    </>
  );
}

function OpenCue() {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-bone transition-colors duration-300 group-hover:text-signal">
      Apri il case study
      <svg viewBox="0 0 20 20" className="size-4 transition-transform duration-500 ease-cinema group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 10h14M11 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function StackChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologie utilizzate">
      {items.map(item => (
        <li key={item} className="rounded-full border border-bone/12 px-3 py-1 text-[0.78rem] text-bone/75">
          {item}
        </li>
      ))}
    </ul>
  );
}
