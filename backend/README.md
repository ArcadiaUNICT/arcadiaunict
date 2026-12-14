# Backend Arcadia UNICT — SQLite locale

Backend Express + TypeScript + SQLite, destinato all'uso locale sul PC amministrativo.

## Avvio rapido Windows

1. Installa Node.js LTS (22 o superiore) e riapri PowerShell/Esplora file.
2. Fai doppio clic su `AVVIO-WINDOWS.bat`.
3. Lo script controlla Node/npm, crea `.env` solo se manca, genera un `SESSION_SECRET` casuale, installa le dipendenze solo se `node_modules` manca, compila e applica le migrazioni.
4. Lascia aperta la finestra del backend.
5. Verifica `http://127.0.0.1:4000/api/health` (deve rispondere `{"status":"ok","service":"arcadia-api","database":"sqlite"}`).

Per creare il primo amministratore, esegui una sola volta `CREA-SUPER-ADMIN.bat`. Lo script rifiuta di crearne un secondo se ne esiste già uno.

## Comandi manuali PowerShell

Dalla cartella `backend`:

```powershell
node -v
npm.cmd -v
npm.cmd run setup-env
npm.cmd ci
npm.cmd run build
npm.cmd run migrate
npm.cmd run create-super-admin
npm.cmd run dev
```

Se `npm.cmd` non viene trovato ma `node -v` funziona, il problema è nell'installazione/PATH di npm, non nel codice del progetto. Chiudi e riapri PowerShell; poi verifica `where.exe node` e `where.exe npm`. Se npm manca davvero, reinstalla Node.js LTS dal sito ufficiale mantenendo selezionata l'opzione che aggiunge Node al PATH.

## Dati e sostituzione della cartella

- Database: `data/arcadia.sqlite`.
- Sessioni: `data/sessions.sqlite`.
- Configurazione privata: `.env`.
- Dipendenze installate: `node_modules/`.
- Backup: `backups/`.

**Prima di sostituire o eliminare la cartella `backend`, chiudi il server e copia altrove `data/`, `.env` e `backups/`.** Non sovrascrivere il database con un database vuoto. Il file `.env` esistente non viene modificato dallo script di avvio; `.env.example` è solo un modello. Se si estrae un aggiornamento sopra la cartella esistente, i file aggiuntivi come `node_modules/`, `.env` e `data/` restano presenti se non si elimina prima la cartella.

Per fare un backup esegui `BACKUP-WINDOWS.bat` oppure `npm.cmd run backup`.

## Rete e sicurezza

Il server ascolta solo su `127.0.0.1` e non è raggiungibile da Internet o da altri dispositivi. GitHub Pages non può interrogare il `localhost` del PC amministrativo. Non esporre direttamente il PC o SQLite su Internet. `.env`, `data/`, `backups/` e `node_modules/` non vanno caricati su GitHub.
