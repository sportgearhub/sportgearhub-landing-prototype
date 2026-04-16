import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Bike, Clock3, Compass, Mountain, Search, Tent, Waves, X, type LucideIcon } from 'lucide-react';
import { catalogTaxonomy, getCurrentCatalogSeasonId } from '../data/catalog';
import { navigate } from '../router';
import { formatRuDate, formatRuWeekday, translateActivityName, translateCity } from '../lib/i18n';

export type SearchIntentBarProps = {
  defaultCity?: string;
  defaultDate?: string;
  defaultPeople?: string;
  defaultGuests?: string;
  defaultActivity?: string;
  defaultSeason?: string;
  resetToken?: number;
  className?: string;
  density?: 'normal' | 'compact';
  onActiveChange?: (active: boolean) => void;
  expanded?: boolean;
  redirectToCatalog?: boolean;
};

type FieldKey = 'activity' | 'where' | 'when' | 'who' | null;
type WhenMode = 'days' | 'hours';

const cityOptions = ['Berlin', 'Hamburg', 'Munich', 'Cologne', 'Stuttgart', 'Frankfurt'];
const activityOptions = catalogTaxonomy.map((activity) => ({
  value: activity.activityId,
  label: translateActivityName(activity.activityId),
}));
const guestOptions = [
  { value: '1', label: '1 человек' },
  { value: '2', label: '2 человека' },
  { value: '3-4', label: '3-4 человека' },
  { value: '5+', label: '5+ человек' },
];
const hourOptions = Array.from({ length: 15 }, (_, index) => 8 + index);
const activityIconMap: Record<string, LucideIcon> = {
  cycling: Bike,
  camping: Tent,
  'water-activities': Waves,
  'mountain-activities': Mountain,
};

