import React from 'react';

export function Skeleton({ className = 'h-24 rounded-2xl' }) {
  return <div className={`bg-slate-200 animate-pulse ${className}`} />;
}

export function EmsLoader({ label = 'Loading EMS...' }) {
  return (
    <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-500 text-sm">
      <div className="w-8 h-8 rounded-full border-3 border-ems-navy border-t-ems-gold animate-spin" />
      <span className="font-semibold">{label}</span>
    </div>
  );
}
