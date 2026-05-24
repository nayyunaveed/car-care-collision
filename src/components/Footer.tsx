import React from 'react';
import { MapPin, Phone, Clock, ShieldCheck, Heart } from 'lucide-react';
import Logo from './Logo';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-zinc-900">
          
          {/* Column 1: Company Logo and info */}
          <div className="space-y-4 md:col-span-1.5 flex flex-col items-start text-left">
            <Logo className="h-10 w-10 sm:h-12 sm:w-12" />
            
            <p className="text-sm text-zinc-400 font-sans leading-relaxed max-w-sm pt-2">
              Car Care Collision is a fully certified auto structural repair and tuning system. We combine computerized alignment, diagnostics, and paint-booth matching to guarantee factory perfection.
            </p>
          </div>

          {/* Column 2: Hours details */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-widest flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-red-500" />
              Workshop hours
            </h4>
            
            <ul className="space-y-2 text-xs sm:text-sm font-sans text-zinc-400">
              <li className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span>Monday - Friday</span>
                <span className="text-zinc-200 font-bold">08:00 AM - 06:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span>Saturday</span>
                <span className="text-zinc-200 font-bold">09:00 AM - 03:00 PM</span>
              </li>
              <li className="flex justify-between pb-1.5">
                <span>Sunday</span>
                <span className="text-red-500 font-bold uppercase font-mono">CLOSED</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation menu */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-widest">
              Quick Portals
            </h4>
            
            <div className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-zinc-400">
              <button onClick={() => setActiveTab('home')} className="hover:text-red-500 transition-colors w-of text-left cursor-pointer">
                Home / Overview
              </button>
              <button onClick={() => setActiveTab('services')} className="hover:text-red-500 transition-colors w-of text-left cursor-pointer">
                Our Services Catalog
              </button>
              <button onClick={() => setActiveTab('diagnostics')} className="hover:text-red-500 transition-colors w-of text-left cursor-pointer">
                OBD-II Decoder Scan Diagnostic
              </button>
              <button onClick={() => setActiveTab('tracking')} className="hover:text-red-500 transition-colors w-of text-left cursor-pointer">
                Repair Status Tracker
              </button>
              <button onClick={() => setActiveTab('booking')} className="hover:text-red-500 transition-colors w-of text-left cursor-pointer">
                Schedule Appointment Intake
              </button>
            </div>
          </div>

          {/* Column 4: Location and phone coordinates */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-widest flex items-center gap-1.5">
              Workshop Contact
            </h4>
            
            <ul className="space-y-3 text-xs sm:text-sm font-sans text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>8444 Niles Center Rd, Skokie, IL</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href="tel:+15715859377" className="hover:text-red-400 transition-colors">+1 (571) 585-9377</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Brand Copyright and trust labels */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs font-sans text-zinc-500 gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <p>&copy; {currentYear} Car Care Collision, Inc. All rights reserved.</p>
            <p className="text-[10px] text-zinc-650 font-mono">Certified under Illinois Auto Structural Safety standards.</p>
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-500/80" />
            <span className="text-[11px]">ICAR-Gold Class Standard Accreditation</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
