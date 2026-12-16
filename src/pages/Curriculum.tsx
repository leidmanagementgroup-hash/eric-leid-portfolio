import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '@/data/contact';
import { certifications, issuerName } from '@/data/certifications';
import { CV } from '@/data/journey';
import { PROFILE } from '@/data/profile';
import { featuredProjects, projects } from '@/data/projects';

/**
 * Online CV built from the same data as the rest of the site, so it never
 * drifts from the portfolio. Print styles (index.css, .cv) turn it into a clean
 * black-on-white document: "Stampa o salva in PDF" uses the browser dialog.
 */
export default function Curriculum() {
  useEffect(() => {
    document.title = 'Curriculum — Eric Leid';
  }, []);

  const tools = Array.from(new Set(featuredProjects.flatMap(p => p.stack)));
  const others = projects.filter(p => !p.featured);

  return (
    <article className="cv wrap max-w-[920px] pb-[clamp(4rem,8vw,7rem)] pt-[clamp(7rem,12vw,9rem)]">
      <div className="cv-actions mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link to="/#percorso" viewTransition className="link-line inline-flex items-center gap-2 text-sm font-semibold text-bone/80">
          <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M17 10H3M9 4l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Torna al portfolio
        </Link>
        <div className="flex flex-wrap gap-3">
          {CV.href && (
            <a href={CV.href} download className="btn btn-ghost">
              Scarica il PDF
            </a>
          )}
          <button type="button" onClick={() => window.print()} className="btn btn-primary">
            Stampa o salva in PDF
          </button>
        </div>
      </div>

      <header className="cv-block border-b border-bone/12 pb-8">
        <h1 className="type-display text-[clamp(2.8rem,8vw,5.5rem)]">{PROFILE.name}</h1>
        <p className="mt-3 text-[1.15rem] font-semibold text-bone">{PROFILE.role}</p>
        <p className="mt-1 text-ash">
          {PROFILE.age} anni, {PROFILE.city} ({PROFILE.country})
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[0.95rem]">
          <li>
            <a className="link-line text-bone" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </li>
          <li>
            <a className="link-line text-bone" href="https://leidmanagementgroup.it" target="_blank" rel="noopener noreferrer">
              leidmanagementgroup.it
            </a>
          </li>
        </ul>
      </header>

      <CvSection title="Profilo">
        <p className="max-w-[68ch] leading-[1.7] text-bone/85">
          Seguo l’intelligenza artificiale dal {PROFILE.aiSince} e ho imparato da autodidatta a trasformare idee in progetti concreti. Dopo oltre due anni e
          mezzo nella ristorazione sono passato al digitale: oggi costruisco siti, applicazioni e automazioni con strumenti di intelligenza artificiale,
          guidandone lo sviluppo e verificando ogni risultato.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {PROFILE.focus.map(item => (
            <li key={item} className="cv-chip rounded-full border border-bone/15 px-3 py-1 text-[0.85rem] text-bone/85">
              {item}
            </li>
          ))}
        </ul>
      </CvSection>

      <CvSection title="Esperienza">
        <Entry title="Leid Management Group" meta="Fondatore, dal 2026">
          <ul className="mt-2 list-disc space-y-1 pl-5 text-bone/85 marker:text-signal">
            <li>Assistenza operativa e automazioni per attività locali e professionisti, con servizi e prezzi dichiarati.</li>
            <li>Sito aziendale pubblicato, con modulo contatti collegato a Make e Airtable.</li>
            <li>Leid App: app web installabile con account e bozze private, online per il collaudo.</li>
            <li>Leid AI: gestionale commerciale con CRM, priorità del giorno e approvazione umana di ogni invio.</li>
          </ul>
        </Entry>
        <Entry title="Ristorazione" meta={PROFILE.experience.duration}>
          <p className="mt-2 text-bone/85">Lavoro a contatto con i clienti, in squadra e con ritmi serrati.</p>
        </Entry>
      </CvSection>

      <CvSection title="Progetti principali">
        <ul className="grid gap-4">
          {featuredProjects.map(p => (
            <li key={p.slug} className="cv-avoid">
              <p className="font-semibold text-bone">
                <Link to={`/progetti/${p.slug}`} className="link-line">
                  {p.title}
                </Link>
                <span className="font-normal text-ash">, {p.kind.charAt(0).toLowerCase() + p.kind.slice(1)}</span>
                <span className="ml-2 text-[0.85rem] font-normal text-bone/55">{p.status.label}</span>
              </p>
              <p className="mt-0.5 max-w-[72ch] text-[0.95rem] leading-[1.55] text-ash">{p.objective}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[0.95rem] text-ash">Altri lavori: {others.map(p => p.title).join(', ')}.</p>
      </CvSection>

      <CvSection title="Formazione">
        <Entry title={PROFILE.education.title} meta={`${PROFILE.education.school}, ${PROFILE.education.city}`}>
          <p className="mt-2 text-bone/85">Votazione finale {PROFILE.education.grade}.</p>
        </Entry>
      </CvSection>

      <CvSection title="Certificazioni">
        {certifications.length ? (
          <ul className="grid gap-3">
            {certifications.map(cert => (
              <li key={cert.id}>
                <span className="font-semibold text-bone">{cert.title}</span>
                <span className="text-ash">
                  , {issuerName(cert)}, {cert.period}
                </span>
                {cert.credentialUrl && (
                  <a className="link-line ml-2 text-[0.9rem] text-bone" href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                    Verifica
                  </a>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ash">Al momento non ci sono certificazioni da elencare.</p>
        )}
      </CvSection>

      <CvSection title="Strumenti usati nei progetti">
        <p className="max-w-[72ch] leading-[1.7] text-bone/85">{tools.join(', ')}.</p>
        <p className="mt-3 max-w-[72ch] text-[0.9rem] text-ash">
          Gran parte del codice nasce con agenti di programmazione AI (Codex, Claude Code) dentro sessioni che guido io: brief, revisione, test e approvazione.
        </p>
      </CvSection>
    </article>
  );
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-block grid gap-4 border-b border-bone/12 py-8 md:grid-cols-[180px_1fr]">
      <h2 className="text-[0.95rem] font-semibold text-signal">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Entry({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  return (
    <div className="cv-avoid mb-5 last:mb-0">
      <h3 className="text-[1.1rem] font-[700] text-bone">{title}</h3>
      <p className="text-[0.92rem] text-ash">{meta}</p>
      {children}
    </div>
  );
}
