/**
 * Who Eric is, as he stated it. Used by the profile section and the CV page.
 * Update `age` together with the birthday; nothing here is inferred.
 */
export const PROFILE = {
  name: 'Eric Leid',
  age: 21,
  city: 'Belluno',
  country: 'Italia',
  role: 'Fondatore di Leid Management Group',
  /** Year his interest in artificial intelligence started. */
  aiSince: 2019,
  focus: [
    'Intelligenza artificiale applicata',
    'Sviluppo web assistito dall’AI',
    'Sviluppo di applicazioni',
    'Automazione aziendale',
    'Progettazione di sistemi digitali',
    'Marketing digitale',
    'Gestione operativa',
    'Game design',
    'Problem solving tecnologico'
  ],
  education: {
    school: 'IAL Friuli Venezia Giulia',
    city: 'Trieste',
    title: 'Diploma professionale quadriennale IeFP, settore alberghiero',
    grade: '89/100'
  },
  experience: {
    sector: 'Ristorazione',
    duration: 'Oltre due anni e mezzo'
  }
} as const;
