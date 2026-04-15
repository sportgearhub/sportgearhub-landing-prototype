import type { CatalogTaxonomyActivity } from '../types/catalogTaxonomy';

export const activityTaxonomy: CatalogTaxonomyActivity[] = [
  {
    activityId: 'cycling',
    name: 'Bike',
    filters: [
      {
        key: 'equipment_type',
        label: 'Bike Type',
        type: 'multi_select',
        values: ['mountain', 'road', 'city', 'e-bike'],
      },
      {
        key: 'frame_size',
        label: 'Frame Size',
        type: 'single_select',
        values: ['XS', 'S', 'M', 'L', 'XL'],
      },
      {
        key: 'rider_level',
        label: 'Experience Level',
        type: 'single_select',
        values: ['beginner', 'intermediate', 'pro'],
      },
      {
        key: 'wheel_size',
        label: 'Wheel Size',
        type: 'multi_select',
        values: ['26', '27.5', '29'],
      },
      {
        key: 'features',
        label: 'Included Gear',
        type: 'multi_select',
        values: ['helmet_included', 'lock_included', 'lights_included', 'basket_included'],
      },
      {
        key: 'price',
        label: 'Price',
        type: 'range',
        unit: 'currency',
      },
    ],
    groups: [
      {
        name: 'Main Equipment',
        types: [
          {
            id: 'mountain-bikes',
            name: 'Mountain Bike',
            canonicalExamples: ['Mountain Bike M', 'Mountain Bike L', 'Mountain Bike XL'],
            subcategoryIds: ['mountain-bikes'],
            filterFields: ['size', 'capacity'],
          },
          {
            id: 'road-bikes',
            name: 'Road Bike',
            canonicalExamples: ['Road Bike M', 'Road Bike L', 'Road Bike Pro'],
            subcategoryIds: ['road-bikes'],
            filterFields: ['size', 'capacity'],
          },
          {
            id: 'city-bikes',
            name: 'City Bike',
            canonicalExamples: ['City Bike M', 'City Bike L'],
            subcategoryIds: ['city-bikes'],
            filterFields: ['size', 'capacity'],
          },
          {
            id: 'ebikes',
            name: 'E-Bike',
            canonicalExamples: ['E-Bike M', 'E-Bike L'],
            subcategoryIds: ['ebikes'],
            filterFields: ['size', 'capacity'],
          },
        ],
      },
      {
        name: 'Safety Gear',
        types: [
          {
            id: 'helmets',
            name: 'Helmet',
            canonicalExamples: ['Helmet Adult S', 'Helmet Adult M', 'Helmet Adult L', 'Helmet Kids'],
            subcategoryIds: ['helmets'],
            filterFields: ['size'],
          },
          {
            id: 'protection-gear',
            name: 'Protection Gear',
            canonicalExamples: ['Protection Set Adult', 'Knee Pads', 'Elbow Pads'],
            subcategoryIds: ['protection-gear'],
            filterFields: ['size'],
          },
        ],
      },
      {
        name: 'Accessories',
        types: [
          {
            id: 'locks',
            name: 'Lock',
            canonicalExamples: ['Bike Lock Standard', 'Bike Lock Heavy Duty'],
            subcategoryIds: ['locks'],
          },
          {
            id: 'pumps',
            name: 'Pump',
            canonicalExamples: ['Bike Pump Hand', 'Bike Pump Floor'],
            subcategoryIds: ['pumps'],
          },
          {
            id: 'phone-holders',
            name: 'Phone Holder',
            canonicalExamples: ['Phone Holder Standard', 'Phone Holder Waterproof'],
            subcategoryIds: ['phone-holders'],
          },
          {
            id: 'child-seats',
            name: 'Child Seat',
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
    name: 'SUP',
    filters: [
      {
        key: 'board_type',
        label: 'Board Type',
        type: 'multi_select',
        values: ['all_round', 'touring', 'racing', 'beginner'],
      },
      {
        key: 'length_range',
        label: 'Length',
        type: 'multi_select',
        values: ['<300cm', '300-330cm', '330+cm'],
      },
      {
        key: 'capacity',
        label: 'Capacity',
        type: 'multi_select',
        values: ['1_person', '2_person', 'group'],
      },
      {
        key: 'stability',
        label: 'Stability Level',
        type: 'single_select',
        values: ['stable', 'medium', 'fast'],
      },
      {
        key: 'included_gear',
        label: 'Included Gear',
        type: 'multi_select',
        values: ['paddle_included', 'life_vest_included', 'pump_included', 'leash_included'],
      },
      {
        key: 'price',
        label: 'Price',
        type: 'range',
        unit: 'currency',
      },
    ],
    groups: [
      {
        name: 'Main Equipment',
        types: [
          {
            id: 'paddleboards',
            name: 'SUP Board',
            canonicalExamples: ['SUP Board 10\'6"', 'SUP Board 11\'6"', 'SUP Board Tandem'],
            subcategoryIds: ['paddleboards'],
            filterFields: ['length', 'capacity'],
          },
        ],
      },
      {
        name: 'Safety Gear',
        types: [
          {
            id: 'life-jackets',
            name: 'Life Jacket',
            canonicalExamples: ['Life Jacket Adult S/M', 'Life Jacket Adult L/XL', 'Life Jacket Kids'],
            subcategoryIds: ['life-jackets'],
            filterFields: ['size'],
          },
          {
            id: 'wetsuits',
            name: 'Wetsuit',
            canonicalExamples: ['Wetsuit Shorty 3mm', 'Wetsuit Full 5mm', 'Thermal Wetsuit 7mm'],
            subcategoryIds: ['wetsuits'],
            filterFields: ['size'],
          },
          {
            id: 'leashes',
            name: 'Leash',
            canonicalExamples: ['SUP Leash Standard', 'SUP Leash Coiled'],
            subcategoryIds: ['leashes'],
          },
        ],
      },
      {
        name: 'Accessories',
        types: [
          {
            id: 'paddles',
            name: 'Paddle',
            canonicalExamples: ['SUP Paddle Standard', 'SUP Paddle Adjustable'],
            subcategoryIds: ['paddles'],
            filterFields: ['length'],
          },
          {
            id: 'dry-bags',
            name: 'Dry Bag',
            canonicalExamples: ['Dry Bag 10L', 'Dry Bag 20L', 'Dry Bag 40L'],
            subcategoryIds: ['dry-bags'],
          },
          {
            id: 'pumps',
            name: 'Pump',
            canonicalExamples: ['SUP Pump Manual', 'SUP Pump Electric'],
            subcategoryIds: ['pumps'],
          },
        ],
      },
    ],
  },
  {
    activityId: 'mountain-activities',
    name: 'Ski',
    filters: [
      {
        key: 'ski_type',
        label: 'Ski Type',
        type: 'multi_select',
        values: ['alpine', 'freestyle', 'touring', 'cross_country'],
      },
      {
        key: 'skill_level',
        label: 'Skill Level',
        type: 'single_select',
        values: ['beginner', 'intermediate', 'advanced', 'pro'],
      },
      {
        key: 'ski_length',
        label: 'Ski Length',
        type: 'multi_select',
        values: ['<150cm', '150-170cm', '170-190cm', '190+cm'],
      },
      {
        key: 'boot_included',
        label: 'Boots Included',
        type: 'boolean',
      },
      {
        key: 'gear_package',
        label: 'Package Type',
        type: 'multi_select',
        values: ['ski_only', 'ski_boots', 'full_set'],
      },
      {
        key: 'price',
        label: 'Price',
        type: 'range',
        unit: 'currency',
      },
    ],
    groups: [
      {
        name: 'Main Equipment',
        types: [
          {
            id: 'skis',
            name: 'Ski',
            canonicalExamples: ['Carving Ski Set', 'All-Mountain Ski Set'],
            subcategoryIds: ['skis'],
            filterFields: ['size', 'capacity'],
          },
          {
            id: 'snowboards',
            name: 'Snowboard',
            canonicalExamples: ['All-Mountain Snowboard', 'Park Snowboard 155cm'],
            subcategoryIds: ['snowboards'],
            filterFields: ['size', 'capacity'],
          },
        ],
      },
      {
        name: 'Safety Gear',
        types: [
          {
            id: 'helmets',
            name: 'Helmet',
            canonicalExamples: ['Helmet Adult S', 'Helmet Adult M', 'Kids Helmet'],
            subcategoryIds: ['helmets'],
            filterFields: ['size'],
          },
        ],
      },
      {
        name: 'Accessories',
        types: [
          {
            id: 'boot-bags',
            name: 'Boot Bag',
            canonicalExamples: ['Boot Bag Standard'],
            subcategoryIds: ['boot-bags'],
          },
          {
            id: 'wax-kits',
            name: 'Wax Kit',
            canonicalExamples: ['Wax Kit Pro'],
            subcategoryIds: ['boot-bags'],
          },
        ],
      },
    ],
  },
  {
    activityId: 'camping',
    name: 'Camping',
    groups: [
      {
        name: 'Main Equipment',
        types: [
          {
            id: 'tents',
            name: 'Tent',
            canonicalExamples: ['2-Person Dome Tent', '4-Person Family Tent'],
            subcategoryIds: ['tents'],
            filterFields: ['capacity', 'size'],
          },
          {
            id: 'sleeping-bags',
            name: 'Sleeping Bag',
            canonicalExamples: ['Sleeping Bag -10C', 'Sleeping Bag 0C Comfort'],
            subcategoryIds: ['sleeping-bags'],
            filterFields: ['size', 'capacity'],
          },
        ],
      },
      {
        name: 'Accessories',
        types: [
          {
            id: 'ground-sheets',
            name: 'Ground Sheet',
            canonicalExamples: ['Ground Sheet Small'],
            subcategoryIds: ['ground-sheets'],
          },
          {
            id: 'camp-pillow',
            name: 'Camp Pillow',
            canonicalExamples: ['Inflatable Camp Pillow'],
            subcategoryIds: ['ground-sheets'],
          },
        ],
      },
    ],
  },
];
