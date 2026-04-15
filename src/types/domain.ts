
export type OfferType = 'rental' | 'experience' | 'service';
export type ProviderType = 'rental_shop' | 'instructor' | 'venue';
export type ProviderMode = 'internal' | 'external';
export type EntityType =
  | 'activity'
  | 'canonical_product'
  | 'offer'
  | 'provider'
  | 'inventory_item'
  | 'booking'
  | 'payment';

export interface Activity {
  id: string;
  name: string;
  slug: string;
  season: 'summer' | 'winter' | 'all';
}

export interface CanonicalProduct {
  id: string;
  name: string;
  category: string;
  attributes: Record<string, string>;
}

export interface ActivityProduct {
  id: string;
  activity_id: string;
  canonical_product_id: string;
  required: boolean;
}

export interface Provider {
  id: string;
  name: string;
  type: ProviderType;
  mode: ProviderMode;
}

export interface Offer {
  id: string;
  type: OfferType;
  activity_id: string;
  provider_id: string;
  title: string;
  description: string;
  base_price: number;
  currency: string;
  status: 'active' | 'inactive';
}

export interface OfferProduct {
  id: string;
  offer_id: string;
  canonical_product_id: string;
  type: 'included' | 'required';
  quantity: number;
}

export interface RentalDetails {
  offer_id: string;
  pricing_type: 'hour' | 'day';
}

export interface ExperienceDetails {
  offer_id: string;
  duration_minutes: number;
  capacity: number;
  start_time: string;
}

export interface ServiceDetails {
  offer_id: string;
  session_length: number;
  skill_level: string;
}

export interface InventoryItem {
  id: string;
  provider_id: string;
  canonical_product_id: string;
  quantity: number;
  attributes: Record<string, string>;
  status: 'active' | 'maintenance' | 'inactive';
}

export interface RentalAvailability {
  id: string;
  inventory_item_id: string;
  start_date: string;
  end_date: string;
  available_quantity: number;
}

export interface SlotAvailability {
  id: string;
  offer_id: string;
  start_time: string;
  end_time: string;
  capacity: number;
  available_spots: number;
}

export interface Booking {
  id: string;
  offer_id: string;
  provider_id: string;
  user_id: string;
  start_time: string;
  end_time: string;
  quantity: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  total_price: number;
  currency: string;
}

export interface Payment {
  id: string;
  booking_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'paid' | 'failed';
  provider_payout_amount: number;
  platform_fee: number;
}

export interface ExternalMapping {
  id: string;
  provider_id: string;
  external_id: string;
  entity_type: EntityType;
  internal_id: string;
}
