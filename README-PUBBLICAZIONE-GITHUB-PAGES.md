
## Collegamento backend (necessario per login reale)
La UI del portale usa `VITE_API_BASE_URL`. In GitHub → Settings → Secrets and variables → Actions → Variables, creare la variabile `VITE_API_BASE_URL` con l'origine HTTPS del backend (es. `https://api.arcadiaunict.it`, senza `/api`). Nel backend impostare `APP_ORIGIN` all'origine esatta del frontend. Senza backend raggiungibile, il login non può funzionare: GitHub Pages non esegue Node.js o PostgreSQL.
