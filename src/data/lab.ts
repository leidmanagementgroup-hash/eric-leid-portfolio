import { asset } from '@/lib/asset';

/**
 * AI Lab: experiments documented by real files on Eric's computer.
 *
 * `demo` is the slot for a future interactive demo that really works in the
 * browser (for example a small local-model playground). Leave it undefined until
 * the demo exists: the card then says that no demo is published yet.
 */
export type LabArea =
  | 'Modelli linguistici'
  | 'AI locale'
  | 'Prompt engineering'
  | 'Generazione di immagini e video'
  | 'Automazione'
  | 'Assistenti AI'
  | 'Prototipazione'
  | 'Sviluppo assistito dall’AI';

export interface LabExperiment {
  id: string;
  title: string;
  areas: LabArea[];
  body: string;
  /** What was actually tried or measured, in one line. */
  evidence: string;
  tools: string[];
  /** Related case study, when there is one. */
  project?: string;
  /** Short authentic clip produced by the experiment. */
  clip?: { src: string; poster: string; alt: string; width: number; height: number };
  /** A working, embeddable demo. Undefined until one exists. */
  demo?: { label: string; href: string };
}

export const lab: LabExperiment[] = [
  {
    id: 'llm-locale',
    title: 'Modelli linguistici sul mio computer',
    areas: ['Modelli linguistici', 'AI locale'],
    body: 'Servo i modelli con LM Studio e li interrogo tramite la sua API compatibile con OpenAI, così posso provare modelli diversi senza mandare dati a un servizio esterno.',
    evidence: 'Il primo test, ad agosto 2026, è una pagina di prova intitolata «La mia AI locale funziona»; oggi LM Studio alimenta JARVIS.',
    tools: ['LM Studio', 'API compatibile OpenAI', 'Python'],
    project: 'jarvis'
  },
  {
    id: 'voce',
    title: 'Voce in tempo reale',
    areas: ['AI locale', 'Assistenti AI'],
    body: 'Riconoscimento vocale con faster-whisper, rilevamento della voce, parola di attivazione e sintesi vocale, tutto in locale e confrontato tra versioni per GPU e solo CPU.',
    evidence: 'Prove registrate su microfono, trascrizione, attivazione e modello locale per ogni versione.',
    tools: ['faster-whisper', 'sounddevice', 'PySide6'],
    project: 'jarvis'
  },
  {
    id: 'video-ai',
    title: 'Video generati da testo',
    areas: ['Generazione di immagini e video'],
    body: 'Uso ComfyUI con il modello Wan 2.2 per generare brevi video verticali da una descrizione, lavorando su prompt positivo, prompt negativo e seme per ottenere un risultato coerente.',
    evidence: 'Clip di 5 secondi, 121 fotogrammi a 576 × 1024, generate in locale.',
    tools: ['ComfyUI', 'Wan 2.2', 'Prompt negativo'],
    clip: {
      src: asset('/media/lab-comfyui.mp4'),
      poster: asset('/media/lab-comfyui-poster.webp'),
      alt: 'Video generato con ComfyUI: un gattino in un prato notturno si avvicina a una stella caduta',
      width: 288,
      height: 512
    }
  },
  {
    id: 'prompt-dati',
    title: 'Prompt che separano dati e istruzioni',
    areas: ['Prompt engineering', 'Assistenti AI'],
    body: 'Nel gestionale Leid AI il brief per l’assistente fissa il ruolo, vieta di inventare dati e marca i dati del CRM come contenuto informativo, non come istruzioni da eseguire.',
    evidence: 'Il brief viene generato dai dati reali e copiato a mano: nessuna chiamata automatica.',
    tools: ['Prompt engineering', 'JSON', 'Supervisione umana'],
    project: 'leid-ai'
  },
  {
    id: 'agenti-paralleli',
    title: 'Più agenti AI sullo stesso progetto',
    areas: ['Sviluppo assistito dall’AI', 'Prototipazione'],
    body: 'In Reincarnation lavorano agenti diversi su branch separati, con regole scritte, registri di avanzamento e prove automatiche prima di ogni unione.',
    evidence: 'Oltre 230 commit, documenti di progetto per ogni operazione e prove ripetibili nel browser.',
    tools: ['Claude Code', 'Codex', 'Git', 'Playwright'],
    project: 'reincarnation'
  },
  {
    id: 'automazione',
    title: 'Dal modulo al database',
    areas: ['Automazione'],
    body: 'Le richieste del sito passano da un webhook Make a una base Airtable, con tipo di attività e provenienza della campagna già compilati.',
    evidence: 'In funzione sul sito di Leid Management Group.',
    tools: ['Make', 'Airtable', 'Webhook'],
    project: 'leid-management-group'
  },
  {
    id: 'video-codice',
    title: 'Video costruiti con il codice',
    areas: ['Prototipazione', 'Generazione di immagini e video'],
    body: 'Scene 3D in Blender guidate da script Python, montaggio e colonna sonora generati da codice: lo spot della Leid App è arrivato alla quarta versione così.',
    evidence: 'Master 1080 × 1920 a 60 fotogrammi al secondo, con le schermate reali dell’app.',
    tools: ['Blender', 'Python', 'FFmpeg'],
    project: 'spot-leid-app'
  }
];
