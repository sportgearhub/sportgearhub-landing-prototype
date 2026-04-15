# Sportgearhub Landing Prototype

Web prototype aligned with V2 architecture using static in-memory data.

## Run

```bash
npm install
npm run dev
```

Open the local Vite URL (usually `http://localhost:5173`).

## Architecture

- UI: React pages and components
- Domain: V2 entities in `src/types/domain.ts`
- API contract: `src/api/requiredApi.ts`
- API implementation (static/in-memory): `src/api/prototypeApi.ts`
- Seed fixtures: `src/data/catalog.ts`

## Prototype Docs

- Current architecture: `.ai/current-architecture.md`
- Required API contract: `.ai/prototype-required-api.md`
- Target V2 reference: `.ai/architecture.v2.md`

## Current Behavior

- Catalog page loads products from API layer (`listCatalogProducts`)
- Booking button creates `Booking + Payment` (`createBooking`)
- Availability is decremented in memory after booking
- No backend/database yet; safe static test data only

## GitHub Pages

- Build output is configured for a relative base path in `vite.config.ts`
- Deploys run from `.github/workflows/deploy.yml`
- GitHub repo setting still needed: `Settings -> Pages -> Source -> GitHub Actions`
- Workflow triggers on pushes to `production`
