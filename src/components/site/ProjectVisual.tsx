import type { CSSProperties } from 'react';
import type { ProjectVisualKind } from '@/data/projects';

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  className?: string;
  style?: CSSProperties;
}

/**
 * Code-drawn artwork for each project. Every piece depicts what the project
 * actually does instead of a generic screenshot frame.
 */
export default function ProjectVisual({ kind, className = '', style }: ProjectVisualProps) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-obsidian [container-type:inline-size] ${className}`}
      style={style}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_110%,rgba(96,0,16,0.7),transparent_70%)]" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(245,245,245,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(245,245,245,0.08)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(80%_70%_at_50%_50%,#000,transparent)]" />
      {kind === 'flow' && <LeadFlow />}
      {kind === 'voice' && <VoiceHud />}
      {kind === 'evolution' && <Evolution />}
    </div>
  );
}

const FLOW_STEPS = ['Nuovo lead', 'Primo contatto', 'Follow-up', 'Appuntamento'];

/** The four-step lead pipeline from the Leid Management Group site. */
function LeadFlow() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-[8%]">
      <div className="relative">
        <div className="absolute left-[6%] right-[6%] top-[22px] h-px bg-[linear-gradient(90deg,rgba(220,20,60,0.2),rgba(255,0,51,0.8),rgba(220,20,60,0.2))]" />
        <span className="absolute top-[18px] h-[9px] w-16 -translate-x-1/2 rounded-full bg-signal blur-[3px] [animation:pulse-travel_3.6s_cubic-bezier(0.65,0,0.35,1)_infinite]" />
        <ol className="relative grid grid-cols-4 gap-2">
          {FLOW_STEPS.map((step, index) => (
            <li key={step} className="flex flex-col items-center text-center">
              <span
                className="grid size-[45px] place-items-center rounded-full border text-[0.8rem] font-semibold tabular-nums"
                style={{
                  borderColor: `rgba(255, 0, 51, ${0.35 + index * 0.2})`,
                  background: index === FLOW_STEPS.length - 1 ? '#DC143C' : '#080808',
                  boxShadow: `0 0 ${10 + index * 10}px -4px rgba(255, 0, 51, ${0.3 + index * 0.2})`
                }}
              >
                {index + 1}
              </span>
              <span className="mt-4 text-[clamp(0.7rem,1.1vw,0.9rem)] font-medium leading-tight text-bone/80">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mx-auto mt-[12%] grid w-full max-w-[420px] grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-2xl border border-bone/10 bg-black/60 p-4 text-[0.78rem] backdrop-blur">
        <span className="text-ash">Attività</span>
        <span className="h-2 self-center rounded-full bg-bone/15" />
        <span className="text-ash">Provenienza</span>
        <span className="h-2 w-2/3 self-center rounded-full bg-bone/15" />
        <span className="text-ash">Stato</span>
        <span className="flex items-center gap-2 font-medium text-signal">
          <span className="size-1.5 rounded-full bg-signal shadow-[0_0_8px_#FF0033]" />
          Appuntamento confermato
        </span>
      </div>
    </div>
  );
}

const BARS = Array.from({ length: 17 }, (_, i) => i);

/** Listening HUD: rotating rings around a live waveform. */
function VoiceHud() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <svg viewBox="0 0 200 200" className="absolute aspect-square w-[min(84cqw,84%)] max-w-[420px]">
        <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(245,245,245,0.08)" />
        <circle cx="100" cy="100" r="74" fill="none" stroke="rgba(220,20,60,0.35)" strokeDasharray="2 6" />
        <g className="origin-center [animation:spin-slow_14s_linear_infinite] [transform-box:fill-box]">
          <circle cx="100" cy="100" r="92" fill="none" stroke="#FF0033" strokeWidth="1.6" strokeDasharray="70 508" strokeLinecap="round" />
        </g>
        <g className="origin-center [animation:spin-slow_22s_linear_infinite_reverse] [transform-box:fill-box]">
          <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(255,0,51,0.6)" strokeWidth="1" strokeDasharray="30 347" />
        </g>
        <circle cx="100" cy="100" r="46" fill="rgba(96,0,16,0.35)" stroke="rgba(255,0,51,0.4)" />
      </svg>
      <div className="relative flex h-[18cqw] max-h-24 items-center gap-[3px]">
        {BARS.map(i => (
          <span
            key={i}
            className="block h-full w-[3px] origin-center rounded-full bg-signal [animation:wave-bar_1.1s_ease-in-out_infinite]"
            style={{
              animationDelay: `${-((i * 137) % 1100)}ms`,
              opacity: 0.45 + 0.55 * Math.sin((i / (BARS.length - 1)) * Math.PI)
            }}
          />
        ))}
        {/* Under the waveform, inside the inner ring: at the bottom edge it collided with the card caption on narrow screens. */}
        <span className="absolute left-1/2 top-[calc(100%+min(6cqw,1.25rem))] -translate-x-1/2 whitespace-nowrap text-[0.75rem] font-medium tracking-wide text-bone/70">
          In ascolto
        </span>
      </div>
    </div>
  );
}

/** Three forms that grow in complexity: one life shaping the next. */
function Evolution() {
  return (
    <div className="absolute inset-0">
      <span className="absolute -bottom-[6%] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[19cqw] font-extrabold leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(220,20,60,0.35)] [font-stretch:125%]">
        Lùmora
      </span>
      <svg viewBox="0 0 300 160" className="absolute left-1/2 top-[38%] w-[84%] max-w-[520px] -translate-x-1/2 -translate-y-1/2">
        <defs>
          <radialGradient id="evo-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF0033" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF0033" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="62" y1="80" x2="238" y2="80" stroke="rgba(255,0,51,0.35)" strokeDasharray="3 5" />
        <circle cx="50" cy="80" r="16" fill="none" stroke="rgba(245,245,245,0.45)" strokeWidth="1.2" />
        <path d="M150 52 L176 80 L150 108 L124 80 Z" fill="rgba(96,0,16,0.5)" stroke="#DC143C" strokeWidth="1.4" />
        <circle cx="250" cy="80" r="44" fill="url(#evo-glow)" />
        <path
          d="M250 44 L258 70 L284 62 L266 80 L284 98 L258 90 L250 116 L242 90 L216 98 L234 80 L216 62 L242 70 Z"
          fill="#DC143C"
          stroke="#FF0033"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
