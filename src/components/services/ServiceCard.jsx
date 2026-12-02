import React from 'react';
import { Star, Plus, Minus } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function ServiceCard({ service, onInspect }) {
  const { cart, addToCart, updateQty, t } = useApp();

  const inCart = cart.find((item) => item.id === service.id);
  const price = Number(service.price);
  const mrp = service.mrp && Number(service.mrp) > price ? Number(service.mrp) : null;
  const imgSrc = service.image_url || '/images/services/ac-service.jpg';

  function formatDuration(mins) {
    if (!mins) return '60 MINS';
    if (mins < 60) return `${mins} MINS`;
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem ? `${hrs} HRS ${rem} MINS` : `${hrs} ${hrs === 1 ? 'HR' : 'HRS'}`;
  }

  return (
    <div
      onClick={() => onInspect?.(service)}
      className="group w-[225px] sm:w-[240px] shrink-0 snap-start cursor-pointer select-none"
    >
      {/* Rounded Photo Card with Floating Add Button (Urban Company Style) */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/80 shadow-xs">
        <img
          src={imgSrc}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Floating Add / Qty Stepper */}
        <div
          className="absolute bottom-2.5 right-2.5"
          onClick={(e) => e.stopPropagation()}
        >
          {inCart ? (
            <div className="inline-flex items-center bg-white border border-ems-navy rounded-lg shadow-md overflow-hidden">
              <button
                type="button"
                onClick={() => updateQty(service.id, -1)}
                className="px-2 py-1.5 text-ems-navy hover:bg-slate-100 cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-xs font-extrabold text-ems-navy">{inCart.quantity}</span>
              <button
                type="button"
                onClick={() => updateQty(service.id, 1)}
                className="px-2 py-1.5 text-ems-navy hover:bg-slate-100 cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(service)}
              className="px-4 py-1.5 rounded-lg bg-white hover:bg-ems-gold text-ems-navy border border-slate-200 font-bold text-xs shadow-md transition cursor-pointer"
            >
              {t.addToCart}
            </button>
          )}
        </div>
      </div>

      {/* Metadata Below Photo */}
      <div className="pt-2.5 space-y-1">
        <h3 className="font-bold text-sm text-slate-900 leading-snug line-clamp-2 group-hover:text-ems-navy">
          {service.title}
        </h3>

        <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
          <Star className="w-3.5 h-3.5 fill-slate-700 text-slate-700 shrink-0" />
          <span className="text-slate-700 font-semibold">{Number(service.rating || 4.8).toFixed(2)}</span>
          <span>({service.reviews_count || 120})</span>
          <span>•</span>
          <span>{formatDuration(service.duration_mins)}</span>
        </div>

        <div className="flex items-baseline gap-2 pt-0.5">
          <span className="text-sm font-extrabold text-slate-900">₹{price.toFixed(0)}</span>
          {mrp && (
            <span className="text-xs text-slate-400 line-through">₹{mrp.toFixed(0)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
