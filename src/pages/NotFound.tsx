import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Pagina non trovata — Eric Leid';
  }, []);

  return (
    <section className="wrap flex min-h-[100svh] flex-col justify-center gap-8">
      <h1 className="type-display text-[clamp(3rem,10vw,9rem)]">Pagina non trovata</h1>
      <p className="type-lede">L’indirizzo non corrisponde a nessuna pagina. Torna alla home per vedere progetti e contatti.</p>
      <Link to="/" viewTransition className="btn btn-primary w-fit">
        Torna alla home
      </Link>
    </section>
  );
}
