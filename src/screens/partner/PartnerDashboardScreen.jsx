import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  Phone,
  Power,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import { apiRequest } from '../../helpers/apiClient.js';
import { useApp } from '../../context/AppContext.jsx';

export default function PartnerDashboard() {
  const { user, notify, setAuthModalOpen } = useApp();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadDashboard() {
    if (!user || user.role !== 'partner') {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await apiRequest('/partner/dashboard');
      setData(res);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, [user]);

  async function toggleAvailability() {
    if (!data?.partner) return;
    try {
      const res = await apiRequest('/partner/availability', {
        method: 'PATCH',
        body: JSON.stringify({ is_available: !data.partner.is_available }),
      });
      setData((prev) => ({ ...prev, partner: res.partner }));
      notify(res.partner.is_available ? 'You are now Online for jobs' : 'You are now Offline', 'info');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function updateJobStatus(bookingId, status) {
    try {
      await apiRequest(`/partner/jobs/${bookingId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      notify(`Job updated to "${status.replace('_', ' ')}"`);
      loadDashboard();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  if (!user || user.role !== 'partner') {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-extrabold text-ems-navy">Partner Workspace</h2>
        <p className="text-sm text-slate-500">Sign in with a Partner account to manage jobs and earnings.</p>
        <button
          type="button"
          onClick={() => setAuthModalOpen(true)}
          className="px-6 py-3 rounded-xl bg-ems-navy text-white font-bold text-sm cursor-pointer"
        >
          Partner Sign In
        </button>
      </div>
    );
  }

  if (loading || !data) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="h-44 rounded-2xl bg-slate-200 animate-pulse" />
      </div>
    );
  }

  const { partner, jobs, earnings } = data;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="bg-ems-navy text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-extrabold">{partner.name}</h1>
            <span
              className={`text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                partner.verification_status === 'verified'
                  ? 'bg-emerald-400 text-ems-navy'
                  : 'bg-ems-gold text-ems-navy'
              }`}
            >
              {partner.verification_status}
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            {partner.primary_category} • {partner.area} • ★ {Number(partner.rating).toFixed(1)}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleAvailability}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition ${
              partner.is_available
                ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                : 'bg-white/15 text-slate-200 hover:bg-white/25'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{partner.is_available ? 'Online (Accepting Jobs)' : 'Offline'}</span>
          </button>
          <button
            type="button"
            onClick={loadDashboard}
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {partner.verification_status !== 'verified' && (
        <div className="bg-amber-50 border border-amber-300 text-amber-900 rounded-2xl p-4 flex items-center gap-3 text-sm">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
          <span>
            Your partner profile is currently <strong>{partner.verification_status}</strong>. Once approved by
            Admin, open customer jobs in Machilipatnam will appear below.
          </span>
        </div>
      )}

      {/* Earnings KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Completed Jobs', value: earnings.completed_jobs, icon: CheckCircle2 },
          { label: 'Gross Service Value', value: `₹${Number(earnings.gross_volume).toFixed(0)}`, icon: IndianRupee },
          { label: 'EMS Platform Fees', value: `₹${Number(earnings.total_platform_fee).toFixed(0)}`, icon: Clock },
          { label: 'Your Net Earnings', value: `₹${Number(earnings.net_earnings).toFixed(0)}`, icon: IndianRupee },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                <span>{kpi.label}</span>
                <Icon className="w-4 h-4 text-ems-navy" />
              </div>
              <div className="text-2xl font-extrabold text-ems-navy mt-2">{kpi.value}</div>
            </div>
          );
        })}
      </div>

      {/* Jobs List */}
      <div className="space-y-3">
        <h2 className="text-lg font-extrabold text-ems-navy">Assigned & Available Jobs ({jobs.length})</h2>
        {jobs.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500 text-sm">
            No jobs assigned or open right now.
          </div>
        ) : (
          jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-extrabold text-ems-navy">{job.booking_code}</span>
                  <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {job.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {(job.items || []).map((i) => `${i.service_title} (×${i.quantity})`).join(', ')}
                </div>
                <div className="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                  <span>
                    <Clock className="w-3.5 h-3.5 inline mr-1" />
                    {job.scheduled_date} • {job.scheduled_slot}
                  </span>
                  <span>
                    <Phone className="w-3.5 h-3.5 inline mr-1" />
                    {job.customer_name} ({job.contact_phone})
                  </span>
                  <span>
                    <MapPin className="w-3.5 h-3.5 inline mr-1" />
                    {job.address}
                  </span>
                </div>
                <p className="text-xs font-bold text-emerald-700">
                  Your Earning: ₹{Number(job.partner_earning_total).toFixed(0)} (Total Service ₹
                  {Number(job.subtotal).toFixed(0)} − EMS Fee ₹{Number(job.platform_fee_total).toFixed(0)})
                </p>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                {job.status === 'pending' && (
                  <button
                    type="button"
                    onClick={() => updateJobStatus(job.id, 'assigned')}
                    className="px-4 py-2 rounded-xl bg-ems-gold text-ems-navy text-xs font-extrabold cursor-pointer"
                  >
                    Accept Job
                  </button>
                )}
                {job.status === 'assigned' && (
                  <button
                    type="button"
                    onClick={() => updateJobStatus(job.id, 'in_progress')}
                    className="px-4 py-2 rounded-xl bg-ems-navy text-white text-xs font-extrabold cursor-pointer"
                  >
                    Start Work
                  </button>
                )}
                {job.status === 'in_progress' && (
                  <button
                    type="button"
                    onClick={() => updateJobStatus(job.id, 'completed')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
