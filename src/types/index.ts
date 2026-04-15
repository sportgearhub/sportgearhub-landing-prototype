export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  season: string[];
  price: number;
  priceUnit: 'day' | 'hour';
  image: string;
  distance: number;
  available: boolean;
  rating: number;
  reviewCount: number;
  badge?: string;
  size?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  season: string[];
  count: number;
}

export interface Season {
  id: string;
  name: string;
  label: string;
  image: string;
  color: string;
  categories: string[];
}

export type CatalogAvailability = 'available' | 'limited' | 'unavailable';

export interface CatalogSku {
  id: string;
  name: string;
  capacity: string;
  size: string;
  comfortClass: 'Standard' | 'Comfort' | 'Pro';
  brand?: string;
  availability: CatalogAvailability;
  price: number;
  priceUnit: 'day' | 'hour';
  image: string;
  core?: boolean;
  required?: boolean;
  optional?: boolean;
  addOnFor?: string[];
}

export interface CatalogSubcategory {
  id: string;
  name: string;
  description: string;
  skus: CatalogSku[];
}

export interface CatalogInventoryType {
  id: string;
  name: string;
  description: string;
  subcategories: CatalogSubcategory[];
}

export interface CatalogActivity {
  id: string;
  name: string;
  description: string;
  inventoryTypes: CatalogInventoryType[];
}

export interface CatalogSeason {
  id: string;
  name: string;
  label: string;
  image: string;
  color: string;
  activityIds: string[];
  activities: CatalogActivity[];
  cardFrom?: string;
  cardTo?: string;
  cardBorder?: string;
  cardHoverBorder?: string;
}
