# Arcadia UNICT — progetto unificato

Il repository contiene il sito pubblico, la demo frontend del portale e il backend proprietario dell'associazione.

## Struttura
- Sito pubblico: `index.html`, `pages/`, `css/`, `js/`, `images/`, `data/`.
- Area riservata informativa: `portale/index.html`.
- Frontend React/Vite: `portale/app/`.
- Backend proprietario Node.js/Express: `backend/`.
- Database PostgreSQL e migrazioni: `backend/migrations/`.
- Architettura: `docs/ARCHITETTURA-PORTALE.md`.

## Avvio frontend
```bash
cd portale/app
npm install
npm run dev
```

## Backend proprietario
Consulta `backend/README.md` per configurazione delle variabili d'ambiente, database PostgreSQL, migrazioni e avvio dell'API.

## Pubblicazione
Il workflow `.github/workflows/deploy-pages.yml` pubblica il sito statico e la demo frontend su GitHub Pages. GitHub Pages non esegue il backend: per rendere operativo il portale occorre distribuire `backend/` e PostgreSQL su un server applicativo.

## Nota sullo stato
La demo frontend e il backend sono componenti distinti. Prima di usare il portale in produzione, configurare il server e il database, eseguire le migrazioni e verificare login, ruoli, autorizzazioni, cookie HTTPS, backup e ripristino.
