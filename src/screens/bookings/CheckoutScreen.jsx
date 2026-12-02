import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  UserCheck,
  Calendar,
  CreditCard,
  MapPin,
  Star,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { apiRequest } from '../../helpers/apiClient.js';
import { useApp } from '../../context/AppContext.jsx';

const TIME_SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '12:00 PM - 01:00 PM',
  '02:00 PM - 03:00 PM',
  '04:00 PM - 05:00 PM',
  '06:00 PM - 07:00 PM',
];

export default function CheckoutPage() {
  const {
    user,
    cart,
    cartSubtotal,
    cartPlatformFee,
    cartPartnerEarning,
    clearCart,
    setActiveTab,
    city,
    notify,
  } = useApp();

  const [partners, setPartners] = useState([]);
  const [selectedPartnerId, setSelectedPartnerId] = useState('');
  const [address, setAddress] = useState('Near Koneru Centre, Machilipatnam');
  const [contactPhone, setContactPhone] = useState(user?.phone || '');
  const [scheduledDate, setScheduledDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [scheduledSlot, setScheduledSlot] = useState(TIME_SLOTS[1]);
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('pay_after_service');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    apiRequest('/partners')
      .then((data) => setPartners(data.partners || []))
      .catch(() => setPartners([]));
  }, []);

  const gst = Number((cartSubtotal * 0.18).toFixed(2));
  const total = Number((cartSubtotal + gst).toFixed(2));

  async function handleConfirmBooking(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    setSubmitting(true);
    try {
      const payload = {
        items: cart.map((item) => ({ service_id: item.id, quantity: item.quantity })),
        partner_id: selectedPartnerId ? Number(selectedPartnerId) : null,
        city,
        address,
        contact_phone: contactPhone,
        scheduled_date: scheduledDate,
        scheduled_slot: scheduledSlot,
        notes,
        payment_method: paymentMethod,
      };
      const data = await apiRequest('/bookings', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      clearCart();
      setConfirmedBooking(data.booking);
      notify(`Booking ${data.booking.booking_code} confirmed!`);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedBooking) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white border border-emerald-200 rounded-3xl p-8 text-center shadow-lg space-y-5 animate-slide-up">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Booking Confirmed
            </span>
            <h1 className="text-2xl font-extrabold text-ems-navy mt-3">
              Order ID: {confirmedBooking.booking_code}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Scheduled for <strong>{confirmedBooking.scheduled_date}</strong> ({confirmedBooking.scheduled_slot})
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Address</span>
              <span className="font-semibold text-slate-900 text-right max-w-xs">{confirmedBooking.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Status</span>
              <span className="font-bold uppercase text-ems-navy">{confirmedBooking.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total Amount</span>
              <span className="font-extrabold text-ems-navy">₹{Number(confirmedBooking.total_amount).toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('bookings')}
              className="px-6 py-3 rounded-xl bg-ems-navy text-white font-bold text-sm hover:bg-ems-navy-light cursor-pointer"
            >
              Track My Booking
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('home')}
              className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 cursor-pointer"
            >
              Back to Services
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-extrabold text-ems-navy">No services in cart</h2>
        <p className="text-sm text-slate-500">Add a service first before proceeding to checkout.</p>
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="px-5 py-2.5 rounded-xl bg-ems-navy text-white font-bold text-sm cursor-pointer"
        >
          Browse Services
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <button
        type="button"
        onClick={() => setActiveTab('home')}
        className="inline-flex items-center gap-1.5 text-sm font-bold text-ems-navy hover:underline mb-5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Services</span>
      </button>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-ems-navy mb-6">
        Complete Your EMS Booking
      </h1>

      <form onSubmit={handleConfirmBooking} className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          {/* Step 2: Select Partner */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-ems-gold" />
              <h2 className="font-extrabold text-lg text-ems-navy">
                Step 1: Select Verified Partner (Machilipatnam)
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <label
                className={`border rounded-xl p-3.5 cursor-pointer transition flex items-start gap-3 ${
                  selectedPartnerId === ''
                    ? 'border-ems-navy bg-ems-navy/5'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="partner"
                  checked={selectedPartnerId === ''}
                  onChange={() => setSelectedPartnerId('')}
                  className="mt-1"
                />
                <div>
                  <div className="font-bold text-sm text-ems-navy">Auto-Assign Best Partner</div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Fastest verified technician available in your Machilipatnam area.
                  </p>
                </div>
              </label>

              {partners.map((p) => (
                <label
                  key={p.id}
                  className={`border rounded-xl p-3.5 cursor-pointer transition flex items-start gap-3 ${
                    String(selectedPartnerId) === String(p.id)
                      ? 'border-ems-navy bg-ems-navy/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="partner"
                    checked={String(selectedPartnerId) === String(p.id)}
                    onChange={() => setSelectedPartnerId(String(p.id))}
                    className="mt-1"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-slate-900">{p.name}</span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        {Number(p.rating).toFixed(1)}
                      </span>
                    </div>
                    <p className="text-xs text-ems-navy font-semibold mt-0.5">
                      {p.primary_category} • {p.experience_years} yrs exp
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{p.area}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Step 3: Schedule & Address */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-ems-gold" />
              <h2 className="font-extrabold text-lg text-ems-navy">
                Step 2: Date, Time Slot & Address
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Service Date</label>
                <input
                  type="date"
                  required
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Contact Phone</label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Preferred Time Slot</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setScheduledSlot(slot)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      scheduledSlot === slot
                        ? 'bg-ems-navy text-white border-ems-navy'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-ems-navy'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                <MapPin className="w-3.5 h-3.5 inline mr-1 text-ems-navy" />
                Full Address in {city}
              </label>
              <textarea
                rows={2}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House/Flat No, Street, Landmark in Machilipatnam"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Notes for Partner (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Call on arrival, 2nd floor"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          {/* Step 4: Payment */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-ems-gold" />
              <h2 className="font-extrabold text-lg text-ems-navy">Step 3: Payment Option</h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { id: 'pay_after_service', title: 'Pay After Service', desc: 'Cash or UPI on completion' },
                { id: 'upi', title: 'Instant UPI', desc: 'PhonePe / GPay / Paytm' },
                { id: 'card', title: 'Debit / Credit Card', desc: 'Secure online payment' },
              ].map((pm) => (
                <label
                  key={pm.id}
                  className={`border rounded-xl p-3.5 cursor-pointer ${
                    paymentMethod === pm.id
                      ? 'border-ems-navy bg-ems-navy/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)}
                    />
                    <span className="font-bold text-sm text-slate-900">{pm.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 pl-5">{pm.desc}</p>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sticky Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm sticky top-24 space-y-4">
            <h3 className="font-extrabold text-base text-ems-navy border-b border-slate-100 pb-3">
              Transparent Bill Summary
            </h3>

            <div className="space-y-2.5 text-sm">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between gap-2">
                  <span className="text-slate-700">
                    {item.title} × {item.quantity}
                  </span>
                  <span className="font-bold text-slate-900">
                    ₹{(Number(item.price) * item.quantity).toFixed(0)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-emerald-700">
                <span>Partner Share / EMS Fee</span>
                <span>
                  ₹{cartPartnerEarning.toFixed(0)} / ₹{cartPlatformFee.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>GST (18%)</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-ems-navy pt-2 border-t border-slate-200">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2 text-xs text-emerald-800">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>EMS 30-day service assurance & 24/7 support included.</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-ems-gold hover:bg-ems-gold-dark text-ems-navy font-extrabold text-sm shadow cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Confirming Booking...' : `Confirm Booking • ₹${total.toFixed(0)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
