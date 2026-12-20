# GateFlow

**One Pass. One Entry. Even Offline.**

A TechFest 2026 prototype for the ShipFast campus event brief. Each desk can issue a QR ticket, verify entry, reject repeats and keep checking in students when the server is unreachable.

## Run the downloaded build

1. Unzip the project. Use Node.js 24. No service accounts, API keys or database setup are needed.
2. In the folder containing this README, run `node server.mjs` if the ZIP contains `dist/server/index.js`. Otherwise follow the source instructions below.
3. Open http://localhost:4173 in Chrome or Edge. Use a normal browser window, allow site storage and keep the same browser profile.
4. Wait for **Sync center → Offline reload → Ready**. A first launch needs a connection to this server.
5. Follow [the 90-second guide](DEMO.md). [TESTING.md](TESTING.md) describes the checks and limits.

## Build from source

Use Node 24 and npm. The repository ignores dist, node_modules and the local database.

```sh
npm ci
npm run typecheck
npm test
npm run build
npm start
```

Rebuild and restart the process after source changes. Refresh again after the new service worker activates, keeping the browser profile intact. To change the port, set PORT or run `npm start -- --port 4200`. Changing the origin, including its port, creates a separate browser store.

## Operate the desk

- **Dashboard** shows registered seats, checked-in and waiting students, remaining seats, occupancy and recent entries. The attendance percentage uses registrations as the denominator.
- **Issue pass** checks a normalized register number and available seats. Download or print a pass and use Proceed to check-in to carry its code to the correct workshop.
- **Check-in desk** accepts a camera QR scan, uploaded QR image or manual code. Use Enter to verify the typed code and Escape to clear it. Check the student's identification against the result. QR ownership alone does not prove identity.
- **Attendees** searches by name, register number and code. View pass reopens the original ticket. Export CSV includes all filtered matches. Times in the UI use the device clock, while the CSV uses UTC.
- **Sync center** shows the browser's roster and cached shell, pending events, failed attempts, last acknowledgment and the latest 20 new events. Leave the app open or reopen it for queued receipts to sync.
- **Settings** can replace the local demo with a fresh desk. This deletes local changes and unsent events after confirmation. It does not erase prior server receipts. Use only fictional data.

## Five assumptions

1. The event has 500 seats split equally between AI & Machine Learning, Full Stack Development, Cybersecurity and Cloud Computing.
2. Each normalized college register number can claim one workshop in this roster.
3. A random QR ticket is single-use. The same code can be typed if a camera is unavailable.
4. Staff use the same browser profile for issuance and admission. The demo desk can switch between workshops. Operationally, only one designated desk handles each workshop during an outage.
5. Staff first load the app online, verify the local roster and keep site storage intact. Passes created on another browser are unavailable here.

## Architecture and guarantees

React, TypeScript, Vite and Tailwind provide the UI. Lucide icons, Inter, QRCode and jsQR are bundled locally. The web manifest and service worker cache the built HTML, scripts, styles, font and icon. API calls bypass the cache. Browser network events and an eight-second health probe detect connection changes.

The first run creates 320 fictional students and 214 historical admissions in IndexedDB. Each new desk gets independently generated codes. No seed receipts are uploaded. Dexie live queries refresh counts after committed writes. The local students table has unique code and register-number indexes. Registration checks capacity and uniqueness inside the same transaction as the insert. Reprints only read that row.

Every input method calls the same verification function. Its read/write transaction checks workshop and usage, records the entry and adds a history item and pending operation. A failure rolls back the whole operation. Multiple tabs share IndexedDB for the same origin and profile. Independent profiles cannot coordinate duplicate checks. Offline desk assignment is a staff procedure, not device enforcement.

New issue and entry receipts carry an event UUID, a desk UUID, a pass code, workshop index and timestamp. The server stores these fields without names or college IDs. It accepts identical retries and rejects conflicting IDs or repeated desk/kind/pass combinations. The client removes a queued record only on an exact event-ID acknowledgment. Failed delivery retries while the app is open. The server ledger is not a shared roster or a way to restore cleared browser data.

- `src/db.ts` holds the roster, transaction rules and durable queue.
- `src/main.tsx` implements navigation, ticket rendering, scanning and all workflows.
- `sw.js` is the cache template. `package-worker.mjs` inserts the build hash and file list and embeds the compiled app in a Worker.
- `server.mjs` serves the same Worker with Node's SQLite store in .data. The hosted Worker uses the DB binding. The schema and SQL are under db and drizzle.
- `tests/desk.test.mjs` contains repeatable transaction, QR and receipt tests.

## Deploy a judge-accessible demo

Create a public repository for the project source, excluding .data, .env, node_modules, dist, personal details and the completed participant form. Use a Node web service with Node 24, build command `npm ci && npm run build`, start command `npm start`, a persistent writable .data directory and HTTPS at the site root. The server honors PORT. Use one process with persistent storage. Static file hosting alone cannot run the receipt API.

For a Worker deployment, build the project, bind a D1 database as DB, apply the SQL migration in drizzle and serve dist/server/index.js as the Worker entry. Use the same origin for the UI and API. Test your public URL in a signed-out browser before submitting. An owner-only preview is unsuitable for judges.

This no-login prototype is intended for fictional data. Anyone with access can use the demo. Before real deployment add authenticated desks, controlled exports, rate limiting, audit and retention policies and protected roster distribution.

## Scale and trade-offs

Five hundred arrivals in one minute require about 8.3 admissions per second across the venue. Four single-person desks would queue students even if every database write completed immediately. Separate offline profiles cannot guarantee global registration or entry uniqueness. A second version would use a shared local gate server with atomic unique admissions, a central roster and an assigned fallback desk per workshop during network partitions.
