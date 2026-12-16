import { asset } from '@/lib/asset';

export type ProjectVisualKind = 'flow' | 'voice' | 'evolution';

/** Filters of the project index. A project can belong to more than one. */
export type ProjectCategory = 'websites' | 'applications' | 'ai' | 'automation' | 'games' | 'creative';

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  websites: 'Siti web',
  applications: 'Applicazioni',
  ai: 'Intelligenza artificiale',
  automation: 'Automazione aziendale',
  games: 'Videogiochi',
  creative: 'Progetti creativi'
};

/**
 * Real captures of the project. Every file in public/media was recorded from the
 * project itself (screenshots and screen recordings), never generated or mocked.
 * Captures of internal tools use fictitious demo data, and the caption says so.
 */
export interface ProjectMedia {
  type: 'image' | 'video';
  src: string;
  /** Still frame shown before a video plays. */
  poster?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Phone-sized or portrait capture, laid out in the narrow column. */
  mobile?: boolean;
}

/**
 * operativa: works today and was verified in the code or in the running project.
 * sviluppo: partly built, or built but not yet released.
 * progettata: designed or documented only, no working code yet.
 */
export type FeatureState = 'operativa' | 'sviluppo' | 'progettata';

export const FEATURE_STATE_LABEL: Record<FeatureState, string> = {
  operativa: 'Operativa',
  sviluppo: 'In sviluppo',
  progettata: 'Progettata'
};

/** Where a website stands, for the web collection. */
export type SiteState = 'pubblicato' | 'collaudo' | 'prototipo' | 'sviluppo';

export const SITE_STATE_LABEL: Record<SiteState, string> = {
  pubblicato: 'Pubblicato',
  collaudo: 'Online per il collaudo',
  prototipo: 'Prototipo dimostrativo',
  sviluppo: 'In sviluppo'
};

export interface Project {
  slug: string;
  title: string;
  /** What the project is, in a few words. */
  kind: string;
  year: string;
  categories: ProjectCategory[];
  /** One-paragraph pitch used on cards and as the case-study lede. */
  summary: string;
  /** The problem the project sets out to solve. */
  objective: string;
  /** What Eric personally did on the project. */
  role: string;
  status: { label: string; detail: string };
  /** Only for websites: shown in the web collection. */
  site?: SiteState;
  sections: { heading: string; body: string }[];
  /** Features checked in the code or in the running project, each with its real state. */
  features: { label: string; state: FeatureState }[];
  /** Eric's own contribution kept apart from what AI tools did. */
  credits: { me: string; ai?: string };
  stack: string[];
  link?: { label: string; href: string };
  visual: ProjectVisualKind;
  /** Authentic screenshots and recordings; empty when none exist yet. */
  media: ProjectMedia[];
  /** Shown in the stacked "Progetti in evidenza" list on the home page. */
  featured?: boolean;
  /** Extra interactive block rendered in the case study. */
  interactive?: 'automation-map';
}

const AGENTS_CODEX =
  'Il codice è stato scritto in gran parte con agenti di programmazione AI (Codex), dentro sessioni che guidavo io: brief, revisione dei risultati, test e approvazione di ogni rilascio.';

