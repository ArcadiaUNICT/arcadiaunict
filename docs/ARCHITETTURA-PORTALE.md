# Architettura portale Arcadia UNICT
- `portale/app`: frontend React/Vite, pubblicato come demo da GitHub Pages.
- `backend`: API Node.js/Express con sessioni server-side e autorizzazione lato server.
- `backend/migrations`: schema PostgreSQL proprietario.
- `docker-compose.yml`: ambiente locale PostgreSQL + API.

GitHub Pages è hosting statico e non esegue processi server. Il portale operativo richiede un server backend e un database PostgreSQL amministrati dall'associazione. In produzione configurare reverse proxy HTTPS, preferibilmente stessa origine per `/api`, cookie HttpOnly/Secure/SameSite, backup, monitoraggio e procedure di ripristino.
