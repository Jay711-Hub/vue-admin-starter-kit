# Vue 3 Admin Starter Kit — 通用管理后台 Starter Kit

A generic Vue 3 admin starter kit: login + 3-role RBAC, dashboard, a full CRUD
module with search/filter, a second CRUD module, record detail pages, Excel
export/import, user management and an operation (audit) log. Runs out of the box
in **local demo mode** (browser IndexedDB via Dexie, no backend needed), with an
optional PocketBase backend.

> **Origin — honest note.** This kit is derived from Jay Qu's personal project
> (a device maintenance system) built with AI-assisted tooling (Workbuddy).
> It is **not** claimed to be hand-written from scratch. The domain wording was
> generalized (hospitals/devices → generic clients/assets); the underlying
> features are the ones that exist in that project — nothing was invented.

## Features (all present in the source)

- **Auth + RBAC** — login, 3 roles (admin / engineer / viewer), route guards
  per role; viewer is read-only.
- **Dashboard** — totals, due/overdue reminders, annual plan summary.
- **Assets CRUD** (generic example module) — list with search/filter, add/edit,
  detail page with linked records.
- **Records** — add/edit maintenance-style records per asset, with cost and
  technician fields.
- **Second CRUD module** — spare-parts / consumables list.
- **Annual matrix** — year view of planned work.
- **Data manager** — Excel export, full-data export, import (import overwrites
  records with the same id; it does not delete existing data).
- **User manager** (admin only) and **operation log** (admin only).
- **PWA** — installable, offline shell via `vite-plugin-pwa`.
- **Tests** — Vitest suite: **65/65 tests pass**, re-run on the kit itself
  on 2026-12-06 (`npm test`, 4 spec files, ~6 s).
- **Hash router** — works on any static host (GitHub Pages, Netlify, etc.).

The UI is in Chinese. There is no zh/en i18n layer in the source; see
"Customizing" below if you need English labels.

## Quickstart

```bash
npm install   # or: npm ci   (lockfile included)
npm run dev   # http://localhost:3001
npm run build # production build -> dist/
npm test      # vitest run
```

No backend needed: the default `DATA_SOURCE_MODE` is `'local'` (IndexedDB).
To use a shared backend, set it to `'pocketbase'` in `src/config.js` and run
your own PocketBase server — the PocketBase binary is **not** included; the
migration files under `pb/pb_migrations/` are.

### Demo login

| Role | Username | Password |
| --- | --- | --- |
| Admin | `admin` | `change-me-on-first-run` |
| Viewer (read-only) | `viewer` | `change-me-on-first-run` |

> ⚠️ **Change these passwords before any shared deployment.** They are
> public demo placeholders baked into the seed data (`src/config.js`).
> The viewer account is read-only; the admin account can edit everything.

## Project structure

```
src/
  api/            Dexie (IndexedDB) layer + datasource switch (local / pocketbase / remote)
  api/datasource/ local.js, pocketbase.js, remote.js, index.js
  components/     AppLayout.vue (sidebar + header), RecordExportCard.vue
  router/         hash router, auth + role guards
  stores/         user store (login state, role helpers)
  utils/          maintenance/date helpers
  views/          Login, Dashboard, DeviceList/Form/Detail (assets CRUD),
                  MaintenanceForm (records), SpareParts, AnnualMatrix,
                  DataManager, UserManager, OperationLog
  config.js       datasource mode + seed demo data (generic, fictional)
tests/           vitest specs (smoke, utils, maintenance, datasource)
pb/pb_migrations/ PocketBase collection migrations (no binary included)
public/          favicon.svg, PWA icons
```

## Customizing

1. **Branding** — search for `Admin Starter` / `管理后台` in
   `index.html`, `src/router/index.js` (`document.title`), `src/views/Login.vue`,
   `src/components/AppLayout.vue`, and the PWA `manifest` in `vite.config.js`.
2. **Base path** — `vite.config.js` `base` is `'/'`. Set it to your sub-path
   (e.g. `'/my-app/'`) when deploying under one.
3. **Seed data** — edit `SEED_DEVICES` / `SEED_RECORDS` / `SEED_USERS` in
   `src/config.js`. Seed data only fills an **empty** database on first load;
   returning visitors keep their existing data. All sample names are fictional
   (示例客户A–E / 示例资产）. Note: the internal data field is still named
   `hospitalName` (customer/site name) — only the visible labels were
   renamed to 客户名称, to avoid a risky rename across the DB schema, API,
   views and tests.
4. **Backend** — `src/config.js`: `DATA_SOURCE_MODE = 'pocketbase'` and
   `POCKETBASE_URL`; apply `pb/pb_migrations/` to your PocketBase instance.

## Add a new CRUD module in ~5 steps

1. Add the collection to the Dexie schema in `src/api/db.js`
   (e.g. `items: 'id, name'`).
2. Add an API wrapper in `src/api/` following `src/api/devices.js`.
3. Copy `src/views/DeviceList.vue` + `DeviceForm.vue` and rename the fields.
4. Add routes in `src/router/index.js` (copy the `devices` block; set
   `meta.roles` — `['admin', 'engineer']` for editing, omit for all roles).
5. Add a menu item in `src/components/AppLayout.vue` and a seed set in
   `src/config.js` if you want demo data.

## What's NOT included

- No backend server or PocketBase binary (migrations only).
- No payment, invoicing, multi-tenant, or native app code.
- No English UI translation (Chinese UI; see Customizing).
- No hosting or deployment account.

## License

MIT — see `LICENSE`. Copyright (c) 2026 Jay Qu.

## Support

30-day bug fixes from purchase (see `SALES.md`). No custom development
included.

---

## 中文说明

通用管理后台 Starter Kit：登录 + 三角色权限（管理员 / 工程师 / 只读访客）、
仪表盘、带搜索筛选的完整增删改查模块、第二个增删改查模块、记录详情页、
Excel 导出/导入、用户管理、操作日志。默认本地演示模式（浏览器 IndexedDB，
无需后端），可选 PocketBase 后端。

- 快速开始：`npm install` → `npm run dev`（http://localhost:3001），
  构建：`npm run build`，测试：`npm test`。
- 演示账号：`viewer` / `change-me-on-first-run`（只读），
  `admin` / `change-me-on-first-run`（管理员）。**共享部署前务必改密码。**
- 来源：由 Jay Qu 的个人项目（设备维保系统，AI 辅助工具 Workbuddy 制作）
  通用化而来，未声称从零手写；功能以源码实际有的为准，没有凭空加功能。
- 售价 $49，含 30 天 bug 修复，不含定制开发。详见 `SALES.md`。
