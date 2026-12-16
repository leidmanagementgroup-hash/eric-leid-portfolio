export interface Skill {
  id: string;
  title: string;
  description: string;
  practices: string[];
  tools: string[];
  /** Slug of a project that shows this skill in use. */
  proof?: { slug: string; label: string };
}

export const skills: Skill[] = [
  {
    id: 'ai',
    title: 'Intelligenza artificiale applicata',
    description:
      'Porto modelli linguistici e riconoscimento vocale dentro strumenti che si usano ogni giorno, anche in locale quando la privacy conta.',
    practices: ['Assistenti vocali', 'Modelli linguistici in locale', 'Trascrizione del parlato', 'Prompt e flussi conversazionali'],
    tools: ['Python', 'LM Studio', 'faster-whisper'],
    proof: { slug: 'jarvis', label: 'Guarda JARVIS' }
  },
  {
    id: 'automation',
    title: 'Automazione dei processi',
    description:
      'Collego moduli, database e app perché le informazioni passino da sole dal primo contatto al follow-up, senza copia e incolla.',
    practices: ['Gestione dei lead', 'Integrazioni tra app', 'Database operativi', 'Promemoria e follow-up'],
    tools: ['Make', 'Airtable', 'Webhook'],
    proof: { slug: 'leid-management-group', label: 'Guarda il flusso dei lead' }
  },
  {
    id: 'web',
    title: 'Sviluppo web',
    description:
      'Siti e interfacce veloci, accessibili e curati nei dettagli, dal singolo file HTML alle applicazioni React con animazioni su misura.',
    practices: ['Siti vetrina', 'Interfacce interattive', 'Animazioni e WebGL', 'Giochi per browser'],
    tools: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'GSAP'],
    proof: { slug: 'reincarnation', label: 'Guarda Reincarnation' }
  },
  {
    id: 'content',
    title: 'Contenuti e presenza digitale',
    description:
      'Testi, profili social e contenuti che raccontano un’attività con chiarezza e coerenza, pensati per trasformare l’interesse in un contatto.',
    practices: ['Testi per siti e annunci', 'Profili social', 'Piani editoriali', 'Direzione visiva'],
    tools: ['Instagram', 'Facebook', 'Blender', 'ComfyUI']
  }
];
