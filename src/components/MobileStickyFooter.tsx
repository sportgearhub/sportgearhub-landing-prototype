import { useEffect, useRef, useState } from 'react';
import { ArrowRight, LogIn } from 'lucide-react';
import { navigate } from '../router';

type MobileStickyFooterProps = {
  onExplore?: () => void;
  exploreLabel?: string;
};

export default function MobileStickyFooter({
  onExplore = () => navigate(''),
  exploreLabel = 'Explore',
}: MobileStickyFooterProps) {
  const [visible, setVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setVisible(true);
      return;
    }

    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY < 12) {
        setVisible(true);
      } else if (delta > 4) {
        setVisible(false);
      } else if (delta < -4) {
        setVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMobile]);

  if (!isMobile) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-0 pt-0 transition-all duration-300 sm:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-1.5 rounded-[30px] border border-slate-200/80 bg-white/95 p-1.5 shadow-lg shadow-slate-200/60 backdrop-blur-xl">
        <button
          type="button"
          onClick={onExplore}
          className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] px-3 py-1.5 text-slate-900 transition-colors hover:bg-slate-950/5"
        >
          <ArrowRight size={22} className="text-slate-900" />
          <span className="text-[10px] font-medium">{exploreLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => {}}
          className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] px-3 py-1.5 text-slate-700 transition-colors hover:bg-slate-950/5"
        >
          <LogIn size={22} className="text-slate-600" />
          <span className="text-[10px] font-medium">Log in</span>
        </button>
      </div>
    </div>
  );
}
