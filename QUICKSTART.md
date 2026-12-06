# QUICKSTART — 5 minutes

## 1. Install

```bash
npm install
```

Requires Node 20+ (built and tested against Node 24 in the source project).
`package-lock.json` is included, so `npm ci` also works.

## 2. Run

```bash
npm run dev
```

Open http://localhost:3001 (Vite default for this kit).

## 3. Log in (demo accounts)

- Viewer (read-only): `viewer` / `change-me-on-first-run`
- Admin: `admin` / `change-me-on-first-run`

Change these passwords in `src/config.js` (`SEED_USERS`) before sharing the
app with anyone. The login form accepts passwords of 4–64 characters.

## 4. Try the flows

1. **Dashboard** — totals, due/overdue reminders, annual plan.
2. **资产管理 (Assets)** — search/filter, open an asset, see its records;
   add or edit (admin/engineer only).
3. **备件消耗 (Spare parts)** — the second CRUD module.
4. **年度矩阵** — year view.
5. **数据管理** — export Excel / export all data / import.
   Import overwrites records with the same id; it never deletes data.
6. **用户管理 / 操作日志** — admin only.

## 5. Build for production

```bash
npm run build   # -> dist/
npm test        # vitest run
```

The router is hash-based, so `dist/` works on any static host
(GitHub Pages, Netlify, Vercel static, nginx). If you deploy under a
sub-path, set `base` in `vite.config.js` (e.g. `'/my-app/'`).

## 6. Reset the demo data

Seed data only fills an **empty** database on first load. To see fresh seed
data after changing `src/config.js`, clear the site's browser data
(IndexedDB) for the demo origin, or open the app in a fresh browser profile.
The app has no in-app "reset demo data" button.

## 7. Switch to PocketBase (optional)

1. Download and run your own PocketBase server.
2. Apply the migrations in `pb/pb_migrations/`.
3. In `src/config.js`: set `DATA_SOURCE_MODE = 'pocketbase'` and
   `POCKETBASE_URL` to your server.
