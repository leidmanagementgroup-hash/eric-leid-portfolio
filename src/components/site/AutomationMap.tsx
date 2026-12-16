import { useId, useRef, useState, type KeyboardEvent } from 'react';
import AnimatedContent from '@/components/AnimatedContent';
import { FEATURE_STATE_LABEL, type FeatureState } from '@/data/projects';
import { useReducedMotion } from '@/lib/perf';

type Actor = 'sistema' | 'persona' | 'agente';

interface MapNode {
  id: string;
  lane: 'sito' | 'ricerca' | 'futuro';
  label: string;
  state: FeatureState;
  actor: Actor;
  what: string;
  /** Example with fictitious demo data, never a real contact. */
  example: string;
}

const ACTOR_LABEL: Record<Actor, string> = {
  sistema: 'Automatico',
  persona: 'Decide Eric',
  agente: 'Agente AI con approvazione'
};

/**
 * Leid AI's real process, step by step. States match the case study features:
 * everything in the two lanes runs today, the connected assistant is designed only.
 * Examples use the fictitious businesses of the demo database.
 */
const NODES: MapNode[] = [
  {
    id: 'modulo',
    lane: 'sito',
    label: 'Modulo del sito',
    state: 'operativa',
    actor: 'persona',
    what: 'Chi visita leidmanagementgroup.it compila il modulo: tipo di attività, servizio richiesto e messaggio. I parametri UTM della campagna vengono aggiunti da soli.',
    example: '«Salone Prova» chiede il servizio di gestione dei contatti, arrivando da un post Instagram.'
  },
  {
    id: 'make',
    lane: 'sito',
    label: 'Webhook Make',
    state: 'operativa',
    actor: 'sistema',
    what: 'Il modulo invia i dati a un webhook Make, che li riceve e li inoltra senza passaggi manuali.',
    example: 'La richiesta parte con tipo di attività «parrucchiere» e provenienza «instagram».'
  },
  {
    id: 'airtable',
    lane: 'sito',
    label: 'Base Airtable',
    state: 'operativa',
    actor: 'sistema',
    what: 'Ogni richiesta diventa un record in Airtable, pronto per il primo contatto.',
    example: 'Nuovo record: Salone Prova, servizio richiesto, data e canale di provenienza.'
  },
  {
    id: 'ricerca',
    lane: 'ricerca',
    label: 'Ricerca da fonti pubbliche',
    state: 'operativa',
    actor: 'agente',
    what: 'In ogni sessione si cercano al massimo dieci attività da fonti pubbliche e se ne scelgono tre. Fatti verificati e ipotesi restano separati.',
    example: '«Trattoria Fittizia»: sito senza prenotazione online, recensioni che citano attese al telefono.'
  },
  {
    id: 'crm',
    lane: 'ricerca',
    label: 'CRM e duplicati',
    state: 'operativa',
    actor: 'sistema',
    what: 'Il gestionale salva l’attività, controlla che non esista già e la colloca in una pipeline a dieci stati.',
    example: 'Trattoria Fittizia entra come «Nuovo lead»; nessun duplicato trovato.'
  },
  {
    id: 'priorita',
    lane: 'ricerca',
    label: 'Priorità del giorno',
    state: 'operativa',
    actor: 'sistema',
    what: 'Regole esplicite ordinano il lavoro: prima i follow-up scaduti, poi le conversazioni aperte, gli appuntamenti del giorno e i task urgenti.',
    example: 'In cima alla dashboard: follow-up scaduto per «Agenzia Casa Demo».'
  },
  {
    id: 'bozze',
    lane: 'ricerca',
    label: 'Bozze di messaggi',
    state: 'operativa',
    actor: 'agente',
    what: 'Per ogni attività scelta si prepara una bozza di email o messaggio, con il motivo concreto del contatto.',
    example: 'Bozza per Trattoria Fittizia: proposta di un modulo di prenotazione collegato al calendario.'
  },
  {
    id: 'approvazione',
    lane: 'ricerca',
    label: 'Approvazione umana',
    state: 'operativa',
    actor: 'persona',
    what: 'Nulla parte senza un sì esplicito, dato per singola azienda e per singolo canale. Una bozza si può correggere o scartare.',
    example: 'Eric approva l’email per Trattoria Fittizia e scarta il messaggio WhatsApp.'
  },
  {
    id: 'invio',
    lane: 'ricerca',
    label: 'Invio manuale',
    state: 'operativa',
    actor: 'persona',
    what: 'Il messaggio approvato si invia a mano dal proprio account. Il gestionale registra l’invio e la data del prossimo passo.',
    example: 'Email inviata; stato aggiornato a «Contattato», follow-up fissato tra quattro giorni.'
  },
  {
    id: 'followup',
    lane: 'ricerca',
    label: 'Follow-up e agenda',
    state: 'operativa',
    actor: 'sistema',
    what: 'Task, appuntamenti e follow-up tornano nella dashboard al momento giusto, insieme alla prossima azione consigliata.',
    example: 'Task «Richiamare Trattoria Fittizia» in agenda per giovedì.'
  },
  {
    id: 'assistente',
    lane: 'futuro',
    label: 'Assistente AI collegato',
    state: 'progettata',
    actor: 'agente',
    what: 'Oggi il gestionale prepara un brief da copiare in un assistente esterno, e il servizio AI interno è spento. Collegato, potrà suggerire un’azione, mai eseguirla.',
    example: 'Suggerimento previsto: «Proponi a Salone Prova un appuntamento martedì», da approvare come ogni bozza.'
  }
];

