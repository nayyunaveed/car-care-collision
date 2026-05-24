import React, { useState } from 'react';
import { Menu, X, Calendar, Settings, ShieldAlert, BadgeCheck, Phone, Wrench } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';
import { ActiveTab } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Wrench },
    { id: 'services', label: 'Services', icon: Settings },
    { id: 'diagnostics', label: 'OBD Diagnostics', icon: ShieldAlert },
    { id: 'tracking', label: 'Repair Status Tracker', icon: BadgeCheck },
  ] as const;

  const handleTabClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => handleTabClick('home')}>
            <Logo className="h-10 w-10 sm:h-12 sm:w-12" />
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 relative group
                    ${isActive 
                      ? 'text-red-500 bg-zinc-900/80 border border-zinc-800' 
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-900/40'
                    }`}
                >
                  <Icon className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-red-500' : 'text-zinc-400 group-hover:text-red-400'}`} />
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Contact & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+15715859377" 
              className="flex items-center gap-2 text-xs font-mono font-bold text-zinc-400 bg-zinc-900/60 hover:text-red-400 hover:bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-md transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              +1 (571) 585-9377
            </a>
            
            <button
              id="cta-book-now"
              onClick={() => handleTabClick('booking')}
              className={`flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-650 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-all shadow-[0_4px_12px_rgba(220,38,38,0.3)] hover:shadow-[0_4px_20px_rgba(220,38,38,0.5)] active:scale-[0.98] border border-red-500/30
                ${activeTab === 'booking' ? 'ring-2 ring-red-500 ring-offset-2 ring-offset-zinc-950' : ''}`}
            >
              <Calendar className="w-4 h-4 text-white/9 commanded" />
              Book Appointment
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <a 
              href="tel:+15715859377" 
              className="p-2 text-zinc-400 hover:text-red-500 bg-zinc-900 rounded-lg border border-zinc-800"
            >
              <Phone className="w-5 h-5" />
            </a>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 bg-zinc-900/50 border border-zinc-800 transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu, show/hide based on menu state. */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-900 bg-zinc-950 overflow-hidden"
          >
            <div className="px-2 pt-3 pb-4 space-y-1.5 sm:px-3">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-base font-medium transition-colors
                      ${isActive 
                        ? 'text-red-500 bg-zinc-900/90 border-l-4 border-l-red-500 font-bold' 
                        : 'text-zinc-300 hover:bg-zinc-900/60 hover:text-white'
                      }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-red-500' : 'text-zinc-400'}`} />
                    {item.label}
                  </button>
                );
              })}
              
              <div className="pt-4 pb-2 border-t border-zinc-900 px-4">
                <button
                  onClick={() => handleTabClick('booking')}
                  className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg"
                >
                  <Calendar className="w-5 h-5" />
                  Request Booking
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
