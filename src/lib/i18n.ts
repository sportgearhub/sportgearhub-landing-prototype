const seasonNames: Record<string, string> = {
  spring: 'Весна',
  summer: 'Лето',
  autumn: 'Осень',
  winter: 'Зима',
};

const seasonLabels: Record<string, string> = {
  spring: 'Велопрогулки, кемпинг и легкие выезды на природу',
  summer: 'Водные активности, велопрогулки и кемпинг',
  autumn: 'Кемпинг, велопрогулки и водные поездки межсезонья',
  winter: 'Горные активности и снаряжение для холодной погоды',
};

const activityNames: Record<string, string> = {
  cycling: 'Велоспорт',
  camping: 'Кемпинг',
  'water-activities': 'Водные активности',
  'mountain-activities': 'Горные активности',
};

const activityLabels: Record<string, string> = {
  cycling: 'Велосипеды, шоссе и электровелы',
  camping: 'Укрытие, сон и походная кухня',
  'water-activities': 'САПы, каяки и водные прогулки',
  'mountain-activities': 'Лыжи, сноуборды и зимний инвентарь',
};

const inventoryTypeNames: Record<string, string> = {
  'core-equipment': 'Основное снаряжение',
  'required-gear': 'Обязательное снаряжение',
  accessories: 'Аксессуары',
};

const inventoryGroupNames: Record<string, string> = {
  'Main equipment': 'Основное снаряжение',
  'Main Equipment': 'Основное снаряжение',
  'Safety gear': 'Защитное снаряжение',
  'Safety Gear': 'Защитное снаряжение',
  Accessories: 'Аксессуары',
  'Core equipment': 'Основное снаряжение',
  'Required gear': 'Обязательное снаряжение',
  'Other gear': 'Прочее снаряжение',
};

const inventoryTypeDescriptions: Record<string, string> = {
  'core-equipment': 'Основные позиции для аренды по выбранной активности.',
  'required-gear': 'Обязательные позиции, которые идут вместе с основным снаряжением.',
  accessories: 'Дополнительные опции для комфорта, хранения и удобства.',
};

const subcategoryNames: Record<string, string> = {
  'mountain-bikes': 'Горные велосипеды',
  'road-bikes': 'Шоссейные велосипеды',
  'city-bikes': 'Городские велосипеды',
  'ebikes': 'Электровелосипеды',
  'helmets': 'Шлемы',
  'protection-gear': 'Защитная экипировка',
  'locks': 'Замки',
  'pumps': 'Насосы',
  'phone-holders': 'Держатели для телефона',
  'child-seats': 'Детские сиденья',
  'tents': 'Палатки',
  'sleeping-bags': 'Спальные мешки',
  'ground-sheets': 'Подстилки',
  'camp-pillow': 'Надувные подушки',
  'paddleboards': 'Сапборды',
  'paddles': 'Весла',
  'kayaks': 'Каяки',
  'rafts': 'Плоты',
  'leashes': 'Лиши',
  'life-jackets': 'Спасательные жилеты',
  'wetsuits': 'Гидрокостюмы',
  'dry-bags': 'Гермомешки',
  'skis': 'Лыжи',
  'snowboards': 'Сноуборды',
  'boot-bags': 'Чехлы для ботинок',
  'wax-kits': 'Наборы для смазки',
};

const cityNames: Record<string, string> = {
  Berlin: 'Берлин',
  Hamburg: 'Гамбург',
  Munich: 'Мюнхен',
  Cologne: 'Кёльн',
  Stuttgart: 'Штутгарт',
  Frankfurt: 'Франкфурт',
};

export function translateSeasonName(value: string) {
  return seasonNames[value] ?? value;
}

export function translateSeasonLabel(value: string) {
  return seasonLabels[value] ?? value;
}

export function translateActivityName(value: string) {
  return activityNames[value] ?? value;
}

export function translateActivityLabel(value: string) {
  return activityLabels[value] ?? value;
}

export function translateInventoryTypeName(value: string) {
  return inventoryTypeNames[value] ?? value;
}

export function translateInventoryTypeDescription(value: string) {
  return inventoryTypeDescriptions[value] ?? value;
}

export function translateInventoryGroupName(value: string) {
  return inventoryGroupNames[value] ?? value;
}

export function translateSubcategoryName(value: string) {
  return subcategoryNames[value] ?? value;
}

export function translateCity(value: string) {
  return cityNames[value] ?? value;
}

export function formatRuDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(date);
}

export function formatRuWeekday(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(date);
}

export function formatRuHour(value: number) {
  return `${value}:00`;
}
