import type { CanonicalProduct as CatalogProductView } from '../types/catalogPage';
import type {
  Activity,
  ActivityProduct,
  Booking,
  CanonicalProduct,
  ExperienceDetails,
  ExternalMapping,
  InventoryItem,
  Offer,
  OfferProduct,
  Payment,
  Provider,
  RentalAvailability,
  RentalDetails,
  ServiceDetails,
  SlotAvailability,
} from '../types/domain';

export interface ListCatalogProductsInput {
  seasonId: string;
  activityId: string;
  offerType?: 'rental' | 'experience' | 'service';
}

export interface CreateBookingInput {
  offerId: string;
  userId: string;
  quantity: number;
  startTime?: string;
  endTime?: string;
}

export interface CreateBookingOutput {
  booking: Booking;
  payment: Payment;
}

export interface ArchitectureSnapshot {
  activities: Activity[];
  canonicalProducts: CanonicalProduct[];
  activityProducts: ActivityProduct[];
  providers: Provider[];
  offers: Offer[];
  offerProducts: OfferProduct[];
  rentalDetails: RentalDetails[];
  experienceDetails: ExperienceDetails[];
  serviceDetails: ServiceDetails[];
  inventoryItems: InventoryItem[];
  rentalAvailability: RentalAvailability[];
  slotAvailability: SlotAvailability[];
  bookings: Booking[];
  payments: Payment[];
  externalMappings: ExternalMapping[];
}

export interface RequiredPrototypeApi {
  listCatalogProducts(input: ListCatalogProductsInput): Promise<CatalogProductView[]>;
  createBooking(input: CreateBookingInput): Promise<CreateBookingOutput>;
  getArchitectureSnapshot(): Promise<ArchitectureSnapshot>;
}
