import { MapPin } from 'lucide-react';
import { Product } from '../types';

interface MiniProductCardProps {
  product: Product;
}

export default function MiniProductCard({ product }: MiniProductCardProps) {
  return (
    <div className="relative shrink-0 w-48 rounded-2xl overflow-hidden bg-white shadow-md border border-slate-100 cursor-pointer group hover:shadow-lg transition-shadow duration-200">
      <div className="relative h-32 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 px-2 py-0.5 bg-orange-500 text-white text-[10px] font-bold rounded-full uppercase tracking-wide">
            {product.badge}
          </span>
        )}
        <div className={`absolute top-2 right-2 w-2.5 h-2.5 rounded-full border-2 border-white ${product.available ? 'bg-emerald-500' : 'bg-slate-400'}`} />
      </div>
      <div className="px-3 py-2.5">
        <p className="text-xs font-semibold text-slate-800 truncate leading-tight">{product.name}</p>
        <div className="flex items-center justify-between mt-1.5">
            <span className="text-sm font-bold text-blue-600">
            от €{product.price}
            <span className="text-[10px] font-normal text-slate-400">/{product.priceUnit}</span>
          </span>
          <div className="flex items-center gap-0.5 text-slate-400">
            <MapPin size={10} />
            <span className="text-[10px]">{product.distance} км</span>
          </div>
        </div>
      </div>
    </div>
  );
}
