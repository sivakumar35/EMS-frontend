import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import EmsLogo from '../../assets/EmsLogo.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Footer() {
  const { setActiveTab } = useApp();

  return (
    <footer className="bg-ems-navy text-white border-t border-white/10 mt-auto pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <EmsLogo variant="dark" size="md" />
          <p className="text-xs text-slate-300 leading-relaxed">
            Your Home. Your Needs. One Platform. Serving trusted home, repair, and lifestyle services
            in Machilipatnam, Andhra Pradesh.
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h4 className="font-extrabold text-ems-gold text-xs uppercase tracking-wider">Platform</h4>
          <ul className="space-y-1.5 text-slate-300 text-xs">
            <li>
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className="hover:text-white cursor-pointer"
              >
                Explore 50+ Services
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActiveTab('bookings')}
                className="hover:text-white cursor-pointer"
              >
                My Bookings
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActiveTab('become-partner')}
                className="hover:text-white cursor-pointer"
              >
                Become an EMS Partner
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <h4 className="font-extrabold text-ems-gold text-xs uppercase tracking-wider">Contact Us</h4>
          <ul className="space-y-2 text-slate-300 text-xs">
            <li className="font-semibold text-white">P. Madhu Babu (Founder &amp; CEO)</li>
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-ems-gold" />
              <span>7670927130</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-ems-gold" />
              <span>madhu8465065160@gmail.com</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-ems-gold" />
              <span>Machilipatnam, Andhra Pradesh</span>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="font-extrabold text-ems-gold text-xs uppercase tracking-wider">
            Mobile Apps Roadmap
          </h4>
          <p className="text-xs text-slate-300">
            Web App active now. Dedicated Android &amp; iOS apps coming next using this same EMS API.
          </p>
          <div className="inline-block bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-[11px] font-semibold text-ems-gold">
            Home Services • Trusted Partners • Better Living
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-[11px] text-slate-400">
        © {new Date().getFullYear()} EMS — Explore My Services. All rights reserved.
      </div>
    </footer>
  );
}
