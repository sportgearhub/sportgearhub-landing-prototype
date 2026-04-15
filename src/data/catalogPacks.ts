import type { CatalogActivity, CatalogSku } from '../types';
import type { Pack } from '../types/catalogPage';

const capacityOrder = ['1-person', '2-person', '4-person', '6-person', '8-person'];

function sortSkus(skus: CatalogSku[]) {
  return [...skus].sort(
    (a, b) =>
      capacityOrder.indexOf(a.capacity) - capacityOrder.indexOf(b.capacity) ||
      a.price - b.price
  );
}

function getActivitySkus(activity: CatalogActivity) {
  return sortSkus(
    activity.inventoryTypes.flatMap((type) =>
      type.subcategories.flatMap((subcategory) => subcategory.skus)
    )
  );
}

export function buildPacks(activity: CatalogActivity): Pack[] {
  const byId = (id: string) =>
    getActivitySkus(activity).find((sku) => sku.id === id)?.name ?? id;

  if (activity.id === 'camping') {
    return [
      {
        id: 'solo-camping',
        title: 'Набор для одиночного кемпинга',
        targetGroup: 'Solo',
        summary: 'Быстрый набор на выходные для одного человека.',
        items: [byId('tent-2p'), byId('sleeping-bag-10'), byId('ground-sheet-small')],
        price: 35,
        accent: 'from-emerald-500 to-teal-500',
      },
      {
        id: 'couple-camping',
        title: 'Набор для кемпинга на двоих',
        targetGroup: 'Couple',
        summary: 'Комфорт для двоих весенними ночами.',
        items: [byId('tent-4p'), byId('sleeping-bag-0'), byId('camp-pillow')],
        price: 56,
        accent: 'from-blue-500 to-cyan-500',
      },
      {
        id: 'family-camping',
        title: 'Семейный набор для кемпинга',
        targetGroup: 'Family',
        summary: 'Укрытие и сон для всей компании.',
        items: [
          byId('tent-4p'),
          byId('sleeping-bag-0'),
          byId('camp-pillow'),
          byId('ground-sheet-small'),
        ],
        price: 74,
        accent: 'from-amber-500 to-orange-500',
      },
    ];
  }

  if (activity.id === 'cycling') {
    return [
      {
        id: 'solo-ride',
        title: 'Набор для одиночной поездки',
        targetGroup: 'Solo',
        summary: 'Городской велосипед, шлем и замок.',
        items: [
          byId('city-bike-standard'),
          byId('cycling-helmet-standard'),
          byId('bike-lock-standard'),
        ],
        price: 28,
        accent: 'from-blue-500 to-cyan-500',
      },
      {
        id: 'couple-ride',
        title: 'Набор для поездки вдвоем',
        targetGroup: 'Couple',
        summary: 'Два велосипеда для спокойного дня.',
        items: [
          byId('city-bike-comfort'),
          byId('city-bike-comfort'),
          byId('cycling-helmet-pro'),
        ],
        price: 44,
        accent: 'from-emerald-500 to-teal-500',
      },
      {
        id: 'family-ride',
        title: 'Семейный велонабор',
        targetGroup: 'Family',
        summary: 'Взрослый велосипед, детский велосипед и детское кресло.',
        items: [
          byId('city-bike-standard'),
          byId('city-bike-kids'),
          byId('child-seat-standard'),
        ],
        price: 39,
        accent: 'from-amber-500 to-orange-500',
      },
    ];
  }

  if (activity.id === 'water-activities') {
    return [
      {
        id: 'solo-water',
        title: 'Набор для одного',
        targetGroup: 'Solo',
        summary: 'SUP, защитное снаряжение и водонепроницаемое хранение.',
        items: [
          byId('sup-106-standard'),
          byId('life-jacket-adult-s-m'),
          byId('dry-bag-10l'),
        ],
        price: 52,
        accent: 'from-sky-500 to-blue-600',
      },
      {
        id: 'couple-water',
        title: 'Набор для двоих на воде',
        targetGroup: 'Couple',
        summary: 'Двухместный каяк с необходимым снаряжением.',
        items: [
          byId('kayak-2p-comfort'),
          byId('life-jacket-adult-l-xl'),
          byId('dry-bag-20l'),
        ],
        price: 68,
        accent: 'from-cyan-500 to-blue-500',
      },
      {
        id: 'group-water',
        title: 'Плот для группы',
        targetGroup: 'Group',
        summary: 'Плот для больших водных походов.',
        items: [
          byId('raft-6p-comfort'),
          byId('life-jacket-adult-l-xl'),
          byId('dry-bag-40l'),
        ],
        price: 114,
        accent: 'from-emerald-500 to-cyan-500',
      },
    ];
  }

  return [
    {
      id: 'solo-default',
      title: `${activity.name} — набор для одного`,
      targetGroup: 'Solo',
      summary: 'Стартовый набор для одного человека.',
      items: getActivitySkus(activity)
        .flatMap((sku) => sku.name)
        .filter(Boolean)
        .slice(0, 3) as string[],
      price: 0,
      accent: 'from-slate-700 to-slate-900',
    },
    {
      id: 'couple-default',
      title: `${activity.name} — набор для двоих`,
      targetGroup: 'Couple',
      summary: 'Общий набор для двоих.',
      items: activity.inventoryTypes
        .flatMap((type) =>
          type.subcategories
            .slice(0, 2)
            .flatMap((subcategory) => subcategory.skus[0]?.name)
        )
        .filter(Boolean)
        .slice(0, 3) as string[],
      price: 0,
      accent: 'from-slate-600 to-slate-800',
    },
    {
      id: 'group-default',
      title: `${activity.name} — групповой набор`,
      targetGroup: 'Group',
      summary: 'Расширенный набор для групп.',
      items: activity.inventoryTypes
        .flatMap((type) =>
          type.subcategories
            .flatMap((subcategory) => subcategory.skus)
            .slice(0, 2)
            .map((sku) => sku.name)
        )
        .slice(0, 3),
      price: 0,
      accent: 'from-slate-500 to-slate-700',
    },
  ];
}