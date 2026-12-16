/**
 * Eric's path, limited to facts documented by real files and projects.
 *
 * Project dates come from the project files themselves (creation and publication
 * dates). Education and work entries come from what Eric stated; where he gave no
 * year, `date` stays empty and the entry shows its period text only. Entries are
 * listed in chronological order: the timeline keeps this order.
 * Certifications live in certifications.ts and appear here automatically.
 */
import { certifications, issuerName } from './certifications';

export type JourneyKind = 'formazione' | 'esperienza' | 'progetto' | 'apprendimento' | 'certificazione';

export interface JourneyEntry {
  id: string;
  /** Human-readable period, e.g. "Settembre 2026". */
  period: string;
  /** ISO date (YYYY or YYYY-MM) for the <time> element; empty when the year is unknown. */
  date?: string;
  kind: JourneyKind;
  title: string;
  body: string;
  /** Skills and tools this step introduced or strengthened. */
  skills: string[];
  /** Optional project slug for a link to its case study. */
  project?: string;
}

export const KIND_LABEL: Record<JourneyKind, string> = {
  formazione: 'Formazione',
  esperienza: 'Esperienza professionale',
  progetto: 'Progetto',
  apprendimento: 'Apprendimento autonomo',
  certificazione: 'Certificazione'
};

export const journey: JourneyEntry[] = [
  {
    id: 'ai-2019',
    period: 'Dal 2019',
    date: '2019',
    kind: 'apprendimento',
    title: 'L’interesse per l’intelligenza artificiale',
    body: 'Comincio a seguire l’intelligenza artificiale da autodidatta: modelli, strumenti e nuove possibilità, molto prima di usarla per lavoro.',
    skills: ['Autoformazione', 'Intelligenza artificiale']
  },
  {
    id: 'ial',
    period: 'Percorso quadriennale',
    kind: 'formazione',
    title: 'Diploma professionale nel settore alberghiero',
    body: 'Percorso quadriennale IeFP presso IAL Friuli Venezia Giulia, a Trieste. Diploma professionale con votazione finale di 89/100.',
    skills: ['Servizio al cliente', 'Lavoro in squadra', 'Organizzazione']
  },
  {
    id: 'ristorazione',
    period: 'Oltre due anni e mezzo',
    kind: 'esperienza',
    title: 'Lavoro nella ristorazione',
    body: 'Più di due anni e mezzo nel settore della ristorazione: ritmi serrati, clienti da seguire con cura e problemi da risolvere sul momento.',
    skills: ['Gestione operativa', 'Relazione con i clienti', 'Problem solving']
  },
  {
    id: 'transizione',
    period: '2026',
    date: '2026',
    kind: 'esperienza',
    title: 'La transizione al digitale',
    body: 'Porto nel digitale quello che ho imparato con i clienti e lo trasformo in un lavoro: sviluppo assistito dall’AI, automazioni e marketing.',
    skills: ['Sviluppo assistito dall’AI', 'Automazione', 'Marketing digitale']
  },
  {
    id: 'ai-agents',
    period: 'Agosto 2026',
    date: '2026-08',
    kind: 'apprendimento',
    title: 'I primi siti con gli agenti AI',
    body: 'Costruisco i primi siti lavorando con un agente AI in VS Code: il Portfolio VA, una presentazione da assistente virtuale che diventerà Leid Management Group.',
    skills: ['HTML', 'CSS', 'Agenti AI'],
    project: 'portfolio-va'
  },
  {
    id: 'lmg',
    period: 'Agosto – settembre 2026',
    date: '2026-09',
    kind: 'esperienza',
    title: 'Nasce Leid Management Group',
    body: 'Avvio la mia attività di assistenza operativa e automazioni. Il sito va online a settembre, con il modulo contatti collegato a Make e Airtable.',
    skills: ['Make', 'Airtable', 'GSAP', 'GitHub Pages'],
    project: 'leid-management-group'
  },
  {
    id: 'jarvis',
    period: 'Settembre 2026',
    date: '2026-09',
    kind: 'progetto',
    title: 'JARVIS, l’assistente vocale in locale',
    body: 'Porto trascrizione vocale e modello linguistico sul mio computer, con un’interfaccia HUD in PySide6 e varianti per GPU e CPU.',
    skills: ['Python', 'faster-whisper', 'LM Studio', 'PySide6'],
    project: 'jarvis'
  },
  {
    id: 'leid-ai',
    period: 'Settembre 2026',
    date: '2026-09',
    kind: 'progetto',
    title: 'Leid AI, il gestionale commerciale',
    body: 'Trasformo la ricerca clienti in un processo con regole scritte e un gestionale locale: CRM, bozze da approvare, task e priorità del giorno.',
    skills: ['Node.js', 'SQLite', 'CRM', 'Automazione'],
    project: 'leid-ai'
  },
  {
    id: 'leid-app',
    period: 'Ottobre 2026',
    date: '2026-10',
    kind: 'progetto',
    title: 'Leid App online per il collaudo',
    body: 'Pubblico un’app installabile per i clienti, con account, bozze private e strumenti di marketing gratuiti, e il suo spot in 3D.',
    skills: ['React Native', 'Expo', 'Supabase', 'Blender'],
    project: 'leid-app'
  },
  {
    id: 'reincarnation',
    period: 'Novembre 2026',
    date: '2026-11',
    kind: 'progetto',
    title: 'Reincarnation',
    body: 'Avvio un gioco di ruolo fantasy per browser e coordino più agenti AI su branch separati: 44 stirpi, un mondo che vive, simulazione a più livelli.',
    skills: ['JavaScript', 'Canvas', 'Game design', 'Agenti AI'],
    project: 'reincarnation'
  },
  {
    id: 'cuore',
    period: 'Novembre – dicembre 2026',
    date: '2026-11',
    kind: 'progetto',
    title: 'Il Cuore dell’Italia',
    body: 'Realizzo il sito di un canto corale: un bosco animato, lettore audio, testo e contenuti aggiornabili da un solo file.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Direzione artistica'],
    project: 'il-cuore-dell-italia'
  },
  {
    id: 'portfolio',
    period: 'Dicembre 2026',
    date: '2026-12',
    kind: 'progetto',
    title: 'Questo portfolio',
    body: 'Raccolgo i progetti in un sito costruito con React e TypeScript, con animazioni WebGL e un’identità visiva su misura.',
    skills: ['React', 'TypeScript', 'WebGL', 'Tailwind CSS'],
    project: 'crimson-black'
  }
];

/**
 * The timeline as shown: hand-ordered entries, then earned certifications by date.
 * Certifications are added to certifications.ts only; they appear here by themselves.
 */
export const timeline: JourneyEntry[] = [
  ...journey,
  ...[...certifications]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(cert => ({
      id: `cert-${cert.id}`,
      period: cert.period,
      date: cert.date,
      kind: 'certificazione' as const,
      title: cert.title,
      body: `Certificazione rilasciata da ${issuerName(cert)}.`,
      skills: cert.skills
    }))
];

/**
 * Curriculum PDF. Set `href` to the file in public/ (for example
 * '/cv/eric-leid-curriculum.pdf') when it is ready: the download button
 * replaces the request-by-email fallback automatically.
 */
export const CV: { href: string | null; updated?: string } = { href: null };
