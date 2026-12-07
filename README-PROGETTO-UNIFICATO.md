# Arcadia UNICT — progetto unificato v1

Il sito pubblico esistente è mantenuto alla root per non interrompere GitHub Pages. In questo stesso repository sono aggiunte le basi del portale interno e la cartella Supabase.

## Contenuto
- Sito pubblico: `index.html`, `pages/`, `css/`, `js/`, `images/`, `data/`.
- Area riservata informativa: `portale/index.html`.
- App React/Vite: `portale/app/`.
- Database: `supabase/migrations/`.
- Architettura: `docs/ARCHITETTURA-PORTALE.md`.

## Sito pubblico
La root resta compatibile con la pubblicazione GitHub Pages già in uso. Il menu contiene il collegamento “Area riservata”, che per ora apre una pagina informativa e non un login.

## App portale
```bash
cd portale/app
npm install
npm run dev
```

## Stato
Questa versione integra la struttura e il prototipo tecnico. Il portale NON è ancora operativo: niente login, account attivabili, inviti o approvazioni reali. Prima di usarlo occorre configurare Supabase, completare policy RLS e funzioni server-side, testare ogni ruolo e scegliere hosting/dominio del portale.
