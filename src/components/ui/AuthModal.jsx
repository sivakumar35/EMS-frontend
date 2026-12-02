import React, { useState } from 'react';
import { X, Shield, UserCheck, Wrench } from 'lucide-react';
import { apiRequest } from '../../helpers/apiClient.js';
import { useApp } from '../../context/AppContext.jsx';
import EmsLogo from '../../assets/EmsLogo.jsx';

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, loginSuccess, notify } = useApp();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    identifier: '',
    password: '',
  });

  if (!authModalOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const data = await apiRequest('/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            identifier: form.identifier,
            password: form.password,
          }),
        });
        loginSuccess(data.token, data.user);
      } else {
        const data = await apiRequest('/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            name: form.name,
            phone: form.phone,
            email: form.email || undefined,
            password: form.password,
          }),
        });
        loginSuccess(data.token, data.user);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function quickDemoLogin(identifier) {
    setError('');
    setLoading(true);
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ identifier, password: 'ems12345' }),
      });
      loginSuccess(data.token, data.user);
    } catch (err) {
      setError(err.message);
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-slide-up">
        <div className="bg-ems-navy text-white px-6 py-4 flex items-center justify-between">
          <EmsLogo variant="dark" size="sm" />
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Tabs */}
          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 text-sm font-bold rounded-lg transition cursor-pointer ${
                mode === 'login' ? 'bg-white text-ems-navy shadow-xs' : 'text-slate-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2 text-sm font-bold rounded-lg transition cursor-pointer ${
                mode === 'register' ? 'bg-white text-ems-navy shadow-xs' : 'text-slate-600'
              }`}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'register' ? (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Srinivas Rao"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-ems-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-ems-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-ems-navy"
                  />
                </div>
              </>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Phone Number or Email
                </label>
                <input
                  type="text"
                  required
                  value={form.identifier}
                  onChange={(e) => setForm({ ...form, identifier: e.target.value })}
                  placeholder="7670927130 or email"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-ems-navy"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-ems-navy"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-ems-navy hover:bg-ems-navy-light text-white font-bold text-sm transition cursor-pointer disabled:opacity-60"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Register & Continue'}
            </button>
          </form>

          {/* 1-Click Demo Logins */}
          <div className="pt-3 border-t border-slate-200">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Quick Demo Access (PostgreSQL Seeded)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={() => quickDemoLogin('customer@ems.com')}
                className="flex flex-col items-center gap-1 p-2 rounded-xl border border-slate-200 hover:border-ems-navy hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-blue-600" />
                <span>Customer</span>
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => quickDemoLogin('ramesh.partner@ems.com')}
                className="flex flex-col items-center gap-1 p-2 rounded-xl border border-slate-200 hover:border-ems-navy hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <Wrench className="w-4 h-4 text-amber-600" />
                <span>Partner</span>
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => quickDemoLogin('madhu8465065160@gmail.com')}
                className="flex flex-col items-center gap-1 p-2 rounded-xl border border-slate-200 hover:border-ems-navy hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>Admin</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
