import { PROFILE } from '@/data/profile';
import { asset } from '@/lib/asset';
import AnimatedContent from '@/components/AnimatedContent';
import ProfileCard from '@/components/ProfileCard';
import ScrollReveal from '@/components/ScrollReveal';
import { useReducedMotion, useVisualTier } from '@/lib/perf';

export default function Manifesto() {
  const tier = useVisualTier();
  const reduced = useReducedMotion();

  const goToContact = () => {
    document.getElementById('contatti')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section id="profilo" aria-labelledby="profilo-title" className="relative py-[clamp(6rem,13vw,11rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/4 h-[70%] w-[50%] bg-[radial-gradient(closest-side,rgba(96,0,16,0.38),transparent)]"
      />
      <div className="wrap relative grid gap-[clamp(3rem,6vw,6rem)] md:grid-cols-12">
        <div className="md:col-span-5 lg:col-span-4">
          <AnimatedContent distance={50} duration={1.1} className="mx-auto w-full max-w-[340px] md:sticky md:top-28">
            <ProfileCard
              avatarUrl={asset('/media/eric-leid.webp')}
              name="Eric Leid"
              title="Fondatore di Leid Management Group"
              handle=""
              status="AI e automazione"
              contactText="Contattami"
              onContactClick={goToContact}
              radius={22}
              holo={0.55}
              glare={0.4}
              enableTilt={tier === 'full'}
              tiltStrength={9}
              parallax={tier === 'full' ? 8 : 0}
              enableMobileTilt={false}
              intro={!reduced}
            />
          </AnimatedContent>
        </div>

        <div className="md:col-span-7 lg:col-span-8">
          <h2 id="profilo-title" className="mb-8 text-base font-semibold text-signal">
            Chi sono
          </h2>
          <ScrollReveal
            as="p"
            baseOpacity={0.12}
            enableBlur
            blurStrength={6}
            baseRotation={0}
            stagger={0.04}
            containerClassName="!my-0"
            textClassName="!text-[clamp(1.75rem,3.5vw,3.3rem)] !leading-[1.16] !font-[640] tracking-[-0.025em] [font-stretch:106%]"
          >
            Costruisco strumenti digitali che lavorano davvero. Unisco intelligenza artificiale, automazione e design: dai flussi che gestiscono i contatti di un’attività a un assistente vocale che gira interamente sul mio computer.
          </ScrollReveal>

          <AnimatedContent distance={40} duration={1} delay={0.1} className="mt-14 grid gap-8 border-t border-bone/10 pt-10 sm:grid-cols-2">
            <p className="max-w-[46ch] text-ash">
              Ho {PROFILE.age} anni e vivo a {PROFILE.city}. Seguo l’intelligenza artificiale dal {PROFILE.aiSince} e ho imparato da autodidatta, progetto dopo progetto, a trasformare un’idea in qualcosa che funziona.
            </p>
            <p className="max-w-[46ch] text-ash">
              Vengo da oltre due anni e mezzo nella ristorazione: da lì ho portato il ritmo, la cura per le persone e l’abitudine a risolvere i problemi sul momento. Oggi con <span className="text-bone">Leid Management Group</span> offro assistenza operativa e automazioni ad attività locali e professionisti.
            </p>
          </AnimatedContent>

          <AnimatedContent distance={30} duration={1} delay={0.15} className="mt-10">
            <h3 className="sr-only">Ambiti di lavoro</h3>
            <ul className="flex flex-wrap gap-2">
              {PROFILE.focus.map(item => (
                <li key={item} className="rounded-full border border-bone/12 px-3.5 py-1.5 text-sm text-bone/80">
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
