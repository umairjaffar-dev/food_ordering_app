# Shah G Foods — Multi-Branch Food Ordering & Delivery App

A single-tenant, multi-branch (35 locations), bilingual (English/Urdu) food ordering and delivery
platform. See the original scope document for full functional/non-functional requirements.

This repo is being built **step by step** for learning purposes, following the build order below.
Each step adds one working slice of functionality on top of the previous one.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components, TypeScript)
- **Validation:** Zod (client + server)
- **Global state:** Zustand (auth, cart, selected branch, language)
- **Server state:** TanStack Query
- **Auth:** Neon Auth (lives inside the Neon Postgres database)
- **Database:** PostgreSQL (Neon.tech), raw SQL via `@neondatabase/serverless` (no ORM)
- **Real-time:** Socket.io (separate Node server, see `socket-server/`)
- **Images:** Cloudinary
- **Maps:** Leaflet + OpenStreetMap
- **Payments:** Safepay (v1.1)
- **Styling:** Tailwind CSS

## Project Structure

```
app/
  (customer)/        Public storefront — maps to "/" and its sub-routes.
    menu/             Branch-scoped menu browsing
    cart/             Cart management
    checkout/         Address + payment + order confirmation
    orders/           Order history
    orders/[orderId]/ Live order tracking (status + rider map)
    account/          Saved addresses, profile
  (auth)/             Login / signup — Neon Auth
  (branch-admin)/     Everything under /branch/* — one Branch Manager's scoped dashboard
    layout.tsx         Sidebar shell for this section
    branch/dashboard/  Live incoming order alerts
    branch/orders/     Order queue + status progression
    branch/menu/       Per-branch menu CRUD
    branch/riders/     Rider creation, availability, assignment
    branch/analytics/  Branch-level sales reports
  (super-admin)/      Everything under /admin/* — HQ / owner dashboard
    layout.tsx         Sidebar shell for this section
    admin/dashboard/   Live status of all 35 branches
    admin/branches/    Branch CRUD
    admin/users/       Branch Manager / rider account management
    admin/menu-template/ Master menu template new branches inherit
    admin/analytics/   Company-wide analytics
  api/
    webhooks/safepay/ Safepay payment webhook receiver (verifies signature)

components/
  ui/                 Generic, app-agnostic primitives (Button, Input, Modal, etc.)
  customer/           Components only used in the customer storefront
  branch-admin/       Components only used in the branch dashboard
  super-admin/        Components only used in the HQ dashboard
  shared/             Cross-cutting components (LanguageToggle, MapView, OrderStatusBadge)

lib/
  db/
    client.ts          Neon serverless SQL client setup
    queries/            Raw parameterized SQL functions, one file per table
  auth/                 Session helpers + role guards (RBAC), used by pages/route handlers
  validations/          Zod schemas mirroring each DB table (single source of truth for shapes)
  socket/               Client-side Socket.io connection helper
  utils/                Small framework-agnostic helpers (e.g. Haversine distance)

store/                Zustand stores: auth, cart, selected-branch, language
types/                Shared TypeScript types/interfaces derived from Zod schemas
messages/             Static UI translation strings (en.json / ur.json)

db/
  migrations/          Hand-written .sql migration files (no ORM), run via Neon SQL Editor
  seed.sql              Sample data for local development (added later)

socket-server/        Separate, independently deployed Node.js app (Render/Railway)
  src/                  Socket.io server: auth'd broadcast of order status + rider GPS events

proxy.ts               (Next.js 16) route-level auth guard — replaces the old "middleware.ts"
```

### Why route groups like `(customer)`, `(branch-admin)`, `(super-admin)`, `(auth)`?

Parenthesized folders in the App Router are **route groups** — they organize files without
adding a URL segment. So `app/(customer)/menu/page.tsx` is served at `/menu`, not
`/(customer)/menu`. This lets us:

- Give each role its own `layout.tsx` (e.g. the admin/branch dashboards get a sidebar shell,
  the customer storefront doesn't).
- Keep role-specific code physically separated, which matters a lot here since **data isolation
  between branches and roles is a hard security requirement** (NFR: Data Isolation).

Route groups are an organizational convenience only — they are **not** a security boundary. Every
page, Server Action, and API route still must independently re-check the caller's role/branch
server-side, which is what `lib/auth/rbac.ts` and `proxy.ts` will do together in the next step.

### Important Next.js 16 note

This project uses Next.js 16, which **renamed `middleware.ts` to `proxy.ts`** (functionally the
same file convention, new name). We'll use `proxy.ts` at the project root once auth exists, to
redirect unauthenticated/wrong-role users away from protected routes — but per Next.js's own
guidance, proxy-level checks are a first line of defense only; every Server Action/Route Handler
must also re-verify the session and role itself.

## Build Order

1. **Project setup** *(this step)* — Next.js scaffold, folder structure, `.env.example`.
2. **Database design** — SQL table definitions + matching Zod schemas.
3. **Auth & roles** — Neon Auth, `app_role` column, `proxy.ts` + server-side role guards.
4. **Super Admin: Branch CRUD** — everything else depends on branches existing.
5. **Branch Manager: Menu management**.
6. **Customer: Location detection + nearest branch + menu browsing**.
7. **Customer: Cart + Checkout (COD only)**.
8. **Branch Manager: Order queue + status updates**.
9. **Real-time layer**: Socket.io server + live order status.
10. **Rider system**: accounts, assignment, GPS broadcasting.
11. **Live tracking map** on the customer order page.
12. **Analytics**: branch-level, then company-wide.
13. **Bilingual pass** (EN/UR) across all pages.
14. **Card payments** (Safepay sandbox).
15. **Deployment & CI/CD polish**.

## Getting Started

```bash
npm install
cp .env.example .env.local   # then fill in real values as each step requires them
npm run dev
```
