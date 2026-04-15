import MobileStickyFooter from './MobileStickyFooter';

type CatalogFooterProps = {
  mobileExploreLabel?: string;
  onMobileExplore?: () => void;
};

export default function CatalogFooter({ mobileExploreLabel, onMobileExplore }: CatalogFooterProps) {
  return (
    <footer className="sticky bottom-0 z-20 mt-auto bg-white/95 backdrop-blur sm:border-t sm:border-slate-200">
      <div className="hidden mx-auto max-w-7xl flex-col gap-2 px-4 py-3 text-[11px] text-slate-500 sm:flex sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-slate-700">
            © 2026 ИП Айгиз Искужин ИНН 123456789012
          </span>
          <span className="hidden sm:inline text-slate-300">|</span>
          <a
            href="https://docs.sportgearhub.ru/docs/legal/privacy_policy"
            className="transition-colors hover:text-slate-900"
          >
            Конфиденциальность
          </a>
          <span className="text-slate-300">/</span>
          <a
            href="https://docs.sportgearhub.ru/docs/legal/terms_of_use"
            className="transition-colors hover:text-slate-900"
          >
            Условия
          </a>
          <span className="text-slate-300">/</span>
          <a
            href="https://docs.sportgearhub.ru/docs/legal/public_offer"
            className="transition-colors hover:text-slate-900"
          >
            Оферта
          </a>
        </div>

        <div className="font-medium text-slate-700">
          Помощь &amp; ресурсы
        </div>
      </div>
      <MobileStickyFooter onExplore={onMobileExplore} exploreLabel={mobileExploreLabel} />
    </footer>
  );
}
