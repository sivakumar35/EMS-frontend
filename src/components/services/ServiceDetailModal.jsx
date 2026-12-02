import React from 'react';
import { X, Star, Clock, ShieldCheck, CheckCircle2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function ServiceDetailModal({ service, onClose }) {
  const { cart, addToCart, updateQty, setCartOpen } = useApp();

  if (!service) return null;

  const inCart = cart.find((c) => c.id === service.id);
  const price = Number(service.price);
  const mrp = service.mrp && Number(service.mrp) > price ? Number(service.mrp) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-slide-up">
        {/* Image Header */}
        <div className="relative h-56 bg-slate-200">
          <img
            src={service.image_url || '/images/services/ac-service.jpg'}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="absolute bottom-3 left-3 bg-ems-navy/90 text-ems-gold text-xs font-bold px-3 py-1 rounded-full">
            {service.category_name_en || 'EMS Service'}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-ems-navy">{service.title}</h2>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1.5">
              <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                <Star className="w-3.5 h-3.5 fill-ems-gold text-ems-gold" />
                {Number(service.rating || 4.8).toFixed(2)} ({service.reviews_count || 120} reviews)
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-ems-navy" />
                {service.duration_mins || 60} mins
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>

          {service.inclusions && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
              <div className="font-bold text-ems-navy flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>What&apos;s Included</span>
              </div>
              <p className="pl-5 text-slate-600">{service.inclusions}</p>
            </div>
          )}

          {/* Transparent Pricing Split */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between text-xs text-emerald-900">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              Transparent Breakdown
            </span>
            <span className="font-bold">
              Partner ₹{Number(service.partner_earning).toFixed(0)} • EMS Fee ₹
              {Number(service.platform_fee).toFixed(0)}
            </span>
          </div>

          {/* Price + Action */}
          <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-ems-navy">₹{price.toFixed(0)}</span>
                {mrp && <span className="text-sm text-slate-400 line-through">₹{mrp.toFixed(0)}</span>}
              </div>
              <span className="text-[11px] text-slate-400">Inclusive of 30-day warranty (+ GST at checkout)</span>
            </div>

            {inCart ? (
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center border-2 border-ems-navy rounded-xl bg-ems-navy/5">
                  <button
                    type="button"
                    onClick={() => updateQty(service.id, -1)}
                    className="p-2 text-ems-navy hover:bg-ems-navy/10 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-sm font-extrabold text-ems-navy">{inCart.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(service.id, 1)}
                    className="p-2 text-ems-navy hover:bg-ems-navy/10 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setCartOpen(true);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-ems-navy text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4 text-ems-gold" />
                  <span>Cart</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(service)}
                className="px-6 py-3 rounded-xl bg-ems-gold hover:bg-ems-gold-dark text-ems-navy font-extrabold text-sm shadow cursor-pointer"
              >
                + Add to Booking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
