
import { catalogSeasons } from '../data/catalog';
import type { CatalogSeason, CatalogSku } from '../types';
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
import type { RequiredPrototypeApi } from './requiredApi';

type CatalogMeta = {
  seasonId: string;
  seasonName: string;
  activityId: string;
  activityName: string;
  inventoryTypeId: string;
  inventoryTypeName: string;
  subcategoryId: string;
  subcategoryName: string;
  description: string;
  sku: CatalogSku;
};

type Seed = {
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
  externalMappings: ExternalMapping[];
  catalogMetaByOfferId: Map<string, CatalogMeta>;
  inventoryByOfferId: Map<string, InventoryItem>;
  bookings: Booking[];
  payments: Payment[];
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function seasonBucket(id: string): Activity['season'] {
  if (id === 'winter') return 'winter';
  if (id === 'summer') return 'summer';
  return 'all';
}

function availabilityToQuantity(availability: CatalogSku['availability']) {
  if (availability === 'available') return 12;
  if (availability === 'limited') return 4;
  return 0;
}

function buildSeed(seasons: CatalogSeason[]): Seed {
  const activities: Activity[] = [];
  const canonicalProducts: CanonicalProduct[] = [];
  const activityProducts: ActivityProduct[] = [];
  const providers: Provider[] = [];
  const offers: Offer[] = [];
  const offerProducts: OfferProduct[] = [];
  const rentalDetails: RentalDetails[] = [];
  const experienceDetails: ExperienceDetails[] = [];
  const serviceDetails: ServiceDetails[] = [];
  const inventoryItems: InventoryItem[] = [];
  const rentalAvailability: RentalAvailability[] = [];
  const slotAvailability: SlotAvailability[] = [];
  const externalMappings: ExternalMapping[] = [];
  const catalogMetaByOfferId = new Map<string, CatalogMeta>();
  const inventoryByOfferId = new Map<string, InventoryItem>();
  const bookings: Booking[] = [];
  const payments: Payment[] = [];

  const activityIds = new Set<string>();
  const canonicalIds = new Set<string>();
  const providerIds = new Set<string>();

  const today = new Date();
  const startDate = today.toISOString().slice(0, 10);
  const endDate = new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  for (const season of seasons) {
    for (const activity of season.activities) {
      if (!activityIds.has(activity.id)) {
        activityIds.add(activity.id);
        activities.push({
          id: activity.id,
          name: activity.name,
          slug: slugify(activity.name),
          season: seasonBucket(season.id),
        });
      }

      const providerId = `provider-${activity.id}`;
      if (!providerIds.has(providerId)) {
        providerIds.add(providerId);
        providers.push({
          id: providerId,
          name: `${activity.name} Hub`,
          type: 'rental_shop',
          mode: 'internal',
        });
      }

      for (const inventoryType of activity.inventoryTypes) {
        for (const subcategory of inventoryType.subcategories) {
          const canonicalId = `cp-${activity.id}-${subcategory.id}`;
          if (!canonicalIds.has(canonicalId)) {
            canonicalIds.add(canonicalId);
            canonicalProducts.push({
              id: canonicalId,
              name: subcategory.name,
              category: inventoryType.name,
              attributes: { activity: activity.id, subcategory: subcategory.id },
            });
            activityProducts.push({
              id: `ap-${activity.id}-${subcategory.id}`,
              activity_id: activity.id,
              canonical_product_id: canonicalId,
              required: inventoryType.id === 'required-gear',
            });
          }

          for (const sku of subcategory.skus) {
            const offerId = `offer-${season.id}-${activity.id}-${sku.id}`;
            const inventoryId = `inventory-${offerId}`;
            offers.push({
              id: offerId,
              type: 'rental',
              activity_id: activity.id,
              provider_id: providerId,
              title: sku.name,
              description: subcategory.description || inventoryType.description,
              base_price: sku.price,
              currency: 'EUR',
              status: sku.availability === 'unavailable' ? 'inactive' : 'active',
            });
            offerProducts.push({
              id: `op-${offerId}`,
              offer_id: offerId,
              canonical_product_id: canonicalId,
              type: sku.required ? 'required' : 'included',
              quantity: 1,
            });
            rentalDetails.push({
              offer_id: offerId,
              pricing_type: sku.priceUnit,
            });
            const item: InventoryItem = {
              id: inventoryId,
              provider_id: providerId,
              canonical_product_id: canonicalId,
              quantity: availabilityToQuantity(sku.availability),
              attributes: {
                size: sku.size,
                capacity: sku.capacity,
                class: sku.comfortClass,
                season: season.id,
                activity: activity.id,
              },
              status: sku.availability === 'unavailable' ? 'inactive' : 'active',
            };
            inventoryItems.push(item);
            inventoryByOfferId.set(offerId, item);
            rentalAvailability.push({
              id: `ra-${offerId}`,
              inventory_item_id: inventoryId,
              start_date: startDate,
              end_date: endDate,
              available_quantity: availabilityToQuantity(sku.availability),
            });
            externalMappings.push({
              id: `ext-${offerId}`,
              provider_id: providerId,
              external_id: `ext-${sku.id}`,
              entity_type: 'offer',
              internal_id: offerId,
            });
            catalogMetaByOfferId.set(offerId, {
              seasonId: season.id,
              seasonName: season.name,
              activityId: activity.id,
              activityName: activity.name,
              inventoryTypeId: inventoryType.id,
              inventoryTypeName: inventoryType.name,
              subcategoryId: subcategory.id,
              subcategoryName: subcategory.name,
              description: subcategory.description || inventoryType.description,
              sku,
            });
          }
        }
      }

      const experienceOfferId = `offer-${season.id}-${activity.id}-guided-experience`;
      offers.push({
        id: experienceOfferId,
        type: 'experience',
        activity_id: activity.id,
        provider_id: providerId,
        title: `${activity.name} Guided Experience`,
        description: `Instructor-led ${activity.name.toLowerCase()} session for small groups.`,
        base_price: 79,
        currency: 'EUR',
        status: 'active',
      });
      experienceDetails.push({
        offer_id: experienceOfferId,
        duration_minutes: 120,
        capacity: 6,
        start_time: `${startDate}T10:00:00.000Z`,
      });
      slotAvailability.push({
        id: `sa-${experienceOfferId}`,
        offer_id: experienceOfferId,
        start_time: `${startDate}T10:00:00.000Z`,
        end_time: `${startDate}T12:00:00.000Z`,
        capacity: 6,
        available_spots: 6,
      });

      const serviceOfferId = `offer-${season.id}-${activity.id}-coach-service`;
      offers.push({
        id: serviceOfferId,
        type: 'service',
        activity_id: activity.id,
        provider_id: providerId,
        title: `${activity.name} Coaching`,
        description: `Private coaching session for ${activity.name.toLowerCase()}.`,
        base_price: 55,
        currency: 'EUR',
        status: 'active',
      });
      serviceDetails.push({
        offer_id: serviceOfferId,
        session_length: 60,
        skill_level: 'beginner',
      });
      slotAvailability.push({
        id: `sa-${serviceOfferId}`,
        offer_id: serviceOfferId,
        start_time: `${startDate}T13:00:00.000Z`,
        end_time: `${startDate}T14:00:00.000Z`,
        capacity: 2,
        available_spots: 2,
      });
    }
  }

  return {
    activities,
    canonicalProducts,
    activityProducts,
    providers,
    offers,
    offerProducts,
    rentalDetails,
    experienceDetails,
    serviceDetails,
    inventoryItems,
    rentalAvailability,
    slotAvailability,
    externalMappings,
    catalogMetaByOfferId,
    inventoryByOfferId,
    bookings,
    payments,
  };
}

const db = buildSeed(catalogSeasons);

function wait(ms = 60) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function availabilityByOffer(offerId: string) {
  const inventory = db.inventoryByOfferId.get(offerId);
  if (!inventory) return 0;
  return db.rentalAvailability.find((row) => row.inventory_item_id === inventory.id)?.available_quantity ?? 0;
}

export async function listCatalogProducts(args: {
  seasonId: string;
  activityId: string;
  offerType?: 'rental' | 'experience' | 'service';
}): Promise<CatalogProductView[]> {
  await wait();
  const { seasonId, activityId, offerType = 'rental' } = args;
  const result: CatalogProductView[] = [];
  for (const offer of db.offers) {
    if (!(offer.type === offerType && offer.activity_id === activityId && offer.status === 'active')) continue;
    const meta = db.catalogMetaByOfferId.get(offer.id);
    if (offer.type === 'rental') {
      if (!meta || meta.seasonId !== seasonId) continue;
      const quantity = availabilityByOffer(offer.id);
      const sku = meta.sku;
      result.push({
        id: offer.id,
        name: offer.title,
        image: sku.image,
        price: offer.base_price,
        priceUnit: sku.priceUnit,
        available: quantity > 0,
        capacity: sku.capacity,
        size: sku.size,
        comfortClass: sku.comfortClass,
        brand: sku.brand,
        activityId: meta.activityId,
        activityName: meta.activityName,
        seasonId: meta.seasonId,
        inventoryTypeId: meta.inventoryTypeId,
        inventoryTypeName: meta.inventoryTypeName,
        sectionLabel: meta.inventoryTypeName,
        taxonomyTypeId: meta.subcategoryId,
        taxonomyTypeName: meta.subcategoryName,
        taxonomyGroupName: meta.inventoryTypeName,
        subcategoryId: meta.subcategoryId,
        subcategoryName: meta.subcategoryName,
        type: meta.subcategoryName,
        description: meta.description,
        tags: [
          meta.inventoryTypeName,
          meta.subcategoryName,
          sku.capacity,
          sku.size,
          sku.comfortClass,
          sku.brand ?? '',
        ].filter(Boolean),
        core: sku.core,
        required: sku.required,
        optional: sku.optional,
        addOnFor: sku.addOnFor,
      });
      continue;
    }

    if (!meta || meta.seasonId !== seasonId) continue;
    const slot = db.slotAvailability.find((row) => row.offer_id === offer.id);
    const availableSpots = slot?.available_spots ?? 0;
    result.push({
      id: offer.id,
      name: offer.title,
      image: meta.sku.image,
      price: offer.base_price,
      priceUnit: 'hour',
      available: availableSpots > 0,
      capacity: `${slot?.capacity ?? 1}-person`,
      size: 'M',
      comfortClass: 'Comfort',
      activityId: meta.activityId,
      activityName: meta.activityName,
      seasonId: meta.seasonId,
      inventoryTypeId: offer.type,
      inventoryTypeName: offer.type === 'experience' ? 'Experiences' : 'Services',
      sectionLabel: offer.type === 'experience' ? 'Experiences' : 'Services',
      taxonomyTypeId: offer.type,
      taxonomyTypeName: offer.type === 'experience' ? 'Guided' : 'Coaching',
      taxonomyGroupName: offer.type === 'experience' ? 'Experiences' : 'Services',
      subcategoryId: offer.type,
      subcategoryName: offer.type === 'experience' ? 'Guided sessions' : 'Private sessions',
      type: offer.type,
      description: offer.description,
      tags: [offer.type, meta.activityName, 'time-slot'],
    });
  }
  return result;
}

export async function createBooking(args: {
  offerId: string;
  userId: string;
  quantity: number;
  startTime?: string;
  endTime?: string;
}) {
  await wait();
  const offer = db.offers.find((item) => item.id === args.offerId);
  if (!offer) throw new Error('Offer not found');
  if (offer.status !== 'active') throw new Error('Offer is not active');

  if (offer.type === 'rental') {
    const inventory = db.inventoryByOfferId.get(offer.id);
    if (!inventory) throw new Error('Inventory not found');
    const availability = db.rentalAvailability.find((row) => row.inventory_item_id === inventory.id);
    if (!availability) throw new Error('Availability not found');
    if (availability.available_quantity < args.quantity) throw new Error('Not enough available quantity');
    availability.available_quantity -= args.quantity;
  } else {
    const slot = db.slotAvailability.find((row) => row.offer_id === offer.id);
    if (!slot) throw new Error('Slot availability not found');
    if (slot.available_spots < args.quantity) throw new Error('No free spots left');
    slot.available_spots -= args.quantity;
  }

  const now = new Date().toISOString();
  const booking: Booking = {
    id: `booking-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    offer_id: offer.id,
    provider_id: offer.provider_id,
    user_id: args.userId,
    start_time: args.startTime ?? now,
    end_time: args.endTime ?? now,
    quantity: args.quantity,
    status: 'confirmed',
    total_price: offer.base_price * args.quantity,
    currency: offer.currency,
  };
  db.bookings.push(booking);

  const platformFee = Number((booking.total_price * 0.12).toFixed(2));
  const payment: Payment = {
    id: `payment-${booking.id}`,
    booking_id: booking.id,
    amount: booking.total_price,
    currency: booking.currency,
    status: 'paid',
    provider_payout_amount: Number((booking.total_price - platformFee).toFixed(2)),
    platform_fee: platformFee,
  };
  db.payments.push(payment);

  return { booking, payment };
}

export async function getArchitectureSnapshot() {
  await wait();
  return {
    activities: db.activities,
    canonicalProducts: db.canonicalProducts,
    activityProducts: db.activityProducts,
    providers: db.providers,
    offers: db.offers,
    offerProducts: db.offerProducts,
    rentalDetails: db.rentalDetails,
    experienceDetails: db.experienceDetails,
    serviceDetails: db.serviceDetails,
    inventoryItems: db.inventoryItems,
    rentalAvailability: db.rentalAvailability,
    slotAvailability: db.slotAvailability,
    bookings: db.bookings,
    payments: db.payments,
    externalMappings: db.externalMappings,
  };
}

export const prototypeApi: RequiredPrototypeApi = {
  listCatalogProducts,
  createBooking,
  getArchitectureSnapshot,
};
