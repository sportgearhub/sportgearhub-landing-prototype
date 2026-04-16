import { Menu, X, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navigate } from '../router';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? 'border-slate-100 bg-white/80 shadow-sm backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('')}
            className="inline-flex items-center gap-2 group"
          >
            <div className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors backdrop-blur-sm ${scrolled ? 'bg-blue-600 group-hover:bg-blue-700' : 'bg-white/15 group-hover:bg-white/25'}`}>
              <Zap size={14} className="text-white" />
            </div>
            <span className={`font-bold text-lg tracking-tight ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              Sport<span className={scrolled ? 'text-blue-600' : 'text-cyan-300'}>gear</span>hub
            </span>
          </button>

          <button
            type="button"
            className={`sm:hidden rounded-lg p-2 transition-colors ${scrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Открыть навигацию"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-slate-950/80 px-4 py-3 backdrop-blur-md sm:hidden">
          <button
            type="button"
            onClick={() => {
              navigate('');
              setMenuOpen(false);
            }}
            className="block rounded-xl px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Главная
          </button>
        </div>
      )}
    </nav>
  );
}
