import { ArrowRight, ShieldCheck, Zap, Star, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import InventoryWall from '../components/InventoryWall';
import SeasonCards from '../components/SeasonCards';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import { navigate } from '../router';
import { getCurrentCatalogSeasonId, getSeason } from '../data/catalog';
import { translateSeasonName } from '../lib/i18n';

export default function LandingPage() {
  const currentSeasonId = getCurrentCatalogSeasonId();
  const currentSeason = getSeason(currentSeasonId);

  const ctaGradient =
    currentSeasonId === 'summer'
      ? 'from-blue-500 to-cyan-500 shadow-blue-500/30'
      : currentSeasonId === 'spring'
        ? 'from-green-500 to-emerald-500 shadow-green-500/30'
      : currentSeasonId === 'winter'
        ? 'from-sky-500 to-blue-600 shadow-sky-500/30'
        : 'from-amber-500 to-orange-500 shadow-amber-500/30';

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Спортивное приключение"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/80" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/90 text-xs font-medium mb-6">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Текущий сезон: {translateSeasonName(currentSeason.name)}
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
            Арендуйте снаряжение
            <span className="block text-orange-400 mt-1">рядом с вами</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-white/80 max-w-xl mx-auto font-light">
            Забронируйте инвентарь за минуты. Заберите в удобной точке рядом.
          </p>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => navigate(currentSeasonId)}
              className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${ctaGradient} text-white font-bold rounded-xl active:scale-95 transition-all shadow-lg text-sm`}
            >
              Открыть {translateSeasonName(currentSeason.name)}
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => navigate(`${currentSeasonId}/${currentSeason.activities[0]?.id ?? 'water-activities'}`)}
              className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20 text-sm"
            >
              Смотреть инвентарь
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 text-white/60 text-xs">
            <span className="flex items-center gap-1.5"><span className="font-semibold text-white">500+</span> велосипедов</span>
            <span className="w-px h-4 bg-white/20" />
            <span className="flex items-center gap-1.5"><span className="font-semibold text-white">200+</span> водных позиций</span>
            <span className="w-px h-4 bg-white/20" />
            <span className="flex items-center gap-1.5"><span className="font-semibold text-white">300+</span> зимнего снаряжения</span>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-1 text-left backdrop-blur-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15">
                <ShieldCheck size={22} className="text-emerald-300" />
              </div>
              <div>
                <div className="text-lg font-bold text-white">1,200+</div>
                <div className="text-xs text-white/65">Проверенных партнёров</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-1 text-left backdrop-blur-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-400/15">
                <Zap size={22} className="text-blue-300" />
              </div>
              <div>
                <div className="text-lg font-bold text-white">Instant</div>
                <div className="text-xs text-white/65">Мгновенное подтверждение брони</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-1 text-left backdrop-blur-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/15">
                <Star size={22} className="text-amber-300" />
              </div>
              <div>
                <div className="text-lg font-bold text-white">4.8/5</div>
                <div className="text-xs text-white/65">Средний рейтинг партнёров</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-1 text-left backdrop-blur-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-400/15">
                <MapPin size={22} className="text-orange-300" />
              </div>
              <div>
                <div className="text-lg font-bold text-white">50+ городов</div>
                <div className="text-xs text-white/65">Города с точками выдачи</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <InventoryWall />
      <SeasonCards />
      <FinalCTA />
      <Footer />
    </div>
  );
}

