import { createPortal } from 'react-dom';
import { Bike, Search, SlidersHorizontal, Sparkles, Wrench, X, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navigate } from '../router';
import { catalogTaxonomy } from '../data/catalog';
import SearchIntentBar from './SearchIntentBar';
import CatalogSearchBar, { type CatalogSearchBarProps, type CatalogSearchState } from './CatalogSearchBar';

type NavbarProps = {
  catalogSearchProps?: CatalogSearchBarProps;
  onOpenFilters?: () => void;
  searchResetToken?: number;
  offerType?: 'rental' | 'experience' | 'service';
};

function titleCase(value: string) {
  return value
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function formatMobileDate(value?: string) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
}

function activityLabel(value?: string) {
  if (!value) return '';
  return catalogTaxonomy.find((activity) => activity.activityId === value)?.name ?? value;
}

function buildCatalogUrl(state: CatalogSearchState, season?: string) {
  const params = new URLSearchParams();
  params.set('season', season ?? 'summer');
  params.set('city', state.city.toLowerCase());
  params.set('date', state.date);
  params.set('people', state.people);
  params.set('activity', state.activity);
  return `catalog?${params.toString()}`;
}

const offerTypeTabs = [
  { id: 'rental' as const, label: 'Rentals', icon: Bike },
  { id: 'experience' as const, label: 'Experiences', icon: Sparkles },
  { id: 'service' as const, label: 'Services', icon: Wrench },
];

