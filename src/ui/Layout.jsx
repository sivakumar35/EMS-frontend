import React from 'react';

export default function Layout({ navbar, footer, dock, children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {navbar}
      <main className="flex-1">{children}</main>
      {footer}
      {dock}
    </div>
  );
}
