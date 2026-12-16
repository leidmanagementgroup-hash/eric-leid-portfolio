import Magnet from '@/components/Magnet';
import ShinyText from '@/components/ShinyText';
import SplitText from '@/components/SplitText';
import { ArrowUpRight } from '@/components/site/Icons';
import { CONTACT } from '@/data/contact';
import { useVisualTier } from '@/lib/perf';

export default function Contact() {
  const tier = useVisualTier();
  return (
    <section id="contatti" aria-labelledby="contatti-title" className="relative isolate overflow-hidden py-[clamp(6rem,14vw,12rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(60%_55%_at_50%_100%,rgba(220,20,60,0.35),rgba(96,0,16,0.25)_45%,transparent_75%)]"
      />
      <div aria-hidden="true" className="edge-light absolute inset-x-0 top-0" />

      <div className="wrap relative">
        <SplitText
          tag="h2"
          text="Parliamo del tuo progetto."
          className="type-display block max-w-[14ch] pb-[0.12em] text-[clamp(3rem,8.6vw,9rem)] !leading-[0.98] text-bone"
          splitType="words"
          effect="rise"
          mask
          trigger="view"
          delay={90}
          duration={1.2}
          textAlign="left"
        />
        <span id="contatti-title" className="sr-only">
          Parliamo del tuo progetto
        </span>

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
          <p className="type-lede md:col-span-5">
            Raccontami cosa vuoi costruire o automatizzare: un sito, un flusso di lavoro, uno strumento con l’intelligenza artificiale. Rispondo personalmente.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <Magnet padding={70} magnetStrength={4} maxOffset={14} disabled={tier !== 'full'}>
              <a href={`mailto:${CONTACT.email}`} className="btn btn-primary">
                Scrivimi un’email
                <ArrowUpRight />
              </a>
            </Magnet>
            <Magnet padding={70} magnetStrength={4} maxOffset={14} disabled={tier !== 'full'}>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                WhatsApp
                <ArrowUpRight />
              </a>
            </Magnet>
          </div>
        </div>

        <a
          href={`mailto:${CONTACT.email}`}
          className="link-line mt-16 inline-block text-[clamp(1.1rem,2.6vw,2rem)] font-semibold tracking-[-0.02em] [font-stretch:110%]"
        >
          {/* Silver sweep on hover draws the eye to the direct contact. */}
          <ShinyText text={CONTACT.email} trigger="hover" color="#c9c9c9" shineColor="#ffffff" speed={1.4} />
        </a>
      </div>
    </section>
  );
}
