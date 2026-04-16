import { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronRight, MapPin, Minus, Plus, Search, Users, X } from 'lucide-react';
import { catalogTaxonomy, getCurrentCatalogSeasonId } from '../data/catalog';
import { formatRuDate, formatRuWeekday, translateActivityName, translateCity } from '../lib/i18n';

export type CatalogSearchBarProps = {
  defaultCity?: string;
  defaultDate?: string;
  defaultPeople?: string;
  defaultActivity?: string;
  defaultSeason?: string;
  resetToken?: number;
  clearToken?: number;
  className?: string;
  activeField?: FieldKey;
  onActiveChange?: (active: boolean) => void;
  onFieldChange?: (field: FieldKey) => void;
  onStateChange?: (state: CatalogSearchState) => void;
  onClearAll?: () => void;
  onSearch?: () => void;
};

type FieldKey = 'activity' | 'where' | 'when' | 'who' | null;

export type CatalogSearchState = {
  activity: string;
  city: string;
  date: string;
  people: string;
};

const cityOptions = ['Berlin', 'Hamburg', 'Munich', 'Cologne', 'Stuttgart', 'Frankfurt'];
const activityOptions = catalogTaxonomy.map((activity) => ({
  value: activity.activityId,
  label: translateActivityName(activity.activityId),
}));

