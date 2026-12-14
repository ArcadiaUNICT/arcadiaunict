# Arcadia UNICT — sito web

Sito statico dell'associazione universitaria Arcadia UNICT, predisposto per GitHub Pages.

## Pubblicazione su GitHub Pages

1. Estrai lo ZIP.
2. Copia **il contenuto** della cartella `arcadia-unict` nella root del repository `ArcadiaUNICT/arcadia-unict` (non caricare la cartella contenitore come sottocartella).
3. Mantieni la struttura di `index.html`, `css/`, `js/`, `data/`, `images/` e `pages/`.
4. Esegui il commit e il push sul branch configurato in **Settings → Pages**.
5. Attendi il completamento della pubblicazione e verifica la home e la pagina Sportello.

## Gestione delle News

Modifica `data/news.json` mantenendo un array JSON di oggetti con `title`, `category`, `description` e `publishedAt`. La data deve essere in formato riconosciuto da JavaScript (preferibilmente ISO 8601, ad esempio `2026-12-07T10:00:00+01:00`). Dopo ogni modifica verifica che il JSON sia valido.

## Sportello Studenti

La pagina è informativa. Il modulo di raccolta richieste è stato rimosso perché il sito statico non dispone di un backend: non vengono raccolti o inviati dati personali. L'invio online andrà aggiunto solo insieme al portale interno, a un backend protetto e alla relativa informativa privacy.

## Verifiche

Il progetto usa percorsi relativi, adatti alla pubblicazione in un repository GitHub Pages sotto `/arcadia-unict/`. Gli esempi nella cartella `deploy/` sono configurazioni facoltative per altri hosting: non vengono applicati automaticamente da GitHub Pages.


## Stato dei contenuti pubblici

- `data/news.json` parte vuoto: aggiungi soltanto comunicazioni realmente approvate e pubblicate.
- La sezione Eventi mostra uno stato vuoto finché non vengono confermati appuntamenti reali.
- La sezione Convenzioni non presenta attività o sconti come già disponibili.
- La pagina Contatti non inventa indirizzi email o profili social: aggiungi i recapiti ufficiali quando saranno definiti.
- Lo Sportello è informativo e non raccoglie dati personali; l'invio digitale è rimandato al portale interno.

## SEO e indicizzazione

Sono presenti canonical, Open Graph URL, favicon SVG, `robots.txt` e `sitemap.xml`, configurati per l'indirizzo GitHub Pages del progetto.


## Canali social ufficiali

I collegamenti Instagram, TikTok e Facebook comunicati dall'associazione sono presenti nella sezione Contatti, nel footer e nella pagina Sportello Studenti. I collegamenti si aprono in una nuova scheda.

- Instagram: https://www.instagram.com/arcadiaunict/
- TikTok: https://www.tiktok.com/@associazionearcadia?lang=it-IT
- Facebook: https://www.facebook.com/share/1JYmc9U41r/

I dati legali e l'informativa privacy completa restano da integrare dopo conferma della dirigenza.


## Anteprima grafica del portale (demo)

La cartella `portale/app` contiene una demo React con dati esclusivamente fittizi. La demo non effettua login, non salva dati e non è un portale riservato. La build viene pubblicata in `portale/demo/`, mantenendo la homepage e le altre pagine pubbliche nello stesso artifact GitHub Pages.

Per attivare il deploy automatico: carica il progetto nel repository, poi apri **Settings → Pages** e imposta **Source: GitHub Actions**. Il workflow `.github/workflows/deploy-pages.yml` assembla prima il sito pubblico e poi inserisce la demo sotto `portale/demo/`, evitando di sovrascrivere la homepage. Il workflow presuppone che il branch principale si chiami `main`.

URL previsto della demo: `https://arcadiaunict.github.io/arcadia-unict/portale/demo/`.

## Backend proprietario
La cartella `backend/` contiene API Node.js/Express e migrazioni PostgreSQL. Consulta `backend/README.md` e `docker-compose.yml`. GitHub Pages continua a pubblicare solo il frontend e non ospita il backend.

## Backend locale Arcadia (SQLite)
Il backend proprietario è in `backend/` e usa SQLite sul PC amministrativo. Per istruzioni di avvio, creazione del Super Admin e backup consultare `AVVIO-LOCALE-WINDOWS.md` e `backend/README.md`. I database e i backup sono esclusi da Git tramite `.gitignore` e non devono essere caricati su GitHub.