function titleCase(value: string) {
  return value
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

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

function addDaysIso(value: string, offsetDays: number) {
  const date = parseIso(value) ?? new Date();
  date.setDate(date.getDate() + offsetDays);
  return toIso(date);
}

function todayIso(offsetDays = 0) {
  return addDaysIso(toIso(new Date()), offsetDays);
}

function formatDateLabel(value: string) {
  const date = parseIso(value);
  if (!date) return 'Добавьте даты';
  return formatRuDate(value);
}

function formatHour(value: number) {
  const suffix = value >= 12 ? 'PM' : 'AM';
  const normalized = value % 12 || 12;
  return `${normalized}${suffix}`;
}

function formatHourRangeLabel(start: number | null, end: number | null) {
  if (start === null) return 'В любое время';
  if (end === null) return formatHour(start);
  return `${formatHour(start)} - ${formatHour(end)}`;
}

function buildCatalogUrl(state: {
  city: string;
  date: string;
  guests: string;
  activity: string;
  season: string;
  dateEnd?: string;
  dateMode?: WhenMode;
  hourStart?: string;
  hourEnd?: string;
}) {
  const params = new URLSearchParams();
  params.set('city', state.city.toLowerCase());
  params.set('date', state.date);
  params.set('people', state.guests);
  params.set('activity', state.activity);
  params.set('season', state.season);
  if (state.dateEnd) params.set('dateEnd', state.dateEnd);
  if (state.dateMode) params.set('dateMode', state.dateMode);
  if (state.hourStart) params.set('hourStart', state.hourStart);
  if (state.hourEnd) params.set('hourEnd', state.hourEnd);
  return `catalog?${params.toString()}`;
}

function activityLabel(value: string) {
  return activityOptions.find((option) => option.value === value)?.label ?? titleCase(value);
}

function activityIcon(value: string) {
  return activityIconMap[value] ?? Compass;
}

function guestLabel(value: string) {
  return guestOptions.find((option) => option.value === value)?.label ?? `${value} человек`;
}

function formatDateRange(start: string, end: string) {
  if (!start) return 'Добавьте даты';
  if (!end || end === start) return formatDateLabel(start);
  return `${formatDateLabel(start)} - ${formatDateLabel(end)}`;
}

function dayRange(baseDate: string, count: number) {
  return Array.from({ length: count }, (_, index) => {
    const value = addDaysIso(baseDate, index);
    const date = parseIso(value) ?? new Date();
    return {
      value,
      label: formatRuWeekday(value),
      sublabel: formatRuDate(value),
    };
  });
}

export default function SearchIntentBar({
  defaultCity = 'Berlin',
  defaultDate = todayIso(),
  defaultPeople,
  defaultGuests,
  defaultActivity,
  defaultSeason,
  resetToken = 0,
  className = '',
  density = 'normal',
  onActiveChange,
  expanded = false,
  redirectToCatalog = false,
}: SearchIntentBarProps) {
  const compact = density === 'compact';
  const [activeField, setActiveField] = useState<FieldKey>(expanded ? 'activity' : null);
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [activity, setActivity] = useState(defaultActivity ?? 'camping');
  const [city, setCity] = useState(defaultCity);
  const [cityQuery, setCityQuery] = useState(defaultCity);
  const [dateStart, setDateStart] = useState(defaultDate);
  const [dateEnd, setDateEnd] = useState('');
  const [whenMode, setWhenMode] = useState<WhenMode>('days');
  const [hourStart, setHourStart] = useState<number | null>(null);
  const [hourEnd, setHourEnd] = useState<number | null>(null);
  const [guests, setGuests] = useState(defaultPeople ?? defaultGuests ?? '2');
  const shellRef = useRef<HTMLDivElement | null>(null);
  const fieldRefs = useRef<{
    activity: HTMLDivElement | null;
    where: HTMLDivElement | null;
    when: HTMLDivElement | null;
    who: HTMLDivElement | null;
  }>({
    activity: null,
    where: null,
    when: null,
    who: null,
  });
  const [focusPill, setFocusPill] = useState({ left: 0, width: 0, visible: false });
  const [backdropTop, setBackdropTop] = useState(140);

  const season = defaultSeason ?? getCurrentCatalogSeasonId();

  useEffect(() => {
    setActivity(defaultActivity ?? 'camping');
    setCity(defaultCity);
    setCityQuery(defaultCity);
    setDateStart(defaultDate);
    setDateEnd('');
    setWhenMode('days');
    setHourStart(null);
    setHourEnd(null);
    setGuests(defaultPeople ?? defaultGuests ?? '2');
    setActiveField(null);
  }, [resetToken, defaultActivity, defaultCity, defaultDate, defaultPeople, defaultGuests]);

  useEffect(() => {
    onActiveChange?.(activeField !== null);
  }, [activeField, onActiveChange]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const updateViewport = () => setIsDesktopViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  const filteredCityOptions = useMemo(() => {
    const query = cityQuery.trim().toLowerCase();
    if (!query) return cityOptions;
    return cityOptions.filter((option) => option.toLowerCase().includes(query));
  }, [cityQuery]);

  const days = useMemo(() => dayRange(dateStart || todayIso(), 14), [dateStart]);

  const submit = () => {
    navigate(
      buildCatalogUrl({
        city,
        date: dateStart,
        guests,
        activity,
        season,
        dateEnd: whenMode === 'days' ? dateEnd || undefined : undefined,
        dateMode: whenMode,
        hourStart: whenMode === 'hours' && hourStart !== null ? `${hourStart}`.padStart(2, '0') : undefined,
        hourEnd: whenMode === 'hours' && hourEnd !== null ? `${hourEnd}`.padStart(2, '0') : undefined,
      })
    );
    setActiveField(null);
  };

  if (redirectToCatalog) {
    return (
      <button
        type="button"
        onClick={submit}
        className={`w-full rounded-full border border-slate-200 bg-white px-4 py-2.5 text-left shadow-sm ${className}`}
      >
        <span className="text-sm font-semibold text-slate-900">Открыть каталог с текущими фильтрами</span>
      </button>
    );
  }

  const whenSummary = whenMode === 'hours'
    ? `${formatDateLabel(dateStart)} · ${formatHourRangeLabel(hourStart, hourEnd)}`
    : formatDateRange(dateStart, dateEnd);

  const showEditor = activeField !== null;
  const isDesktopExpanded = isDesktopViewport && showEditor;

  useLayoutEffect(() => {
    const updateFocusPill = () => {
      if (!isDesktopExpanded || !activeField || !shellRef.current) {
        setFocusPill((current) => ({ ...current, visible: false }));
        return;
      }
      const fieldRoot = fieldRefs.current[activeField];
      const target = fieldRoot?.querySelector('button');
      if (!target) return;
      const shellRect = shellRef.current.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      setFocusPill({
        left: targetRect.left - shellRect.left + 1,
        width: Math.max(0, targetRect.width - 2),
        visible: true,
      });
    };

    let rafId = 0;
    let timeoutId: number | null = null;
    const start = performance.now();
    const sampleDuringMorph = (now: number) => {
      updateFocusPill();
      if (now - start < 850) {
        rafId = window.requestAnimationFrame(sampleDuringMorph);
      }
    };

    const frame1 = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(updateFocusPill);
      timeoutId = window.setTimeout(updateFocusPill, 140);
      rafId = window.requestAnimationFrame(sampleDuringMorph);
    });
    window.addEventListener('resize', updateFocusPill);
    return () => {
      window.cancelAnimationFrame(frame1);
      window.cancelAnimationFrame(rafId);
      if (timeoutId) window.clearTimeout(timeoutId);
      window.removeEventListener('resize', updateFocusPill);
    };
  }, [activeField, isDesktopExpanded, activity, city, whenSummary, guests]);

  useLayoutEffect(() => {
    const updateBackdropTop = () => {
      if (!shellRef.current) return;
      const rect = shellRef.current.getBoundingClientRect();
      setBackdropTop(Math.max(0, Math.round(rect.bottom + 10)));
    };
    updateBackdropTop();
    const frame = window.requestAnimationFrame(updateBackdropTop);
    window.addEventListener('resize', updateBackdropTop);
    window.addEventListener('scroll', updateBackdropTop, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateBackdropTop);
      window.removeEventListener('scroll', updateBackdropTop, true);
    };
  }, [showEditor, isDesktopExpanded]);

  const pickDay = (value: string) => {
    if (!dateStart || dateEnd) {
      setDateStart(value);
      setDateEnd('');
      return;
    }
    if (value === dateStart) {
      setDateEnd('');
      return;
    }
    if (value < dateStart) {
      setDateEnd(dateStart);
      setDateStart(value);
      return;
    }
    setDateEnd(value);
  };

  const pickHour = (value: number) => {
    if (hourStart === null || hourEnd !== null) {
      setHourStart(value);
      setHourEnd(null);
      return;
    }
    if (value === hourStart) {
      setHourEnd(null);
      return;
    }
    if (value < hourStart) {
      setHourEnd(hourStart);
      setHourStart(value);
      return;
    }
    setHourEnd(value);
  };

  const FieldButton = ({
    field,
    label,
    value,
  }: {
    field: Exclude<FieldKey, null>;
    label: string;
    value: string;
  }) => (
    <button
      type="button"
      onClick={() => setActiveField((current) => (current === field ? null : field))}
      className={`group relative z-10 flex h-full w-full min-w-0 items-center text-left transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isDesktopExpanded ? 'rounded-none px-3.5 py-2' : 'rounded-none px-2.5 py-1'
      } ${
        isDesktopExpanded ? 'hover:bg-white/70' : ''
      }`}
    >
      {!isDesktopExpanded && field === 'activity' && (
        <span className="mr-1.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
          {(() => {
            const Icon = activityIcon(activity);
            return <Icon size={13} />;
          })()}
        </span>
      )}
      <div className="min-w-0">
        {isDesktopExpanded && !compact && <div className="text-[12px] font-normal text-slate-400">{label}</div>}
        <div className={`truncate ${isDesktopExpanded ? 'text-[13px] font-normal text-slate-900' : 'text-xs font-semibold text-slate-600'}`}>{value}</div>
      </div>
    </button>
  );

  return (
    <div className={`w-full ${className}`}>
      <div ref={shellRef} className="relative">
        <div className={`relative mx-auto w-full overflow-hidden border border-slate-200/90 transition-[max-width,height,box-shadow,background,transform,padding] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDesktopExpanded
            ? 'translate-y-0 scale-100 rounded-full bg-gradient-to-r from-white via-slate-50 to-white p-[2px] shadow-lg shadow-slate-200/70 lg:max-w-[46rem]'
            : 'translate-y-0 scale-[0.99] rounded-full bg-white p-[3px] shadow-sm shadow-slate-200/60 lg:max-w-[21rem]'
        }`}>
          {isDesktopExpanded && focusPill.visible && (
            <div
              className="pointer-events-none absolute bottom-[2px] top-[2px] z-[1] rounded-full bg-white shadow-sm ring-1 ring-blue-100 transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ left: `${focusPill.left}px`, width: `${focusPill.width}px` }}
            />
          )}
          <div className="relative grid grid-cols-1 items-stretch gap-0 sm:grid-cols-[1.1fr_1.1fr_1.3fr_1fr]">
            <div
              ref={(node) => {
                fieldRefs.current.activity = node;
              }}
              className={`relative ${isDesktopExpanded ? '' : 'sm:after:absolute sm:after:right-0 sm:after:top-2 sm:after:h-[60%] sm:after:w-px sm:after:bg-slate-200/80'}`}
            >
              <FieldButton field="activity" label="Активность" value={activityLabel(activity)} />
            </div>
            <div
              ref={(node) => {
                fieldRefs.current.where = node;
              }}
              className={`relative ${isDesktopExpanded ? '' : 'sm:after:absolute sm:after:right-0 sm:after:top-2 sm:after:h-[60%] sm:after:w-px sm:after:bg-slate-200/80'}`}
            >
              <FieldButton field="where" label="Город" value={translateCity(titleCase(city.toLowerCase()))} />
            </div>
            <div
              ref={(node) => {
                fieldRefs.current.when = node;
              }}
              className={`relative ${isDesktopExpanded ? '' : 'sm:after:absolute sm:after:right-0 sm:after:top-2 sm:after:h-[60%] sm:after:w-px sm:after:bg-slate-200/80'}`}
            >
              <FieldButton field="when" label="Когда" value={whenSummary} />
            </div>
            <div
              ref={(node) => {
                fieldRefs.current.who = node;
              }}
              className={`relative pr-10 ${isDesktopExpanded ? '' : 'sm:after:absolute sm:after:right-0 sm:after:top-2 sm:after:h-[60%] sm:after:w-px sm:after:bg-slate-200/80'}`}
            >
              <FieldButton field="who" label="Кто" value={guestLabel(guests)} />
              {isDesktopExpanded && (
                <button
                  type="button"
                  onClick={submit}
                  className="absolute right-[6px] top-1/2 z-20 h-8 w-8 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-200 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:from-blue-700 hover:to-cyan-600"
                  aria-label="Поиск"
                >
                  <Search size={14} className="mx-auto" />
                </button>
              )}
            </div>
          </div>
          {!isDesktopExpanded && (
            <button
              type="button"
              onClick={submit}
              className="absolute right-[6px] top-1/2 z-20 h-7 w-7 -translate-y-1/2 rounded-full bg-slate-900 text-white shadow-md shadow-blue-200 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              aria-label="Поиск"
            >
              <Search size={14} className="mx-auto" />
            </button>
          )}
        </div>

        {createPortal(
          <button
            type="button"
            aria-label="Закрыть редактор поиска"
            onClick={() => setActiveField(null)}
            className={`fixed inset-x-0 bottom-0 z-40 hidden bg-black/35 backdrop-blur-[1px] transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:block ${showEditor ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
            style={{ top: `${backdropTop}px` }}
          />,
          document.body
        )}

        <div className={`absolute left-0 right-0 top-[calc(100%+0.65rem)] z-50 hidden transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:block ${
          showEditor ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}>
            <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-2xl shadow-slate-200/70">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-slate-400">Конструктор поиска</span>
                <button
                  type="button"
                  onClick={() => setActiveField(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500"
                >
                  <X size={14} />
                </button>
              </div>

              {activeField === 'activity' && (
                <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
                  {activityOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setActivity(option.value)}
                      className={`rounded-2xl border px-4 py-3 text-left transition-colors ${
                        activity === option.value
                          ? 'border-blue-300 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
                      }`}
                    >
                      <div className="inline-flex items-center gap-2 text-sm font-semibold">
                        {(() => {
                          const Icon = activityIcon(option.value);
                          return <Icon size={14} />;
                        })()}
                        {option.label}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {activeField === 'where' && (
                <div className="grid gap-4 p-5">
                  <input
                    value={cityQuery}
                    onChange={(event) => {
                      setCityQuery(event.target.value);
                      setCity(event.target.value);
                    }}
                    placeholder="Поиск города"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:border-blue-300"
                  />
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredCityOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setCity(option);
                          setCityQuery(option);
                        }}
                        className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                          titleCase(city.toLowerCase()) === option
                            ? 'border-blue-300 bg-blue-50 text-blue-700'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeField === 'when' && (
                <div className="grid gap-4 p-5 lg:grid-cols-[0.85fr_1.15fr]">
                  <div>
                    <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
                      <button
                        type="button"
                        onClick={() => {
                          setWhenMode('days');
                          setHourStart(null);
                          setHourEnd(null);
                        }}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold ${whenMode === 'days' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                      >
                        По дням
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setWhenMode('hours');
                          setDateEnd('');
                        }}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold ${whenMode === 'hours' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                      >
                        По часам
                      </button>
                    </div>

                    <div className="mt-3 grid gap-2">
                      {[
                        { label: 'Сегодня', value: todayIso() },
                        { label: 'Завтра', value: todayIso(1) },
                        { label: 'Через 3 дня', value: todayIso(3) },
                      ].map((option) => (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => {
                            setWhenMode('days');
                            setDateStart(option.value);
                            setDateEnd('');
                            setHourStart(null);
                            setHourEnd(null);
                          }}
                          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:border-blue-300"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {whenMode === 'days' ? (
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {days.map((day) => {
                        const selected =
                          day.value === dateStart ||
                          day.value === dateEnd ||
                          (dateEnd && day.value > dateStart && day.value < dateEnd);
                        return (
                          <button
                            key={day.value}
                            type="button"
                            onClick={() => pickDay(day.value)}
                            className={`rounded-2xl border px-3 py-3 text-left ${selected ? 'border-blue-300 bg-blue-50' : 'border-slate-200 bg-white hover:border-blue-300'}`}
                          >
                            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">{day.label}</div>
                            <div className="mt-1 text-sm font-semibold text-slate-900">{day.sublabel}</div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <Clock3 size={14} />
                        Выберите диапазон часов
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {hourOptions.map((hour) => {
                          const selected =
                            hour === hourStart ||
                            hour === hourEnd ||
                            (hourStart !== null && hourEnd !== null && hour > hourStart && hour < hourEnd);
                          return (
                            <button
                              key={hour}
                              type="button"
                              onClick={() => pickHour(hour)}
                              className={`rounded-2xl border px-3 py-2 text-sm font-semibold ${selected ? 'border-blue-300 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'}`}
                            >
                              {formatHour(hour)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeField === 'who' && (
                <div className="grid gap-2 p-5 sm:grid-cols-2">
                  {guestOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setGuests(option.value)}
                      className={`rounded-2xl border px-4 py-3 text-left ${guests === option.value ? 'border-blue-300 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'}`}
                    >
                      <div className="text-sm font-semibold">{option.label}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
      </div>
    </div>
  );
}


