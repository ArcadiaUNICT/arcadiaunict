# Avvio locale Arcadia UNICT su Windows

## Backend

1. Installa Node.js LTS 22 o superiore.
2. Apri `backend` e fai doppio clic su `AVVIO-WINDOWS.bat`.
3. Lascia aperta la finestra del server.
4. Controlla `http://127.0.0.1:4000/api/health`.
5. Solo per il primo avvio, crea il Super Admin con `backend/CREA-SUPER-ADMIN.bat`.

Il launcher preserva `.env` e le dipendenze già installate; esegue `npm ci` solo se manca `node_modules`.

## Frontend demo (seconda finestra)

```powershell
cd portale/app
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

Apri l'indirizzo Vite mostrato nel terminale (normalmente `http://127.0.0.1:5173`). Il frontend demo è solo una dimostrazione: per parlare con un backend locale servono URL/API e CORS configurati correttamente. Il backend è locale al PC e non è un servizio pubblico.

## Protezione dei dati

Prima di eliminare o sostituire `backend`, arresta il server e conserva una copia di `backend/data/`, `backend/.env` e `backend/backups/`. Non caricare mai questi file su GitHub.