const entries: Project[] = [
  {
    slug: 'leid-management-group',
    title: 'Leid Management Group',
    kind: 'Sito aziendale, brand e automazioni',
    year: '2026',
    categories: ['websites', 'automation'],
    featured: true,
    site: 'pubblicato',
    visual: 'flow',
    summary:
      'Il sito della mia attività di assistenza operativa: servizi con prezzi chiari, contatto diretto su WhatsApp e un modulo che porta ogni richiesta dentro un flusso di lavoro automatizzato.',
    objective:
      'Far capire in pochi secondi cosa offro, per chi e a quale prezzo, e non perdere nessuna richiesta di contatto.',
    role: 'Ho definito identità, servizi e prezzi, scritto i testi, curato il sito e collegato il modulo contatti a Make e Airtable.',
    status: { label: 'Online', detail: 'Pubblicato su leidmanagementgroup.it tramite GitHub Pages da settembre 2026.' },
    sections: [
      {
        heading: 'Il punto di partenza',
        body: 'Attività locali, professionisti e agenzie immobiliari perdono ore tra email, richieste e appuntamenti. Il sito doveva far capire in pochi secondi cosa faccio, per chi e quanto costa.'
      },
      {
        heading: 'Identità e servizi',
        body: 'Un marchio sobrio in bordeaux e crema, tipografia editoriale e servizi presentati per bisogno: clienti e organizzazione, testi e contenuti, social e contatti. Servizi singoli e abbonamenti hanno il prezzo scritto, senza preventivi nascosti.'
      },
      {
        heading: 'Strategia commerciale',
        body: 'La sezione degli esempi mostra come lavorerei per saloni, ristoranti, professionisti e agenzie immobiliari, dichiarando in chiaro che si tratta di esempi dimostrativi e non di clienti. FAQ e metodo di lavoro rispondono ai dubbi prima del contatto.'
      },
      {
        heading: 'Dal modulo al CRM',
        body: 'Il modulo raccoglie tipo di attività, servizio richiesto e provenienza del contatto, compresi i parametri UTM delle campagne. Le richieste passano da un webhook Make e arrivano in una base Airtable, pronte per il primo contatto e il follow-up.'
      }
    ],
    features: [
      { label: 'Servizi singoli e abbonamenti con prezzo dichiarato', state: 'operativa' },
      { label: 'Contatto diretto su WhatsApp ed email', state: 'operativa' },
      { label: 'Modulo contatti collegato a Make e Airtable', state: 'operativa' },
      { label: 'Tracciamento della provenienza dei contatti (UTM)', state: 'operativa' },
      { label: 'Anteprime social con Open Graph', state: 'operativa' },
      { label: 'Sezione con la Leid App integrata nel sito', state: 'sviluppo' }
    ],
    credits: {
      me: 'Posizionamento, servizi e prezzi, testi, direzione visiva, configurazione di Make, Airtable, dominio e GitHub Pages.',
      ai: AGENTS_CODEX
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Make', 'Airtable', 'GitHub Pages'],
    link: { label: 'Visita leidmanagementgroup.it', href: 'https://leidmanagementgroup.it' },
    media: [
      { type: 'image', src: '/media/lmg-desktop.webp', alt: 'La prima schermata del sito Leid Management Group su desktop', caption: 'Screenshot del sito, versione desktop.', width: 1280, height: 800 },
      { type: 'video', src: '/media/lmg-scroll.mp4', poster: '/media/lmg-scroll-poster.webp', alt: 'Registrazione dello schermo mentre si scorre il sito Leid Management Group', caption: 'Registrazione dello schermo: servizi e processo di gestione dei lead.', width: 1280, height: 800 },
      { type: 'image', src: '/media/lmg-services.webp', alt: 'La sezione dei servizi, divisa in clienti e organizzazione, testi e contenuti, social e contatti', caption: 'Servizi presentati per bisogno.', width: 1280, height: 800 },
      { type: 'image', src: '/media/lmg-workflow.webp', alt: 'Il processo in quattro passaggi: nuovo lead, primo contatto, follow-up, appuntamento', caption: 'Il percorso di ogni richiesta, spiegato sul sito.', width: 1280, height: 800 },
      { type: 'image', src: '/media/lmg-pricing.webp', alt: 'Tabella dei servizi singoli con prezzi da 49, 79 e 99 euro', caption: 'Prezzi dichiarati per ogni servizio.', width: 1280, height: 800 },
      { type: 'image', src: '/media/lmg-esempi.webp', alt: 'Esempi dimostrativi per saloni, ristoranti e professionisti, segnati come demo', caption: 'Esempi dichiarati come dimostrativi.', width: 1280, height: 800 },
      { type: 'image', src: '/media/lmg-contact.webp', alt: 'Il modulo contatti con nome, azienda, tipo di attività, servizio e messaggio', caption: 'Il modulo collegato a Make e Airtable.', width: 1280, height: 800 },
      { type: 'image', src: '/media/lmg-mobile.webp', alt: 'Il sito Leid Management Group su smartphone', caption: 'Screenshot su smartphone.', width: 480, height: 1038, mobile: true }
    ]
  },
  {
    slug: 'leid-app',
    title: 'Leid App',
    kind: 'App web installabile per il marketing',
    year: '2026',
    categories: ['applications', 'websites', 'automation'],
    featured: true,
    site: 'collaudo',
    visual: 'flow',
    summary:
      'Un’app gratuita per i clienti di Leid Management Group: bio social, caption, idee di contenuto e un piano di sette giorni, con bozze private salvate nel proprio account.',
    objective:
      'Dare alle piccole attività un punto di partenza concreto per il marketing, senza costi di utilizzo e senza promettere risultati automatici.',
    role: 'Ho definito il prodotto, gli strumenti e i testi, guidato lo sviluppo, configurato Supabase, Cloudflare Pages e il dominio, e autorizzato ogni pubblicazione.',
    status: {
      label: 'Online per il collaudo',
      detail: 'Pubblicata su app.leidmanagementgroup.it da ottobre 2026; restano da collaudare sul telefono installazione e uso offline.'
    },
    sections: [
      {
        heading: 'Un prodotto a parte',
        body: 'Non è una pagina del sito: è un’applicazione con account, dati propri e un percorso in quattro schermate (Home, Strumenti, Analisi, Profilo). Nasce da una base React Native ed Expo, quindi lo stesso codice può arrivare su web, iOS e Android.'
      },
      {
        heading: 'Gli strumenti',
        body: 'Bio social, caption, cinque idee di contenuto e un piano di sette giorni partono dai dati dell’attività. Oggi usano modelli predefiniti, dichiarati come tali nell’interfaccia: nessuna chiamata a servizi AI e nessun costo di utilizzo.'
      },
      {
        heading: 'Analisi guidata',
        body: 'La sezione Analisi permette di scegliere lo screenshot di un profilo social e di rivederlo con una lista di controllo. L’immagine resta sul dispositivo e non viene analizzata automaticamente: i suggerimenti sono regole generali.'
      },
      {
        heading: 'Account e sicurezza',
        body: 'Registrazione con conferma email e password di almeno 12 caratteri, recupero dell’account, bozze private protette da regole RLS in Supabase e cancellazione dell’account tramite una funzione server che verifica la sessione. Le chiavi amministrative non arrivano mai al browser.'
      }
    ],
    features: [
      { label: 'Bio, caption, idee e piano di 7 giorni da modelli predefiniti', state: 'operativa' },
      { label: 'Editor, copia e salvataggio delle bozze nel proprio account', state: 'operativa' },
      { label: 'Account con conferma email, recupero e cancellazione', state: 'operativa' },
      { label: 'App installabile (PWA) con manifest e service worker', state: 'operativa' },
      { label: 'Layout verificato da 320 a 1280 pixel', state: 'operativa' },
      { label: 'Installazione e uso offline su iPhone e Android', state: 'sviluppo' },
      { label: 'Generazione dei testi con un modello AI', state: 'progettata' },
      { label: 'Pubblicazione negli store iOS e Android', state: 'progettata' }
    ],
    credits: {
      me: 'Idea e definizione del prodotto, testi dell’interfaccia, scelte di sicurezza e privacy, configurazione dei servizi e collaudo.',
      ai: AGENTS_CODEX
    },
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'Cloudflare Pages', 'PWA'],
    link: { label: 'Apri la Leid App', href: 'https://app.leidmanagementgroup.it' },
    media: [
      { type: 'image', src: '/media/leid-app-desktop.webp', alt: 'La Home della Leid App pubblicata, vista da computer', caption: 'Screenshot della versione pubblicata.', width: 1280, height: 702 },
      { type: 'video', src: '/media/leid-app-promo.mp4', poster: '/media/leid-app-promo-poster.webp', alt: 'Spot verticale della Leid App con il telefono in 3D e le schermate reali', caption: 'Spot verticale con le schermate reali dell’app.', width: 540, height: 960, mobile: true },
      { type: 'image', src: '/media/leid-app-home.webp', alt: 'Home della Leid App su smartphone', caption: 'Home, build locale.', width: 480, height: 1038, mobile: true },
      { type: 'image', src: '/media/leid-app-tools.webp', alt: 'Scelta dello strumento: bio social, caption, idee contenuti, piano di 7 giorni', caption: 'I quattro strumenti gratuiti.', width: 480, height: 1038, mobile: true },
      { type: 'image', src: '/media/leid-app-form.webp', alt: 'Modulo compilato con i dati di un’attività di esempio', caption: 'Campi compilati con dati di esempio.', width: 480, height: 1038, mobile: true },
      { type: 'image', src: '/media/leid-app-draft.webp', alt: 'Bozza di caption generata da un modello predefinito, con l’avviso che non è generata da AI', caption: 'La bozza, con l’avviso “non generata da AI”.', width: 480, height: 1038, mobile: true },
      { type: 'image', src: '/media/leid-app-analysis.webp', alt: 'Sezione Analisi con la revisione guidata di uno screenshot social', caption: 'Analisi guidata, senza AI.', width: 480, height: 1038, mobile: true },
      { type: 'image', src: '/media/leid-app-profile.webp', alt: 'Registrazione dell’account con nome, email e password', caption: 'Area clienti e registrazione.', width: 480, height: 1038, mobile: true }
    ]
  },
  {
    slug: 'leid-ai',
    title: 'Leid AI',
    kind: 'Gestionale commerciale e automazione',
    year: '2026',
    categories: ['automation', 'ai', 'applications'],
    featured: true,
    visual: 'flow',
    interactive: 'automation-map',
    summary:
      'Il centro operativo di Leid Management Group: ricerca di nuovi contatti, CRM, bozze di email e follow-up, task e agenda. Ogni invio resta una decisione umana.',
    objective:
      'Organizzare la ricerca clienti e i follow-up in un sistema unico, con priorità chiare ogni giorno e senza invii automatici non approvati.',
    role: 'Ho progettato il processo commerciale, le regole di priorità e di approvazione, i campi del CRM e il confine con l’AI.',
    status: { label: 'Operativo in locale', detail: 'Versione 1 sul mio computer, con 32 test automatici; il collegamento a un modello AI è previsto in una fase successiva.' },
    sections: [
      {
        heading: 'Il processo',
        body: 'Ogni sessione segue le stesse regole: prima si controllano risposte e prossime azioni, poi si cercano al massimo dieci nuove attività da fonti pubbliche, se ne scelgono tre e si preparano le bozze. Fatti e ipotesi restano separati, e nulla parte senza approvazione per singola azienda e singolo canale.'
      },
      {
        heading: 'Il gestionale',
        body: 'Un’applicazione locale in Node.js e SQLite, senza dipendenze esterne: dashboard con la prossima azione, pipeline a dieci stati, schede dei clienti, task e agenda. Le priorità vengono da regole esplicite: prima i follow-up scaduti, poi le conversazioni aperte, gli appuntamenti del giorno e i task urgenti.'
      },
      {
        heading: 'L’AI con supervisione',
        body: 'L’assistente prepara un brief con i dati del CRM, marcati come contenuto informativo e non come istruzioni, da rivedere in un assistente esterno. Il servizio AI interno è un confine già definito ma spento: potrà suggerire un’azione, mai eseguirla.'
      },
      {
        heading: 'Dati e privacy',
        body: 'I dati restano sul computer e si esportano in backup JSON. Le schermate qui sotto usano attività fittizie create apposta: i contatti reali non escono dal gestionale.'
      }
    ],
    features: [
      { label: 'Ricerca guidata di nuove attività da fonti pubbliche', state: 'operativa' },
      { label: 'CRM con pipeline a dieci stati e controllo duplicati', state: 'operativa' },
      { label: 'Bozze di email, messaggi e follow-up da approvare', state: 'operativa' },
      { label: 'Priorità del giorno calcolate da regole', state: 'operativa' },
      { label: 'Task, agenda e schede dei clienti', state: 'operativa' },
      { label: 'Brief per un assistente AI esterno', state: 'operativa' },
      { label: 'Raccolta dei contatti dal sito con Make e Airtable', state: 'operativa' },
      { label: 'Assistente AI collegato al gestionale', state: 'progettata' },
      { label: 'Sincronizzazione con Gmail, WhatsApp e calendario', state: 'progettata' },
      { label: 'Invio automatico dei messaggi', state: 'progettata' }
    ],
    credits: {
      me: 'Processo commerciale, regole di priorità e di approvazione, modello dei dati, revisione e approvazione delle bozze.',
      ai: `${AGENTS_CODEX} Gli agenti mi aiutano anche nelle sessioni di ricerca clienti, sempre con la mia approvazione.`
    },
    stack: ['Node.js', 'SQLite', 'JavaScript', 'HTML', 'CSS', 'Make', 'Airtable'],
    media: [
      { type: 'image', src: '/media/leid-ai-dashboard.webp', alt: 'Dashboard con prossima azione, indicatori, registro di oggi e pipeline, popolata con attività fittizie', caption: 'Dashboard con dati dimostrativi.', width: 1280, height: 800 },
      { type: 'image', src: '/media/leid-ai-leads.webp', alt: 'Elenco Lead e CRM con stati, priorità e prossima azione di attività fittizie', caption: 'CRM con attività fittizie.', width: 1280, height: 800 },
      { type: 'image', src: '/media/leid-ai-tasks.webp', alt: 'Task e agenda con due attività aperte', caption: 'Task e agenda.', width: 1280, height: 800 },
      { type: 'image', src: '/media/leid-ai-ai.webp', alt: 'Pagina AI Assistant con il brief da copiare e l’accesso AI non configurato', caption: 'Il brief per l’AI esterna; l’AI interna non è ancora collegata.', width: 1280, height: 800 }
    ]
  },
  {
    slug: 'reincarnation',
    title: 'Reincarnation',
    kind: 'Gioco di ruolo fantasy per browser',
    year: '2026',
    categories: ['games', 'creative', 'ai'],
    featured: true,
    visual: 'evolution',
    summary:
      'Cronache di Lùmora: un gioco di ruolo in cui rinasci in una creatura, e il modo in cui vivi decide cosa diventerai. Un mondo che continua a vivere anche quando non lo guardi.',
    objective: 'Un gioco di ruolo fantasy giocabile nel browser, senza installazioni, in cui ogni scelta cambia la forma del personaggio.',
    role: 'Ho ideato mondo, stirpi e meccaniche, scritto i testi, definito la direzione artistica e coordinato il lavoro degli agenti AI su branch separati.',
    status: { label: 'In sviluppo', detail: 'Anteprima giocabile; remake grafico e simulazione economica ancora in lavorazione.' },
    sections: [
      {
        heading: 'Il concept',
        body: 'Il giocatore rinasce in una delle 44 stirpi e si evolve in base a come vive: combattimento, mestieri, esplorazione e rapporti sociali orientano le trasformazioni, invece di una scelta da menu. Le forme disegnate sono 220.'
      },
      {
        heading: 'Un mondo che vive',
        body: 'Con Living World 2.0 i residenti hanno una vita propria e il mondo ricorda e reagisce. Una simulazione a più livelli di dettaglio aggiorna con precisione le zone vicine e in modo più leggero quelle lontane, per restare fluida.'
      },
      {
        heading: 'Generazione ed economia',
        body: 'Il terreno del remake viene generato in background nei Web Worker, senza bloccare la pagina. L’economia viva, con produzione e commercio settimanali per ogni luogo, è un modulo progettato e coperto da 21 prove, non ancora collegato al gioco.'
      },
      {
        heading: 'Come lo sviluppo',
        body: 'Il gioco ha 85 moduli JavaScript compilati in un unico file HTML. Lo sviluppo con agenti AI segue regole scritte: un branch per ogni operazione, registri di avanzamento, prove automatiche e nessuna unione al ramo principale senza il mio consenso.'
      }
    ],
    features: [
      { label: '44 stirpi e 220 forme evolutive', state: 'operativa' },
      { label: 'Campagna, grimorio delle stirpi ed evoluzioni', state: 'operativa' },
      { label: 'Living World 2.0: residenti e mondo che reagisce', state: 'operativa' },
      { label: 'Simulazione del mondo a più livelli di dettaglio', state: 'operativa' },
      { label: 'Controlli completi da tastiera e mouse', state: 'operativa' },
      { label: 'Remake grafico in stile anime', state: 'sviluppo' },
      { label: 'Terreno generato nei Web Worker', state: 'sviluppo' },
      { label: 'Economia viva collegata al motore di gioco', state: 'progettata' }
    ],
    credits: {
      me: 'Visione, game design, testi, direzione artistica, priorità e approvazione di ogni unione al ramo principale.',
      ai: 'Il codice è scritto da agenti AI (Claude Code e Codex) che lavorano in parallelo su branch separati, seguendo i documenti di progetto e le prove automatiche che ho richiesto.'
    },
    stack: ['JavaScript', 'HTML', 'Canvas', 'Web Worker', 'Python', 'Node.js'],
    media: [
      { type: 'image', src: '/media/reincarnation-title.webp', alt: 'La schermata iniziale di Reincarnation, con un cervo luminoso e il borgo sullo sfondo', caption: 'Screenshot della schermata iniziale.', width: 1280, height: 800 },
      { type: 'video', src: '/media/reincarnation-demo.mp4', poster: '/media/reincarnation-demo-poster.webp', alt: 'Registrazione di gioco: la reincarnazione iniziale e i primi passi nel Borgo di Vela', caption: 'Registrazione dello schermo: il risveglio e i primi passi nel Borgo di Vela.', width: 1280, height: 800 },
      { type: 'image', src: '/media/reincarnation-village.webp', alt: 'Il Borgo di Vela in pixel art, con case, mercato e fiume', caption: 'Screenshot di gioco: il Borgo di Vela.', width: 1280, height: 800 }
    ]
  },
  {
    slug: 'jarvis',
    title: 'JARVIS',
    kind: 'Assistente vocale con AI locale',
    year: '2026',
    categories: ['ai', 'applications'],
    featured: true,
    visual: 'voice',
    summary:
      'Un assistente vocale che ascolta, trascrive e risponde senza mandare la voce a un servizio cloud: riconoscimento vocale, modello linguistico e interfaccia girano sul mio computer.',
    objective: 'Un assistente vocale privato e reattivo, che funzioni anche offline e sia modificabile a ogni livello.',
    role: 'Ho definito architettura e regole di sicurezza, scelto e configurato i modelli, disegnato l’interfaccia e collaudato le versioni.',
    status: { label: 'Prototipo', detail: 'Il nucleo vocale funziona in locale; strumenti e automazioni del PC sono progettati, non ancora attivi.' },
    sections: [
      {
        heading: 'L’idea',
        body: 'Volevo un assistente personale reattivo e privato, che funzionasse anche offline e che potessi modificare a ogni livello, dal riconoscimento vocale all’aspetto dell’interfaccia.'
      },
      {
        heading: 'Come funziona',
        body: 'Il microfono registra in memoria, un rilevatore di voce separa i segmenti, faster-whisper trascrive in locale e una parola di attivazione decide se la frase è rivolta a JARVIS. Il testo passa a un modello servito da LM Studio e la risposta arriva in streaming, sia scritta sia letta ad alta voce.'
      },
      {
        heading: 'L’interfaccia',
        body: 'Una HUD in PySide6 mostra lo stato dell’assistente, accetta anche input scritto, accende e spegne il microfono e ha un pulsante STOP che interrompe subito la risposta in corso.'
      },
      {
        heading: 'Sicurezza prima degli strumenti',
        body: 'Prima di dare a JARVIS il controllo del computer ho scritto le regole: azioni sicure, azioni da confermare e azioni critiche. I moduli per file, browser e automazioni entrano nel codice solo quando possono essere verificati.'
      }
    ],
    features: [
      { label: 'Trascrizione vocale locale con faster-whisper', state: 'operativa' },
      { label: 'Parola di attivazione e follow-up', state: 'operativa' },
      { label: 'Risposte in streaming da LM Studio', state: 'operativa' },
      { label: 'Sintesi vocale delle risposte', state: 'operativa' },
      { label: 'HUD con input testo, microfono e STOP', state: 'operativa' },
      { label: 'Registro delle sessioni in SQLite', state: 'operativa' },
      { label: 'Varianti per GPU e solo CPU', state: 'operativa' },
      { label: 'Permessi per azioni sicure, da confermare e critiche', state: 'progettata' },
      { label: 'Controllo di file, browser e programmi', state: 'progettata' },
      { label: 'Memoria a lungo termine', state: 'progettata' }
    ],
    credits: {
      me: 'Architettura, scelta dei modelli, regole di sicurezza, interfaccia e collaudo vocale.',
      ai: 'Il codice Python è stato scritto con assistenti AI (ChatGPT e Codex), verificando ogni versione con prove su microfono, trascrizione e modello locale.'
    },
    stack: ['Python', 'faster-whisper', 'LM Studio', 'PySide6', 'SQLite', 'sounddevice'],
    media: []
  },
  {
    slug: 'il-cuore-dell-italia',
    title: 'Il Cuore dell’Italia',
    kind: 'Sito multimediale per un’opera musicale',
    year: '2026',
    categories: ['websites', 'creative'],
    site: 'sviluppo',
    visual: 'flow',
    summary:
      'Il sito del canto “Il Cuore dell’Italia, un canto per la Creazione”: un bosco animato che si apre verso la luce, con video, lettore audio, testo completo e le voci del coro.',
    objective: 'Dare al canto una casa online che si legga come un manoscritto nel bosco, semplice da aggiornare anche senza competenze tecniche.',
    role: 'Ho curato direzione artistica, struttura dei contenuti e sviluppo del sito, e preparato un sistema per aggiornare tutto da un solo file.',
    status: { label: 'In sviluppo', detail: 'Il sito è pronto; registrazione audio, video ufficiale e nomi del coro sono ancora da pubblicare.' },
    sections: [
      {
        heading: 'La direzione artistica',
        body: 'Il percorso di colore porta dal bosco in ombra alla radura avorio e al prato, come chi esce dal bosco verso la luce. Cinzel richiama le capitali incise della copertina, EB Garamond dà al testo il passo di un libro.'
      },
      {
        heading: 'Contenuti narrativi e multimediali',
        body: 'Pagina iniziale con raggi di sole, particelle di luce e foglie che cadono; poi video ufficiale, lettore MP3, testo completo del canto, visione, compositore e coristi, e un approfondimento in una finestra dedicata.'
      },
      {
        heading: 'Pensato per chi lo aggiorna',
        body: 'Tutti i contenuti vivono in un solo file. Se un campo è vuoto il sito mostra un messaggio “in arrivo”; se un file audio o video manca, mostra un avviso discreto invece di rompersi.'
      }
    ],
    features: [
      { label: 'Pagina iniziale animata nel bosco', state: 'operativa' },
      { label: 'Lettore audio con barra di avanzamento', state: 'operativa' },
      { label: 'Testo completo e sezione Visione', state: 'operativa' },
      { label: 'Contenuti aggiornabili da un solo file', state: 'operativa' },
      { label: 'Gestione di contenuti mancanti ed errori di caricamento', state: 'operativa' },
      { label: 'Registrazione audio e video ufficiale', state: 'sviluppo' }
    ],
    credits: {
      me: 'Lettura del progetto, direzione artistica, struttura dei contenuti, sviluppo e verifiche nel browser.'
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas', 'GitHub'],
    media: [
      { type: 'image', src: '/media/cuore-hero.webp', alt: 'Pagina iniziale con una betulla in un bosco luminoso e il titolo Il Cuore dell’Italia', caption: 'Screenshot della pagina iniziale.', width: 1280, height: 800 },
      { type: 'video', src: '/media/cuore-hero.mp4', poster: '/media/cuore-hero-poster.webp', alt: 'Registrazione della pagina iniziale con luce, particelle e foglie animate', caption: 'Registrazione dello schermo della pagina iniziale.', width: 960, height: 600 },
      { type: 'image', src: '/media/cuore-ascolta.webp', alt: 'Sezione di ascolto con la copertina e il lettore audio', caption: 'Lettore audio con la copertina originale.', width: 1280, height: 800 },
      { type: 'image', src: '/media/cuore-testo.webp', alt: 'Il testo del canto su fondo avorio con decorazioni dorate', caption: 'Il testo del canto.', width: 1280, height: 800 },
      { type: 'image', src: '/media/cuore-visione.webp', alt: 'La sezione Visione su fondo verde bosco', caption: 'La sezione Visione.', width: 1280, height: 800 },
      { type: 'image', src: '/media/cuore-mobile.webp', alt: 'La pagina iniziale su smartphone', caption: 'Screenshot su smartphone.', width: 480, height: 1038, mobile: true }
    ]
  },
  {
    slug: 'crimson-black',
    title: 'Crimson Black',
    kind: 'Questo portfolio',
    year: '2026',
    categories: ['websites', 'creative'],
    site: 'sviluppo',
    visual: 'evolution',
    summary:
      'Il portfolio che stai guardando: un’identità nero e cremisi con un laser rosso, animazioni con uno scopo e progetti documentati senza numeri inventati.',
    objective: 'Raccontare i miei progetti con prove reali e un’identità riconoscibile, restando veloce, accessibile e leggibile anche senza animazioni.',
    role: 'Ho definito identità, regole e contenuti, scelto i componenti e verificato ogni sezione su desktop, tablet e smartphone.',
    status: { label: 'In sviluppo', detail: 'In lavorazione in locale; nessuna pubblicazione senza la mia approvazione.' },
    sections: [
      {
        heading: 'Identità',
        body: 'Cinque colori, dal nero al cremisi, e un solo carattere, Archivo, usato anche sull’asse della larghezza. Il laser rosso è l’unico elemento forte della prima schermata: il resto resta nero e silenzioso.'
      },
      {
        heading: 'Componenti e animazioni',
        body: 'Componenti React Bits installati dal registro ufficiale e ricolorati: laser in WebGL, carte in pila, griglia bento, testi che si rivelano. Un solo contesto WebGL per pagina, e gli effetti più pesanti partono solo su dispositivi capaci.'
      },
      {
        heading: 'Prestazioni e accessibilità',
        body: 'Le sezioni sotto la prima schermata si caricano solo quando servono e le librerie stanno in blocchi separati. Navigazione completa da tastiera, focus visibile, cursore standard e una versione leggibile subito per chi riduce le animazioni.'
      }
    ],
    features: [
      { label: 'Laser WebGL con livelli di qualità per dispositivo', state: 'operativa' },
      { label: 'Filtri per categoria condivisibili via URL', state: 'operativa' },
      { label: 'Case study con funzionalità distinte per stato', state: 'operativa' },
      { label: 'Curriculum consultabile e ottimizzato per la stampa', state: 'operativa' },
      { label: 'Rispetto di prefers-reduced-motion', state: 'operativa' },
      { label: 'Demo interattive nell’AI Lab', state: 'progettata' }
    ],
    credits: {
      me: 'Brief, identità, contenuti e regole (nessun dato inventato), scelta dei componenti, revisione di ogni schermata.',
      ai: 'Sviluppo con Claude Code, che ha scritto il codice, catturato le schermate dei progetti e verificato animazioni e layout con test automatici nel browser.'
    },
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Bits', 'GSAP', 'Motion', 'WebGL'],
    media: [
      { type: 'image', src: '/media/crimson-black-hero.webp', alt: 'La prima schermata del portfolio con il laser rosso e il nome Eric Leid', caption: 'Screenshot della build di produzione.', width: 1280, height: 800 }
    ]
  },
  {
    slug: 'portfolio-va',
    title: 'Portfolio VA',
    kind: 'Primo sito da assistente virtuale',
    year: '2026',
    categories: ['websites'],
    site: 'prototipo',
    visual: 'flow',
    summary:
      'Il primo sito che ho costruito con un agente AI, ad agosto 2026: una presentazione da assistente virtuale con una dashboard dimostrativa. È il punto da cui è nato Leid Management Group.',
    objective: 'Capire come presentare un servizio di assistenza virtuale e imparare a lavorare con un agente AI su un sito vero.',
    role: 'Ho scritto il brief, scelto struttura e servizi e rivisto il risultato; è servito come prova per il sito definitivo.',
    status: { label: 'Prototipo', detail: 'Mai pubblicato; superato dal sito di Leid Management Group.' },
    sections: [
      {
        heading: 'Perché conta',
        body: 'Qui ho provato per la prima volta a lavorare con un agente AI dentro VS Code. La dashboard mostra già un’abitudine che è rimasta: i numeri finti sono marcati come “demo” e “simulazione”.'
      },
      {
        heading: 'Cosa è cambiato dopo',
        body: 'Il sito successivo ha preso un nome e un’identità propri, prezzi dichiarati e un modulo collegato a un flusso reale. Questo prototipo resta come prima tappa del percorso.'
      }
    ],
    features: [
      { label: 'Pagina con servizi e contatti', state: 'operativa' },
      { label: 'Dashboard dimostrativa marcata come simulazione', state: 'operativa' }
    ],
    credits: {
      me: 'Brief, scelta dei servizi e revisione.',
      ai: 'Codice generato con un agente AI (Cline) in VS Code.'
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
    media: [
      { type: 'image', src: '/media/portfolio-va.webp', alt: 'Prima schermata del Portfolio VA con il titolo e una dashboard demo', caption: 'Screenshot del prototipo.', width: 1280, height: 800 }
    ]
  },
  {
    slug: 'spot-leid-app',
    title: 'Spot Leid App',
    kind: 'Video promozionale in 3D',
    year: '2026',
    categories: ['creative'],
    visual: 'evolution',
    summary:
      'Uno spot verticale di 25 secondi per la Leid App: un telefono in 3D che mostra le schermate reali dell’app, con musica originale sintetizzata per il montaggio.',
    objective: 'Presentare la Leid App sui social con un video breve, curato e fedele all’app vera.',
    role: 'Ho definito messaggio, regia e revisioni attraverso quattro versioni, fino al master a 60 fotogrammi al secondo.',
    status: { label: 'Completato', detail: 'Quarta versione consegnata in due formati, master e condivisione.' },
    sections: [
      {
        heading: 'La regia',
        body: 'Un’unica traiettoria del telefono, accelerazioni morbide, motion blur e riflessi da studio. Le schede dell’app sono grandi e leggibili, e il finale invita a provare l’app.'
      },
      {
        heading: 'Come è fatto',
        body: 'La scena è costruita con script Python per Blender, il montaggio e l’audio sono generati da codice. Il telefono è un modello generico, le schermate sono quelle reali e la musica non usa campioni commerciali.'
      }
    ],
    features: [
      { label: 'Scena 3D generata con Python in Blender', state: 'operativa' },
      { label: 'Schermate reali dell’app', state: 'operativa' },
      { label: 'Colonna sonora originale sintetizzata', state: 'operativa' },
      { label: 'Master 1080 × 1920 a 60 fotogrammi al secondo', state: 'operativa' }
    ],
    credits: {
      me: 'Messaggio, regia, scelta delle schermate e revisione delle quattro versioni.',
      ai: 'Script di Blender, montaggio e audio scritti da un agente AI (Codex) seguendo le mie indicazioni di regia.'
    },
    stack: ['Blender', 'Python', 'FFmpeg'],
    media: [
      { type: 'video', src: '/media/leid-app-promo.mp4', poster: '/media/leid-app-promo-poster.webp', alt: 'Spot verticale della Leid App con il telefono in 3D e le schermate reali', caption: 'Versione per la condivisione, ridotta per il web.', width: 540, height: 960, mobile: true }
    ]
  }
];

/** Media paths are written from the site root; asset() adds the hosting sub-path. */
export const projects: Project[] = entries.map(project => ({
  ...project,
  media: project.media.map(item => ({ ...item, src: asset(item.src), poster: item.poster && asset(item.poster) }))
}));

export const getProject = (slug: string | undefined) => projects.find(project => project.slug === slug);

export const nextProject = (slug: string) => {
  const index = projects.findIndex(project => project.slug === slug);
  return projects[(index + 1) % projects.length];
};

export const featuredProjects = projects.filter(project => project.featured);
export const websiteProjects = projects.filter(project => project.site);
