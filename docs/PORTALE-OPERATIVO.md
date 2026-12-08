# Portale operativo: configurazione obbligatoria

## Componenti
- GitHub Pages: distribuisce solo HTML/CSS/JS statici.
- `backend/`: API Express; deve essere distribuita su un server HTTPS raggiungibile.
- PostgreSQL: database privato; non esporre la porta del database su Internet.

## Configurazione
1. Distribuire `backend/` su un host Node.js 24 con HTTPS e PostgreSQL.
2. Configurare `DATABASE_URL`, `SESSION_SECRET` (almeno 32 caratteri casuali), `NODE_ENV=production`, `COOKIE_SECURE=true`, `APP_ORIGIN` con l'origine esatta del frontend.
3. Impostare `VITE_API_BASE_URL` nel workflow Pages all'origine HTTPS dell'API, quindi ricompilare il frontend.
4. Eseguire `npm run migrate` e poi `npm run create-super-admin` nella directory backend. Il bootstrap rifiuta la creazione se esiste già un Super Admin.
5. Verificare `/api/health`, login, logout, CSRF, permessi, attivazione account e approvazioni prima di caricare dati reali.

## Cookie e domini
Il backend usa cookie `HttpOnly`, `Secure` in produzione e `SameSite=None` quando `COOKIE_SECURE=true`, necessari per richieste cross-origin con credenziali. Il browser potrebbe comunque bloccare cookie di terze parti. Per produzione si raccomanda un dominio personalizzato e un reverse proxy che esponga frontend e `/api` sotto la stessa origine. Configurare CORS con l'origine precisa, mai `*` insieme a credenziali.

## Primo Super Admin
Non esistono password o account predefiniti. Lo script interattivo chiede email, nome e password (minimo 14 caratteri) e crea un solo Super Admin. Conservare le credenziali in un password manager dell'associazione.

## Stato e limiti
Questa versione collega il login e le funzioni amministrative implementate (utenti, approvazioni già presenti nel database, audit). Non implementa ancora registrazione pubblica, recupero password, MFA, inviti, gestione eventi/documenti, notifiche, né l'esecuzione automatica del payload di un'approvazione: le decisioni sono registrate e consultabili, ma l'eventuale effetto applicativo va sviluppato per ciascun tipo di operazione. Eseguire audit di sicurezza indipendente e test di ripristino backup prima dell'uso con dati personali reali.
