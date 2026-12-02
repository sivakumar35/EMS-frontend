import React, { useEffect, useState } from 'react';
import {
  Search,
  MapPin,
  Star,
  ShieldCheck,
  IndianRupee,
  CalendarCheck,
  Headphones,
  ArrowRight,
  Smartphone,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { apiRequest } from '../../helpers/apiClient.js';
import { useApp } from '../../context/AppContext.jsx';
import { FALLBACK_CATEGORIES, FALLBACK_SERVICES } from '../../constants/fallbackCatalog.js';
import CategoryIcon from '../../icons/CategoryIcon.jsx';
import EmsLogo from '../../assets/EmsLogo.jsx';
import ServiceModal from '../../components/services/ServiceModal.jsx';
import ServiceDetailModal from '../../components/services/ServiceDetailModal.jsx';
import ServiceShelf from '../../components/services/ServiceShelf.jsx';
import ServiceCard from '../../components/services/ServiceCard.jsx';

export default function HomePage() {
  const { t, lang, setActiveTab } = useApp();
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [inspectedService, setInspectedService] = useState(null);
  const [usingOfflinePreview, setUsingOfflinePreview] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [catRes, svcRes] = await Promise.all([
          apiRequest('/categories'),
          apiRequest('/services'),
        ]);
        if (!active) return;
        if (catRes.categories?.length) setCategories(catRes.categories);
        if (svcRes.services?.length) {
          setServices(
            svcRes.services.map((s) => ({
              ...s,
              mrp: s.mrp ?? Math.round(Number(s.price) * 1.15),
              image_url:
                s.image_url ||
                FALLBACK_SERVICES.find((fb) => fb.category_slug === s.category_slug)?.image_url ||
                '/images/services/ac-service.jpg',
            }))
          );
        }
        setUsingOfflinePreview(false);
      } catch {
        if (!active) return;
        setUsingOfflinePreview(true);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredServices = searchQuery.trim()
    ? services.filter((s) => {
        const q = searchQuery.toLowerCase();
        return (
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          (s.category_name_en || '').toLowerCase().includes(q)
        );
      })
    : [];

  const modalServices = selectedCategory
    ? services.filter((s) => s.category_slug === selectedCategory.slug)
    : [];

  function openCategoryBySlug(slug) {
    const match = categories.find((c) => c.slug === slug);
    if (match) setSelectedCategory(match);
  }

  const cleaningServices = services.filter((s) =>
    ['cleaning', 'electrician'].includes(s.category_slug)
  );
  const applianceServices = services.filter((s) =>
    ['ac-service', 'washing-machine-repair', 'refrigerator-repair', 'ro-service', 'tv-repair'].includes(
      s.category_slug
    )
  );
  const repairServices = services.filter((s) =>
    ['plumbing', 'electrician', 'carpentry', 'painting', 'construction'].includes(s.category_slug)
  );
  const lifestyleServices = services.filter((s) =>
    ['beauty-wellness', 'pest-control', 'gardening', 'labour', 'packers-movers'].includes(
      s.category_slug
    )
  );

  const trustIcons = [ShieldCheck, IndianRupee, CalendarCheck, Headphones];

  return (
    <div className="space-y-12 pb-28">
      {/* Subtle Preview Notice when PostgreSQL backend is not connected yet */}
      {usingOfflinePreview && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-xs">
            <Info className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Showing preview catalog. Update <code className="font-bold">backend/.env</code> with your
              PostgreSQL password and start <code className="font-bold">backend</code> for live database persistence.
            </span>
          </div>
        </div>
      )}

      {/* Urban Company-Style Hero Section */}
      <section className="bg-gradient-to-br from-ems-navy via-[#0F2F5C] to-[#081A36] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ems-gold">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.servingCity}</span>
              <span className="text-slate-300 font-normal">• {t.soonCities}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {t.heroHeadline}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">{t.heroSub}</p>
            </div>

            {/* Live Search Bar */}
            <div className="relative max-w-xl">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base font-medium shadow-xl focus:outline-none focus:ring-4 focus:ring-ems-gold/40"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-ems-gold fill-ems-gold" />
                <div>
                  <span className="font-extrabold">4.9</span>
                  <span className="text-slate-300 ml-1">Service Rating</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-ems-gold" />
                <div>
                  <span className="font-extrabold">100%</span>
                  <span className="text-slate-300 ml-1">Verified Partners</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-ems-gold" />
                <div>
                  <span className="font-extrabold">Transparent</span>
                  <span className="text-slate-300 ml-1">No Hidden Charges</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick Category Picker */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-2xl border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-extrabold text-base text-ems-navy">What are you looking for?</h2>
                  <p className="text-xs text-slate-500">{t.servicesUnderRoof}</p>
                </div>
                <span className="text-[11px] font-bold bg-ems-gold/20 text-ems-navy px-2.5 py-1 rounded-full">
                  Instant Booking
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {categories.slice(0, 6).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className="group flex flex-col items-center text-center p-3 rounded-xl bg-slate-50 hover:bg-ems-navy hover:text-white border border-slate-200/80 transition cursor-pointer"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white mb-2 shadow-xs group-hover:scale-105 transition"
                      style={{ backgroundColor: cat.accent_color || '#0B2447' }}
                    >
                      <CategoryIcon iconKey={cat.icon_key} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold leading-tight">
                      {lang === 'te' ? cat.name_te : cat.name_en}
                    </span>
                    {cat.starting_price && (
                      <span className="text-[10px] text-slate-500 group-hover:text-ems-gold mt-0.5">
                        From ₹{Number(cat.starting_price).toFixed(0)}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Are you a skilled technician?</span>
                <button
                  type="button"
                  onClick={() => setActiveTab('become-partner')}
                  className="font-bold text-ems-navy hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Join EMS Network</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Search Results using Urban Company ServiceCards */}
      {searchQuery.trim() && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-ems-navy">
              Search results for &ldquo;{searchQuery}&rdquo; ({filteredServices.length})
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-bold text-ems-navy hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>

          {filteredServices.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500">
              No matching services found. Try &ldquo;AC&rdquo;, &ldquo;Cleaning&rdquo;, or &ldquo;Plumbing&rdquo;.
            </div>
          ) : (
            <div className="flex flex-wrap gap-5">
              {filteredServices.map((svc) => (
                <ServiceCard key={svc.id} service={svc} onInspect={setInspectedService} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* URBAN COMPANY-STYLE SERVICES UI SHELVES */}
      <ServiceShelf
        id="shelf-cleaning"
        title="Cleaning essentials"
        subtitle="For a clean & fresh home"
        services={cleaningServices}
        onSeeAll={() => openCategoryBySlug('cleaning')}
        onInspect={setInspectedService}
      />

      <ServiceShelf
        id="shelf-appliances"
        title="AC & Appliance care"
        subtitle="Beat the heat & keep home appliances running"
        services={applianceServices}
        onSeeAll={() => openCategoryBySlug('ac-service')}
        onInspect={setInspectedService}
      />

      <ServiceShelf
        id="shelf-repairs"
        title="Home repairs & installation"
        subtitle="Plumbing, electrical, carpentry & painting experts"
        services={repairServices}
        onSeeAll={() => openCategoryBySlug('plumbing')}
        onInspect={setInspectedService}
      />

      <ServiceShelf
        id="shelf-lifestyle"
        title="Beauty, pest control & shifting"
        subtitle="Salon at home, home protection & packers in Machilipatnam"
        services={lifestyleServices}
        onSeeAll={() => openCategoryBySlug('beauty-wellness')}
        onInspect={setInspectedService}
      />

      {/* Full 16-Category Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <span className="inline-block bg-ems-gold text-ems-navy text-xs font-extrabold px-3 py-1 rounded-full mb-2">
              {t.ourServices}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ems-navy">
              {t.servicesUnderRoof}
            </h2>
          </div>
          <p className="text-sm text-slate-500">Click any category to view full rate card</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className="group bg-white hover:border-ems-navy border border-slate-200 rounded-2xl p-4 text-left shadow-xs hover:shadow-md transition flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition"
                  style={{ backgroundColor: cat.accent_color || '#0B2447' }}
                >
                  <CategoryIcon iconKey={cat.icon_key} className="w-6 h-6" />
                </div>
                {cat.starting_price && (
                  <span className="text-[11px] font-bold text-ems-navy bg-slate-100 px-2 py-0.5 rounded-full">
                    ₹{Number(cat.starting_price).toFixed(0)}+
                  </span>
                )}
              </div>

              <div className="mt-3">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  {lang === 'te' ? cat.name_te : cat.name_en}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">{cat.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-ems-navy text-white rounded-3xl p-6 sm:p-10 shadow-xl">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="inline-block bg-ems-gold text-ems-navy text-xs font-extrabold px-3.5 py-1 rounded-full mb-2">
              {t.howItWorks}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Book in 4 Simple Steps</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.steps.map((step, idx) => (
              <div
                key={step.title}
                className="bg-white/10 border border-white/15 rounded-2xl p-5 flex flex-col items-center text-center"
              >
                <div className="w-11 h-11 rounded-full bg-ems-gold text-ems-navy font-black text-lg flex items-center justify-center mb-3 shadow">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-base text-white">{step.title}</h3>
                <p className="text-xs text-slate-300 mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing & Trust Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <span className="inline-block bg-ems-gold text-ems-navy text-xs font-extrabold px-3 py-1 rounded-full mb-2">
              {t.pricingTitle}
            </span>
            <h3 className="text-xl font-extrabold text-ems-navy">{t.pricingSub}</h3>

            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-sm text-left">
                <thead className="bg-ems-navy text-white text-xs">
                  <tr>
                    <th className="px-4 py-3">Example Service</th>
                    <th className="px-3 py-3">Service Price</th>
                    <th className="px-3 py-3">EMS Fee</th>
                    <th className="px-3 py-3">Partner Earning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-slate-50 font-semibold">
                  <tr>
                    <td className="px-4 py-3.5 text-slate-900">AC Service &amp; Repair</td>
                    <td className="px-3 py-3.5 text-ems-navy font-extrabold">₹399</td>
                    <td className="px-3 py-3.5 text-amber-700">₹40</td>
                    <td className="px-3 py-3.5 text-emerald-700 font-extrabold">₹359</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid sm:grid-cols-3 gap-2.5 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-ems-gold shrink-0" />
                <span>No hidden charges</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-ems-gold shrink-0" />
                <span>Clear GST billing</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-ems-gold shrink-0" />
                <span>Fair partner pay</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">Grow together with EMS in Machilipatnam</span>
            <button
              type="button"
              onClick={() => setActiveTab('become-partner')}
              className="px-4 py-2 rounded-xl bg-ems-navy text-white text-xs font-bold hover:bg-ems-navy-light cursor-pointer"
            >
              Become a Partner
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
          <div className="grid sm:grid-cols-2 gap-4">
            {t.trustPillars.map((item, idx) => {
              const Icon = trustIcons[idx] || ShieldCheck;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-ems-gold/20 text-ems-navy flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-ems-navy">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-ems-gold to-amber-300 rounded-2xl p-5 text-ems-navy flex items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
                <Smartphone className="w-4 h-4" />
                <span>Android &amp; iOS Apps Next</span>
              </div>
              <h4 className="text-lg font-extrabold">Web App Live Now • Mobile Apps Soon</h4>
              <p className="text-xs text-ems-navy/80">
                Powered by the same PostgreSQL &amp; REST API backend for seamless future mobile launch.
              </p>
            </div>
            <div className="hidden sm:block shrink-0 bg-ems-navy p-2.5 rounded-xl">
              <EmsLogo variant="dark" size="sm" />
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ServiceModal
        category={selectedCategory}
        services={modalServices}
        onClose={() => setSelectedCategory(null)}
      />
      <ServiceDetailModal
        service={inspectedService}
        onClose={() => setInspectedService(null)}
      />
    </div>
  );
}
