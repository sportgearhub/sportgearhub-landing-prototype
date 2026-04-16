import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Check, MapPin, Search, X } from 'lucide-react';
import { getCurrentCatalogSeasonId } from '../data/catalog';
import { navigate } from '../router';
import { translateCity } from '../lib/i18n';

type SearchBarProps = {
  defaultCity?: string;
  defaultActivity?: string;
  defaultSeason?: string;
  defaultPeople?: string;
  defaultCapacity?: string;
  defaultSize?: string;
  defaultComfortClass?: string;
  defaultType?: string;
  className?: string;
};

type StepKey = 'city' | 'activity' | 'season' | 'people' | 'filters';

type SearchState = {
  city: string;
  activity: string;
  season: string;
  people: string;
  capacity: string;
  size: string;
  comfortClass: string;
  type: string;
};

type ActivityOption = {
  id: string;
  label: string;
  description: string;
  icon: string;
};

type Option = {
  id: string;
  label: string;
  description?: string;
};

const cityOptions: Option[] = [
  { id: 'berlin', label: 'Берлин', description: 'Центральные точки выдачи' },
  { id: 'hamburg', label: 'Гамбург', description: 'Водный и городской инвентарь' },
  { id: 'munich', label: 'Мюнхен', description: 'Доступ к Альпам' },
];

const activityOptions: ActivityOption[] = [
  { id: 'camping', label: 'Кемпинг', description: 'Укрытие, сон и отдых на природе', icon: '⛺' },
  { id: 'cycling', label: 'Велоспорт', description: 'Город, туринг и электровелы', icon: '🚲' },
  { id: 'water-activities', label: 'Водные активности', description: 'SUP, каяки и рафтинг', icon: '🌊' },
  { id: 'mountain-activities', label: 'Горные активности', description: 'Горное и трекинговое снаряжение', icon: '⛰️' },
];

const seasonOptions: Option[] = [
  { id: 'spring', label: 'Весна', description: 'Лёгкие слои и активное снаряжение' },
  { id: 'summer', label: 'Лето', description: 'Водный и дорожный инвентарь' },
  { id: 'autumn', label: 'Осень', description: 'Кемпинг и треккинг' },
  { id: 'winter', label: 'Зима', description: 'Горное и снежное снаряжение' },
];

const peopleOptions: Option[] = [
  { id: '1', label: '1', description: 'Один человек' },
  { id: '2', label: '2', description: 'Пара' },
  { id: '3-4', label: '3-4', description: 'Небольшая группа' },
  { id: '5+', label: '5+', description: 'Большая группа' },
];

const filterOptionsByActivity: Record<string, Option[]> = {
  camping: [
    { id: 'tents', label: 'Палатки' },
    { id: 'sleeping-bags', label: 'Спальные мешки' },
    { id: 'accessories', label: 'Аксессуары' },
  ],
  cycling: [
    { id: 'city-bikes', label: 'Городские велосипеды' },
    { id: 'ebikes', label: 'Электровелосипеды' },
    { id: 'cycling-helmets', label: 'Шлемы' },
  ],
  'water-activities': [
    { id: 'paddleboards', label: 'SUP' },
    { id: 'kayaks', label: 'Каяки' },
    { id: 'life-jackets', label: 'Безопасность' },
  ],
  'mountain-activities': [
    { id: 'skis', label: 'Лыжи' },
    { id: 'snowboards', label: 'Сноуборды' },
    { id: 'boots', label: 'Ботинки' },
  ],
};

