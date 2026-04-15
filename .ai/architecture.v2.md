# 📦 Sportgearhub — Unified Architecture (V2)

## 🧭 Core Principles

- **Offer = единая точка входа (всё, что можно забронировать)**
- **Inventory остаётся first-class сущностью**
- **Availability зависит от типа Offer**
- **Booking — центральная транзакционная сущность**
- **CanonicalProduct — нормализация оборудования**
- **Control Plane ↔ Execution Plane (Provider Systems)**

---

# 🧱 1. Domain Model

## 1.1 Activities

```yaml
Activity:
  id: uuid
  name: string        # SUP, Climbing, Skiing
  slug: string
  season: enum        # summer | winter | all
```

---

## 1.2 Canonical Products

```yaml
CanonicalProduct:
  id: uuid
  name: string        # SUP Board, Wetsuit
  category: string
  attributes: jsonb   # size, skill level, etc.
```

---

## 1.3 Activity → Product Mapping

```yaml
ActivityProduct:
  id: uuid
  activity_id: uuid
  canonical_product_id: uuid
  required: boolean
```

---

## 1.4 Providers

```yaml
Provider:
  id: uuid
  name: string
  type: enum          # rental_shop | instructor | venue
  mode: enum          # internal | external
```

---

# 🎯 2. Offer Layer

```yaml
Offer:
  id: uuid
  type: enum          # rental | experience | service

  activity_id: uuid
  provider_id: uuid

  title: string
  description: text

  base_price: decimal
  currency: string

  status: enum        # active | inactive
```

---

## 2.2. Offer Products

```yaml
OfferProduct:
  id: uuid
  offer_id: uuid
  canonical_product_id: uuid
  type: enum          # included | required
  quantity: int
```

---

## 2.3 Offer Specializations

```yaml
RentalDetails:
  offer_id: uuid
  pricing_type: enum   # hour | day
```

---

## 2.4 Experience Details

```yaml
ExperienceDetails:
  offer_id: uuid
  duration_minutes: int
  capacity: int
  start_time: datetime
```

---

## 2.5 Service Details

```yaml
ServiceDetails:
  offer_id: uuid
  session_length: int
  skill_level: string
```

---

# 📦 3. Inventory

```yaml
InventoryItem:
  id: uuid
  provider_id: uuid
  canonical_product_id: uuid
  quantity: int
  attributes: jsonb
  status: enum
```

---

# 🕒 4. Availability

```yaml
RentalAvailability:
  id: uuid
  inventory_item_id: uuid
  start_date: date
  end_date: date
  available_quantity: int
```

```yaml
SlotAvailability:
  id: uuid
  offer_id: uuid
  start_time: datetime
  end_time: datetime
  capacity: int
  available_spots: int
```

---

# 📘 5. Booking

```yaml
Booking:
  id: uuid
  offer_id: uuid
  provider_id: uuid
  user_id: uuid
  start_time: datetime
  end_time: datetime
  quantity: int
  status: enum
  total_price: decimal
  currency: string
```

---

# 💳 6. Payments

```yaml
Payment:
  id: uuid
  booking_id: uuid
  amount: decimal
  currency: string
  status: enum
  provider_payout_amount: decimal
  platform_fee: decimal
```

---

# 🔌 7. Integration

```yaml
ExternalMapping:
  id: uuid
  provider_id: uuid
  external_id: string
  entity_type: enum
  internal_id: uuid
```

---

# 🧩 Mermaid Diagram

```mermaid
erDiagram

  Activity ||--o{ Offer : "categorizes"
  Provider ||--o{ Offer : "creates"

  Activity ||--o{ ActivityProduct : "defines"
  CanonicalProduct ||--o{ ActivityProduct : "mapped to"

  Offer ||--o{ OfferProduct : "includes/requires"
  CanonicalProduct ||--o{ OfferProduct : "used in"

  Provider ||--o{ InventoryItem : "owns"
  CanonicalProduct ||--o{ InventoryItem : "represents"

  InventoryItem ||--o{ RentalAvailability : "has"

  Offer ||--o{ SlotAvailability : "has"

  Offer ||--o{ Booking : "booked via"
  Provider ||--o{ Booking : "fulfills"

  Booking ||--|| Payment : "paid by"

  Provider ||--o{ ExternalMapping : "maps"
```
