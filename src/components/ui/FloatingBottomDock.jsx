import React from 'react';
import { Home, Sparkles, Wrench, Snowflake, Flower2, ClipboardList } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function FloatingBottomDock() {
  const { activeTab, setActiveTab } = useApp();

  function jumpToShelf(sectionId) {
    if (activeTab !== 'home') {
      setActiveTab('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const items = [
    {
      id: 'ems-home',
      label: 'EMS',
      icon: Home,
      active: activeTab === 'home',
      onClick: () => {
        setActiveTab('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'cleaning',
      label: 'Cleaning',
      icon: Sparkles,
      onClick: () => jumpToShelf('shelf-cleaning'),
    },
    {
      id: 'appliances',
      label: 'AC & Native',
      icon: Snowflake,
      onClick: () => jumpToShelf('shelf-appliances'),
    },
    {
      id: 'repairs',
      label: 'Repairs',
      icon: Wrench,
      onClick: () => jumpToShelf('shelf-repairs'),
    },
    {
      id: 'beauty',
      label: 'Beauty',
      icon: Flower2,
      onClick: () => jumpToShelf('shelf-lifestyle'),
    },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: ClipboardList,
      active: activeTab === 'bookings',
      onClick: () => setActiveTab('bookings'),
    },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-xl">
      <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl rounded-2xl px-2 py-2 flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`flex flex-col items-center gap-1 px-2.5 sm:px-4 py-1 rounded-xl transition cursor-pointer ${
                item.active
                  ? 'text-ems-navy bg-ems-gold/25 font-extrabold'
                  : 'text-slate-600 hover:text-ems-navy hover:bg-slate-100 font-semibold'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] sm:text-[11px] whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
