# GENERALIZATION.md — what changes between source and kit

Source: `Jay711-Hub/maintenance-system-`, branch `main`, HEAD at build time
`b84d25f` ("Seed records: add missing id fields…"). Clone inspected by
plain-text reading only on 2026-12-06.

## Source file inventory (what the kit is built from)

```
.github/workflows/pages.yml   (excluded from kit — buyer deploys their own way)
.gitignore
index.html, package.json, package-lock.json, vite.config.js
public/favicon.svg, public/icons.svg, public/pwa-192x192.svg, public/pwa-512x512.svg
src/App.vue, src/main.js, src/config.js
src/api/db.js, devices.js, maintenance.js, snapshot.js, user.js
src/api/datasource/index.js, local.js, pocketbase.js, remote.js
src/components/AppLayout.vue, RecordExportCard.vue
src/router/index.js
src/stores/user.js
src/utils/maintenance.js
src/views/Dashboard.vue, DeviceList.vue, DeviceForm.vue, DeviceDetail.vue,
  MaintenanceForm.vue, SpareParts.vue, AnnualMatrix.vue, DataManager.vue,
  UserManager.vue, OperationLog.vue, Login.vue
src/config.js
tests/setup.js, smoke.spec.js, utils.spec.js, maintenance.spec.js,
  datasource.spec.js
pb/pb_migrations/ (14 files, PocketBase collection migrations)
Docs in source (excluded from kit): README.md, GUIDE.md, WORK_LOG.md,
  DEVELOPMENT_PLAN.md, REFACTOR_PLAN.md, TEACH_PLAN.md, UPGRADE.md, BACKUP.md
Scripts in source (excluded from kit): startup.bat, backup.bat
```

Stack (from `package.json`): Vue 3.5, Vite 8, Element Plus 2.14 (+ icons),
Dexie 4 (IndexedDB), PocketBase JS SDK 0.27, xlsx, Vitest 4 + jsdom +
fake-indexeddb. Dev server port 3001. Hash router (static-host friendly).

## Verified facts about the source (by reading, not by running)

- RBAC: routes carry `meta.roles`; admin/engineer can edit, viewer read-only;
  `users` and `logs` routes are admin-only; `spare-parts` is admin/engineer.
- Login: username/password, validation rule max 64 chars (fixed from 20 in
  commit `9e98618`); demo accounts `admin` / `viewer`, both password
  `change-me-on-first-run` (22 chars).
- Seed data: 5 devices, 6 records, 2 users; next-maintenance dates in the
  future (2026-12-12, 2027-01-05, 2027-01-20, 2027-02-04, 2027-03-06);
  records carry ids `seed-rec-1`…`seed-rec-6`.
- Seed fills only an **empty** database on first load (`src/api/db.js`:
  `initMigration`); there is no in-app reset/clear button.
- No i18n files exist — the UI is Chinese-only.
- Tests: 4 spec files; the source project was reported 65/65 passing on
  2026-12-06 by a prior local check (not re-run in this build — see BLOCKED.md).

## Rename / replacement map (to apply to the source files)

| Where | Source value | Kit value |
|---|---|---|
| `package.json` name/version | `maintenance-system` / 1.0.0 | `vue-admin-starter-kit` / 0.1.0 |
| `package.json` scripts | `serve` (pocketbase.exe), `backup` (backup.bat) | removed |
| `index.html` title, `router` document.title suffix, `Login.vue` title, `AppLayout.vue` logo text | 设备维保管理系统 / 设备维保管理 | Admin Starter Kit / 管理后台 |
| `vite.config.js` base | `'/maintenance-system-/'` | `'/'` |
| `vite.config.js` PWA manifest name/short_name/description | 设备维保管理系统 / 维保管理 / 医疗设备维保记录管理系统 | Admin Starter Kit / Admin Starter / 通用管理后台系统 |
| `src/config.js` SEED_DEVICES `hospitalName` | 示例医院A–E（演示） | 示例客户A–E（演示） |
| `src/config.js` `category` | 影像设备 / 生命支持 / 检验设备 / 手术设备 | 办公设备 / 生产设备 / 检测设备 / 仓储设备 |
| `src/config.js` `machineCode` | CT-001 / VENT-208 / BIO-512 / MRI-007 / SURG-330 | AST-001 / AST-002 / AST-003 / AST-004 / AST-005 |
| `src/config.js` `modelConfig` | Siemens / Mindray / Beckman / GE / Stryker model names | generic model names (Model A-100 etc.) |
| `src/config.js` `location` | 影像楼/CT室、ICU、检验科、手术室 | 通用地点（A栋 3 楼、北区仓库等） |
| `src/config.js` `contactPerson` | 张主任 / 李护士长 / 王技师 / 陈工程师 / 刘主任 | 示例联系人A–E |
| `src/config.js` SEED_RECORDS `deviceName` | 示例医院X（演示） / CODE | 示例客户X（演示） / AST-00X |
| `src/config.js` SEED_RECORDS `technician`/`content` | 赵师傅、厂家工程师 + device-specific text | keep roles, generalize content to match new asset types |
| Tests referencing 医院/设备 names | hospital-specific strings | updated to the generic names above |
| Docs | source README/GUIDE/WORK_LOG etc. | replaced by kit README/QUICKSTART/CHANGELOG/SALES |
| Excluded files | — | `startup.bat`, `backup.bat`, `.github/workflows/pages.yml`, internal plan/log docs, `node_modules/`, `dist/`, binaries |

## Verification status — UPDATED 2026-12-06 18:50 HKT (kit re-run)

- **Build: PASSED.** `npm ci` (460 packages), `npm run build` in 3.78 s,
  `dist/` 2.1 MB, PWA precache 42 entries. Built bundle checked: no
  示例医院 / real hospital names / `maintenance-system` strings.
- **Tests: 65/65 PASSED** (`npm test`, 4 spec files, ~6 s). Seed log in the
  run confirms 5 devices, 6 records (`seed-rec-1`…`seed-rec-6`), 2 users.
- **Deployed demo (source, not kit):** the source demo at
  `https://jay711-hub.github.io/maintenance-system-/` was verified live on
  2026-12-06 (viewer login works, dashboard + 5 sample devices load).
- **Bundle check:** the source's deployed JS bundle was verified to contain
  the new seed dates and the 6 record ids on 2026-12-06.
- **Deviation from the plan:** the internal data field name `hospitalName`
  was kept (it means customer/site name); only visible UI labels were
  renamed to 客户名称, to avoid a risky rename across the DB schema, API,
  views and tests. Documented in the kit README. UI labels 医院信息/医院地址
  were also renamed; test hospital names (北京协和 etc.) were replaced with
  示例客户A–C.
