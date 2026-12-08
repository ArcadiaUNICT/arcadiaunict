# Pubblicazione Arcadia UNICT su GitHub Pages

Il workflow `.github/workflows/deploy-pages.yml` pubblica automaticamente il sito pubblico e la demo del portale.

## Indirizzi attesi

- Sito pubblico: `https://arcadiaunict.github.io/arcadiaunict/`
- Area riservata informativa: `https://arcadiaunict.github.io/arcadiaunict/portale/`
- Anteprima grafica del portale: `https://arcadiaunict.github.io/arcadiaunict/portale/demo/`

## Come aggiornare

1. Caricare i file del progetto nella repository `ArcadiaUNICT/arcadiaunict`, ramo `main`.
2. Fare commit e push.
3. Aprire GitHub → Actions → workflow **Creazione e distribuzione di Arcadia UNICT**.
4. Attendere il completamento verde sia di `costruzione` sia di `distribuzione`.
5. Aprire gli indirizzi sopra. Se appare una vecchia versione, ricaricare senza cache.

## Importante

GitHub Pages ospita file statici: sito pubblico e interfaccia dimostrativa React. Non esegue Node.js, Express o PostgreSQL. Il backend non viene copiato nell'artefatto pubblico. Le funzioni reali di login, sessioni e database non saranno operative finché il backend non sarà installato su un server applicativo raggiungibile via HTTPS e collegato al frontend.

Per la demo, i dati mostrati nell'interfaccia sono dimostrativi e le azioni non vengono salvate su un server.
