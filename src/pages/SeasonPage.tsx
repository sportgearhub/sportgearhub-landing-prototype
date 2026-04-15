import { useState } from 'react';
import { ArrowLeft, ArrowRight, Bike, Flame, Mountain, Tent, Waves, type LucideIcon } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { navigate } from '../router';
import { getSeason } from '../data/catalog';
import { CatalogActivity } from '../types';

interface SeasonPageProps {
  season: string;
}

const activityIcons: Record<string, LucideIcon> = {
  'water-activities': Waves,
  cycling: Bike,
  camping: Tent,
  'mountain-activities': Mountain,
};

function countSkus(activity: CatalogActivity) {
  return activity.inventoryTypes.reduce(
    (total, type) => total + type.subcategories.reduce((sum, subcategory) => sum + subcategory.skus.length, 0),
    0
  );
}

function getActivityImage(activity: CatalogActivity, fallback: string) {
  const firstSku = activity.inventoryTypes.flatMap((type) => type.subcategories).flatMap((subcategory) => subcategory.skus)[0];
  return firstSku?.image ?? fallback;
}

function getCatalogUrl(season: string, activity: string) {
  const params = new URLSearchParams({ season, activity });
  return `catalog?${params.toString()}`;
}

function ActivityCard({
  season,
  activity,
  previewOpen,
  onTogglePreview,
}: {
  season: string;
  activity: CatalogActivity;
  previewOpen: boolean;
  onTogglePreview: () => void;
}) {
  const Icon = activityIcons[activity.id] ?? Flame;
  const image = getActivityImage(activity, seasonDataImageFallback(activity));
  const subcategories = activity.inventoryTypes.flatMap((type) => type.subcategories).slice(0, 3);
  const featuredTag = activity.id === 'cycling' ? 'Best for spring' : activity.id === 'camping' ? 'Popular' : 'Featured';

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => navigate(getCatalogUrl(season, activity.id))}
      onKeyDown={(event) => event.key === 'Enter' && navigate(getCatalogUrl(season, activity.id))}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
    >
      <div className="relative h-36 overflow-hidden sm:h-40">
        <img
          src={image}
          alt={activity.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-900 backdrop-blur-sm">
          <Icon size={12} />
          {featuredTag}
        </div>

        <button
          onClick={(event) => {
            event.stopPropagation();
            onTogglePreview();
          }}
          className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-900 backdrop-blur-sm transition-colors hover:bg-white"
        >
          Preview
        </button>

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-lg font-bold text-white">{activity.name}</h3>
          <p className="mt-0.5 text-xs text-white/80 sm:text-sm">
            {activity.inventoryTypes.length} types • {countSkus(activity)} items
          </p>
        </div>
      </div>

      <div className="px-3 pb-3 pt-2">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-slate-500">{activity.inventoryTypes.length} types • {activity.inventoryTypes.reduce((total, type) => total + type.subcategories.length, 0)} categories</p>
          <ArrowRight size={14} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
        <div className="absolute inset-x-0 bottom-0 bg-slate-950/85 p-3 text-white">
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Top subcategories</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {subcategories.map((subcategory) => (
              <span key={subcategory.id} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/90">
                {subcategory.name}
              </span>
            ))}
          </div>
          <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white">
            View all
            <ArrowRight size={12} />
          </div>
        </div>
      </div>

      {previewOpen && (
        <div className="border-t border-slate-100 bg-slate-50 p-3 sm:hidden">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Top subcategories</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {subcategories.map((subcategory) => (
              <span key={subcategory.id} className="rounded-full bg-white px-2.5 py-1 text-xs text-slate-700 shadow-sm">
                {subcategory.name}
              </span>
            ))}
          </div>
          <div className="mt-3 text-xs font-semibold text-blue-600">Tap card to open catalog</div>
        </div>
      )}
    </article>
  );
}

function seasonDataImageFallback(activity: CatalogActivity) {
  return activity.inventoryTypes.flatMap((type) => type.subcategories).flatMap((subcategory) => subcategory.skus)[0]?.image ?? '';
}

export default function SeasonPage({ season }: SeasonPageProps) {
  const seasonData = getSeason(season);
  const [previewOpen, setPreviewOpen] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="relative overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img
            src={seasonData.image}
            alt={seasonData.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/35 to-slate-50" />
          <div className={`absolute inset-0 bg-gradient-to-r ${seasonData.cardFrom ?? 'from-slate-500/10'} ${seasonData.cardTo ?? 'to-slate-500/10'}`} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('')}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm transition-colors hover:text-white"
          >
            <ArrowLeft size={14} />
            Back to home
          </button>

          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Choose what you want to do
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {seasonData.name} Activities
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              Choose an activity, then jump into the centralized catalog with filters already applied.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4 flex-wrap">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Activities</span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Select one activity</h2>
          </div>
          <p className="text-sm text-slate-500">All activities stay visible above the fold on desktop.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-2 xl:grid-cols-4">
          {seasonData.activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              season={season}
              activity={activity}
              previewOpen={previewOpen === activity.id}
              onTogglePreview={() => setPreviewOpen((current) => (current === activity.id ? null : activity.id))}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
