export type Route =
  | { type: 'home' }
  | { type: 'season'; season: string }
  | {
      type: 'catalog';
      season: string;
      city?: string;
      date?: string;
      dateEnd?: string;
      dateMode?: 'days' | 'hours';
      hourStart?: string;
      hourEnd?: string;
      activity?: string;
      people?: string;
      capacity?: string;
      size?: string;
      comfortClass?: string;
      typeFilter?: string;
      offerType?: 'rental' | 'experience' | 'service';
      group?: string;
      subcategory?: string;
    };

export function parseRoute(hash: string): Route {
  const raw = hash.replace(/^#\/?/, '');
  if (!raw) return { type: 'home' };

  const [path, queryString = ''] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  const params = new URLSearchParams(queryString);

  const season = params.get('season') ?? parts[0] ?? '';
  const city = params.get('city') ?? undefined;
  const date = params.get('date') ?? undefined;
  const dateEnd = params.get('dateEnd') ?? undefined;
  const dateMode = params.get('dateMode') === 'hours' ? 'hours' : params.get('dateMode') === 'days' ? 'days' : undefined;
  const hourStart = params.get('hourStart') ?? undefined;
  const hourEnd = params.get('hourEnd') ?? undefined;
  const activity = params.get('activity') ?? parts[1] ?? undefined;
  const people = params.get('people') ?? undefined;
  const capacity = params.get('capacity') ?? undefined;
  const size = params.get('size') ?? undefined;
  const comfortClass = params.get('comfortClass') ?? undefined;
  const typeFilter = params.get('type') ?? undefined;
  const offerType = params.get('offerType') === 'experience'
    ? 'experience'
    : params.get('offerType') === 'service'
      ? 'service'
      : params.get('offerType') === 'rental'
        ? 'rental'
        : undefined;
  const group = params.get('group') ?? undefined;
  const subcategory = params.get('subcategory') ?? parts[2] ?? undefined;

  if (parts[0] === 'catalog' || params.has('season') || parts.length > 1) {
    return {
      type: 'catalog',
      season: season || 'summer',
      city,
      date,
      dateEnd,
      dateMode,
      hourStart,
      hourEnd,
      activity,
      people,
      capacity,
      size,
      comfortClass,
      typeFilter,
      offerType,
      group,
      subcategory,
    };
  }

  return { type: 'season', season: parts[0] };
}

export function navigate(path: string) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
