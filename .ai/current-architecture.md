# Sportgearhub Current Architecture (Prototype)

## Scope

This repository is a web prototype (Vite + React + TypeScript) that now follows V2 domain concepts using static in-memory data.

## Runtime Architecture

- `Presentation Layer`: hash-routed React pages (`home`, `season`, `catalog`)
- `Application Layer`: page-level filtering, grouping, quick-view, and booking actions
- `Domain Layer`: V2 entities (`Activity`, `Offer`, `InventoryItem`, `Booking`, `Payment`, etc.)
- `Data Layer`: in-memory seed generated from static catalog fixtures
- `API Layer`: async functions in `src/api/prototypeApi.ts` that emulate backend endpoints

## Domain Alignment to V2

Implemented entities in code:

- Activity
- CanonicalProduct
- ActivityProduct
- Provider
- Offer
- OfferProduct
- RentalDetails
- ExperienceDetails
- ServiceDetails
- InventoryItem
- RentalAvailability
- SlotAvailability
- Booking
- Payment
- ExternalMapping

## Current Data Flow

1. `src/data/catalog.ts` keeps rich static inventory fixtures for the prototype.
2. `src/api/prototypeApi.ts` normalizes fixtures into V2 domain entities.
3. `CatalogPage` loads products through `listCatalogProducts()` (API layer), not direct raw fixture traversal.
4. "Add" action calls `createBooking()` which creates `Booking + Payment` and updates `RentalAvailability` in memory.

## What Is Still Prototype-Level

- No persistent database yet (in-memory only)
- No auth/identity service (uses `prototype-user`)
- No external provider sync jobs yet (only static `ExternalMapping` records)
- No server process yet (API contract emulated inside frontend runtime)

## Why This Matters

The UI can now evolve with stable backend contracts while still running with test static data in the browser.
