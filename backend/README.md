# Backend Arcadia UNICT — fondazione tecnica
Node.js 24 + Express 5 + PostgreSQL 17. GitHub Pages pubblica solo il frontend: l'API e il database richiedono un server separato.

## Avvio locale con Docker
1. Copia `.env.example` nella root come `.env` e imposta una password PostgreSQL lunga e casuale.
2. Copia `backend/.env.example` come `backend/.env`. Imposta `DATABASE_URL=postgres://arcadia:<PASSWORD>@db:5432/arcadiaunict`, `SESSION_SECRET` con almeno 32 caratteri casuali e `APP_ORIGIN=http://localhost:5173`.
3. Avvia `docker compose up --build -d`.
4. Migrazioni: `docker compose exec api node dist/scripts/migrate.js`.
5. Crea il primo Super Admin: `docker compose exec api node dist/scripts/create-super-admin.js`.
6. Health check: `http://localhost:4000/api/health`.

## API iniziali
`GET /api/health`; `GET /api/auth/csrf`; `POST /api/auth/login`; `GET /api/auth/me`; `POST /api/auth/logout`; `GET /api/admin/users`; `PATCH /api/admin/users/:id/status`.
Le richieste mutative richiedono il token CSRF restituito da `/api/auth/csrf` nell'header `x-csrf-token` e i cookie della sessione. Le password sono hashate con bcrypt; le sessioni sono conservate in PostgreSQL.

## Stato
Questa è la prima fondazione backend, non il portale operativo completo. Mancano ancora UI login, registrazione/inviti, workflow di approvazione iscrizioni, gestione eventi/documenti, recupero password, MFA, integrazione dashboard, test automatizzati, backup/restore verificati e hardening operativo. Non inserire dati personali reali prima del completamento e di una verifica di sicurezza. Non esporre PostgreSQL direttamente su Internet.
