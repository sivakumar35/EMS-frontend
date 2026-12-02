import React from 'react';
import { X, Star, Clock, CheckCircle2, Plus, Minus, ShoppingCart } from 'lucide-react';
import CategoryIcon from '../../icons/CategoryIcon.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function ServiceModal({ category, services, onClose }) {
  const { cart, addToCart, updateQty, setCartOpen, lang } = useApp();

  if (!category) return null;

  function getQty(serviceId) {
    return cart.find((c) => c.id === serviceId)?.quantity || 0;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl animate-slide-up">
        {/* Top Banner */}
        <div className="bg-ems-navy text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-inner"
              style={{ backgroundColor: category.accent_color || '#F5B700' }}
            >
              <CategoryIcon iconKey={category.icon_key} className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold">
                {lang === 'te' ? category.name_te : category.name_en}
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">{category.description}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Service Rate Cards */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
          {services.length === 0 ? (
            <p className="text-center text-slate-500 py-10">
              No active sub-services found in this category yet.
            </p>
          ) : (
            services.map((svc) => {
              const qty = getQty(svc.id);
              return (
                <div
                  key={svc.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-ems-navy/30 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-base text-slate-900">{svc.title}</h3>
                        <span className="inline-flex items-center gap-1 text-xs font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          {Number(svc.rating).toFixed(1)} ({svc.reviews_count})
                        </span>
                      </div>

                      <p className="text-sm text-slate-600">{svc.description}</p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-ems-navy" />
                          {svc.duration_mins} mins
                        </span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Partner: ₹{Number(svc.partner_earning).toFixed(0)} | EMS Fee: ₹
                          {Number(svc.platform_fee).toFixed(0)}
                        </span>
                      </div>

                      {svc.inclusions && (
                        <p className="text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                          <strong className="text-slate-700">Includes:</strong> {svc.inclusions}
                        </p>
                      )}
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <div className="text-right">
                        <div className="text-xl font-extrabold text-ems-navy">
                          ₹{Number(svc.price).toFixed(0)}
                        </div>
                        <div className="text-[11px] text-slate-400">+ 18% GST</div>
                      </div>

                      {qty > 0 ? (
                        <div className="inline-flex items-center border-2 border-ems-navy rounded-xl bg-ems-navy/5">
                          <button
                            type="button"
                            onClick={() => updateQty(svc.id, -1)}
                            className="p-2 text-ems-navy hover:bg-ems-navy/10 rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 text-sm font-extrabold text-ems-navy">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(svc.id, 1)}
                            className="p-2 text-ems-navy hover:bg-ems-navy/10 rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(svc)}
                          className="px-4 py-2 rounded-xl bg-ems-gold hover:bg-ems-gold-dark text-ems-navy font-bold text-sm shadow-xs cursor-pointer"
                        >
                          + Add Service
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer CTA */}
        <div className="border-t border-slate-200 bg-white px-6 py-3.5 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            100% Background Verified Machilipatnam Partners
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              setCartOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-ems-navy text-white text-sm font-bold hover:bg-ems-navy-light cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4 text-ems-gold" />
            <span>View Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
