import { motion, useScroll, useSpring } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AnimatedContent from '@/components/AnimatedContent';
import ScrollFloat from '@/components/ScrollFloat';
import SpotlightCard from '@/components/SpotlightCard';
import Monogram from '@/components/site/Monogram';
import { CONTACT } from '@/data/contact';
import { CV, KIND_LABEL, timeline as journey, type JourneyKind } from '@/data/journey';
import { useReducedMotion } from '@/lib/perf';

type Filter = 'tutto' | JourneyKind;

/**
 * Timeline of documented steps, with a crimson line that fills as you scroll,
 * filters by type of step, and the curriculum block underneath.
 */
export default function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<Filter>('tutto');

  // Only offer filters for kinds that actually have entries.
  const kinds = useMemo(() => Array.from(new Set(journey.map(entry => entry.kind))), []);
  const visible = journey.filter(entry => filter === 'tutto' || entry.kind === filter);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="percorso" aria-labelledby="percorso-title" className="relative overflow-x-clip py-[clamp(5rem,10vw,9rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-[60%] w-1/2 bg-[radial-gradient(closest-side,rgba(96,0,16,0.28),transparent)]"
      />
      <div className="wrap relative">
        <header className="mb-[clamp(2.5rem,5vw,4rem)] grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            {reduced ? (
              <h2 id="percorso-title" className="type-heading">
                Percorso
              </h2>
            ) : (
              <ScrollFloat
                id="percorso-title"
                containerClassName="!my-0"
                textClassName="type-heading !text-[clamp(3rem,7.5vw,7rem)] !leading-[0.95] !font-[800] !text-left"
                animationDuration={1}
                ease="back.inOut(2)"
                scrollStart="center bottom+=40%"
                scrollEnd="bottom bottom-=35%"
                stagger={0.04}
              >
                Percorso
              </ScrollFloat>
            )}
          </div>
          <AnimatedContent distance={40} duration={1.1} delay={0.1} className="md:col-span-5">
            <p className="type-lede">
              Formazione, lavoro e progetti, in ordine di tempo: cosa ho costruito e cosa ho imparato a ogni passo.
            </p>
          </AnimatedContent>
        </header>

        <div role="group" aria-label="Filtra le tappe" className="mb-10 flex flex-wrap gap-2">
          {(['tutto', ...kinds] as Filter[]).map(kind => (
            <button
              key={kind}
              type="button"
              aria-pressed={filter === kind}
              onClick={() => setFilter(kind)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-[background-color,border-color,color] duration-300 ${
                filter === kind
                  ? 'border-signal bg-crimson text-bone shadow-[0_0_24px_-6px_rgba(255,0,51,0.8)]'
                  : 'border-bone/15 text-bone/70 hover:border-signal/60 hover:text-bone'
              }`}
            >
              {kind === 'tutto' ? 'Tutto' : KIND_LABEL[kind]}
            </button>
          ))}
        </div>

        <ol ref={listRef} className="relative grid gap-[clamp(2.5rem,5vw,4rem)] pl-8 md:pl-0">
          {/* Track and scroll-linked fill. */}
          <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-bone/10 md:left-[calc(25%+7px)]" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-[linear-gradient(180deg,#ff0033,#dc143c_70%,#600010)] shadow-[0_0_14px_1px_rgba(255,0,51,0.6)] md:left-[calc(25%+7px)]"
            style={reduced ? undefined : { scaleY: fill }}
          />

          {visible.map(entry => (
            <li key={entry.id} className="relative md:grid md:grid-cols-4 md:gap-10">
              <AnimatedContent distance={40} duration={0.9} className="md:col-span-1 md:pt-1 md:text-right">
                <time dateTime={entry.date} className="text-sm font-semibold tabular-nums text-bone/60">
                  {entry.period}
                </time>
              </AnimatedContent>

              <span
                aria-hidden="true"
                className="absolute -left-8 top-1.5 grid size-[15px] place-items-center rounded-full border border-signal/60 bg-void md:left-[calc(25%)]"
              >
                <span className="size-[5px] rounded-full bg-signal shadow-[0_0_10px_2px_rgba(255,0,51,0.85)]" />
              </span>

              <AnimatedContent distance={50} duration={1} delay={0.05} className="mt-2 md:col-span-3 md:mt-0 md:pl-10">
                <p className="text-[0.8rem] font-semibold text-signal">{KIND_LABEL[entry.kind]}</p>
                <h3 className="mt-2 text-[clamp(1.4rem,2.4vw,2.1rem)] font-[720] leading-[1.1] tracking-[-0.02em] [font-stretch:110%] [text-wrap:balance]">
                  {entry.title}
                </h3>
                <p className="mt-3 max-w-[60ch] text-ash">{entry.body}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Competenze">
                    {entry.skills.map(skill => (
                      <li key={skill} className="rounded-full border border-bone/12 px-2.5 py-0.5 text-[0.75rem] text-bone/70">
                        {skill}
                      </li>
                    ))}
                  </ul>
                  {entry.project && (
                    <Link to={`/progetti/${entry.project}`} viewTransition className="link-line text-sm font-semibold text-bone hover:text-signal">
                      Apri il case study
                    </Link>
                  )}
                </div>
              </AnimatedContent>
            </li>
          ))}
        </ol>

        <Curriculum />
      </div>
    </section>
  );
}

/** Download block: shows the PDF button once CV.href is set, otherwise offers it by email. */
function Curriculum() {
  const ready = Boolean(CV.href);
  return (
    <AnimatedContent distance={60} duration={1.1} className="mt-[clamp(4rem,8vw,7rem)]">
      <SpotlightCard
        spotlightColor="rgba(255, 0, 51, 0.28)"
        spotlightSize={420}
        className="relative grid items-center gap-8 overflow-hidden rounded-[28px] border border-bone/8 bg-obsidian !p-[clamp(1.75rem,4vw,3rem)] md:grid-cols-[auto_1fr_auto]"
      >
        <span className="grid size-16 place-items-center rounded-[18px] border border-signal/35 bg-[linear-gradient(180deg,#1a0004,#080808)] shadow-[inset_0_1px_0_rgba(255,90,110,0.5)]">
          <Monogram className="size-9 text-bone" />
        </span>
        <div>
          <h3 id="curriculum" className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-[720] leading-tight tracking-[-0.02em] [font-stretch:110%]">
            Curriculum
          </h3>
          <p className="mt-2 max-w-[52ch] text-ash">
            {ready
              ? `La versione completa in PDF, con formazione ed esperienze${CV.updated ? `, aggiornata a ${CV.updated}` : ''}.`
              : 'Consultalo online e stampalo o salvalo in PDF dal browser. La versione PDF scaricabile è in preparazione.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/curriculum" viewTransition className="btn btn-primary w-fit">
            Apri il curriculum
          </Link>
          {ready ? (
            <a href={CV.href!} download className="btn btn-ghost w-fit">
              Scarica il PDF
              <DownloadIcon />
            </a>
          ) : (
            <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Richiesta curriculum')}`} className="btn btn-ghost w-fit">
              Richiedilo via email
            </a>
          )}
        </div>
      </SpotlightCard>
    </AnimatedContent>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" className="btn-icon !transform-none" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M10 3v10M5 9l5 5 5-5M4 17h12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
