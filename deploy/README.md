# Configurazione hosting – Arcadia UNICT

Questa cartella contiene esempi, non configurazioni automaticamente attive.

## Prima del deploy

1. Scegliere l'hosting e verificare server, document root e supporto agli header.
2. Attivare un certificato TLS valido e verificare che tutte le pagine e risorse funzionino in HTTPS.
3. Per Apache, adattare `apache/.htaccess.example` e installarlo come `.htaccess` nella document root. Richiede `mod_headers` e, per il redirect, `mod_rewrite`; alcuni hosting gestiti non consentono queste direttive.
4. Per Netlify, copiare `netlify/_headers.example` in un file chiamato `_headers` nella directory pubblicata. Non usare contemporaneamente configurazioni incompatibili.
5. Eseguire un deploy di prova e controllare la Console e la scheda Network del browser su homepage e Sportello.
6. Verificare gli header effettivi con gli strumenti del browser o un servizio di verifica HTTP. Un file di configurazione nel repository non prova che gli header siano attivi.

## Note di sicurezza

- La CSP proposta è restrittiva e va testata con il sito reale; se si aggiungono font, analytics, mappe, video o altri servizi esterni, le direttive dovranno essere aggiornate in modo puntuale. Non risolvere errori aggiungendo indiscriminatamente `unsafe-inline` o `unsafe-eval`.
- HSTS è intenzionalmente commentato nell'esempio Netlify. Nell'esempio Apache parte da `max-age=300`: aumentare gradualmente solo dopo aver verificato HTTPS e tutti i sottodomini. Non aggiungere `includeSubDomains` o `preload` senza aver verificato ogni sottodominio.
- `X-Frame-Options: DENY` è coerente con `frame-ancestors 'none'`; rimuoverlo o modificarlo solo se è necessario incorporare il sito in un altro dominio.
- `Permissions-Policy` può essere ampliata solo se il sito introduce funzionalità che ne hanno bisogno.
- Queste impostazioni non forniscono backend, invio delle richieste Sportello, autenticazione o conformità privacy.
