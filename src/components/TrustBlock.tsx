import { ShieldCheck, Zap, Star, MapPin } from 'lucide-react';

const signals = [
  {
    icon: ShieldCheck,
    stat: '1,200+',
    label: 'Проверенных партнёров',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    icon: Zap,
    stat: 'Instant',
    label: 'Мгновенное подтверждение брони',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Star,
    stat: '4.8/5',
    label: 'Средний рейтинг партнёров',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    icon: MapPin,
    stat: '50+ городов',
    label: 'Города с точками выдачи',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
];

export default function TrustBlock() {
  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {signals.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="flex flex-col items-center text-center gap-3">
                <div className={`w-12 h-12 ${s.bg} rounded-2xl flex items-center justify-center`}>
                  <Icon size={22} className={s.color} />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">{s.stat}</div>
                  <div className="text-sm text-slate-500 mt-0.5">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

