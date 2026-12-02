import React from 'react';

const STATUS_STYLES = {
  pending: 'bg-amber-100 text-amber-800',
  assigned: 'bg-blue-100 text-blue-800',
  in_progress: 'bg-purple-100 text-purple-800',
  completed: 'bg-emerald-100 text-emerald-800',
  verified: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-700',
  rejected: 'bg-red-100 text-red-700',
};

export default function StatusBadge({ status }) {
  const key = String(status || 'pending').toLowerCase();
  return (
    <span
      className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
        STATUS_STYLES[key] || 'bg-slate-100 text-slate-700'
      }`}
    >
      {key.replaceAll('_', ' ')}
    </span>
  );
}
