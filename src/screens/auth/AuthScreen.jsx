import React from 'react';
import { useApp } from '../../context/AppContext.jsx';

export default function AuthScreen({ title = 'Sign in to EMS', subtitle = 'Access your bookings, partner jobs, or admin tools.' }) {
  const { setAuthModalOpen } = useApp();

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
      <h2 className="text-2xl font-extrabold text-ems-navy">{title}</h2>
      <p className="text-sm text-slate-500">{subtitle}</p>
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
