import { Link } from 'react-router-dom';
import Monogram from '@/components/site/Monogram';
import TextPressure from '@/components/TextPressure';
import { CONTACT } from '@/data/contact';
import { useVisualTier } from '@/lib/perf';

const YEAR = new Date().getFullYear();

export default function Footer() {
  const tier = useVisualTier();

  return (
    <footer className="relative overflow-hidden border-t border-bone/8 pt-[clamp(3rem,6vw,5rem)] text-sm text-ash">
      {/* Signature: Archivo's width and weight axes swell under the pointer. Decorative, the name is in the row below. */}
      <div className="wrap" aria-hidden="true">
        <div className="h-[clamp(4.5rem,20vw,18.5rem)] select-none">
          {tier === 'static' ? (
            <p className="text-center text-[20vw] font-[800] leading-none text-bone/10 [font-stretch:125%] min-[1440px]:text-[288px]">
              ERIC LEID
            </p>
          ) : (
            <TextPressure
              as="p"
              decorative
              text="ERIC LEID"
              fontFamily="'Archivo Variable', sans-serif"
              fontUrl=""
              width
              weight
              italic={false}
              flex
              radius={0.45}
              smoothing={0.45}
              clickRipple={false}
              textColor="#1d1d1d"
              pressureColor="#FF0033"
              minFontSize={48}
            />
          )}
        </div>
      </div>

      <div className="wrap flex flex-col gap-6 border-t border-bone/8 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Monogram className="size-6 text-crimson" />
          <span>© {YEAR} Eric Leid</span>
        </div>
        <nav aria-label="Link nel piè di pagina">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link className="link-line" to="/curriculum" viewTransition>
                Curriculum
              </Link>
            </li>
            <li>
              <a className="link-line" href={`mailto:${CONTACT.email}`}>
                Email
              </a>
            </li>
            <li>
              <a className="link-line" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <a className="link-line" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
