# Prototype Required API Contract

This document defines the required API for the current web prototype.

## Base

- Prototype mode: in-memory implementation in `src/api/prototypeApi.ts`
- Future backend mode: same contract via HTTP/GraphQL service

## Endpoints / Methods

### 1) List catalog products

- Method: `listCatalogProducts({ seasonId, activityId })`
- Purpose: return bookable rental offer views for catalog UI
- Input:
  - `seasonId: string`
  - `activityId: string`
- Output: `CatalogProductView[]`
- Notes:
  - Data source is `Offer + Inventory + RentalAvailability`
  - Includes shape used directly by `CatalogPage`

### 2) Create booking

- Method: `createBooking({ offerId, userId, quantity, startTime?, endTime? })`
- Purpose: transactional booking action
- Input:
  - `offerId: string`
  - `userId: string`
  - `quantity: number`
  - `startTime?: ISO datetime`
  - `endTime?: ISO datetime`
- Output:
  - `{ booking: Booking, payment: Payment }`
- Behavior:
  - validates offer and availability
  - decrements rental availability
  - creates `Booking`
  - creates `Payment` (platform fee + provider payout)

### 3) Architecture snapshot

- Method: `getArchitectureSnapshot()`
- Purpose: observability/debug/QA for V2 entity graph
- Output:
  - Full collections of entities:
  - `activities`
  - `canonicalProducts`
  - `activityProducts`
  - `providers`
  - `offers`
  - `offerProducts`
  - `rentalDetails`
  - `experienceDetails`
  - `serviceDetails`
  - `inventoryItems`
  - `rentalAvailability`
  - `slotAvailability`
  - `bookings`
  - `payments`
  - `externalMappings`

## Contract Rules

- `Offer` is the single bookable entry point.
- Availability depends on `Offer.type`:
  - `rental -> RentalAvailability`
  - `experience/service -> SlotAvailability`
- Booking is central transaction record.
- Payment is generated from booking.
- Inventory remains first-class and separate from offer definition.

## Migration Path To Real Backend

1. Keep method signatures and response DTOs stable.
2. Replace in-memory store with DB + server API.
3. Move booking/payment logic to backend transaction boundary.
4. Keep frontend integration unchanged.
