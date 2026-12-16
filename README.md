# Eric Leid — portfolio

Portfolio personale di Eric Leid: intelligenza artificiale applicata, sviluppo web assistito dall’AI, automazione aziendale e progetti creativi.

Sito: https://leidmanagementgroup-hash.github.io/eric-leid-portfolio/

## Tecnologie

React 19, TypeScript, Vite, Tailwind CSS v4, GSAP, Motion e componenti [React Bits](https://www.reactbits.dev) (licenza MIT + Commons Clause), font Archivo (SIL Open Font License).

## Sviluppo

```bash
npm ci
npm run dev       # http://localhost:5173
npm run lint
npm run build     # build di produzione in dist/
npm run preview   # anteprima della build su /eric-leid-portfolio/
```

## Pubblicazione

Ogni push sul ramo `main` avvia il workflow `.github/workflows/deploy.yml`: lint, controllo dei tipi, build e pubblicazione su GitHub Pages.

## Contenuti

Tutti gli screenshot e i video in `public/media` sono catture reali dei progetti. Le schermate del gestionale interno usano dati dimostrativi fittizi. I testi, i progetti e il percorso sono in `src/data/`.

© Eric Leid. Il codice dei componenti React Bits resta soggetto alla sua licenza originale; testi, immagini e video del portfolio non sono riutilizzabili senza autorizzazione.
