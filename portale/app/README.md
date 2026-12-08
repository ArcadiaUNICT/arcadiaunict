# Frontend portale Arcadia UNICT

Il portale è una SPA statica pubblicata su GitHub Pages; i dati e l'autenticazione sono serviti dal backend Node.js/Express e PostgreSQL.

## Configurazione API
Impostare `VITE_API_BASE_URL` in fase di build con l'origine HTTPS dell'API (senza `/api` finale). Per esempio `https://api.arcadiaunict.it`. L'API deve consentire CORS con credenziali dall'origine esatta di GitHub Pages e utilizzare cookie `Secure`, `HttpOnly`, `SameSite=None`. I browser possono limitare cookie cross-site: in produzione è preferibile pubblicare API e Pages sotto un dominio personalizzato condiviso, con proxy `/api` sulla stessa origine.

Se l'URL non è configurato, il frontend usa la stessa origine e tenta `/api`.

## Funzioni collegate
- Login e sessione server-side.
- Ruolo `super_admin` verificato dal backend.
- Elenco utenti e attivazione/disattivazione account (il Super Admin è protetto).
- Coda approvazioni e decisioni registrate.
- Registro attività amministrative.

Non esistono credenziali predefinite. Creare il primo Super Admin tramite lo script backend dopo aver configurato database e migrazioni.
