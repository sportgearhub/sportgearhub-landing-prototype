import { MapPin, Star, Heart } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer hover:-translate-y-0.5">
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
          loading="lazy"
        />
        <button
          onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform"
        >
          <Heart size={14} className={liked ? 'fill-red-500 text-red-500' : 'text-slate-400'} />
        </button>
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-orange-500 text-white text-[11px] font-bold rounded-full uppercase tracking-wide">
            {product.badge}
          </span>
        )}
        <div className={`absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-semibold ${product.available ? 'bg-emerald-500 text-white' : 'bg-slate-400 text-white'}`}>
          <div className={`w-1.5 h-1.5 rounded-full bg-white ${product.available ? 'animate-pulse' : ''}`} />
          {product.available ? 'Доступно' : 'Недоступно'}
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-slate-900 text-sm leading-tight truncate">{product.name}</h3>
        <div className="flex items-center gap-2 mt-1.5">
          <div className="flex items-center gap-0.5 text-amber-400">
            <Star size={12} className="fill-amber-400" />
            <span className="text-xs font-semibold text-slate-700">{product.rating}</span>
          </div>
          <span className="text-xs text-slate-400">({product.reviewCount})</span>
          <div className="flex items-center gap-0.5 text-slate-400 ml-auto">
            <MapPin size={11} />
            <span className="text-xs">{product.distance} км</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
          <div>
            <span className="text-lg font-bold text-blue-600">€{product.price}</span>
            <span className="text-xs text-slate-400 ml-1">/{product.priceUnit}</span>
          </div>
          <button className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all">
            Забронировать
          </button>
        </div>
      </div>
    </div>
  );
}
