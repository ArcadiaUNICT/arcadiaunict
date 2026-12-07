# Portale Arcadia UNICT — anteprima v2

Questa è una demo front-end pubblica con dati fittizi. Include navigazione, panoramica, elenco membri, filtro e ricerca delle richieste, approvazione/rifiuto dimostrativi e impostazioni indicative.

## Avvio locale
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

La build viene pubblicata dal workflow nella cartella `/portale/demo/` della GitHub Pages.

## Limiti di sicurezza
Non contiene login reale, backend, database collegato, autorizzazioni server-side o persistenza. Le azioni cambiano solo lo stato React nel browser e si perdono al ricaricamento. I dati sono fittizi: non inserire informazioni personali. Prima dell'uso reale vanno completati autenticazione, policy RLS, funzioni server-side di approvazione, audit e test di sicurezza.
