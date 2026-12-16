import AnimatedContent from '@/components/AnimatedContent';
import { LogoLoop, type LogoItem } from '@/components/LogoLoop';
import { tech } from '@/data/tech';

const logos: LogoItem[] = tech.map(item => ({
  node: <span className="block">{item.icon}</span>,
  title: item.name,
  ariaLabel: item.name,
  hoverColor: item.brand
}));

export default function Stack() {
  return (
    <section id="tecnologie" aria-labelledby="tecnologie-title" className="relative pb-[clamp(2rem,5vw,4rem)] pt-[clamp(5rem,10vw,8rem)]">
      <div className="wrap mb-[clamp(2.5rem,5vw,4rem)] grid items-end gap-6 md:grid-cols-12">
        <AnimatedContent distance={60} duration={1.1} className="md:col-span-7">
          <h2 id="tecnologie-title" className="type-heading">
            Tecnologie
          </h2>
        </AnimatedContent>
        <AnimatedContent distance={40} duration={1.1} delay={0.1} className="md:col-span-5">
          <p className="type-lede">Gli strumenti con cui ho costruito i progetti di questa pagina.</p>
        </AnimatedContent>
      </div>

      <div className="relative border-y border-bone/8 py-10 text-bone/80">
        <div aria-hidden="true" className="edge-light absolute inset-x-0 top-0" />
        <LogoLoop
          logos={logos}
          speed={42}
          direction="left"
          logoHeight={34}
          gap={72}
          labels="inline"
          pauseOnHover
          fadeOut
          fadeOutColor="#000000"
          ariaLabel="Tecnologie e strumenti"
        />
      </div>
    </section>
  );
}