function titleCase(value: string) {
  return value
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function peopleLabel(value: string) {
  if (value === '1') return '1 человек';
  return `${value} человек`;
}

function capacityFromPeople(people: string) {
  if (people === '1') return '1-person';
  if (people === '2') return '2-person';
  if (people === '3-4') return '4-person';
  return '4-person,6-person,8-person';
}

function activityLabel(value: string) {
  return activityOptions.find((option) => option.id === value)?.label ?? titleCase(value);
}

function seasonLabel(value: string) {
  return seasonOptions.find((option) => option.id === value)?.label ?? titleCase(value);
}

function buildCatalogUrl(state: SearchState) {
  const params = new URLSearchParams();
  params.set('city', state.city);
  params.set('activity', state.activity);
  params.set('season', state.season);
  params.set('people', state.people);
  params.set('capacity', state.capacity);
  if (state.size) params.set('size', state.size);
  if (state.comfortClass) params.set('comfortClass', state.comfortClass);
  if (state.type) params.set('type', state.type);
  return `catalog?${params.toString()}`;
}

function stepTitle(step: StepKey) {
  switch (step) {
    case 'city':
      return 'Выберите город';
    case 'activity':
      return 'Выберите активность';
    case 'season':
      return 'Выберите сезон';
    case 'people':
      return 'Размер группы';
    case 'filters':
      return 'Дополнительные фильтры';
  }
}

function StepCard({
  label,
  description,
  active,
  onClick,
  icon,
}: {
  label: string;
  description?: string;
  active?: boolean;
  onClick: () => void;
  icon?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`group rounded-3xl border p-4 text-left transition-all ${active ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm'}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {icon && <span className="text-base">{icon}</span>}
            <span className="truncate text-sm font-semibold text-slate-900">{label}</span>
          </div>
          {description && <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>}
        </div>
        {active && <Check size={16} className="mt-0.5 text-blue-600" />}
      </div>
    </button>
  );
}

export default function SearchBar({
  defaultCity = 'berlin',
  defaultActivity,
  defaultSeason,
  defaultPeople = '2',
  defaultCapacity,
  defaultSize = '',
  defaultComfortClass = '',
  defaultType = '',
  className = '',
}: SearchBarProps) {
  const initialSeason = defaultSeason ?? getCurrentCatalogSeasonId();
  const initialActivity = defaultActivity ?? activityOptions.find((option) => option.id === 'camping')?.id ?? 'camping';

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<StepKey>('city');
  const [state, setState] = useState<SearchState>({
    city: defaultCity,
    activity: initialActivity,
    season: initialSeason,
    people: defaultPeople,
    capacity: defaultCapacity ?? capacityFromPeople(defaultPeople),
    size: defaultSize,
    comfortClass: defaultComfortClass,
    type: defaultType,
  });

  useEffect(() => {
    setState({
      city: defaultCity,
      activity: defaultActivity ?? initialActivity,
      season: defaultSeason ?? initialSeason,
      people: defaultPeople,
      capacity: defaultCapacity ?? capacityFromPeople(defaultPeople),
      size: defaultSize,
      comfortClass: defaultComfortClass,
      type: defaultType,
    });
  }, [
    defaultCity,
    defaultActivity,
    defaultSeason,
    defaultPeople,
    defaultCapacity,
    defaultSize,
    defaultComfortClass,
    defaultType,
    initialActivity,
    initialSeason,
  ]);

  const currentFilters = filterOptionsByActivity[state.activity] ?? [];

  const summary = useMemo(
    () => `${translateCity(titleCase(state.city))} · ${activityLabel(state.activity)} · ${seasonLabel(state.season)} · ${peopleLabel(state.people)}`,
    [state.city, state.activity, state.season, state.people]
  );

  const openModal = () => {
    setStep('city');
    setOpen(true);
  };

  const closeModal = () => setOpen(false);

  const submit = () => {
    navigate(buildCatalogUrl(state));
    closeModal();
  };

  const nextStep = () => {
    if (step === 'city') return setStep('activity');
    if (step === 'activity') return setStep('season');
    if (step === 'season') return setStep('people');
    if (step === 'people') return setStep('filters');
    submit();
  };

  const prevStep = () => {
    if (step === 'activity') return setStep('city');
    if (step === 'season') return setStep('activity');
    if (step === 'people') return setStep('season');
    if (step === 'filters') return setStep('people');
    closeModal();
  };

  const setPeople = (people: string) => {
    setState((current) => ({ ...current, people, capacity: capacityFromPeople(people) }));
  };

  const stepContent = () => {
    if (step === 'city') {
      return (
        <div className="grid gap-3 sm:grid-cols-3">
          {cityOptions.map((option) => (
            <StepCard
              key={option.id}
              label={option.label}
              description={option.description}
              active={state.city === option.id}
              onClick={() => {
                setState((current) => ({ ...current, city: option.id }));
                setStep('activity');
              }}
            />
          ))}
        </div>
      );
    }

    if (step === 'activity') {
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {activityOptions.map((option) => (
            <StepCard
              key={option.id}
              label={option.label}
              description={option.description}
              icon={option.icon}
              active={state.activity === option.id}
              onClick={() => {
                setState((current) => ({ ...current, activity: option.id, type: '' }));
                setStep('season');
              }}
            />
          ))}
        </div>
      );
    }

    if (step === 'season') {
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {seasonOptions.map((option) => (
            <StepCard
              key={option.id}
              label={option.label}
              description={option.description}
              active={state.season === option.id}
              onClick={() => {
                setState((current) => ({ ...current, season: option.id }));
                setStep('people');
              }}
            />
          ))}
        </div>
      );
    }

    if (step === 'people') {
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {peopleOptions.map((option) => (
            <StepCard
              key={option.id}
              label={option.label}
              description={option.description}
              active={state.people === option.id}
              onClick={() => {
                setPeople(option.id);
                setStep('filters');
              }}
            />
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {currentFilters.map((option) => (
            <StepCard
              key={option.id}
              label={option.label}
              active={state.type === option.id}
              onClick={() =>
                setState((current) => ({
                  ...current,
                  type: current.type === option.id ? '' : option.id,
                }))
              }
            />
          ))}
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Вместимость</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[
              { id: '1-person', label: '1 чел.' },
              { id: '2-person', label: '2 чел.' },
              { id: '4-person', label: '4 чел.' },
              { id: '4-person,6-person,8-person', label: 'Группа' },
            ].map((option) => (
              <StepCard
                key={option.id}
                label={option.label}
                active={state.capacity === option.id}
                onClick={() => setState((current) => ({ ...current, capacity: option.id }))}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Размер</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {['S', 'M', 'L'].map((value) => (
              <StepCard
                key={value}
                label={value}
                active={state.size === value}
                onClick={() => setState((current) => ({ ...current, size: current.size === value ? '' : value }))}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Класс комфорта</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[
              { value: 'Standard', label: 'Стандарт' },
              { value: 'Comfort', label: 'Комфорт' },
              { value: 'Pro', label: 'Профи' },
            ].map((option) => (
              <StepCard
                key={option.value}
                label={option.label}
                active={state.comfortClass === option.value}
                onClick={() =>
                  setState((current) => ({
                    ...current,
                    comfortClass: current.comfortClass === option.value ? '' : option.value,
                  }))
                }
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <button
        onClick={openModal}
        className={`group w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-left shadow-lg shadow-slate-200/60 transition-all hover:border-blue-300 hover:shadow-xl ${className}`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
            <Search size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Поиск аренды</div>
            <div className="mt-0.5 truncate text-sm font-semibold text-slate-900 sm:text-base">{summary}</div>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 sm:flex">
            <MapPin size={13} className="text-blue-600" />
            <span>{translateCity(titleCase(state.city))}</span>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 md:flex">
            <Calendar size={13} className="text-blue-600" />
            <span>{seasonLabel(state.season)}</span>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
            <ArrowRight size={14} />
          </div>
        </div>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm">
          <div className="flex h-full w-full items-stretch justify-center">
            <div className="flex h-full w-full max-w-5xl flex-col bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6">
                <button
                  onClick={prevStep}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300"
                >
                  <ArrowLeft size={14} />
                  Назад
                </button>

                <div className="text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-slate-400">Помощник бронирования</p>
                  <h2 className="mt-1 text-base font-bold text-slate-900 sm:text-lg">{stepTitle(step)}</h2>
                </div>

                <button
                  onClick={closeModal}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:text-slate-900"
                  aria-label="Закрыть поиск"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="border-b border-slate-100 px-4 py-3 sm:px-6">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{translateCity(titleCase(state.city))}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{activityLabel(state.activity)}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{seasonLabel(state.season)}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{peopleLabel(state.people)}</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
                <div className="mx-auto max-w-3xl">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-blue-600">
                        Шаг {step === 'city' ? 1 : step === 'activity' ? 2 : step === 'season' ? 3 : step === 'people' ? 4 : 5} из 5
                      </p>
                      <h3 className="mt-2 text-xl font-bold text-slate-900">{stepTitle(step)}</h3>
                    </div>
                    <button
                      onClick={() => {
                        if (step === 'filters') submit();
                        else nextStep();
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                    >
                      {step === 'filters' ? 'Искать' : 'Далее'}
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  {stepContent()}

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button
                      onClick={() => {
                        if (step === 'filters') {
                          setState((current) => ({ ...current, type: '' }));
                          return;
                        }
                        if (step === 'people') {
                          setState((current) => ({ ...current, people: defaultPeople, capacity: capacityFromPeople(defaultPeople) }));
                          return;
                        }
                        setStep(step === 'city' ? 'activity' : step === 'activity' ? 'season' : step === 'season' ? 'people' : 'filters');
                      }}
                      className="text-sm font-semibold text-slate-500 hover:text-slate-900"
                    >
                      Пропустить шаг
                    </button>

                    {step === 'filters' && (
                      <button
                        onClick={submit}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
                      >
                        Найти снаряжение
                        <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
