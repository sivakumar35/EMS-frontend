import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Users,
  ClipboardList,
  IndianRupee,
  Plus,
  Check,
  X,
  RefreshCw,
} from 'lucide-react';
import { apiRequest } from '../../helpers/apiClient.js';
import { useApp } from '../../context/AppContext.jsx';

export default function AdminDashboard() {
  const { user, notify, setAuthModalOpen } = useApp();
  const [section, setSection] = useState('bookings');
  const [stats, setStats] = useState(null);
  const [partners, setPartners] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newService, setNewService] = useState({
    category_id: '',
    title: '',
    description: '',
    price: 399,
    platform_fee: 40,
    duration_mins: 60,
    inclusions: '',
  });

  async function loadAll() {
    if (!user || user.role !== 'admin') {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [st, pt, bk, ct, sv] = await Promise.all([
        apiRequest('/admin/stats'),
        apiRequest('/admin/partners'),
        apiRequest('/admin/bookings'),
        apiRequest('/categories'),
        apiRequest('/services'),
      ]);
      setStats(st.stats);
      setPartners(pt.partners || []);
      setBookings(bk.bookings || []);
      setCategories(ct.categories || []);
      setServices(sv.services || []);
      if (ct.categories?.length && !newService.category_id) {
        setNewService((prev) => ({ ...prev, category_id: ct.categories[0].id }));
      }
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, [user]);

  async function verifyPartner(id, verification_status) {
    try {
      await apiRequest(`/admin/partners/${id}/verify`, {
        method: 'PATCH',
        body: JSON.stringify({ verification_status }),
      });
      notify(`Partner marked ${verification_status}`);
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function assignBooking(bookingId, partnerId, status) {
    try {
      await apiRequest(`/admin/bookings/${bookingId}/assign`, {
        method: 'PATCH',
        body: JSON.stringify({
          partner_id: partnerId ? Number(partnerId) : null,
          status: status || undefined,
        }),
      });
      notify('Booking updated');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleCreateService(e) {
    e.preventDefault();
    try {
      await apiRequest('/admin/services', {
        method: 'POST',
        body: JSON.stringify(newService),
      });
      notify('New service added to EMS catalog');
      setNewService((prev) => ({ ...prev, title: '', description: '', inclusions: '' }));
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-extrabold text-ems-navy">Admin Control Center</h2>
        <p className="text-sm text-slate-500">Sign in as EMS Admin (P. Madhu Babu) to manage operations.</p>
        <button
          type="button"
          onClick={() => setAuthModalOpen(true)}
          className="px-6 py-3 rounded-xl bg-ems-navy text-white font-bold text-sm cursor-pointer"
        >
          Admin Sign In
        </button>
      </div>
    );
  }

  const verifiedPartners = partners.filter((p) => p.verification_status === 'verified');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-ems-gold bg-ems-navy px-3 py-1 rounded-full">
            EMS Operations Hub
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ems-navy mt-2">
            Admin Dashboard — Machilipatnam
          </h1>
        </div>
        <button
          type="button"
          onClick={loadAll}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-ems-navy cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* KPIs */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Bookings', value: stats.total_bookings, sub: `${stats.pending_bookings} pending`, icon: ClipboardList },
            { label: 'Gross Revenue', value: `₹${Number(stats.gross_revenue).toFixed(0)}`, sub: 'Incl. GST', icon: IndianRupee },
            { label: 'EMS Platform Fees', value: `₹${Number(stats.total_platform_fees).toFixed(0)}`, sub: 'Net commission', icon: ShieldCheck },
            { label: 'Verified Partners', value: stats.verified_partners, sub: `${stats.pending_partners} awaiting approval`, icon: Users },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{kpi.label}</span>
                  <Icon className="w-4 h-4 text-ems-navy" />
                </div>
                <div className="text-2xl font-extrabold text-ems-navy mt-1.5">{kpi.value}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{kpi.sub}</div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sub-tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {[
          { id: 'bookings', label: `Bookings (${bookings.length})` },
          { id: 'partners', label: `Partners (${partners.length})` },
          { id: 'services', label: `Service Catalog (${services.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSection(t.id)}
            className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer whitespace-nowrap ${
              section === t.id
                ? 'bg-ems-navy text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="h-40 rounded-2xl bg-slate-200 animate-pulse" />
      ) : section === 'bookings' ? (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Services & Slot</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Assign Partner</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-bold text-ems-navy">{b.booking_code}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{b.customer_name}</div>
                      <div className="text-xs text-slate-500">{b.contact_phone}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs font-semibold text-slate-800">
                        {(b.items || []).map((i) => `${i.service_title} ×${i.quantity}`).join(', ')}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {b.scheduled_date} • {b.scheduled_slot}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-bold text-ems-navy">
                      ₹{Number(b.total_amount).toFixed(0)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={b.partner_id || ''}
                        onChange={(e) => assignBooking(b.id, e.target.value, null)}
                        className="border border-slate-300 rounded-lg px-2 py-1 text-xs bg-white"
                      >
                        <option value="">Unassigned</option>
                        {verifiedPartners.map((vp) => (
                          <option key={vp.id} value={vp.id}>
                            {vp.name} ({vp.primary_category})
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={b.status}
                        onChange={(e) => assignBooking(b.id, null, e.target.value)}
                        className="border border-slate-300 rounded-lg px-2 py-1 text-xs font-semibold bg-white"
                      >
                        {['pending', 'assigned', 'in_progress', 'completed', 'cancelled'].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : section === 'partners' ? (
        <div className="grid md:grid-cols-2 gap-4">
          {partners.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-extrabold text-ems-navy text-base">{p.name}</h3>
                  <span
                    className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                      p.verification_status === 'verified'
                        ? 'bg-emerald-100 text-emerald-800'
                        : p.verification_status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {p.verification_status}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-700 mt-1">
                  {p.primary_category} • {p.experience_years} yrs exp • {p.phone}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{p.area}</p>
                {p.bio && <p className="text-xs text-slate-600 mt-2 bg-slate-50 p-2.5 rounded-lg">{p.bio}</p>}
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                {p.verification_status !== 'verified' && (
                  <button
                    type="button"
                    onClick={() => verifyPartner(p.id, 'verified')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve Partner</span>
                  </button>
                )}
                {p.verification_status !== 'rejected' && (
                  <button
                    type="button"
                    onClick={() => verifyPartner(p.id, 'rejected')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-bold cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCreateService}
            className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3 h-fit"
          >
            <h3 className="font-extrabold text-base text-ems-navy flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-ems-gold" />
              <span>Add New Service</span>
            </h3>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
              <select
                value={newService.category_id}
                onChange={(e) => setNewService({ ...newService, category_id: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name_en}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Service Title</label>
              <input
                type="text"
                required
                value={newService.title}
                onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                placeholder="e.g. Window AC Deep Clean"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Price (₹)</label>
                <input
                  type="number"
                  required
                  value={newService.price}
                  onChange={(e) => setNewService({ ...newService, price: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">EMS Fee (₹)</label>
                <input
                  type="number"
                  required
                  value={newService.platform_fee}
                  onChange={(e) => setNewService({ ...newService, platform_fee: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
            <p className="text-xs text-emerald-700 font-semibold">
              Partner Earning: ₹{Math.max(0, newService.price - newService.platform_fee)}
            </p>
            <textarea
              rows={2}
              value={newService.description}
              onChange={(e) => setNewService({ ...newService, description: e.target.value })}
              placeholder="Short description..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-ems-navy text-white text-sm font-bold cursor-pointer"
            >
              Save Service
            </button>
          </form>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto max-h-[540px]">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200 sticky top-0">
                  <tr>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">EMS Fee</th>
                    <th className="px-4 py-3">Partner</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {services.map((s) => (
                    <tr key={s.id}>
                      <td className="px-4 py-2.5 font-semibold text-slate-900">{s.title}</td>
                      <td className="px-4 py-2.5 text-xs text-slate-500">{s.category_name_en}</td>
                      <td className="px-4 py-2.5 font-bold text-ems-navy">₹{Number(s.price).toFixed(0)}</td>
                      <td className="px-4 py-2.5 text-amber-700">₹{Number(s.platform_fee).toFixed(0)}</td>
                      <td className="px-4 py-2.5 text-emerald-700 font-semibold">
                        ₹{Number(s.partner_earning).toFixed(0)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
