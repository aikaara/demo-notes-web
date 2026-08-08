# demo-notes-web

Frontend half of the aikaara managed-project deploy demo. Vite + React.

Reads `VITE_API_BASE_URL` at build time — the aikaara factory resolves it to the
deployed demo-notes-api live URL (a "connection" env var). Deployed as a DO App
Platform static site (`npm ci && npm run build` → `dist`).