const LANES: { id: MapNode['lane']; label: string }[] = [
  { id: 'sito', label: 'Richieste dal sito' },
  { id: 'ricerca', label: 'Ricerca clienti e follow-up' },
  { id: 'futuro', label: 'Prossima fase' }
];

export default function AutomationMap() {
  const [active, setActive] = useState(NODES.findIndex(n => n.id === 'approvazione'));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const reduced = useReducedMotion();
  const node = NODES[active];

  const select = (index: number, focus = false) => {
    const to = (index + NODES.length) % NODES.length;
    setActive(to);
    if (focus) buttons.current[to]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const to =
      event.key === 'ArrowRight' || event.key === 'ArrowDown' ? active + 1
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? active - 1
      : event.key === 'Home' ? 0
      : event.key === 'End' ? NODES.length - 1
      : null;
    if (to === null) return;
    event.preventDefault();
    select(to, true);
  };

  return (
    <section aria-labelledby={`${base}-title`} className="grid gap-4 border-t border-bone/10 pt-8 md:grid-cols-12">
      <div className="md:col-span-4">
        <h2 id={`${base}-title`} className="text-[clamp(1.4rem,2.4vw,2rem)] font-[700] leading-tight tracking-[-0.02em] [font-stretch:110%]">
          Come funziona
        </h2>
        <p className="mt-3 max-w-[34ch] text-[0.95rem] leading-[1.6] text-ash">
          Scegli un passaggio per vedere cosa succede e chi decide. Gli esempi usano attività fittizie.
        </p>
      </div>

      <div className="flex flex-col gap-6 md:col-span-8">
        <div role="tablist" aria-label="Passaggi del processo" className="flex flex-col gap-5">
          {LANES.map(lane => (
            <div key={lane.id} role="presentation">
              <p aria-hidden="true" className="mb-2 text-[0.8rem] font-semibold text-bone/55">
                {lane.label}
              </p>
              <div role="presentation" className="flex flex-wrap items-center gap-y-2">
                {NODES.map((n, index) => {
                  if (n.lane !== lane.id) return null;
                  const selected = index === active;
                  const first = NODES.findIndex(m => m.lane === lane.id) === index;
                  return (
                    <span key={n.id} role="presentation" className="flex items-center">
                      {!first && <span aria-hidden="true" className="mx-1.5 h-px w-4 bg-gradient-to-r from-signal/30 to-signal/80 sm:w-6" />}
                      <button
                        ref={el => {
                          buttons.current[index] = el;
                        }}
                        id={`${base}-tab-${n.id}`}
                        role="tab"
                        type="button"
                        aria-selected={selected}
                        aria-controls={`${base}-panel`}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => select(index)}
                        onKeyDown={onKeyDown}
                        className={`rounded-full border px-3.5 py-2 text-[0.88rem] font-semibold transition-[background-color,border-color,color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                          selected
                            ? 'border-signal bg-crimson text-bone shadow-[0_0_22px_-4px_rgba(255,0,51,0.75)]'
                            : n.state === 'progettata'
                              ? 'border-dashed border-bone/30 text-bone/70 hover:border-bone/55'
                              : n.actor === 'persona'
                                ? 'border-signal/45 text-bone hover:bg-crimson/15'
                                : 'border-bone/15 text-bone/85 hover:border-bone/35'
                        }`}
                      >
                        {n.label}
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${node.id}`} className="rounded-[22px] border border-bone/10 bg-obsidian p-[clamp(1.25rem,2.6vw,2rem)]">
          <AnimatedContent key={node.id} trigger="mount" distance={reduced ? 0 : 16} duration={0.5} initialOpacity={reduced ? 1 : 0}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.85rem]">
              <span className={`font-semibold ${node.state === 'operativa' ? 'text-signal' : 'text-bone/60'}`}>{FEATURE_STATE_LABEL[node.state]}</span>
              <span className="text-bone/70">{ACTOR_LABEL[node.actor]}</span>
              <span className="tabular-nums text-bone/45">
                Passaggio {active + 1} di {NODES.length}
              </span>
            </div>
            <h3 className="mt-3 text-[1.5rem] font-[750] leading-tight [font-stretch:108%]">{node.label}</h3>
            <p className="mt-3 max-w-[62ch] leading-[1.65] text-bone/85">{node.what}</p>
            <p className="mt-4 max-w-[62ch] border-l-2 border-signal/60 pl-3 text-[0.95rem] leading-[1.6] text-ash">
              <span className="font-semibold text-bone/70">Esempio con dati fittizi: </span>
              {node.example}
            </p>
          </AnimatedContent>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => select(active - 1)} className="btn btn-ghost !px-4 !py-2 text-[0.9rem]">
              Passaggio precedente
            </button>
            <button type="button" onClick={() => select(active + 1)} className="btn btn-ghost !px-4 !py-2 text-[0.9rem]">
              Passaggio successivo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
