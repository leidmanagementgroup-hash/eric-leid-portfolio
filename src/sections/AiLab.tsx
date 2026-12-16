import { Link } from 'react-router-dom';
import AnimatedContent from '@/components/AnimatedContent';
import SpotlightCard from '@/components/SpotlightCard';
import { ArrowUpRight } from '@/components/site/Icons';
import { lab, type LabExperiment } from '@/data/lab';
import { getProject } from '@/data/projects';

/**
 * Experiments with AI documented by real files. Each card keeps a slot for a
 * working demo: until one exists it says so, instead of faking interactivity.
 */
export default function AiLab() {
  // The experiment with a real clip leads, wide, so the video has room.
  const ordered = [...lab].sort((a, b) => Number(Boolean(b.clip)) - Number(Boolean(a.clip)));
  return (
    <section id="ai-lab" aria-labelledby="ai-lab-title" className="relative py-[clamp(5rem,10vw,9rem)]">
      <div className="wrap">
        <header className="mb-[clamp(2.5rem,5vw,4rem)] grid items-end gap-6 md:grid-cols-12">
          <AnimatedContent distance={60} duration={1.1} className="md:col-span-7">
            <h2 id="ai-lab-title" className="type-heading">
              AI Lab
            </h2>
          </AnimatedContent>
          <AnimatedContent distance={40} duration={1.1} delay={0.1} className="md:col-span-5">
            <p className="type-lede">
              Gli esperimenti da cui nascono i progetti: modelli in locale, voce, video generati, prompt e agenti. Le demo interattive arriveranno qui quando funzioneranno davvero.
            </p>
          </AnimatedContent>
        </header>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ordered.map((experiment, i) => (
            <LabCard key={experiment.id} experiment={experiment} order={i} wide={Boolean(experiment.clip)} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function LabCard({ experiment, wide = false, order = 0 }: { experiment: LabExperiment; wide?: boolean; order?: number }) {
  const project = experiment.project ? getProject(experiment.project) : undefined;
  return (
    <li className={wide ? 'md:col-span-2' : ''}>
      <AnimatedContent distance={36} duration={0.9} delay={Math.min(order, 5) * 0.05} className="h-full">
        <SpotlightCard
          spotlightColor="rgba(255, 0, 51, 0.2)"
          spotlightSize={380}
          className={`flex h-full flex-col gap-4 rounded-[22px] border border-bone/8 bg-obsidian !p-[clamp(1.25rem,2.4vw,1.9rem)] ${wide && experiment.clip ? 'md:flex-row md:items-stretch' : ''}`}
        >
          <div className="flex flex-1 flex-col gap-4">
            <p className="text-[0.8rem] text-bone/55">{experiment.areas.join(', ')}</p>
            <h3 className="text-[1.35rem] font-[750] leading-[1.12] tracking-[-0.015em] [font-stretch:108%]">{experiment.title}</h3>
            <p className="text-[0.98rem] leading-[1.6] text-ash">{experiment.body}</p>
            <p className="border-l-2 border-signal/60 pl-3 text-[0.92rem] leading-[1.55] text-bone/80">{experiment.evidence}</p>
            <ul className="flex flex-wrap gap-1.5" aria-label="Strumenti">
              {experiment.tools.map(tool => (
                <li key={tool} className="rounded-full border border-bone/12 px-3 py-1 text-[0.78rem] text-bone/75">
                  {tool}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[0.9rem]">
              {experiment.demo ? (
                <a href={experiment.demo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-bone underline decoration-signal/60 underline-offset-4 hover:decoration-signal">
                  {experiment.demo.label}
                  <ArrowUpRight />
                  <span className="sr-only">(si apre in una nuova scheda)</span>
                </a>
              ) : (
                <span className="text-bone/45">Demo interattiva non ancora pubblicata</span>
              )}
              {project && (
                <Link to={`/progetti/${project.slug}`} viewTransition className="font-semibold text-bone underline decoration-signal/60 underline-offset-4 hover:decoration-signal">
                  Vedi {project.title}
                </Link>
              )}
            </div>
          </div>
          {experiment.clip && (
            <figure className="m-0 shrink-0 self-center md:w-[clamp(160px,18vw,220px)]">
              <video
                src={experiment.clip.src}
                poster={experiment.clip.poster}
                width={experiment.clip.width}
                height={experiment.clip.height}
                controls
                muted
                playsInline
                preload="none"
                aria-label={experiment.clip.alt}
                className="h-auto w-full rounded-[14px] border border-bone/10 bg-void"
              />
              <figcaption className="mt-2 text-[0.78rem] text-bone/55">Generato in locale con ComfyUI, senza ritocchi.</figcaption>
            </figure>
          )}
        </SpotlightCard>
      </AnimatedContent>
    </li>
  );
}
