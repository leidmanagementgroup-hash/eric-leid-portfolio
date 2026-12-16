import { Link } from 'react-router-dom';
import AnimatedContent from '@/components/AnimatedContent';
import DecryptedText from '@/components/DecryptedText';
import MagicBento, { type MagicBentoItem } from '@/components/MagicBento';
import ProjectVisual from '@/components/site/ProjectVisual';
import { skills, type Skill } from '@/data/skills';
import { useReducedMotion, useVisualTier } from '@/lib/perf';

const SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>#%&';

/** Bento layout: the AI card leads (2×2), automation runs wide, web and content share the last row. */
const SPANS: Record<string, Pick<MagicBentoItem, 'colSpan' | 'rowSpan'>> = {
  ai: { colSpan: 2, rowSpan: 2 },
  automation: { colSpan: 2, rowSpan: 1 },
  web: { colSpan: 1, rowSpan: 1 },
  content: { colSpan: 1, rowSpan: 1 }
};

export default function Skills() {
  const tier = useVisualTier();
  const reduced = useReducedMotion();
  const full = tier === 'full' && !reduced;

  const items: MagicBentoItem[] = skills.map(skill => ({
    id: skill.id,
    title: skill.title,
    ...SPANS[skill.id],
    content: <SkillCard skill={skill} lead={skill.id === 'ai'} />
  }));

  return (
    <section id="competenze" aria-labelledby="competenze-title" className="relative py-[clamp(5rem,10vw,9rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[70%] w-1/2 bg-[radial-gradient(closest-side,rgba(96,0,16,0.3),transparent)]"
      />
      <div className="wrap relative">
        <header className="mb-[clamp(3rem,6vw,5rem)] grid items-end gap-6 md:grid-cols-12">
          <AnimatedContent distance={60} duration={1.1} className="md:col-span-7">
            <h2 id="competenze-title" className="type-heading">
              Competenze
            </h2>
          </AnimatedContent>
          <AnimatedContent distance={40} duration={1.1} delay={0.1} className="md:col-span-5">
            <p className="type-lede">
              Quattro aree in cui lavoro ogni giorno. Ogni competenza rimanda al progetto che la mette alla prova.
            </p>
          </AnimatedContent>
        </header>

        <MagicBento
          items={items}
          columns={4}
          rowHeight={250}
          gap={16}
          radius={26}
          glowColor="#FF0033"
          textAutoHide={false}
          enableSpotlight={tier !== 'static'}
          spotlightRadius={340}
          enableBorderGlow
          enableStars={full}
          particleCount={10}
          enableTilt={false}
          enableMagnetism={false}
          clickEffect={full}
          intro={!reduced}
          disableAnimations={reduced}
        />
      </div>
    </section>
  );
}

function SkillCard({ skill, lead }: { skill: Skill; lead: boolean }) {
  return (
    <div className="flex h-full flex-col gap-4">
      <h3 className={lead ? 'text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.05]' : 'text-[1.3rem] leading-[1.12]'}>
        <DecryptedText
          text={skill.title}
          animateOn="inViewHover"
          sequential
          revealDirection="start"
          speed={28}
          characters={SCRAMBLE}
          scrambleColor="#FF0033"
          parentClassName="block font-[700] tracking-[-0.02em] [font-stretch:110%] [text-wrap:balance]"
        />
      </h3>
      <p className={`text-ash ${lead ? 'max-w-[44ch] text-[1.02rem] leading-relaxed' : 'text-[0.92rem] leading-relaxed'}`}>{skill.description}</p>

      {lead && (
        <ul className="grid gap-x-6 gap-y-2 border-t border-bone/10 pt-4 text-[0.95rem] text-bone/85 sm:grid-cols-2" aria-label="Cosa faccio">
          {skill.practices.map(practice => (
            <li key={practice} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-3 bg-signal" />
              {practice}
            </li>
          ))}
        </ul>
      )}

      {lead && (
        // JARVIS's voice HUD: the project where this skill is put to work.
        <div aria-hidden="true" className="relative -mx-[var(--mb-pad)] min-h-[150px] flex-1 [mask-image:radial-gradient(closest-side,#000_55%,transparent)]">
          <ProjectVisual kind="voice" className="absolute inset-0 h-full w-full !bg-transparent opacity-80" />
        </div>
      )}

      <div className="mt-auto flex flex-col gap-4 pt-2">
        <ul className="flex flex-wrap gap-1.5" aria-label="Strumenti">
          {skill.tools.map(tool => (
            <li key={tool} className="rounded-full border border-bone/12 px-2.5 py-0.5 text-[0.75rem] text-bone/70">
              {tool}
            </li>
          ))}
        </ul>
        {skill.proof && (
          <Link
            to={`/progetti/${skill.proof.slug}`}
            viewTransition
            className="link-line w-fit text-sm font-semibold text-bone hover:text-signal"
          >
            {skill.proof.label}
          </Link>
        )}
      </div>
    </div>
  );
}
