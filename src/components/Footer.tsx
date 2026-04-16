import { Zap, MapPin, Phone, Mail } from 'lucide-react';
import { navigate } from '../router';
import { translateSeasonName } from '../lib/i18n';

type FooterProps = {
  mobileHidden?: boolean;
};

export default function Footer({ mobileHidden = false }: FooterProps) {
  return (
    <footer className={`bg-slate-900 text-slate-400 ${mobileHidden ? 'py-0 sm:border-t sm:border-slate-800 sm:py-12' : 'py-12 border-t border-slate-800'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <button onClick={() => navigate('')} className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <Zap size={14} className="text-white" />
              </div>
              <span className="font-bold text-white">Sportgearhub</span>
            </button>
            <p className="text-sm leading-relaxed">
              Аренда спортивного снаряжения рядом с вами. Бронирование за минуты, выдача в удобной точке.
              <br/>
              ИП Айгиз Искужин,
              <br/>
              ОГРНИП 123456789012345
              <br/>
              ИНН 123456789012
              <br/>
              Респ. Башкортостан, г. Уфа
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Сезоны</h4>
            <ul className="space-y-2 text-sm">
              {['spring', 'summer', 'autumn', 'winter'].map((s) => (
                <li key={s}>
                  <button onClick={() => navigate(s)} className="hover:text-white transition-colors">{translateSeasonName(s)}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Инвентарь</h4>
            <ul className="space-y-2 text-sm">
              {['Велосипеды', 'SUP-сапы', 'Каяки', 'Лыжи', 'Кемпинг'].map((c) => (
                <li key={c}><span className="hover:text-white transition-colors cursor-pointer">{c}</span></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Контакты</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                Уфа, Россия
              </li>
              <li className="flex items-center gap-2">
                <a href="tel:+79279383562">
                  <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  +7 (927) 938-35-62
                </a>
              </li>
              <li className="flex items-center gap-2">
                <a href="mailto:business@sportgearhub.ru">
                  <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  business@sportgearhub.ru
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>&copy; 2026 Sportgearhub. Все права защищены.</span>
          <span>
            <img className="px-4 bg-white/60 backdrop-blur-md border border-white/30 shadow-lg rounded-md" src="https://static.tildacdn.com/tild6361-3033-4562-b137-306237303661/_.svg" data-tu-max-width="1200" data-tu-max-height="1200" alt=""></img>
          </span>
          <div className="flex items-center gap-4">
            <a href='https://docs.sportgearhub.ru/docs/legal/privacy_policy'>
              <span className="cursor-pointer hover:text-white transition-colors">Политика конфиденциальности</span>
            </a>
            <a href='https://docs.sportgearhub.ru/docs/legal/terms_of_use'>
              <span className="cursor-pointer hover:text-white transition-colors">Условия использования</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
