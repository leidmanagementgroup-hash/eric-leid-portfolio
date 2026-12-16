import { lazy, Suspense, type MouseEvent } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import ClickSpark from '@/components/ClickSpark';
import StaggeredMenu, { type StaggeredMenuItem } from '@/components/StaggeredMenu';
import ScrollManager from '@/components/site/ScrollManager';
import ScrollProgress from '@/components/site/ScrollProgress';
import SectionRail, { type RailSection } from '@/components/site/SectionRail';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import { CONTACT } from '@/data/contact';
import Footer from '@/sections/Footer';
import { asset, BASE, toRoute } from '@/lib/asset';

// Case studies carry the Silk shader; load them only when visited.
const CaseStudy = lazy(() => import('@/pages/CaseStudy'));
const Curriculum = lazy(() => import('@/pages/Curriculum'));

const HOME_SECTIONS: RailSection[] = [
  { id: 'profilo', label: 'Chi sono' },
  { id: 'lavori', label: 'Progetti' },
  { id: 'siti', label: 'Siti web' },
  { id: 'archivio', label: 'Tutti i progetti' },
  { id: 'ai-lab', label: 'AI Lab' },
  { id: 'competenze', label: 'Competenze' },
  { id: 'tecnologie', label: 'Tecnologie' },
  { id: 'percorso', label: 'Percorso' },
  { id: 'contatti', label: 'Contatti' }
];

const MENU_ITEMS: StaggeredMenuItem[] = HOME_SECTIONS.map(section => ({
  label: section.label,
  ariaLabel: `Vai a ${section.label}`,
  link: `${BASE}#${section.id}`
}));

const SOCIAL_ITEMS = [
  { label: 'Email', link: `mailto:${CONTACT.email}` },
  { label: 'WhatsApp', link: CONTACT.whatsapp },
  { label: 'Instagram', link: CONTACT.instagram }
];

export default function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Menu links are plain anchors; route them through the SPA so the page never reloads.
  const go = (event: MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(toRoute(to), { viewTransition: pathname !== '/' });
  };

  return (
    <ClickSpark
      sparkColor={['#DC143C', '#FF0033']}
      sparkCount={7}
      sparkRadius={22}
      sparkSize={9}
      sparkWidth={1.5}
      duration={420}
      glow={0.4}
      className="min-h-screen"
    >
      <a
        href="#main"
        data-print-hide
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-crimson px-5 py-3 font-semibold text-bone transition-transform focus:translate-y-0"
      >
        Vai al contenuto
      </a>
      {/* Scrim keeps the fixed logo and menu toggle legible over scrolling content. */}
      <div
        aria-hidden="true"
        data-print-hide
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[clamp(5rem,10vw,7rem)] bg-[linear-gradient(180deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.55)_55%,transparent_100%)]"
      />
      <ScrollProgress />
      <ScrollManager />
      {pathname === '/' && <SectionRail sections={HOME_SECTIONS} />}
      <StaggeredMenu
        isFixed
        position="right"
        colors={['#600010', '#DC143C']}
        accentColor="#FF0033"
        menuButtonColor="#F5F5F5"
        openMenuButtonColor="#F5F5F5"
        items={MENU_ITEMS}
        socialItems={SOCIAL_ITEMS}
        socialsTitle="Contatti diretti"
        displayItemNumbering={false}
        logoUrl={asset('/el-mark.svg')}
        logoAlt="Eric Leid, torna all’inizio"
        logoHref={BASE}
        onLogoClick={event => go(event, BASE)}
        onItemClick={(item, event) => go(event, item.link)}
        openLabel="Menu"
        closeLabel="Chiudi"
      />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-[100svh]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/progetti/:slug" element={<CaseStudy />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </ClickSpark>
  );
}
