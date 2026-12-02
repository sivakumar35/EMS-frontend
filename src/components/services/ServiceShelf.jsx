import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ServiceCard from './ServiceCard.jsx';

export default function ServiceShelf({ id, title, subtitle, services, onSeeAll, onInspect }) {
  const trackRef = useRef(null);

  if (!services || services.length === 0) return null;

  function scrollBy(delta) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  }

  return (
    <section id={id} className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
      {/* Header Row matching Urban Company reference */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h2>
          {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
        </div>

        {onSeeAll && (
          <button
            type="button"
            onClick={onSeeAll}
            className="text-sm font-bold text-ems-navy hover:text-ems-gold-dark whitespace-nowrap cursor-pointer"
          >
            See all
          </button>
        )}
      </div>

      {/* Horizontal Carousel Shelf */}
      <div className="relative group/shelf">
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((svc) => (
            <ServiceCard key={svc.id} service={svc} onInspect={onInspect} />
          ))}
        </div>

        {/* Left / Right Floating Scroll Arrows */}
        <button
          type="button"
          onClick={() => scrollBy(-300)}
          aria-label="Scroll left"
          className="hidden md:flex opacity-0 group-hover/shelf:opacity-100 transition absolute left-0 top-20 -translate-x-3 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-lg items-center justify-center text-slate-700 hover:text-ems-navy cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollBy(300)}
          aria-label="Scroll right"
          className="hidden md:flex absolute right-0 top-20 translate-x-3 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-lg items-center justify-center text-slate-700 hover:text-ems-navy cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
