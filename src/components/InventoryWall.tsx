import { inventoryRows } from '../data/products';
import InventoryRow from './InventoryRow';

export default function InventoryWall() {
  return (
    <section className="py-4 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Инвентарь онлайн</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              1000+ позиций рядом с вами
            </h2>
            <p className="text-slate-500 mt-2 text-base">Доступно прямо сейчас, данные обновляются в реальном времени</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-sm text-slate-500 font-medium">Онлайн</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {inventoryRows.map((row) => (
          <InventoryRow
            key={row.label}
            label={row.label}
            products={row.products}
            direction={row.direction}
          />
        ))}
      </div>
    </section>
  );
}
