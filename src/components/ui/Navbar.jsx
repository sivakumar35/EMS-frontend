import React from 'react';
import {
  MapPin,
  ShoppingCart,
  User,
  LogOut,
  Languages,
  ClipboardList,
  Briefcase,
  ShieldCheck,
  Home,
} from 'lucide-react';
import EmsLogo from '../../assets/EmsLogo.jsx';
import { useApp } from '../../context/AppContext.jsx';

const CITIES = [
  { name: 'Machilipatnam', available: true },
  { name: 'Vijayawada (Coming Soon)', available: false },
  { name: 'Guntur (Coming Soon)', available: false },
  { name: 'Visakhapatnam (Coming Soon)', available: false },
];

export default function Navbar() {
  const {
    user,
    lang,
    setLang,
    t,
    city,
    setCity,
    cartCount,
    activeTab,
    setActiveTab,
    setAuthModalOpen,
    setCartOpen,
    logout,
    notify,
  } = useApp();

  const navItems = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'bookings', label: t.navBookings, icon: ClipboardList },
    { id: 'become-partner', label: t.navBecomePartner, icon: Briefcase },
  ];

  if (user?.role === 'partner') {
    navItems.push({ id: 'partner', label: t.navPartnerHub, icon: Briefcase });
  }
  if (user?.role === 'admin') {
    navItems.push({ id: 'admin', label: t.navAdmin, icon: ShieldCheck });
  }

  function handleCityChange(e) {
    const val = e.target.value;
    if (val.includes('Coming Soon')) {
      notify('Currently serving Machilipatnam — expanding to more cities soon!', 'info');
      return;
    }
    setCity(val);
  }

  return (
    <header className="sticky top-0 z-40 bg-ems-navy text-white shadow-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: Logo + City Selector */}
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="text-left focus:outline-none cursor-pointer"
          >
            <EmsLogo variant="dark" size="sm" showTagline />
          </button>

          <div className="hidden md:flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg border border-white/15">
            <MapPin className="w-4 h-4 text-ems-gold shrink-0" />
            <select
              value={city}
              onChange={handleCityChange}
              className="bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer"
              aria-label="Select City"
            >
              {CITIES.map((c) => (
                <option key={c.name} value={c.name} className="text-slate-900">
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Center: Desktop App Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'bg-ems-gold text-ems-navy font-semibold'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Language, Cart, Account */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold border border-white/15 cursor-pointer"
            title="Switch Language (English / తెలుగు)"
          >
            <Languages className="w-4 h-4 text-ems-gold" />
            <span>{lang === 'en' ? 'తెలుగు' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold border border-white/15 cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingCart className="w-4 h-4 text-ems-gold" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-ems-gold text-ems-navy text-[11px] font-extrabold flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-2 pl-1">
              <div className="hidden sm:flex flex-col text-right leading-tight">
                <span className="text-xs font-semibold text-white truncate max-w-28">{user.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-ems-gold font-bold">
                  {user.role}
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="p-2 rounded-lg bg-white/10 hover:bg-red-500/20 text-slate-200 hover:text-red-200 cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-ems-gold hover:bg-ems-gold-dark text-ems-navy text-xs font-bold shadow cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>{t.loginBtn}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