export default function Navbar({ catalogSearchProps, onOpenFilters, searchResetToken = 0, offerType = 'rental' }: NavbarProps) {
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [mobileSheetVisible, setMobileSheetVisible] = useState(false);
  const [activeField, setActiveField] = useState<'activity' | 'where' | 'when' | 'who' | null>(null);
  const [mobileSearchState, setMobileSearchState] = useState<CatalogSearchState>({
    activity: catalogSearchProps?.defaultActivity ?? 'camping',
    city: catalogSearchProps?.defaultCity ?? 'Berlin',
    date: catalogSearchProps?.defaultDate ?? '',
    people: catalogSearchProps?.defaultPeople ?? '2',
  });
  const mobileCity = titleCase(mobileSearchState.city.toLowerCase());
  const mobileDate = formatMobileDate(mobileSearchState.date);
  const mobileActivity = activityLabel(mobileSearchState.activity);
  const mobileGuests = mobileSearchState.people;
  const mobileSummary = [mobileActivity, mobileCity, mobileDate, mobileGuests ? `${mobileGuests} people` : '']
    .filter(Boolean)
    .join(' · ');
  const showMobileSearchButton = mobileSummary.trim().length === 0;
  const navigateWithOfferType = (nextType: 'rental' | 'experience' | 'service') => {
    const raw = window.location.hash.replace(/^#\/?/, '');
    const [, queryString = ''] = raw.split('?');
    const params = new URLSearchParams(queryString);
    params.set('offerType', nextType);
    if (!params.has('season') && catalogSearchProps?.defaultSeason) {
      params.set('season', catalogSearchProps.defaultSeason);
    }
    navigate(`catalog?${params.toString()}`);
  };

  const closeMobileSheet = () => {
    if (catalogSearchProps) {
      const params = new URLSearchParams(buildCatalogUrl(mobileSearchState, catalogSearchProps.defaultSeason).split('?')[1] ?? '');
      params.set('offerType', offerType);
      navigate(`catalog?${params.toString()}`);
    }
    setMobileSheetOpen(false);
    setActiveField(null);
  };

  const clearMobileSearch = () => {
    setMobileSearchState({
      activity: catalogSearchProps?.defaultActivity ?? 'camping',
      city: catalogSearchProps?.defaultCity ?? 'Berlin',
      date: catalogSearchProps?.defaultDate ?? '',
      people: catalogSearchProps?.defaultPeople ?? '2',
    });
  };

  const submitMobileSearch = () => {
    if (catalogSearchProps) {
      const params = new URLSearchParams(buildCatalogUrl(mobileSearchState, catalogSearchProps.defaultSeason).split('?')[1] ?? '');
      params.set('offerType', offerType);
      navigate(`catalog?${params.toString()}`);
    }
    setMobileSheetOpen(false);
    setActiveField(null);
  };

  useEffect(() => {
    if (!mobileSheetOpen) return;
    const frame = window.requestAnimationFrame(() => setMobileSheetVisible(true));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileSheet();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
      setMobileSheetVisible(false);
    };
  }, [mobileSheetOpen]);

  useEffect(() => {
    setActiveField(null);
  }, [searchResetToken]);

  useEffect(() => {
    setMobileSearchState({
      activity: catalogSearchProps?.defaultActivity ?? 'camping',
      city: catalogSearchProps?.defaultCity ?? 'Berlin',
      date: catalogSearchProps?.defaultDate ?? '',
      people: catalogSearchProps?.defaultPeople ?? '2',
    });
  }, [
    catalogSearchProps?.defaultActivity,
    catalogSearchProps?.defaultCity,
    catalogSearchProps?.defaultDate,
    catalogSearchProps?.defaultPeople,
  ]);

  const desktopExpanded = Boolean(catalogSearchProps) && searchActive;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b border-slate-200/80 transition-all duration-500 ease-out ${searchActive ? 'bg-white/95 shadow-lg shadow-slate-200/60 backdrop-blur-xl' : 'bg-white/80 backdrop-blur-xl'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center gap-3 lg:hidden">
          <button
            onClick={() => navigate('')}
            className="group inline-flex shrink-0 items-center gap-2"
          >
            <div className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-cyan-500 to-emerald-400 shadow-lg shadow-blue-500/20">
              <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity group-hover:opacity-100" />
              <Zap size={16} className="relative text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="block text-base font-semibold tracking-normal text-slate-900">
                Sport<span className="text-blue-600">gear</span>hub
              </span>
            </div>
          </button>

          <div className="absolute inset-x-0 flex items-center justify-center lg:hidden">
            {catalogSearchProps ? (
              <button
                type="button"
                onClick={() => setMobileSheetOpen(true)}
                className={`pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md ${
                  showMobileSearchButton
                    ? 'w-[66vw] justify-center px-5 py-3'
                    : 'max-w-[60vw] px-4 py-2.5 text-left'
                }`}
              >
                {showMobileSearchButton ? (
                  <>
                    <Search size={16} className="text-slate-900" />
                    <span className="text-sm font-semibold text-slate-900">Search</span>
                  </>
                ) : (
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900">
                      {mobileSummary}
                    </div>
                  </div>
                )}
              </button>
            ) : null}

            {onOpenFilters && (
              <button
                type="button"
                onClick={() => {
                  closeMobileSheet();
                  onOpenFilters();
                }}
                className="pointer-events-auto absolute right-0 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-slate-100 hover:text-slate-900 hover:shadow-md"
                aria-label="Open filters"
              >
                <SlidersHorizontal size={14} className="text-slate-700" />
                Filters
              </button>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2">
            {onOpenFilters && (
              <button
                type="button"
                onClick={onOpenFilters}
                className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-slate-100 hover:text-slate-900 hover:shadow-md lg:inline-flex"
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>
            )}
          </div>
        </div>

        <div className={`hidden lg:block lg:relative lg:transition-[height] lg:duration-700 lg:ease-[cubic-bezier(0.16,1,0.3,1)] ${
          desktopExpanded ? 'lg:h-[136px]' : 'lg:h-[64px]'
        }`}>
          <div className="absolute inset-x-0 top-0 grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
            <button
              onClick={() => navigate('')}
              className="group inline-flex shrink-0 items-center gap-2"
            >
              <div className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-cyan-500 to-emerald-400 shadow-lg shadow-blue-500/20">
                <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity group-hover:opacity-100" />
                <Zap size={16} className="relative text-white" />
              </div>
              <span className="block text-base font-semibold tracking-normal text-slate-900">
                Sport<span className="text-blue-600">gear</span>hub
              </span>
            </button>

            {catalogSearchProps && (
              <div className={`justify-self-center transition-all ease-[cubic-bezier(0.16,1,0.3,1)] ${
                desktopExpanded
                  ? 'duration-500 translate-y-0 opacity-100'
                  : 'duration-1200 -translate-y-24 opacity-0 pointer-events-none'
              }`}>
                <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
                  {offerTypeTabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = offerType === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => navigateWithOfferType(tab.id)}
                        className={`inline-flex min-w-[118px] items-center justify-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <Icon size={13} />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="ml-auto flex items-center gap-2">
              {onOpenFilters && (
                <button
                  type="button"
                  onClick={onOpenFilters}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-slate-100 hover:text-slate-900 hover:shadow-md"
                >
                  <SlidersHorizontal size={14} />
                  Filters
                </button>
              )}
            </div>
          </div>

          {catalogSearchProps ? (
            <div
              className={`pointer-events-none absolute inset-x-0 z-10 hidden justify-center transition-[top,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:flex ${
                desktopExpanded ? 'top-[68px] translate-y-0' : 'top-1/2 -translate-y-1/2'
              }`}
            >
              <SearchIntentBar
                {...(catalogSearchProps as Parameters<typeof SearchIntentBar>[0])}
                className={`pointer-events-auto w-full ${desktopExpanded ? 'max-w-[46rem]' : 'max-w-[42rem]'}`}
                onActiveChange={setSearchActive}
                resetToken={searchResetToken}
              />
            </div>
          ) : null}
        </div>

        {catalogSearchProps && (
          <div className="scrollbar-hide -mx-4 overflow-x-auto px-4 pb-2 lg:hidden">
            <div className="flex min-w-max items-center gap-2">
              {offerTypeTabs.map((tab) => {
                const Icon = tab.icon;
                const active = offerType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigateWithOfferType(tab.id)}
                    className={`inline-flex min-w-[118px] items-center justify-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <Icon size={13} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {mobileSheetOpen &&
        createPortal(
          <div className="fixed inset-0 z-[80] lg:hidden">
            <button
              aria-label="Close catalog menu"
              onClick={closeMobileSheet}
              className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm"
            />
            <div className="absolute inset-0 flex flex-col bg-white">
              <div className={`flex items-center justify-between border-b border-slate-100 px-4 py-4 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileSheetVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-slate-400">Catalog actions</p>
                  <h3 className="mt-1 text-base font-bold text-slate-950">Search and filters</h3>
                </div>
                <button
                  onClick={closeMobileSheet}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900"
                  >
                    <X size={16} />
                  </button>
              </div>

              <div className={`flex-1 space-y-4 overflow-y-auto p-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileSheetVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
                {catalogSearchProps ? (
                <CatalogSearchBar
                  {...catalogSearchProps}
                  className="w-full"
                  activeField={activeField}
                  onActiveChange={setSearchActive}
                  onFieldChange={setActiveField}
                  onStateChange={setMobileSearchState}
                  resetToken={searchResetToken}
                  onClearAll={clearMobileSearch}
                  onSearch={submitMobileSearch}
                />
                ) : null}

              </div>
            </div>
          </div>,
          document.body
        )}
    </nav>
  );
}
