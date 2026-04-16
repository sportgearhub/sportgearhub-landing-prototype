import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Users, X } from 'lucide-react';
import Navbar from '../components/NavbarCatalog';
import CatalogFooter from '../components/CatalogFooter';
import { navigate } from '../router';
import { getActivity, getSeason } from '../data/catalog';
import { buildPacks } from '../data/catalogPacks';
import { createBooking, listCatalogProducts } from '../api/prototypeApi';
import {
  translateActivityName,
  translateInventoryGroupName,
  translateInventoryTypeName,
  translateSeasonName,
  translateSubcategoryName,
} from '../lib/i18n';
import type {
  CanonicalProduct,
  CanonicalProductGroup,
  CatalogPageProps,
  FilterState,
  Pack,
  QuickViewProduct,
} from '../types/catalogPage';

const groupToCapacities: Record<string, string[]> = {
  solo: ['1-person'],
  couple: ['2-person'],
  group: ['4-person', '6-person', '8-person'],
};

function getDefaultFilterState(args: {
  capacity?: string;
  size?: string;
  comfortClass?: string;
  typeFilter?: string;
  group?: string;
  people?: string;
}): FilterState {
  const { capacity, size, comfortClass, typeFilter, group, people } = args;
  return {
    capacities: capacity
      ? capacity.split(',').filter(Boolean)
      : group
        ? (groupToCapacities[group] ?? [])
        : people === '5+'
          ? ['4-person', '6-person', '8-person']
          : people === '3-4'
            ? ['4-person']
            : people === '2'
              ? ['2-person']
              : people === '1'
                ? ['1-person']
                : [],
    sizes: size ? [size] : [],
    classes: comfortClass ? [comfortClass] : [],
    maxPrice: 150,
    type: typeFilter ?? '',
  };
}

