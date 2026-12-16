import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { LaserFlow } from '@/components/LaserFlow';
import AnimatedContent from '@/components/AnimatedContent';
import Magnet from '@/components/Magnet';
import RotatingText from '@/components/RotatingText';
import SplitText from '@/components/SplitText';
import Monogram from '@/components/site/Monogram';
import { useIsCompact, useReducedMotion, useVisualTier } from '@/lib/perf';

const FOCUS = ['Artificial Intelligence', 'Digital Innovation', 'Creative Technology', 'Digital Projects', 'Automation'];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const tier = useVisualTier();
  const compact = useIsCompact();
  const reduced = useReducedMotion();

  // The beam falls onto the monogram plate; both share this horizontal position.
  const beam = compact ? 0.5 : 0.72;
  // Choreography measured with Reanimate: the beam reaches the plate at ~0.9 s,
  // so the plate ignites first and the name rises out of that light.
  const nameDelay = reduced ? 0 : tier === 'static' ? 0.2 : 0.8;
  const restDelay = reduced ? 0 : nameDelay + 0.55;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const beamOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="grain relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-void"
      aria-labelledby="hero-title"
    >
      <motion.div className="absolute inset-0" style={reduced ? undefined : { opacity: beamOpacity }} aria-hidden="true">
        {tier === 'static' ? (
          <StaticBeam position={beam} />
        ) : (
          <LaserFlow
            surfaceRef={plateRef}
            beamPosition={beam}
            color="#FF0A1E"
            hueSpread={0.08}
            intensity={1.5}
            beamWidth={1.25}
            flare={1.3}
            spread={1.2}
            fog={0.32}
            dust={tier === 'lite' ? 0.9 : 1.7}
            dots={tier === 'lite' ? 0.6 : 1}
            streaks={1.2}
            pulse={1.1}
            speed={1.1}
            seed={7}
            mouseInteraction={tier === 'full'}
            dpr={tier === 'lite' ? 1 : undefined}
          />
        )}
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(70%_70%_at_50%_100%,rgba(96,0,16,0.55),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,transparent_25%,transparent_60%,rgba(0,0,0,0.85)_100%)]"
      />

      <motion.div
        className="relative z-10 flex h-full flex-col justify-end pb-[clamp(2rem,7vh,5.5rem)]"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        {/* Monogram plate: the surface the laser lands on. */}
        <div className="relative mb-[clamp(1.75rem,5vh,3.5rem)] h-[clamp(76px,9vw,128px)]">
          <div
            ref={plateRef}
            className="hero-plate absolute top-0 grid aspect-square h-full -translate-x-1/2 place-items-center rounded-[26%] border border-signal/35 bg-[linear-gradient(180deg,#1a0004_0%,#080808_45%,#000_100%)] shadow-[inset_0_1px_0_rgba(255,90,110,0.65),0_-18px_50px_-22px_rgba(255,0,51,0.9),0_30px_60px_-30px_rgba(0,0,0,1)]"
            style={{ left: `${beam * 100}%` }}
          >
            <Monogram className="h-[58%] w-[58%] text-bone drop-shadow-[0_0_14px_rgba(255,0,51,0.45)]" />
          </div>
        </div>

        <div className="wrap">
          {/* Held invisible until its reveal starts: SplitText briefly paints the whole name before splitting (seen at frame 0 in Reanimate captures). */}
          <div className="hero-name" style={{ animationDelay: `${Math.max(nameDelay - 0.05, 0)}s` }}>
          <SplitText
            tag="h1"
            text="ERIC LEID"
            className="type-display block text-[clamp(3.9rem,15vw,17.5rem)] text-bone max-[639px]:text-[22vw]"
            splitType="words, chars"
            effect="rise"
            mask
            trigger="load"
            delay={55}
            duration={1.4}
            textAlign="left"
            staggerFrom="start"
            startDelay={nameDelay}
          />
          </div>
          <span id="hero-title" className="sr-only">
            Eric Leid
          </span>

          <AnimatedContent
            trigger="mount"
            distance={26}
            duration={1}
            delay={restDelay}
            className="mt-[clamp(1.5rem,4vh,2.75rem)] flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-[40rem]">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold tracking-[-0.02em] [font-stretch:108%]">
                <span className="text-bone/85">Mi occupo di</span>
                <RotatingText
                  texts={FOCUS}
                  effect="slide"
                  splitBy="characters"
                  staggerDuration={0.018}
                  staggerFrom="first"
                  rotationInterval={2600}
                  mainClassName="rounded-lg bg-crimson px-3 py-1 text-bone shadow-[0_0_30px_-6px_rgba(255,0,51,0.85)] overflow-hidden"
                  splitLevelClassName="overflow-hidden pb-0.5"
                />
              </p>
              <p className="type-lede mt-5">
                Progetto strumenti digitali con intelligenza artificiale e automazione, e guido Leid Management Group.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Magnet padding={70} magnetStrength={4} maxOffset={14} disabled={tier !== 'full'}>
                <a href="#lavori" className="btn btn-primary">
                  Guarda i progetti
                  <ArrowDown />
                </a>
              </Magnet>
              <Magnet padding={70} magnetStrength={4} maxOffset={14} disabled={tier !== 'full'}>
                <a href="#contatti" className="btn btn-ghost">
                  Contattami
                </a>
              </Magnet>
            </div>
          </AnimatedContent>
        </div>
      </motion.div>

      <a
        href="#profilo"
        className="group absolute bottom-[clamp(1rem,2.5vh,1.75rem)] left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm font-semibold text-bone/60 transition-colors duration-300 hover:text-bone lg:flex"
      >
        Scorri
        <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-bone/15">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-signal" />
        </span>
      </a>
    </section>
  );
}

function ArrowDown() {
  return (
    <svg viewBox="0 0 20 20" className="btn-icon !transform-none" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M10 3v14M4 11l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** CSS-only beam for devices that should not run WebGL. */
function StaticBeam({ position }: { position: number }) {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute top-0 h-[62%] w-[2px] -translate-x-1/2 bg-[linear-gradient(180deg,transparent,rgba(255,0,51,0.9))] shadow-[0_0_24px_6px_rgba(255,0,51,0.45)]"
        style={{ left: `${position * 100}%` }}
      />
      <div
        className="absolute top-[45%] h-[40%] w-[70%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,0,51,0.35),transparent)]"
        style={{ left: `${position * 100}%` }}
      />
    </div>
  );
}
