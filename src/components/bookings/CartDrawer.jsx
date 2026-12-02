import React from 'react';
import { X, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    cartPlatformFee,
    cartPartnerEarning,
    updateQty,
    setActiveTab,
    user,
    setAuthModalOpen,
  } = useApp();

  if (!cartOpen) return null;

  const gst = Number((cartSubtotal * 0.18).toFixed(2));
  const total = Number((cartSubtotal + gst).toFixed(2));

  function handleProceed() {
    setCartOpen(false);
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    setActiveTab('checkout');
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="bg-ems-navy text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-ems-gold" />
            <div>
              <h2 className="font-bold text-base">Your Booking Cart</h2>
              <p className="text-xs text-slate-300">Transparent pricing • Machilipatnam</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-semibold text-slate-700">Your booking cart is empty</p>
              <p className="text-sm text-slate-500 mt-1">
                Browse categories like AC Service, Plumbing, or Cleaning to add services.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-xl p-3.5 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    ₹{Number(item.price).toFixed(0)} / unit • {item.duration_mins} mins
                  </p>
                  <p className="text-[11px] text-emerald-700 font-medium mt-1">
                    Partner earns ₹{(Number(item.partner_earning) * item.quantity).toFixed(0)} • EMS Fee ₹
                    {(Number(item.platform_fee) * item.quantity).toFixed(0)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="inline-flex items-center border border-ems-navy/20 rounded-lg bg-slate-50">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      className="p-1.5 text-ems-navy hover:bg-slate-200 rounded-l-lg cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2.5 text-xs font-bold text-ems-navy">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="p-1.5 text-ems-navy hover:bg-slate-200 rounded-r-lg cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Checkout */}
        {cart.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Service Subtotal</span>
                <span className="font-semibold text-slate-900">₹{cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Includes Partner Earning / EMS Platform Fee</span>
                <span>
                  ₹{cartPartnerEarning.toFixed(0)} / ₹{cartPlatformFee.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>GST (18%)</span>
                <span className="font-semibold text-slate-900">₹{gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-ems-navy pt-2 border-t border-slate-200">
                <span>Total Payable</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>No hidden charges • Pay online or after service</span>
            </div>

            <button
              type="button"
              onClick={handleProceed}
              className="w-full py-3 rounded-xl bg-ems-navy hover:bg-ems-navy-light text-white font-bold text-sm flex items-center justify-center gap-2 shadow cursor-pointer"
            >
              <span>{user ? 'Proceed to Book Slot' : 'Sign In to Book'}</span>
              <ArrowRight className="w-4 h-4 text-ems-gold" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
