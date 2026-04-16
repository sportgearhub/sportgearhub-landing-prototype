import { Product, Category, Season } from '../types';

export const seasons: Season[] = [
  {
    id: 'summer',
    name: 'Лето',
    label: 'Снаряжение для жаркого сезона',
    image: 'https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg?auto=compress&cs=tinysrgb&w=1200',
    color: '#F97316',
    categories: ['bikes', 'sup', 'kayaks', 'camping', 'surfboards'],
  },
  {
    id: 'winter',
    name: 'Зима',
    label: 'Снаряжение для холодной погоды',
    image: 'https://images.pexels.com/photos/848618/pexels-photo-848618.jpeg?auto=compress&cs=tinysrgb&w=1200',
    color: '#2563EB',
    categories: ['skis', 'snowboards', 'sleds', 'ice-skates'],
  },
  {
    id: 'spring',
    name: 'Весна',
    label: 'Исследуйте природу',
    image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=1200',
    color: '#16A34A',
    categories: ['bikes', 'camping', 'hiking'],
  },
  {
    id: 'autumn',
    name: 'Осень',
    label: 'Сезон троп',
    image: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=1200',
    color: '#D97706',
    categories: ['bikes', 'camping', 'hiking', 'kayaks'],
  },
];

export const categories: Category[] = [
  { id: 'bikes', name: 'Велосипеды', image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600', season: ['summer', 'spring', 'autumn'], count: 148 },
  { id: 'sup', name: 'SUP-доски', image: 'https://images.pexels.com/photos/1654489/pexels-photo-1654489.jpeg?auto=compress&cs=tinysrgb&w=600', season: ['summer'], count: 63 },
  { id: 'kayaks', name: 'Каяки', image: 'https://images.pexels.com/photos/1497584/pexels-photo-1497584.jpeg?auto=compress&cs=tinysrgb&w=600', season: ['summer', 'autumn'], count: 54 },
  { id: 'camping', name: 'Кемпинг', image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=600', season: ['summer', 'spring', 'autumn'], count: 211 },
  { id: 'surfboards', name: 'Сёрфборды', image: 'https://images.pexels.com/photos/390051/pexels-photo-390051.jpeg?auto=compress&cs=tinysrgb&w=600', season: ['summer'], count: 38 },
  { id: 'skis', name: 'Лыжи', image: 'https://images.pexels.com/photos/848618/pexels-photo-848618.jpeg?auto=compress&cs=tinysrgb&w=600', season: ['winter'], count: 124 },
  { id: 'snowboards', name: 'Сноуборды', image: 'https://images.pexels.com/photos/1186808/pexels-photo-1186808.jpeg?auto=compress&cs=tinysrgb&w=600', season: ['winter'], count: 76 },
  { id: 'hiking', name: 'Снаряжение для походов', image: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=600', season: ['spring', 'summer', 'autumn'], count: 93 },
];

export const inventoryRows: { label: string; direction: 'left' | 'right'; products: Product[] }[] = [
  {
    label: 'Велосипеды',
    direction: 'left',
    products: [
      { id: 'b1', name: 'Trek Mountain 29"', category: 'bikes', season: ['summer', 'spring'], price: 25, priceUnit: 'day', image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 0.8, available: true, rating: 4.8, reviewCount: 42, badge: 'Популярный' },
      { id: 'b2', name: 'City Cruiser 7-Speed', category: 'bikes', season: ['summer'], price: 18, priceUnit: 'day', image: 'https://images.pexels.com/photos/1299924/pexels-photo-1299924.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 1.2, available: true, rating: 4.6, reviewCount: 28 },
      { id: 'b3', name: 'E-Bike Urban Pro', category: 'bikes', season: ['summer', 'spring'], price: 45, priceUnit: 'day', image: 'https://images.pexels.com/photos/2396220/pexels-photo-2396220.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 2.1, available: true, rating: 4.9, reviewCount: 67, badge: 'Лучшее предложение' },
      { id: 'b4', name: 'Road Bike Shimano', category: 'bikes', season: ['summer'], price: 35, priceUnit: 'day', image: 'https://images.pexels.com/photos/3490348/pexels-photo-3490348.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 0.5, available: true, rating: 4.7, reviewCount: 33 },
      { id: 'b5', name: 'Fat Tire Explorer', category: 'bikes', season: ['summer', 'autumn'], price: 30, priceUnit: 'day', image: 'https://images.pexels.com/photos/1571939/pexels-photo-1571939.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 3.4, available: false, rating: 4.5, reviewCount: 19 },
      { id: 'b6', name: 'Kids Bike 24"', category: 'bikes', season: ['summer'], price: 12, priceUnit: 'day', image: 'https://images.pexels.com/photos/248547/pexels-photo-248547.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 1.8, available: true, rating: 4.4, reviewCount: 15 },
    ],
  },
  {
    label: 'SUP-доски',
    direction: 'right',
    products: [
      { id: 's1', name: 'Aqua Marina 10\'6"', category: 'sup', season: ['summer'], price: 40, priceUnit: 'day', image: 'https://images.pexels.com/photos/1654489/pexels-photo-1654489.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 1.5, available: true, rating: 4.8, reviewCount: 56 },
      { id: 's2', name: 'Inflatable SUP 11\'', category: 'sup', season: ['summer'], price: 35, priceUnit: 'day', image: 'https://images.pexels.com/photos/1150978/pexels-photo-1150978.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 2.3, available: true, rating: 4.6, reviewCount: 38, badge: 'Популярный' },
      { id: 's3', name: 'Yoga SUP Board', category: 'sup', season: ['summer'], price: 42, priceUnit: 'day', image: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 0.9, available: true, rating: 4.9, reviewCount: 24 },
      { id: 's4', name: 'Racing SUP 12\'6"', category: 'sup', season: ['summer'], price: 55, priceUnit: 'day', image: 'https://images.pexels.com/photos/1308713/pexels-photo-1308713.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 4.1, available: false, rating: 4.7, reviewCount: 17 },
      { id: 's5', name: 'Family Touring Board', category: 'sup', season: ['summer'], price: 38, priceUnit: 'day', image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 1.7, available: true, rating: 4.5, reviewCount: 29 },
    ],
  },
  {
    label: 'Лыжи и сноуборды',
    direction: 'left',
    products: [
      { id: 'sk1', name: 'Rossignol Carving Skis', category: 'skis', season: ['winter'], price: 60, priceUnit: 'day', image: 'https://images.pexels.com/photos/848618/pexels-photo-848618.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 0.3, available: true, rating: 4.9, reviewCount: 88, badge: 'Лучшее предложение' },
      { id: 'sk2', name: 'Beginner Ski Package', category: 'skis', season: ['winter'], price: 45, priceUnit: 'day', image: 'https://images.pexels.com/photos/2353761/pexels-photo-2353761.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 1.1, available: true, rating: 4.6, reviewCount: 52 },
      { id: 'sn1', name: 'Burton Snowboard', category: 'snowboards', season: ['winter'], price: 55, priceUnit: 'day', image: 'https://images.pexels.com/photos/1186808/pexels-photo-1186808.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 0.7, available: true, rating: 4.8, reviewCount: 41 },
      { id: 'sn2', name: 'Park Snowboard 155cm', category: 'snowboards', season: ['winter'], price: 50, priceUnit: 'day', image: 'https://images.pexels.com/photos/691034/pexels-photo-691034.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 2.5, available: false, rating: 4.7, reviewCount: 36 },
      { id: 'sk3', name: 'Kids Ski Set 120cm', category: 'skis', season: ['winter'], price: 30, priceUnit: 'day', image: 'https://images.pexels.com/photos/914638/pexels-photo-914638.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 0.9, available: true, rating: 4.5, reviewCount: 23 },
    ],
  },
  {
    label: 'Кемпинг',
    direction: 'right',
    products: [
      { id: 'c1', name: 'Палатка на 4 человека', category: 'camping', season: ['summer', 'spring', 'autumn'], price: 20, priceUnit: 'day', image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 1.4, available: true, rating: 4.7, reviewCount: 64 },
      { id: 'c2', name: 'Лёгкий рюкзак 65L', category: 'camping', season: ['summer', 'spring'], price: 15, priceUnit: 'day', image: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 0.6, available: true, rating: 4.8, reviewCount: 47 },
      { id: 'c3', name: 'Спальный мешок -10°C', category: 'camping', season: ['summer', 'autumn'], price: 12, priceUnit: 'day', image: 'https://images.pexels.com/photos/3008999/pexels-photo-3008999.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 2.0, available: true, rating: 4.6, reviewCount: 31, badge: 'Популярный' },
      { id: 'c4', name: 'Набор походной кухни', category: 'camping', season: ['summer', 'spring'], price: 18, priceUnit: 'day', image: 'https://images.pexels.com/photos/1482193/pexels-photo-1482193.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 1.9, available: true, rating: 4.4, reviewCount: 22 },
      { id: 'c5', name: 'Палатка на крышу авто', category: 'camping', season: ['summer', 'autumn'], price: 35, priceUnit: 'day', image: 'https://images.pexels.com/photos/2666598/pexels-photo-2666598.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 3.2, available: false, rating: 4.9, reviewCount: 18 },
    ],
  },
  {
    label: 'Каяки и лодки',
    direction: 'left',
    products: [
      { id: 'k1', name: 'Морской каяк 14\'', category: 'kayaks', season: ['summer', 'autumn'], price: 50, priceUnit: 'day', image: 'https://images.pexels.com/photos/1497584/pexels-photo-1497584.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 1.6, available: true, rating: 4.8, reviewCount: 48 },
      { id: 'k2', name: 'Надувной каяк на 2 человека', category: 'kayaks', season: ['summer'], price: 35, priceUnit: 'day', image: 'https://images.pexels.com/photos/1430672/pexels-photo-1430672.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 2.4, available: true, rating: 4.6, reviewCount: 35, badge: 'Популярный' },
      { id: 'k3', name: 'Каноэ на 3 человека', category: 'kayaks', season: ['summer', 'autumn'], price: 45, priceUnit: 'day', image: 'https://images.pexels.com/photos/1374427/pexels-photo-1374427.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 0.8, available: true, rating: 4.7, reviewCount: 27 },
      { id: 'k4', name: 'Педальный каяк', category: 'kayaks', season: ['summer'], price: 60, priceUnit: 'day', image: 'https://images.pexels.com/photos/1552212/pexels-photo-1552212.jpeg?auto=compress&cs=tinysrgb&w=400', distance: 3.1, available: true, rating: 4.9, reviewCount: 21 },
    ],
  },
];

export const allProducts: Product[] = inventoryRows.flatMap((row) => row.products);

export const getCategoryProducts = (category: string): Product[] =>
  allProducts.filter((p) => p.category === category);

export const getSeasonProducts = (season: string): Product[] =>
  allProducts.filter((p) => p.season.includes(season));

export const getSeasonCategories = (season: string): Category[] =>
  categories.filter((c) => c.season.includes(season));
