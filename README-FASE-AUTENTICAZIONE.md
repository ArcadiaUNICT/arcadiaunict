# Fase 1 — accesso e amministrazione collegati al backend

Questa versione sostituisce la dashboard dimostrativa con un'interfaccia che usa le API reali. Non contiene utenti, password o richieste fittizie.

## Funzioni collegate
- Login tramite `POST /api/auth/login` e sessione server-side PostgreSQL.
- Lettura della sessione con `GET /api/auth/me` e logout protetto da CSRF.
- Accesso al pannello solo se il backend riconosce il ruolo `super_admin`.
- Elenco account e attivazione/disattivazione; il Super Admin è protetto.
- Lettura e decisione delle richieste presenti in `approval_requests`.
- Registro delle ultime 100 attività amministrative.

## Prima della pubblicazione
1. Distribuire `backend/` su un server Node.js 24 con HTTPS e PostgreSQL.
2. Configurare le variabili backend come indicato in `backend/README.md` e `docs/PORTALE-OPERATIVO.md`.
3. Nel repository GitHub, aprire **Settings → Secrets and variables → Actions → Variables** e creare `VITE_API_BASE_URL` con l'origine HTTPS del backend, per esempio `https://api.arcadiaunict.it` (senza `/api`).
4. Impostare `APP_ORIGIN=https://arcadiaunict.github.io` nel backend (oppure l'origine del dominio personalizzato se il sito viene trasferito).
5. In produzione impostare `NODE_ENV=production` e `COOKIE_SECURE=true`.
6. Eseguire migrazioni e creare il primo Super Admin con lo script interattivo `npm run create-super-admin`.
7. Fare push: GitHub Actions ricompila il frontend usando `VITE_API_BASE_URL`.

## Nota sui cookie
Il frontend GitHub Pages e un backend su un dominio diverso sono cross-site. Il backend abilita cookie `SameSite=None; Secure` quando `COOKIE_SECURE=true`, ma alcuni browser bloccano comunque i cookie di terze parti. Per un uso associativo reale si raccomanda un dominio personalizzato e un reverse proxy che esponga il frontend e `/api` sulla stessa origine.

## Limiti dichiarati
Questa fase non include ancora registrazione/inviti, recupero password, MFA, ruoli granulari, gestione eventi/documenti, notifiche, né l'esecuzione automatica delle azioni descritte nel payload di una richiesta approvata. La decisione viene salvata e auditata; l'effetto specifico va implementato per ciascun tipo di richiesta. Prima di inserire dati personali reali servono test end-to-end, audit di sicurezza, backup e prova di ripristino.
