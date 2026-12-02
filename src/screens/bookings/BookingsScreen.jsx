import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Phone, Star, XCircle, RefreshCw, ClipboardList } from 'lucide-react';
import { apiRequest } from '../../helpers/apiClient.js';
import { useApp } from '../../context/AppContext.jsx';

const STATUS_BADGES = {
  pending: 'bg-amber-100 text-amber-800',
  assigned: 'bg-blue-100 text-blue-800',
  in_progress: 'bg-purple-100 text-purple-800',
  completed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-700',
};

export default function BookingsPage() {
  const { user, setAuthModalOpen, setActiveTab, notify } = useApp();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewTarget, setReviewTarget] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  async function fetchBookings() {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const data = await apiRequest('/bookings/my');
      setBookings(data.bookings || []);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBookings();
  }, [user]);

  async function handleCancel(id) {
    try {
      await apiRequest(`/bookings/${id}/cancel`, { method: 'PATCH' });
      notify('Booking cancelled.', 'info');
      fetchBookings();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function submitReview(e) {
    e.preventDefault();
    if (!reviewTarget) return;
    try {
      await apiRequest(`/bookings/${reviewTarget.id}/review`, {
        method: 'POST',
        body: JSON.stringify({ rating, comment }),
      });
      notify('Thank you for rating your EMS partner!');
      setReviewTarget(null);
      setComment('');
      fetchBookings();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-ems-navy/10 text-ems-navy flex items-center justify-center mx-auto">
          <ClipboardList className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-extrabold text-ems-navy">Sign in to view your bookings</h2>
        <p className="text-sm text-slate-500">
          Track live partner status, view transparent invoices, and manage schedules.
        </p>
        <button
          type="button"
          onClick={() => setAuthModalOpen(true)}
          className="px-6 py-3 rounded-xl bg-ems-navy text-white font-bold text-sm cursor-pointer"
        >
          Sign In / Demo Login
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ems-navy">My Bookings</h1>
          <p className="text-sm text-slate-500">Live status tracker for your Machilipatnam service requests</p>
        </div>
        <button
          type="button"
          onClick={fetchBookings}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-ems-navy hover:bg-slate-50 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="h-36 rounded-2xl bg-slate-200 animate-pulse" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
          <p className="font-bold text-slate-800">You have no bookings yet.</p>
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="px-5 py-2.5 rounded-xl bg-ems-gold text-ems-navy font-bold text-sm cursor-pointer"
          >
            Book Your First Service
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-ems-navy text-base">{b.booking_code}</span>
                  <span
                    className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                      STATUS_BADGES[b.status] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {b.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-ems-navy">
                    ₹{Number(b.total_amount).toFixed(2)}
                  </span>
                  <span className="block text-[11px] text-slate-500">
                    {b.payment_method.replaceAll('_', ' ')} • {b.payment_status}
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Services</p>
                  {(b.items || []).map((item) => (
                    <div key={item.id} className="font-semibold text-slate-800">
                      {item.service_title} × {item.quantity}{' '}
                      <span className="text-slate-500 font-normal">(₹{Number(item.unit_price).toFixed(0)})</span>
                    </div>
                  ))}
                  <p className="text-xs text-slate-500 pt-1">
                    <Calendar className="w-3.5 h-3.5 inline mr-1" />
                    {b.scheduled_date} • {b.scheduled_slot}
                  </p>
                  <p className="text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 inline mr-1" />
                    {b.address}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 flex flex-col justify-between">
                  {b.partner_name ? (
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Assigned Partner
                      </p>
                      <p className="font-bold text-ems-navy">{b.partner_name}</p>
                      <p className="text-xs text-slate-600">
                        <Phone className="w-3 h-3 inline mr-1" />
                        {b.partner_phone} • {b.partner_area}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Matching your request with a verified Machilipatnam partner...
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 mt-3">
                    {['pending', 'assigned'].includes(b.status) && (
                      <button
                        type="button"
                        onClick={() => handleCancel(b.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                    )}

                    {b.status === 'completed' && !b.user_rating && (
                      <button
                        type="button"
                        onClick={() => setReviewTarget(b)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-ems-gold text-ems-navy text-xs font-bold cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5" />
                        <span>Rate Partner</span>
                      </button>
                    )}

                    {b.user_rating && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        Rated {b.user_rating}/5
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      {reviewTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60">
          <form
            onSubmit={submitReview}
            className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-extrabold text-ems-navy">
              Rate Service ({reviewTarget.booking_code})
            </h3>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-7 h-7 ${
                      n <= rating ? 'fill-ems-gold text-ems-gold' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share feedback on timeliness & service quality..."
              className="w-full border border-slate-300 rounded-xl p-3 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReviewTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-ems-navy text-white text-sm font-bold cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
