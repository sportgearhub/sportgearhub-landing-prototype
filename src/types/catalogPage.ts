import type { CatalogSku } from './index';

export interface CatalogPageProps {
  season: string;
  city?: string;
  date?: string;
  dateEnd?: string;
  dateMode?: 'days' | 'hours';
  hourStart?: string;
  hourEnd?: string;
  activity?: string;
  people?: string;
  capacity?: string;
  size?: string;
  comfortClass?: string;
  typeFilter?: string;
  offerType?: 'rental' | 'experience' | 'service';
  group?: string;
  subcategory?: string;
}

export type Pack = {
  id: string;
  title: string;
  targetGroup: 'Solo' | 'Couple' | 'Family' | 'Group';
  summary: string;
  items: string[];
  price: number;
  accent: string;
};

export type FilterState = {
  capacities: string[];
  sizes: string[];
  classes: string[];
  maxPrice: number;
  type: string;
};

export type CanonicalProduct = {
  id: string;
  name: string;
  image: string;
  price: number;
  priceUnit: CatalogSku['priceUnit'];
  available: boolean;
  capacity: string;
  size: string;
  comfortClass: CatalogSku['comfortClass'];
  brand?: string;
  activityId: string;
  activityName: string;
  seasonId: string;
  inventoryTypeId: string;
  inventoryTypeName: string;
  sectionLabel: string;
  taxonomyTypeId: string;
  taxonomyTypeName: string;
  taxonomyGroupName: string;
  subcategoryId: string;
  subcategoryName: string;
  type: string;
  description: string;
  tags: string[];
  core?: boolean;
  required?: boolean;
  optional?: boolean;
  addOnFor?: string[];
};

export type CanonicalProductGroup = {
  id: string;
  name: string;
  sectionId: string;
  sectionLabel: string;
  description: string;
  offers: CanonicalProduct[];
  minPrice: number;
  averageRating: number;
  availableOffers: number;
  totalOffers: number;
  tags: string[];
};

export type QuickViewProduct = CanonicalProductGroup | null;
