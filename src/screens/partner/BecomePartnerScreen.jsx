import React, { useState } from 'react';
import { CheckCircle2, Briefcase, IndianRupee, Clock, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../../helpers/apiClient.js';
import { useApp } from '../../context/AppContext.jsx';

const PARTNER_CATEGORIES = [
  'Plumbing',
  'Electrician',
  'AC Service',
  'Cleaning',
  'Carpentry',
  'Painting',
  'Pest Control',
  'RO Service',
  'TV Repair',
  'Refrigerator Repair',
  'Washing Machine Repair',
  'Construction',
  'Beauty & Wellness',
  'Gardening',
  'Labour',
  'Packers & Movers',
];

export default function BecomePartnerPage() {
  const { loginSuccess, setActiveTab, notify } = useApp();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    primary_category: 'AC Service',
    experience_years: 3,
    area: 'Chilakalapudi, Machilipatnam',
    bio: '',
  });

  async function handleApply(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/partners/apply', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      loginSuccess(data.token, data.user);
      notify('Application submitted! Redirecting to Partner App.');
      setActiveTab('partner');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-12 gap-8 items-start">
      {/* Left Pitch matching EMS Brochure */}
      <div className="lg:col-span-6 space-y-6">
        <span className="inline-block bg-ems-gold text-ems-navy text-xs font-extrabold px-3.5 py-1 rounded-full">
          Become a Partner
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ems-navy leading-tight">
          Work on Your Terms. Earn More in Machilipatnam.
        </h1>
        <p className="text-slate-600 text-base">
          Join the EMS Partner Network and get steady local job requests with simple, transparent
          platform fees and fast on-time payouts.
        </p>

        <div className="grid sm:grid-cols-2 gap-3.5">
          {[
            { icon: ShieldCheck, title: 'Easy Registration', desc: 'Quick verification & onboarding' },
            { icon: Briefcase, title: 'Regular Jobs', desc: 'Consistent leads across Machilipatnam' },
            { icon: IndianRupee, title: 'On-Time Payments', desc: 'Transparent per-job earnings' },
            { icon: Clock, title: 'Flexible Schedule', desc: 'Toggle availability anytime' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-2xl p-4 flex items-start gap-3 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-ems-navy text-ems-gold flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-ems-navy">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Brochure Pricing Table */}
        <div className="bg-ems-navy text-white rounded-2xl p-5 space-y-3 shadow-lg">
          <h3 className="font-extrabold text-base text-ems-gold">
            Transparent Earnings Example
          </h3>
          <div className="grid grid-cols-3 gap-2 text-center bg-white/10 rounded-xl p-3">
            <div>
              <div className="text-xs text-slate-300">Service Price</div>
              <div className="text-xl font-extrabold mt-0.5">₹399</div>
            </div>
            <div>
              <div className="text-xs text-slate-300">EMS Platform Fee</div>
              <div className="text-xl font-extrabold text-ems-gold mt-0.5">₹40</div>
            </div>
            <div>
              <div className="text-xs text-slate-300">Your Earning</div>
              <div className="text-xl font-extrabold text-emerald-300 mt-0.5">₹359</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-ems-gold" /> No hidden charges
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-ems-gold" /> Flexible commission structure
            </span>
          </div>
        </div>
      </div>

      {/* Right Onboarding Form */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md">
        <h2 className="text-xl font-extrabold text-ems-navy mb-1">Partner Registration Form</h2>
        <p className="text-xs text-slate-500 mb-5">
          Submit your details for admin verification and start accepting jobs.
        </p>

        {error && (
          <div className="mb-4 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleApply} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Mobile Number</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="10-digit phone"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Email (Optional)</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="partner@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Create Password</label>
              <input
                type="password"
                required
                minLength={5}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Min 5 characters"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Primary Skill</label>
              <select
                value={form.primary_category}
                onChange={(e) => setForm({ ...form, primary_category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {PARTNER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Experience (Years)
              </label>
              <input
                type="number"
                min={0}
                max={40}
                value={form.experience_years}
                onChange={(e) => setForm({ ...form, experience_years: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Preferred Area in Machilipatnam
            </label>
            <input
              type="text"
              required
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              placeholder="e.g. R. Peta, Chilakalapudi, Noble Centre"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Short Bio / Tools & Specialties
            </label>
            <textarea
              rows={2}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Describe your work experience..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-ems-navy hover:bg-ems-navy-light text-white font-extrabold text-sm shadow cursor-pointer disabled:opacity-60"
          >
            {submitting ? 'Submitting Application...' : 'Join EMS Partner Network'}
          </button>
        </form>
      </div>
    </div>
  );
}
