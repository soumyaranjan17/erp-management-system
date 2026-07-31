# NexusERP — Enterprise Resource Planning System

A production-grade ERP frontend built with React 19, React Router, React Hook Form,
Chart.js, and Bootstrap 5's grid system — styled to match modern enterprise ERPs
(Oracle Fusion, SAP Fiori, Zoho Books, Odoo Enterprise).

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build to /dist
npm run preview    # preview the production build
```

**Demo login** (shown on the login screen):
- `admin@nexuserp.com` / `admin123` — Administrator
- `sales@nexuserp.com` / `sales123` — Sales Manager

## Architecture

```
src/
  layouts/MainLayout/   Navbar, Sidebar, PageHeader, MainLayout shell
  components/ui/        Reusable UI kit (Button, Input, DataTable, Modal, ...)
  components/           ProtectedRoute, ErrorBoundary
  context/               AuthContext, DataContext, ToastContext, UIContext
  hooks/                 useDataTable, useLocalStorage
  constants/             menu.js, masterConfigs.js, transactionConfigs.js,
                         extraConfigs.js, seedData.js
  features/              dashboard, masters, transactions, inventory,
                         finance, reports, hr/crm (via extraConfigs), settings, auth
  routes/                AppRoutes.jsx (lazy-loaded routes)
  utils/                 validators, export (CSV/Excel/PDF/print), helpers
```

### Why config-driven modules?

Rather than hand-coding ~40 nearly-identical CRUD pages (one per Master +
Transaction module), two generic engines read declarative config objects:

- **`MasterModulePage.jsx`** + **`masterConfigs.js`** / **`extraConfigs.js`**
  power all 20 Master modules (Country, Product, Customer, ...) plus the
  CRM/HR simple-list modules (Leads, Contacts, Attendance, Leave, Payroll).
  Adding a 21st master is a config entry, not a new page.
- **`TransactionModulePage.jsx`** + **`transactionConfigs.js`** power all 14
  transaction types (Quotation → Returns) with line items, tax calculation,
  and running totals.

Every module gets full working Add / Edit / View / Delete / Search / Sort /
Pagination / Bulk-delete / CSV / Excel / PDF / Print for free.

### Data layer

`DataContext` is a generic CRUD store persisted to `localStorage`, seeded
from `constants/seedData.js`. Its `list/create/update/remove` contract
mirrors what a real REST client would expose, so swapping in the Spring
Boot API later means changing `DataContext.jsx` only — no consumer changes.

### Adding a new Master module

```js
// constants/masterConfigs.js
myModule: {
  title: 'My Module', plural: 'My Modules',
  fields: [{ name: 'name', label: 'Name', type: 'text', required: true }, ...],
  columns: [{ key: 'name', label: 'Name', sortable: true }, ...],
}
```
Then add a sidebar entry in `constants/menu.js` pointing to `/masters/myModule`.

## Backend integration (next steps)

The frontend is JWT-ready:
- `AuthContext.login()` is already shaped like a `POST /api/auth/login` call —
  swap the `setTimeout` mock for an `axios.post` call.
- `DataContext` can be swapped to call REST endpoints
  (`GET/POST/PUT/DELETE /api/{module}`) instead of `localStorage`.
- Protected routes and role data are already wired through `AuthContext`,
  ready for Spring Security + JWT on the backend.

## Notes on scope

This is a frontend-only deliverable (no Spring Boot/MySQL server is running).
`npm install` requires network access — run it locally.
