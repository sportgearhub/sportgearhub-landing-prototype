import { Product } from '../types';
import MiniProductCard from './MiniProductCard';

interface InventoryRowProps {
  label: string;
  products: Product[];
  direction: 'left' | 'right';
}

export default function InventoryRow({ label, products, direction }: InventoryRowProps) {
  const doubled = [...products, ...products, ...products, ...products];

  return (
    <div className="relative">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />
      <div className="overflow-hidden">
        <div
          className={direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right'}
          style={{ display: 'flex', gap: '12px', width: 'max-content' }}
        >
          {doubled.map((product, i) => (
            <MiniProductCard key={`${product.id}-${i}`} product={product} />
          ))}
        </div>
      </div>
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20">
        <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold text-slate-500 uppercase tracking-widest rounded-lg border border-slate-200 shadow-sm">
          {label}
        </span>
      </div>
    </div>
  );
}
