# Backend Arcadia UNICT — modalità locale SQLite

Il backend attuale usa **SQLite locale** (`better-sqlite3`) e non richiede PostgreSQL, Supabase o altri servizi esterni. È pensato per sviluppo e prove sul computer locale.

## Avvio su Windows

1. Apri PowerShell nella cartella `backend`.
2. Se manca `backend/.env`, copia `.env.example` in `.env` e imposta `SESSION_SECRET` con almeno 32 caratteri casuali.
3. Installa le dipendenze: `npm.cmd install`.
4. Compila: `npm.cmd run build`.
5. Inizializza il database: `npm.cmd run migrate`.
6. Avvia l'API: `npm.cmd run dev`.
7. Verifica: apri `http://127.0.0.1:4000/api/health`.

Per creare il primo amministratore, apri un secondo PowerShell nella cartella `backend` ed esegui `npm.cmd run create-super-admin`.

## Configurazione

Le variabili sono documentate in `.env.example`. `DATABASE_PATH` indica il file SQLite; `BACKUP_DIR` la cartella dei backup; `APP_ORIGIN` deve corrispondere all'origine del frontend durante lo sviluppo locale.

## Importante: GitHub Pages

GitHub Pages può pubblicare il **frontend statico**, ma non esegue Node.js/Express e non ospita un database SQLite persistente. Quindi questa API locale non diventa online caricando la cartella su GitHub Pages. Per avere login, ruoli, sessioni e dati condivisi online servirà in futuro un server backend sempre attivo e uno storage persistente. Fino a quel momento non inserire dati personali reali e considera l'autenticazione solo in ambiente locale.