function productMatchesFilters(product: CanonicalProduct, filters: FilterState) {
  if (filters.capacities.length > 0 && !filters.capacities.includes(product.capacity)) return false;
  if (filters.sizes.length > 0 && !filters.sizes.includes(product.size)) return false;
  if (filters.classes.length > 0 && !filters.classes.includes(product.comfortClass)) return false;
  if (product.price > filters.maxPrice) return false;
  return true;
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function packGroupQuery(targetGroup: Pack['targetGroup']) {
  if (targetGroup === 'Solo') return 'solo';
  if (targetGroup === 'Couple') return 'couple';
  return 'group';
}

function packTargetGroupLabel(targetGroup: Pack['targetGroup']) {
  if (targetGroup === 'Solo') return 'Один';
  if (targetGroup === 'Couple') return 'Пара';
  if (targetGroup === 'Family') return 'Семья';
  return 'Группа';
}

function matchesTypeFilter(product: CanonicalProduct, filter: string) {
  if (!filter) return true;
  const filterSlug = slugify(filter);
  const haystack = [
    product.id,
    product.name,
    product.subcategoryId,
    product.subcategoryName,
    product.inventoryTypeId,
    product.inventoryTypeName,
    product.sectionLabel,
    product.taxonomyTypeName,
    product.taxonomyGroupName,
    product.type,
    product.activityName,
    ...product.tags,
  ]
    .map(slugify)
    .join(' ');
  return haystack.includes(filterSlug) || filterSlug.includes(slugify(product.subcategoryId));
}

function groupCanonicalProducts(products: CanonicalProduct[]): CanonicalProductGroup[] {
  const groups = new Map<string, CanonicalProduct[]>();

  products.forEach((product) => {
    const current = groups.get(product.subcategoryId) ?? [];
    current.push(product);
    groups.set(product.subcategoryId, current);
  });

  return Array.from(groups.entries()).map(([id, offers]) => {
    const primary = offers[0];
    const availableOffers = offers.filter((offer) => offer.available).length;
    const minPrice = Math.min(...offers.map((offer) => offer.price));
    const availabilityRatio = offers.length === 0 ? 0 : availableOffers / offers.length;
    const averageRating = Math.min(4.9, Number((4.2 + offers.length * 0.12 + availabilityRatio * 0.2).toFixed(1)));

    return {
      id,
      name: primary.taxonomyTypeName,
      sectionId: primary.inventoryTypeId,
      sectionLabel: primary.taxonomyGroupName,
      description: primary.description,
      offers,
      minPrice,
      averageRating,
      availableOffers,
      totalOffers: offers.length,
      tags: Array.from(new Set([primary.inventoryTypeName, primary.subcategoryName, ...offers.flatMap((offer) => offer.tags)])),
    };
  });
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${active ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600'}`}
    >
      {label}
    </button>
  );
}

function ModalShell({
  open,
  title,
  onClose,
  children,
  footer,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => {
      window.cancelAnimationFrame(frame);
      setVisible(false);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
      />
      <div className="absolute inset-0 flex flex-col overflow-hidden bg-white sm:inset-x-auto sm:inset-y-auto sm:left-1/2 sm:top-1/2 sm:max-h-[90vh] sm:w-[760px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[28px] sm:border sm:border-slate-200 sm:shadow-2xl">
        <div className={`flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5 sm:py-3 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-slate-400">Быстрый просмотр</p>
            <h3 className="mt-1 text-base font-bold text-slate-900">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <X size={16} />
          </button>
        </div>
        <div className={`flex-1 overflow-y-auto p-4 pb-[calc(env(safe-area-inset-bottom)+5.5rem)] sm:p-5 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${visible ? 'translate-y-0 opacity-100 delay-150' : '-translate-y-full opacity-0'}`}>{children}</div>
        {footer && (
          <div className="border-t border-slate-100 bg-white/95 px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

function PackCard({
  pack,
  season,
  activity,
}: {
  pack: Pack;
  season: string;
  activity: string;
}) {
  return (
    <article className={`w-[170px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br ${pack.accent} p-[1px] shadow-sm transition-all`}>
      <div className="h-full rounded-[15px] bg-white p-2.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-widest text-slate-600">
              <Users size={10} />
              {packTargetGroupLabel(pack.targetGroup)}
            </div>
            <h3 className="mt-1.5 truncate text-[10px] font-bold leading-tight text-slate-900">{pack.title}</h3>
            <p className="mt-1 h-6 overflow-hidden text-[9px] leading-3 text-slate-500">{pack.summary}</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-2 py-1.5 text-right">
            <div className="text-[7px] font-bold uppercase tracking-widest text-slate-400">От</div>
            <div className="text-[11px] font-bold text-slate-900">€{pack.price}</div>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap gap-1">
          {pack.items.map((item) => (
            <span key={item} className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[8px] text-slate-600">
              {item}
            </span>
          ))}
        </div>

        <button
          onClick={() => navigate(`catalog?season=${season}&activity=${activity}&group=${packGroupQuery(pack.targetGroup)}`)}
          className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-2.5 py-1.5 text-[10px] font-semibold text-white transition-colors hover:bg-slate-800"
        >
          Забронировать набор
          <ArrowRight size={11} />
        </button>
      </div>
    </article>
  );
}

function ProductCard({
  group,
  selected,
  onOpen,
}: {
  group: CanonicalProductGroup;
  selected: boolean;
  onOpen: () => void;
}) {
  const heroOffer = group.offers[0];
  const priceUnit = heroOffer?.priceUnit ?? 'day';
  return (
    <article
      onClick={onOpen}
      className="group relative shrink-0 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition-shadow duration-200 hover:shadow-lg"
      role="button"
      tabIndex={0}
      onKeyDown={(event) => event.key === 'Enter' && onOpen()}
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <img
          src={heroOffer.image}
          alt={group.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />
        <div
          className={`absolute right-2 top-2 h-2 w-2 rounded-full border border-white ${group.availableOffers > 0 ? 'bg-emerald-500' : 'bg-amber-500'}`}
          aria-label={group.availableOffers > 0 ? 'Доступно' : 'Ограничено'}
        />
        <div className="absolute bottom-2 right-2 rounded-full bg-white/95 px-1.5 py-0.5 text-[8px] font-semibold text-slate-800 shadow-sm">
          {group.availableOffers > 0 ? 'Забронировать' : 'Ограничено'}
        </div>
      </div>

      <div className="px-2.5 py-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-[11px] font-semibold leading-tight text-slate-800">{group.name}</h3>
            <p className="mt-0.5 truncate text-[9px] text-slate-500">
              {translateInventoryGroupName(group.sectionLabel)} · {group.totalOffers} предложений
            </p>
          </div>
          <div className={`rounded-full px-2 py-0.5 text-[8px] font-semibold ${selected ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
            {group.averageRating.toFixed(1)} ★
          </div>
        </div>

        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-blue-600">
            от €{group.minPrice}<span className="text-[9px] font-normal text-slate-400">/{priceUnit}</span>
          </span>
          <div className="flex items-center gap-1 text-slate-400">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-none stroke-current stroke-2">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-[9px]">{heroOffer.capacity}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CatalogPage({
  season,
  city,
  date,
  activity,
  people,
  capacity,
  size,
  comfortClass,
  typeFilter,
  offerType = 'rental',
  group,
}: CatalogPageProps) {
  const seasonData = getSeason(season);
  const resolvedActivityId = activity && activity.trim().length > 0 ? activity : seasonData.activities[0]?.id ?? 'water-activities';
  const resolvedPeople = people && people.trim().length > 0 ? people : undefined;
  const resolvedCity = city && city.trim().length > 0 ? city : undefined;
  const resolvedDate = date && date.trim().length > 0 ? date : undefined;
  const activityData = getActivity(season, resolvedActivityId);
  const [canonicalProducts, setCanonicalProducts] = useState<CanonicalProduct[]>([]);
  const canonicalGroups = useMemo(() => groupCanonicalProducts(canonicalProducts), [canonicalProducts]);
  const defaultFilters = useMemo(
    () => getDefaultFilterState({ capacity, size, comfortClass, typeFilter, group, people }),
    [capacity, size, comfortClass, typeFilter, group, people]
  );

  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [selectedSkuIds, setSelectedSkuIds] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewSku, setQuickViewSku] = useState<QuickViewProduct>(null);
  const [visibleCount, setVisibleCount] = useState(24);
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const recommendedPacks = useMemo(() => buildPacks(activityData), [activityData]);
  const visiblePacks = recommendedPacks;
  const visibleGroups = useMemo(
    () =>
      canonicalGroups
        .map((group) => {
          const offers = group.offers
            .filter((product) => productMatchesFilters(product, filters))
            .filter((product) => matchesTypeFilter(product, filters.type));
          if (offers.length === 0) return null;

          const availableOffers = offers.filter((offer) => offer.available).length;
          const minPrice = Math.min(...offers.map((offer) => offer.price));
          const availabilityRatio = offers.length === 0 ? 0 : availableOffers / offers.length;
          const averageRating = Math.min(4.9, Number((4.2 + offers.length * 0.12 + availabilityRatio * 0.2).toFixed(1)));

          return {
            ...group,
            offers,
            availableOffers,
            minPrice,
            averageRating,
            totalOffers: offers.length,
          };
        })
        .filter((group): group is CanonicalProductGroup => Boolean(group)),
    [canonicalGroups, filters]
  );
  const typeOptions = useMemo(
    () =>
      Array.from(
        new Map(canonicalProducts.map((product) => [product.taxonomyTypeId, product.taxonomyTypeName] as const))
      ).map(([id, label]) => ({ id, label })),
    [canonicalProducts]
  );

  useEffect(() => {
    let cancelled = false;
    setCatalogLoading(true);
    setCatalogError(null);
    listCatalogProducts({ seasonId: season, activityId: resolvedActivityId, offerType })
      .then((products) => {
        if (cancelled) return;
        setCanonicalProducts(products);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message = error instanceof Error ? error.message : 'Не удалось загрузить каталог';
        setCatalogError(message);
        setCanonicalProducts([]);
      })
      .finally(() => {
        if (cancelled) return;
        setCatalogLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [season, resolvedActivityId, offerType]);

  useEffect(() => {
    setFilters(defaultFilters);
    setSelectedSkuIds([]);
    setQuickViewSku(null);
    setBookingMessage(null);
    setMobileFiltersOpen(false);
    setVisibleCount(24);
  }, [defaultFilters, activityData, resolvedActivityId]);

  useEffect(() => {
    if (visibleCount >= visibleGroups.length) return;
    const sentinel = loadMoreRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          setVisibleCount((current) => Math.min(current + 24, visibleGroups.length));
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [visibleGroups.length, visibleCount]);

  const priceOptions = [50, 100, 150, 999];

  const toggleSku = async (skuId: string) => {
    if (selectedSkuIds.includes(skuId)) {
      setSelectedSkuIds((current) => current.filter((id) => id !== skuId));
      setBookingMessage(null);
      return;
    }

    try {
      const result = await createBooking({
        offerId: skuId,
        userId: 'prototype-user',
        quantity: 1,
      });
      setSelectedSkuIds((current) => [...current, skuId]);
      setBookingMessage(`Booked: ${result.booking.id}`);
      const refreshed = await listCatalogProducts({ seasonId: season, activityId: resolvedActivityId, offerType });
      setCanonicalProducts(refreshed);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Не удалось создать бронирование';
      setBookingMessage(message);
    }
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    setSelectedSkuIds([]);
    setQuickViewSku(null);
  };

  const visibleGridGroups = visibleGroups.slice(0, visibleCount);
  const visibleSectionGroups = useMemo(() => {
    const order = ['Main equipment', 'Safety gear', 'Core equipment', 'Required gear', 'Accessories', 'Other gear'];
    const grouped = new Map<string, CanonicalProductGroup[]>();

    visibleGridGroups.forEach((group) => {
      const current = grouped.get(group.sectionLabel) ?? [];
      current.push(group);
      grouped.set(group.sectionLabel, current);
    });

    const knownSections = order.filter((section) => grouped.has(section));
    const unknownSections = Array.from(grouped.keys()).filter((section) => !knownSections.includes(section));
    return [...knownSections, ...unknownSections].map((section) => ({ section, groups: grouped.get(section) ?? [] }));
  }, [visibleGridGroups]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar
        catalogSearchProps={{
          defaultCity: resolvedCity ?? 'berlin',
          defaultDate: resolvedDate,
          defaultActivity: resolvedActivityId,
          defaultSeason: season,
          defaultPeople:
            resolvedPeople ?? (group === 'solo' ? '1' : group === 'couple' ? '2' : group === 'group' ? '5+' : '2'),
        }}
        offerType={offerType}
        onOpenFilters={() => setMobileFiltersOpen(true)}
      />

      <div className="flex-1 pt-24 sm:pt-20">
        {offerType === 'rental' && (
        <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="mb-3 flex items-end justify-between gap-3 flex-wrap">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-blue-600">Рекомендуемые наборы</span>
            </div>
            <div className="text-xs text-slate-500">{visiblePacks.length} наборов</div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {visiblePacks.map((pack) => (
              <PackCard key={pack.id} pack={pack} season={season} activity={resolvedActivityId} />
            ))}
          </div>
        </section>
        )}

        <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 lg:px-8">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-slate-400">
                {offerType === 'rental' ? 'Все товары' : offerType === 'experience' ? 'Все активности' : 'Все услуги'}
              </span>
            </div>
            <div className="text-xs text-slate-500">{visibleGroups.length} позиций</div>
          </div>
          {catalogLoading && <div className="mb-3 text-xs text-slate-500">Загрузка каталога...</div>}
          {catalogError && <div className="mb-3 text-xs text-rose-600">{catalogError}</div>}
          {bookingMessage && <div className="mb-3 text-xs text-emerald-700">{bookingMessage}</div>}

          <div className="space-y-6">
            {visibleSectionGroups.map(({ section, groups }) => (
              <section key={section}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-slate-900">{translateInventoryGroupName(section)}</h3>
                  <span className="text-xs text-slate-500">{groups.length} позиций</span>
                </div>
                <div className="grid gap-2 [grid-template-columns:repeat(auto-fill,minmax(160px,1fr))]">
                  {groups.map((group) => (
                    <ProductCard
                      key={group.id}
                      group={group}
                      selected={group.offers.some((offer) => selectedSkuIds.includes(offer.id))}
                      onOpen={() => setQuickViewSku(group)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
          <div ref={loadMoreRef} className="h-8" />
        </section>
      </div>

      <ModalShell
        open={mobileFiltersOpen}
        title="Фильтры"
        onClose={() => setMobileFiltersOpen(false)}
        footer={
          <div className="flex items-center gap-3">
            <button
              onClick={clearFilters}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              Сбросить
            </button>
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="ml-auto inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
            >
              Применить
            </button>
          </div>
        }
      >
        <div className="space-y-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Вместимость</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {['1P', '2P', '4P', 'Group'].map((label, index) => {
                const map = ['1-person', '2-person', '4-person', 'group'] as const;
                const key = map[index];
                return (
                  <FilterChip
                    key={label}
                    label={label}
                    active={key === 'group' ? filters.capacities.some((item) => ['4-person', '6-person', '8-person'].includes(item)) : filters.capacities.includes(key)}
                    onClick={() => {
                      if (key === 'group') {
                        setFilters((current) => ({
                          ...current,
                          capacities: current.capacities.some((item) => ['4-person', '6-person', '8-person'].includes(item))
                            ? current.capacities.filter((item) => !['4-person', '6-person', '8-person'].includes(item))
                            : [...current.capacities, '4-person', '6-person', '8-person'],
                        }));
                        return;
                      }
                      setFilters((current) => ({
                        ...current,
                        capacities: current.capacities.includes(key) ? [] : [key],
                      }));
                    }}
                  />
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Размер</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {['S', 'M', 'L'].map((value) => (
                <FilterChip
                  key={value}
                  label={value}
                  active={filters.sizes.includes(value)}
                  onClick={() => setFilters((current) => ({ ...current, sizes: current.sizes.includes(value) ? current.sizes.filter((item) => item !== value) : [...current.sizes, value] }))}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Класс</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                { value: 'Standard', label: 'Стандарт' },
                { value: 'Comfort', label: 'Комфорт' },
                { value: 'Pro', label: 'Профи' },
              ].map((option) => (
                <FilterChip
                  key={option.value}
                  label={option.label}
                  active={filters.classes.includes(option.value)}
                  onClick={() => setFilters((current) => ({ ...current, classes: current.classes.includes(option.value) ? current.classes.filter((item) => item !== option.value) : [...current.classes, option.value] }))}
                />
              ))}
            </div>
          </div>

          {typeOptions.length > 0 && (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Тип</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {typeOptions.map((option) => (
                  <FilterChip
                    key={option.id}
                    label={option.label}
                    active={filters.type === option.id}
                    onClick={() => setFilters((current) => ({ ...current, type: current.type === option.id ? '' : option.id }))}
                  />
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Цена</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {priceOptions.map((value) => {
                const label = value === 999 ? 'Любая' : `€${value}`;
                return (
                  <FilterChip
                    key={label}
                    label={label}
                    active={filters.maxPrice === value}
                    onClick={() => setFilters((current) => ({ ...current, maxPrice: value }))}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </ModalShell>

      <ModalShell
        open={Boolean(quickViewSku)}
        title={quickViewSku?.name ?? ''}
        onClose={() => setQuickViewSku(null)}
      >
        {quickViewSku && (
          <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
            <div className="overflow-hidden rounded-3xl bg-slate-100">
              <img src={quickViewSku.offers[0]?.image} alt={quickViewSku.name} className="h-full w-full object-cover" />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-slate-400">Кратко</p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1">{quickViewSku.sectionLabel}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1">{quickViewSku.totalOffers} предложений</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1">Avg {quickViewSku.averageRating.toFixed(1)}★</span>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-sm font-semibold text-slate-900">от €{quickViewSku.minPrice}/{quickViewSku.offers[0]?.priceUnit ?? 'day'}</div>
                <div className="mt-1 text-xs text-slate-500">
                  {quickViewSku.availableOffers > 0 ? 'Готово к бронированию' : 'Ограниченная доступность'}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Описание</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{quickViewSku.description}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Предложения</p>
                <div className="mt-2 grid gap-2">
                  {quickViewSku.offers.map((offer) => (
                    <div key={offer.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-slate-900">{offer.name}</div>
                        <div className="truncate text-xs text-slate-500">
                          {offer.capacity} · {offer.size} · {offer.comfortClass}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-blue-600">€{offer.price}</span>
                        <button
                          type="button"
                          onClick={() => toggleSku(offer.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                            selectedSkuIds.includes(offer.id)
                              ? 'bg-slate-900 text-white'
                              : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                        >
                          {selectedSkuIds.includes(offer.id) ? 'Добавлено' : 'Добавить'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </ModalShell>

      <CatalogFooter onMobileExplore={() => navigate(season)} />
    </div>
  );
}
