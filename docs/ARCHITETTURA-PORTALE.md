# Architettura del progetto Arcadia UNICT

## Struttura
- Root: sito pubblico statico già esistente (GitHub Pages).
- `portale/`: pagina informativa pubblica e applicazione React/Vite in `portale/app/`.
- `supabase/`: migrazioni database.
- `docs/`: documentazione tecnica e decisioni.

## Ruoli concordati
- **Super Admin**: unico iniziale; controllo totale e approvazione finale delle operazioni sensibili. Non è creabile dal signup pubblico.
- **Amministratore**, **Responsabile**, **Collaboratore**, **Membro**: permessi da definire con la dirigenza.

## Workflow
Richieste e operazioni sensibili: `pending`, `approved`, `rejected`, `changes_requested`. L’autore non può approvare la propria richiesta. Le operazioni ordinarie potranno essere eseguite direttamente solo entro i permessi assegnati.

## Sicurezza e limiti di questa versione
Questa è una base di progetto, NON un portale operativo. Non sono ancora implementati autenticazione, policy RLS, funzioni di approvazione, inviti, gestione ruoli, storage, audit completo o test di autorizzazione. La migrazione abilita RLS senza policy: il comportamento è intenzionalmente chiuso. Non inserire dati reali finché policy e test non sono completati.

Il frontend potrà usare esclusivamente URL Supabase e publishable key. Secret/service-role key solo in funzioni server-side protette; mai nel browser, in file `VITE_*` o nel repository.

## Pubblicazione
GitHub Pages continua a pubblicare la root del repository come sito pubblico. La demo React viene compilata dal workflow e pubblicata in `portale/demo/` su GitHub Pages. È una demo pubblica, non privata. La futura versione operativa con dati reali dovrà usare autenticazione e backend protetti; GitHub Pages da solo non protegge un'applicazione.