function parseIso(value: string) {
  if (!value) return null;
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

function toIso(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDaysIso(value: string, days: number) {
  const date = parseIso(value) ?? new Date();
  date.setDate(date.getDate() + days);
  return toIso(date);
}

function todayIso(offset = 0) {
  return addDaysIso(toIso(new Date()), offset);
}

function formatDateLabel(value: string) {
  const date = parseIso(value);
  if (!date) return 'Добавьте дату';
  return formatRuDate(value);
}

function titleCase(value: string) {
  return value
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function activityLabel(value: string) {
  return activityOptions.find((option) => option.value === value)?.label ?? titleCase(value);
}

function dayRange(baseDate: string, count: number) {
  return Array.from({ length: count }, (_, index) => {
    const value = addDaysIso(baseDate, index);
    return {
      value,
      weekday: formatRuWeekday(value),
      label: formatRuDate(value),
    };
  });
}

function guestsFromPeople(value?: string) {
  if (value === '1') return 1;
  if (value === '2') return 2;
  if (value === '3-4') return 4;
  if (value === '5+') return 5;
  return 2;
}

function peopleFromGuests(total: number) {
  if (total <= 1) return '1';
  if (total === 2) return '2';
  if (total <= 4) return '3-4';
  return '5+';
}

function fieldTitle(field: FieldKey) {
  if (field === 'activity') return 'Активность';
  if (field === 'where') return 'Город';
  if (field === 'when') return 'Когда';
  if (field === 'who') return 'Кто';
  return '';
}

export default function CatalogSearchBar({
  defaultCity = 'Berlin',
  defaultDate = todayIso(),
  defaultPeople = '2',
  defaultActivity,
  defaultSeason = getCurrentCatalogSeasonId(),
  resetToken = 0,
  clearToken = 0,
  className = '',
  activeField: controlledActiveField,
  onActiveChange,
  onFieldChange,
  onStateChange,
  onClearAll,
  onSearch,
}: CatalogSearchBarProps) {
  const seasonAwareDefaultActivity = defaultActivity ?? (defaultSeason === 'winter' ? 'mountain-activities' : 'camping');
  const [internalActiveField, setInternalActiveField] = useState<FieldKey>(null);
  const [activity, setActivity] = useState(seasonAwareDefaultActivity);
  const [city, setCity] = useState(translateCity(titleCase(defaultCity.toLowerCase())));
  const [cityQuery, setCityQuery] = useState(translateCity(titleCase(defaultCity.toLowerCase())));
  const [date, setDate] = useState(defaultDate);
  const [adults, setAdults] = useState(Math.max(1, guestsFromPeople(defaultPeople)));
  const [kids, setKids] = useState(0);
  const cityInputRef = useRef<HTMLInputElement | null>(null);
  const didResetRef = useRef(false);
  const didClearRef = useRef(false);
  const isControlled = controlledActiveField !== undefined;
  const activeField = isControlled ? controlledActiveField : internalActiveField;

  useEffect(() => {
    if (!didResetRef.current) {
      didResetRef.current = true;
      return;
    }
    setActivity(seasonAwareDefaultActivity);
    const normalizedCity = translateCity(titleCase(defaultCity.toLowerCase()));
    setCity(normalizedCity);
    setCityQuery(normalizedCity);
    setDate(defaultDate);
    setAdults(Math.max(1, guestsFromPeople(defaultPeople)));
    setKids(0);
  }, [seasonAwareDefaultActivity, defaultCity, defaultDate, defaultPeople]);

  useEffect(() => {
    setActivity(seasonAwareDefaultActivity);
    const normalizedCity = translateCity(titleCase(defaultCity.toLowerCase()));
    setCity(normalizedCity);
    setCityQuery(normalizedCity);
    setDate(defaultDate);
    setAdults(Math.max(1, guestsFromPeople(defaultPeople)));
    setKids(0);
    if (isControlled) {
      onFieldChange?.(null);
    } else {
      setInternalActiveField(null);
    }
  }, [resetToken, seasonAwareDefaultActivity, defaultCity, defaultDate, defaultPeople, isControlled, onFieldChange]);

  useEffect(() => {
    if (!didClearRef.current) {
      didClearRef.current = true;
      return;
    }
    setActivity('');
    setCity('');
    setCityQuery('');
    setDate('');
    setAdults(0);
    setKids(0);
    if (isControlled) {
      onFieldChange?.(null);
    } else {
      setInternalActiveField(null);
    }
  }, [clearToken, isControlled, onFieldChange]);

  useEffect(() => {
    onActiveChange?.(activeField !== null);
  }, [activeField, onActiveChange]);

  useEffect(() => {
    const guestsTotal = adults + kids;
    onStateChange?.({
      activity,
      city,
      date,
      people: guestsTotal === 0 ? '' : peopleFromGuests(guestsTotal),
    });
  }, [activity, city, date, adults, kids, onStateChange]);

  useEffect(() => {
    onFieldChange?.(activeField);
  }, [activeField, onFieldChange]);

  useEffect(() => {
    if (activeField === 'activity') return;
    if (activeField === 'where') {
      window.requestAnimationFrame(() => cityInputRef.current?.focus());
      return;
    }
  }, [activeField]);

  useEffect(() => {
    if (!activeField) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (isControlled) {
        onFieldChange?.(null);
        return;
      }
      setInternalActiveField(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeField, isControlled, onFieldChange]);

  const guestsTotal = adults + kids;
  const days = useMemo(() => dayRange(todayIso(), 21), []);
  const filteredCities = useMemo(() => {
    const query = cityQuery.trim().toLowerCase();
  if (!query) return cityOptions.map((option) => translateCity(option));
  return cityOptions.map((option) => translateCity(option)).filter((option) => option.toLowerCase().includes(query));
  }, [cityQuery]);

  const openField = (field: Exclude<FieldKey, null>) => {
    if (isControlled) {
      onFieldChange?.(activeField === field ? null : field);
      return;
    }
    setInternalActiveField((current) => (current === field ? null : field));
  };

  const clearAll = () => {
    setActivity('');
    setCity('');
    setCityQuery('');
    setDate('');
    setAdults(0);
    setKids(0);
    onClearAll?.();
  };

  const nextField = () => {
    if (activeField === 'activity') {
      onFieldChange?.('where');
      return;
    }
    if (activeField === 'where') {
      onFieldChange?.('when');
      return;
    }
    if (activeField === 'when') {
      onFieldChange?.('who');
      return;
    }
    onSearch?.();
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="mx-auto grid w-full max-w-[96vw] gap-3 sm:max-w-[30rem] sm:grid-cols-3 sm:gap-4">
        <section
          className={`rounded-[24px] border px-4 py-4 transition-all duration-300 ${
            activeField === 'activity' ? 'border-blue-300 bg-blue-50 shadow-md' : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <button
            type="button"
            onClick={() => openField('activity')}
            className="w-full text-left"
            aria-expanded={activeField === 'activity'}
          >
            <div className="flex min-h-[2.5rem] items-center justify-between gap-3">
              <div className="flex items-center gap-2 self-center">
                <Users size={14} className={activeField === 'activity' ? 'text-blue-600' : 'text-slate-500'} />
          <span className="text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-slate-400">Активность</span>
              </div>
              <p className="truncate text-right text-sm font-semibold leading-none text-slate-900">{activityLabel(activity)}</p>
            </div>
          </button>

        </section>

        <section
          className={`rounded-[24px] border px-4 py-4 transition-all duration-300 ${
            activeField === 'where' ? 'border-blue-300 bg-blue-50 shadow-md' : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <button
            type="button"
            onClick={() => openField('where')}
            className="w-full text-left"
            aria-expanded={activeField === 'where'}
          >
            <div className="flex min-h-[2.5rem] items-center justify-between gap-3">
              <div className="flex items-center gap-2 self-center">
                <MapPin size={14} className={activeField === 'where' ? 'text-blue-600' : 'text-slate-500'} />
                <span className="text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-slate-400">Город</span>
              </div>
              <p className="truncate text-right text-sm font-semibold leading-none text-slate-900">{city}</p>
            </div>
          </button>

        </section>

        <section
          className={`rounded-[24px] border px-4 py-4 transition-all duration-300 ${
            activeField === 'when' ? 'border-blue-300 bg-blue-50 shadow-md' : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <button
            type="button"
            onClick={() => openField('when')}
            className="w-full text-left"
            aria-expanded={activeField === 'when'}
          >
            <div className="flex min-h-[2.5rem] items-center justify-between gap-3">
              <div className="flex items-center gap-2 self-center">
                <Calendar size={14} className={activeField === 'when' ? 'text-blue-600' : 'text-slate-500'} />
                <span className="text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-slate-400">Когда</span>
              </div>
              <p className="truncate text-right text-sm font-semibold leading-none text-slate-900">{formatDateLabel(date)}</p>
            </div>
          </button>

        </section>

        <section
          className={`rounded-[24px] border px-4 py-4 transition-all duration-300 ${
            activeField === 'who' ? 'border-blue-300 bg-blue-50 shadow-md' : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <button
            type="button"
            onClick={() => openField('who')}
            className="w-full text-left"
            aria-expanded={activeField === 'who'}
          >
            <div className="flex min-h-[2.5rem] items-center justify-between gap-3">
              <div className="flex items-center gap-2 self-center">
                <Users size={14} className={activeField === 'who' ? 'text-blue-600' : 'text-slate-500'} />
                <span className="text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-slate-400">Кто</span>
              </div>
              <p className="truncate text-right text-sm font-semibold leading-none text-slate-900">
                {guestsTotal} {guestsTotal === 1 ? 'человек' : 'человека'}
              </p>
            </div>
          </button>

        </section>
      </div>

      {activeField && (
        <div className="fixed inset-0 z-[90] sm:hidden">
          <button
            type="button"
            aria-label="Закрыть поиск"
            onClick={() => onFieldChange?.(null)}
            className="absolute inset-0 bg-slate-950/35 backdrop-blur-[2px]"
          />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl shadow-slate-950/15">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-blue-600">Параметры поиска</p>
                <h2 className="mt-1 text-base font-bold text-slate-900">{fieldTitle(activeField)}</h2>
              </div>
              <button
                type="button"
                onClick={() => onFieldChange?.(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500"
                aria-label="Закрыть поиск"
              >
                <X size={16} />
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto p-4 pb-[calc(env(safe-area-inset-bottom)+6rem)]">
              {activeField === 'activity' && (
                <div className="grid gap-3">
                  {activityOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setActivity(option.value)}
                      className={`rounded-3xl border px-4 py-4 text-left transition-colors ${
                        activity === option.value
                          ? 'border-blue-300 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
                      }`}
                    >
                      <div className="text-sm font-semibold">{option.label}</div>
                    </button>
                  ))}
                </div>
              )}

              {activeField === 'where' && (
                <div className="grid gap-3">
                  <div className="rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                    <input
                      ref={cityInputRef}
                      value={cityQuery}
                      onChange={(event) => setCityQuery(event.target.value)}
                      placeholder="Поиск города"
                      className="w-full border-none bg-transparent text-[16px] font-semibold leading-6 text-slate-900 outline-none"
                    />
                  </div>
                  <div className="grid gap-2">
                    {filteredCities.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setCity(option);
                          setCityQuery(option);
                        }}
                        className={`rounded-3xl border px-4 py-4 text-left text-sm font-semibold transition-colors ${
                          city === option
                            ? 'border-blue-300 bg-blue-50 text-blue-700'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                    {filteredCities.length === 0 && (
                      <div className="rounded-3xl border border-dashed border-slate-200 bg-white px-4 py-4 text-sm text-slate-500">
                        Нет подсказок
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeField === 'when' && (
                <div className="grid gap-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Сегодня', value: todayIso() },
                      { label: 'Завтра', value: todayIso(1) },
                      { label: 'Через 3 дня', value: todayIso(3) },
                    ].map((item) => (
                    <button
                        key={item.label}
                        type="button"
                        onClick={() => setDate(item.value)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                          date === item.value
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {days.map((day) => (
                      <button
                        key={day.value}
                        type="button"
                        onClick={() => setDate(day.value)}
                        className={`rounded-3xl border px-3 py-3 text-left transition-colors ${
                          date === day.value
                            ? 'border-blue-300 bg-blue-50'
                            : 'border-slate-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">{day.weekday}</div>
                        <div className="mt-1 text-sm font-semibold text-slate-900">{day.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeField === 'who' && (
                <div className="grid gap-3">
                  <div className="rounded-3xl border border-slate-200 bg-white px-4 py-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Взрослые</p>
                        <p className="text-xs text-slate-500">От 13 лет</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setAdults((value) => Math.max(1, value - 1))}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold text-slate-900">{adults}</span>
                        <button
                          type="button"
                          onClick={() => setAdults((value) => Math.min(12, value + 1))}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white px-4 py-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Дети</p>
                        <p className="text-xs text-slate-500">От 2 до 12 лет</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setKids((value) => Math.max(0, value - 1))}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold text-slate-900">{kids}</span>
                        <button
                          type="button"
                          onClick={() => setKids((value) => Math.min(8, value + 1))}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-700"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 bg-white/95 px-4 py-4 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                {activeField === 'activity' && (
                  <>
                    <div />
                    <button
                      type="button"
                      onClick={nextField}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white"
                    >
                      <span>Далее</span>
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}

                {activeField === 'where' && (
                  <>
                    <button
                      type="button"
                      onClick={clearAll}
                      className="text-sm font-semibold text-slate-500"
                    >
                      Сбросить
                    </button>
                    <button
                      type="button"
                      onClick={nextField}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white"
                    >
                      <span>Далее</span>
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}

                {activeField === 'when' && (
                  <>
                    <button
                      type="button"
                      onClick={() => onFieldChange?.('who')}
                      className="text-sm font-semibold text-slate-500"
                    >
                      Пропустить
                    </button>
                    <button
                      type="button"
                      onClick={() => setDate('')}
                      className="text-sm font-semibold text-slate-500"
                    >
                      Очистить
                    </button>
                    <button
                      type="button"
                      onClick={nextField}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white"
                    >
                      <span>Далее</span>
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}

                {activeField === 'who' && (
                  <>
                    <button
                      type="button"
                      onClick={clearAll}
                      className="text-sm font-semibold text-slate-500"
                    >
                      Сбросить
                    </button>
                    <button
                      type="button"
                      onClick={onSearch}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white"
                    >
                      <Search size={16} />
                      <span>Поиск</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
