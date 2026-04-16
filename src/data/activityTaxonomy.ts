import type { CatalogTaxonomyActivity } from '../types/catalogTaxonomy';

export const activityTaxonomy: CatalogTaxonomyActivity[] = [
  {
    activityId: 'cycling',
    name: 'Велосипеды',
    filters: [
      {
        key: 'equipment_type',
        label: 'Тип велосипеда',
        type: 'multi_select',
        values: ['mountain', 'road', 'city', 'e-bike'],
      },
      {
        key: 'frame_size',
        label: 'Размер рамы',
        type: 'single_select',
        values: ['XS', 'S', 'M', 'L', 'XL'],
      },
      {
        key: 'rider_level',
        label: 'Уровень подготовки',
        type: 'single_select',
        values: ['beginner', 'intermediate', 'pro'],
      },
      {
        key: 'wheel_size',
        label: 'Размер колёс',
        type: 'multi_select',
        values: ['26', '27.5', '29'],
      },
      {
        key: 'features',
        label: 'В комплекте',
        type: 'multi_select',
        values: ['helmet_included', 'lock_included', 'lights_included', 'basket_included'],
      },
      {
        key: 'price',
        label: 'Цена',
        type: 'range',
        unit: 'currency',
      },
    ],
    groups: [
      {
        name: 'Основное снаряжение',
        types: [
          {
            id: 'mountain-bikes',
            name: 'Горный велосипед',
            canonicalExamples: ['Mountain Bike M', 'Mountain Bike L', 'Mountain Bike XL'],
            subcategoryIds: ['mountain-bikes'],
            filterFields: ['size', 'capacity'],
          },
          {
            id: 'road-bikes',
            name: 'Шоссейный велосипед',
            canonicalExamples: ['Road Bike M', 'Road Bike L', 'Road Bike Pro'],
            subcategoryIds: ['road-bikes'],
            filterFields: ['size', 'capacity'],
          },
          {
            id: 'city-bikes',
            name: 'Городской велосипед',
            canonicalExamples: ['City Bike M', 'City Bike L'],
            subcategoryIds: ['city-bikes'],
            filterFields: ['size', 'capacity'],
          },
          {
            id: 'ebikes',
            name: 'Электровелосипед',
            canonicalExamples: ['E-Bike M', 'E-Bike L'],
            subcategoryIds: ['ebikes'],
            filterFields: ['size', 'capacity'],
          },
        ],
      },
      {
        name: 'Защитное снаряжение',
        types: [
          {
            id: 'helmets',
            name: 'Шлем',
            canonicalExamples: ['Helmet Adult S', 'Helmet Adult M', 'Helmet Adult L', 'Helmet Kids'],
            subcategoryIds: ['helmets'],
            filterFields: ['size'],
          },
          {
            id: 'protection-gear',
            name: 'Защита',
            canonicalExamples: ['Protection Set Adult', 'Knee Pads', 'Elbow Pads'],
            subcategoryIds: ['protection-gear'],
            filterFields: ['size'],
          },
        ],
      },
      {
        name: 'Аксессуары',
        types: [
          {
            id: 'locks',
            name: 'Замок',
            canonicalExamples: ['Bike Lock Standard', 'Bike Lock Heavy Duty'],
            subcategoryIds: ['locks'],
          },
          {
            id: 'pumps',
            name: 'Насос',
            canonicalExamples: ['Bike Pump Hand', 'Bike Pump Floor'],
            subcategoryIds: ['pumps'],
          },
          {
            id: 'phone-holders',
            name: 'Держатель телефона',
            canonicalExamples: ['Phone Holder Standard', 'Phone Holder Waterproof'],
            subcategoryIds: ['phone-holders'],
          },
          {
            id: 'child-seats',
            name: 'Детское сиденье',
            canonicalExamples: ['Child Seat Rear', 'Child Seat Front'],
            subcategoryIds: ['child-seats'],
            filterFields: ['size'],
          },
        ],
      },
    ],
  },
  {
    activityId: 'water-activities',
    name: 'SUP / Водные активности',
    filters: [
      {
        key: 'board_type',
        label: 'Тип доски',
        type: 'multi_select',
        values: ['all_round', 'touring', 'racing', 'beginner'],
      },
      {
        key: 'length_range',
        label: 'Длина',
        type: 'multi_select',
        values: ['<300cm', '300-330cm', '330+cm'],
      },
      {
        key: 'capacity',
        label: 'Вместимость',
        type: 'multi_select',
        values: ['1_person', '2_person', 'group'],
      },
      {
        key: 'stability',
        label: 'Уровень устойчивости',
        type: 'single_select',
        values: ['stable', 'medium', 'fast'],
      },
      {
        key: 'included_gear',
        label: 'В комплекте',
        type: 'multi_select',
        values: ['paddle_included', 'life_vest_included', 'pump_included', 'leash_included'],
      },
      {
        key: 'price',
        label: 'Цена',
        type: 'range',
        unit: 'currency',
      },
    ],
    groups: [
      {
        name: 'Основное снаряжение',
        types: [
          {
            id: 'paddleboards',
            name: 'SUP-доска',
            canonicalExamples: ['SUP Board 10\'6"', 'SUP Board 11\'6"', 'SUP Board Tandem'],
            subcategoryIds: ['paddleboards'],
            filterFields: ['length', 'capacity'],
          },
        ],
      },
      {
        name: 'Защитное снаряжение',
        types: [
          {
            id: 'life-jackets',
            name: 'Спасательный жилет',
            canonicalExamples: ['Life Jacket Adult S/M', 'Life Jacket Adult L/XL', 'Life Jacket Kids'],
            subcategoryIds: ['life-jackets'],
            filterFields: ['size'],
          },
          {
            id: 'wetsuits',
            name: 'Гидрокостюм',
            canonicalExamples: ['Wetsuit Shorty 3mm', 'Wetsuit Full 5mm', 'Thermal Wetsuit 7mm'],
            subcategoryIds: ['wetsuits'],
            filterFields: ['size'],
          },
          {
            id: 'leashes',
            name: 'Лиш',
            canonicalExamples: ['SUP Leash Standard', 'SUP Leash Coiled'],
            subcategoryIds: ['leashes'],
          },
        ],
      },
      {
        name: 'Аксессуары',
        types: [
          {
            id: 'paddles',
            name: 'Весло',
            canonicalExamples: ['SUP Paddle Standard', 'SUP Paddle Adjustable'],
            subcategoryIds: ['paddles'],
            filterFields: ['length'],
          },
          {
            id: 'dry-bags',
            name: 'Гермомешок',
            canonicalExamples: ['Dry Bag 10L', 'Dry Bag 20L', 'Dry Bag 40L'],
            subcategoryIds: ['dry-bags'],
          },
          {
            id: 'pumps',
            name: 'Насос',
            canonicalExamples: ['SUP Pump Manual', 'SUP Pump Electric'],
            subcategoryIds: ['pumps'],
          },
        ],
      },
    ],
  },
  {
    activityId: 'mountain-activities',
    name: 'Лыжи / Сноуборд',
    filters: [
      {
        key: 'ski_type',
        label: 'Тип лыж',
        type: 'multi_select',
        values: ['alpine', 'freestyle', 'touring', 'cross_country'],
      },
      {
        key: 'skill_level',
        label: 'Уровень',
        type: 'single_select',
        values: ['beginner', 'intermediate', 'advanced', 'pro'],
      },
      {
        key: 'ski_length',
        label: 'Длина лыж',
        type: 'multi_select',
        values: ['<150cm', '150-170cm', '170-190cm', '190+cm'],
      },
      {
        key: 'boot_included',
        label: 'Ботинки включены',
        type: 'boolean',
      },
      {
        key: 'gear_package',
        label: 'Комплектация',
        type: 'multi_select',
        values: ['ski_only', 'ski_boots', 'full_set'],
      },
      {
        key: 'price',
        label: 'Цена',
        type: 'range',
        unit: 'currency',
      },
    ],
    groups: [
      {
        name: 'Основное снаряжение',
        types: [
          {
            id: 'skis',
            name: 'Лыжи',
            canonicalExamples: ['Carving Ski Set', 'All-Mountain Ski Set'],
            subcategoryIds: ['skis'],
            filterFields: ['size', 'capacity'],
          },
          {
            id: 'snowboards',
            name: 'Сноуборд',
            canonicalExamples: ['All-Mountain Snowboard', 'Park Snowboard 155cm'],
            subcategoryIds: ['snowboards'],
            filterFields: ['size', 'capacity'],
          },
        ],
      },
      {
        name: 'Защитное снаряжение',
        types: [
          {
            id: 'helmets',
            name: 'Шлем',
            canonicalExamples: ['Helmet Adult S', 'Helmet Adult M', 'Kids Helmet'],
            subcategoryIds: ['helmets'],
            filterFields: ['size'],
          },
        ],
      },
      {
        name: 'Аксессуары',
        types: [
          {
            id: 'boot-bags',
            name: 'Сумка для ботинок',
            canonicalExamples: ['Boot Bag Standard'],
            subcategoryIds: ['boot-bags'],
          },
          {
            id: 'wax-kits',
            name: 'Набор для смазки',
            canonicalExamples: ['Wax Kit Pro'],
            subcategoryIds: ['boot-bags'],
          },
        ],
      },
    ],
  },
  {
    activityId: 'camping',
    name: 'Кемпинг',
    groups: [
      {
        name: 'Основное снаряжение',
        types: [
          {
            id: 'tents',
            name: 'Палатка',
            canonicalExamples: ['2-Person Dome Tent', '4-Person Family Tent'],
            subcategoryIds: ['tents'],
            filterFields: ['capacity', 'size'],
          },
          {
            id: 'sleeping-bags',
            name: 'Спальный мешок',
            canonicalExamples: ['Sleeping Bag -10C', 'Sleeping Bag 0C Comfort'],
            subcategoryIds: ['sleeping-bags'],
            filterFields: ['size', 'capacity'],
          },
        ],
      },
      {
        name: 'Аксессуары',
        types: [
          {
            id: 'ground-sheets',
            name: 'Подстилка',
            canonicalExamples: ['Ground Sheet Small'],
            subcategoryIds: ['ground-sheets'],
          },
          {
            id: 'camp-pillow',
            name: 'Походная подушка',
            canonicalExamples: ['Inflatable Camp Pillow'],
            subcategoryIds: ['ground-sheets'],
          },
        ],
      },
    ],
  },
];