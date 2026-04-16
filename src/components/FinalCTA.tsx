import { ArrowRight, MapPin } from 'lucide-react';
import { navigate } from '../router';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-bold text-blue-400 uppercase tracking-widest mb-4">Готовы начать?</span>
        <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
          Ваше следующее приключение <br />
          <span className="text-orange-400">начинается здесь</span>
        </h2>
        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
          Выбирайте из 1000+ позиций рядом с вами. Бронирование занимает меньше 3 минут.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate('summer')}
            className="flex items-center gap-2 px-8 py-4 bg-orange-500 text-white font-bold text-base rounded-xl hover:bg-orange-600 active:scale-95 transition-all shadow-lg shadow-orange-500/30"
          >
            Начать выбор
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => navigate('summer')}
            className="flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold text-base rounded-xl hover:bg-white/20 transition-all border border-white/20 backdrop-blur-sm"
          >
            <MapPin size={16} />
            Найти инвентарь рядом
          </button>
        </div>
      </div>
    </section>
  );
}
