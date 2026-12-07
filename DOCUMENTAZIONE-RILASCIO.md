# Documentazione di rilascio – Arcadia UNICT

## Interventi consolidati
- Mantenuta la struttura e l'identità grafica del progetto ricevuto.
- Aggiunti collegamenti salta-contenuto e indicatori `:focus-visible`.
- Collegato il pulsante del menu allo stato accessibile tramite `aria-controls`/`aria-expanded` (menu gestito dallo script).
- Conservato il supporto a Escape, chiusura menu al cambio pagina e preferenza `prefers-reduced-motion`.
- News caricate da JSON con controlli di formato e rendering tramite API DOM sicure.
- Corretti elementi HTML di chiusura nella pagina Sportello e attributi duplicati.
- Reso trasparente il comportamento dimostrativo del modulo; eliminata la falsa dichiarazione di presa in carico e di consenso privacy.
- Aggiunte istruzioni per gestione News e pubblicazione.

## Controlli automatici consigliati prima del deploy
1. Validare `index.html` e `pages/sportello.html` con Nu Html Checker.
2. Eseguire Lighthouse su desktop e mobile (Performance, Accessibility, Best Practices, SEO).
3. Testare tastiera: Tab, Shift+Tab, Enter, Space, Escape e skip link.
4. Testare zoom 200% e 400%, orientamento mobile e riduzione movimento.
5. Verificare tutte le risorse e i link con il dominio definitivo.
6. Verificare gli header HTTP reali, CSP, HTTPS e redirect dopo il deploy.
7. Effettuare test con screen reader e dispositivi reali.

## Elementi non dichiarati come completati
- Non è stato fornito un dominio definitivo: canonical URL, sitemap assoluta e Open Graph `og:url` non possono essere impostati correttamente.
- Non sono stati forniti contatti ufficiali, informativa privacy approvata o convenzioni confermate: non sono stati inventati.
- Non esiste un backend per lo Sportello, autenticazione o database.
- Non è stato possibile eseguire un test HTTP sul server di produzione né certificare gli header.
- Non è possibile garantire conformità WCAG completa senza test manuali e validazione specialistica.

## Prima della messa online
- Inserire dominio e URL ufficiali nei metadati SEO/social e creare `sitemap.xml` e `robots.txt` coerenti.
- Pubblicare informativa privacy/cookie solo dopo verifica dei trattamenti effettivi.
- Configurare HTTPS e header secondo il provider. Usare prima CSP in modalità report-only se supportata; passare all'enforcement dopo aver risolto le violazioni legittime.
- Verificare i contenuti istituzionali e sostituire testi generici/prossimamente con informazioni approvate.
