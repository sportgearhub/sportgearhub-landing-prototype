import { ArrowRight, Sun, Snowflake, Leaf, Flame } from 'lucide-react';
import { navigate } from '../router';
import { getCatalogSummaries, getCurrentCatalogSeasonId } from '../data/catalog';
import { translateSeasonLabel, translateSeasonName } from '../lib/i18n';

const icons = {
  summer: Sun,
  spring: Leaf,
  winter: Snowflake,
  autumn: Flame,
};

const seasonData = getCatalogSummaries().map((season) => ({
  ...season,
  icon: icons[season.id as keyof typeof icons] ?? Leaf,
}));

const currentSeasonId = getCurrentCatalogSeasonId();
const orderedSeasonData = [
  ...seasonData.filter((season) => season.id === currentSeasonId),
  ...seasonData.filter((season) => season.id !== currentSeasonId),
];

export default function SeasonCards() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Выбор по сезону</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            К какому сезону вы готовитесь?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {orderedSeasonData.map((season) => {
            const Icon = season.icon;
            const isCurrent = season.id === currentSeasonId;
            return (
              <button
                key={season.id}
                onClick={() => navigate(season.id)}
                className={`relative group overflow-hidden rounded-2xl text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] border ${season.cardFrom ?? 'from-slate-500/20'} ${season.cardTo ?? 'to-slate-600/20'} ${season.cardBorder ?? 'border-slate-200'} ${season.cardHoverBorder ?? 'hover:border-slate-400'} ${isCurrent ? 'lg:col-span-2 h-72' : 'h-56'}`}
              >
                <img
                  src={season.image}
                  alt={season.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${season.cardFrom ?? 'from-slate-500/20'} ${season.cardTo ?? 'to-slate-600/20'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent" />
                <div className="relative z-10 p-5 h-full flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {isCurrent && (
                        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
                          Текущий сезон
                        </span>
                      )}
                      <span className="text-white/80 text-xs font-medium bg-white/10 backdrop-blur-sm rounded-full px-2.5 py-1">
                        {season.skuCount}+ позиций
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl">{translateSeasonName(season.name)}</h3>
                    <p className="text-white/80 text-sm mt-0.5">{translateSeasonLabel(season.id)}</p>
                    <div className="flex items-center gap-4 mt-3 text-white/90 text-sm font-semibold">
                      <span>{season.activityCount} активностей</span>
                      <span>{season.subcategoryCount} подкатегорий</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2 text-white/90 text-sm font-semibold">
                      <span>Открыть</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
