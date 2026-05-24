import React from 'react';
import { ShieldCheck, Flame, Cpu, Gauge, Star, Sparkles, Sliders, Play, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { ActiveTab } from '../types';

interface HeroProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectService: (serviceName: string) => void;
}

export default function Hero({ setActiveTab, onSelectService }: HeroProps) {
  // Features metadata
  const features = [
    {
      icon: ShieldCheck,
      title: 'I-CAR Gold Class Certified',
      desc: 'Our structural technicians hold the gold standard in automotive collision repairs, ensuring safety and precision.',
      color: 'text-red-500',
    },
    {
      icon: Sparkles,
      title: 'Premium OEM Materials',
      desc: 'We use genuine manufacturer paints, clearcoats, and diagnostics interfaces to keep your vehicle authentic.',
      color: 'text-zinc-300',
    },
    {
      icon: Gauge,
      title: 'Digital Tracking Suite',
      desc: 'No more guessing. Inspect the precise repair stage of your vehicle through our live tracker dashboard.',
      color: 'text-red-500',
    },
  ];

  // Core 3 services metadata
  const quickServices = [
    {
      id: 'detailing',
      title: 'Showroom Detailing',
      short: 'Interior & Exterior Premium Restoration',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800',
      tag: 'Premium Touch',
      icon: Sparkles,
      desc: 'Deep multi-stage leather treatment, paint correction, gloss wax, and state-of-the-art ceramic coating for paint resilience and absolute shine.',
    },
    {
      id: 'diagnostics',
      title: 'Engine Diagnostics',
      short: 'Digital Troubleshooting & OBD II Analysis',
      image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=800',
      tag: 'Cutting Edge Tech',
      icon: Cpu,
      desc: 'Advanced digital code interrogation, real-time circuit wave mapping, check engine light analysis, and fine-tuning by certified system engineers.',
    },
    {
      id: 'painting',
      title: 'Precision Body Painting',
      short: 'Flawless Paint Matching & Collision Resprays',
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=800',
      tag: 'Artist Grade Quality',
      icon: Flame,
      desc: 'Computerized multi-angle spec photo matching, computerized blending, dust-free pressurized paint booths, and lifetime clearcoat guarantees.',
    },
  ];

  // Workflow steps
  const steps = [
    { num: '01', title: 'Inspection & Scanning', desc: 'Full electronic diagnostic scan and physical damage blue-printing.' },
    { num: '02', title: 'Digital Approval', desc: 'You receive high-res photos, code explanations, and a clear breakdown for pricing approval.' },
    { num: '03', title: 'Precision Servicing', desc: 'Artisanal body painting, high-tech engine calibration, or rigorous detailing.' },
    { num: '04', title: 'Double Quality-Check', desc: 'Multi-point inspection and road-test scanning to guarantee factory integrity.' },
  ];

  const handleServiceClick = (serviceId: string) => {
    setActiveTab('services');
    setTimeout(() => {
      onSelectService(serviceId);
    }, 100);
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      
      {/* 1. HERO MAIN SECTION */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-24 md:pb-36 border-b border-zinc-900">
        
        {/* Abstract Background Blur Nodes */}
        <div className="absolute top-1/4 left-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full filter blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-10 right-10 w-[200px] h-[200px] bg-red-950/20 rounded-full filter blur-[60px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Text details */}
            <div className="lg:col-span-7 space-y-8 flex flex-col justify-center text-center lg:text-left">
              
              {/* Promotion pill */}
              <div className="inline-flex self-center lg:self-start items-center gap-2 bg-red-950/60 border border-red-800/60 py-1.5 px-3.5 rounded-full">
                <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-mono font-black text-red-400 uppercase tracking-widest">
                  Enterprise Auto Restoration Suite
                </span>
              </div>

              {/* Majestic Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black tracking-tight leading-[1.05] text-white">
                The Elite Standard for{' '}
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-white text-transparent bg-clip-text">
                  Collision & Servicing
                </span>
              </h1>

              {/* Sub-text description */}
              <p className="text-base sm:text-lg text-zinc-400 font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                At <strong className="text-white font-semibold">Car Care Collision</strong>, we combine advanced computer diagnostics, 
                flawless paint aesthetics, and master detailing craftsmanship to restore your vehicle back to factory perfection. 
                Your safety and styling are non-negotiable.
              </p>

              {/* Action Buttons Callouts */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <button
                  onClick={() => setActiveTab('booking')}
                  className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-extrabold text-base tracking-wide rounded-xl transition-all shadow-[0_4px_24px_rgba(220,38,38,0.4)] hover:shadow-[0_4px_30px_rgba(220,38,38,0.6)] cursor-pointer transform hover:-translate-y-0.5"
                >
                  Book Instant Estimate
                </button>
                <button
                  onClick={() => setActiveTab('tracking')}
                  className="w-full sm:w-auto px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 hover:border-zinc-700 font-extrabold text-base tracking-wide rounded-xl transition-all cursor-pointer"
                >
                  Track Live Repairs
                </button>
              </div>

              {/* Trust Metric Line */}
              <div className="pt-6 border-t border-zinc-900/60 flex flex-wrap gap-x-8 gap-y-3 justify-center lg:justify-start items-center text-zinc-500 text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-red-500 text-red-500" />
                  <span className="text-zinc-300 font-bold">4.9/5 Rating</span> on Google Reviews
                </div>
                <div className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
                <div>100% Lifetime Guarantee on Painted Panels</div>
              </div>
            </div>

            {/* Right Column Graphic Card Showcase: Simulated Vehicle Status Board */}
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl overflow-hidden group">
                
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl group-hover:bg-red-600/20 transition-all duration-500" />

                {/* Dashboard mock header */}
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-3 w-3 rounded-full bg-green-500 animate-ping" />
                    <span className="flex absolute h-3 w-3 rounded-full bg-green-500" />
                    <div className="pl-5">
                      <p className="text-xs text-zinc-500 font-mono">LIVE COLLISION PORTAL</p>
                      <p className="text-sm font-bold font-sans text-white">Car Care Collision System</p>
                    </div>
                  </div>
                  <span className="text-xs bg-zinc-800 text-zinc-300 border border-zinc-700 px-2 py-0.5 rounded font-mono">
                    ONLINE
                  </span>
                </div>

                {/* Main Dashboard Vehicle graphic */}
                <div className="relative rounded-xl overflow-hidden bg-zinc-950 p-4 border border-zinc-900 flex justify-center py-6">
                  {/* Neon Vector Car Outlines */}
                  <div className="w-full text-center py-2 relative flex flex-col items-center">
                    <Sliders className="w-10 h-10 text-red-500 mb-2 animate-bounce" />
                    <p className="text-sm font-semibold tracking-wide text-zinc-200">Interactive Diagnostics Active</p>
                    <p className="text-xs text-zinc-500 font-mono mt-1">OBD II Monitor System Online</p>
                    <div className="mt-4 flex gap-2">
                      <span className="text-[10px] font-mono bg-red-950 text-red-400 px-2 py-0.5 rounded border border-red-900/40">SYS_OK</span>
                      <span className="text-[10px] font-mono bg-zinc-900 text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">AIR_BAG_CHECK</span>
                      <span className="text-[10px] font-mono bg-zinc-900 text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">ABS_ENGAGED</span>
                    </div>
                  </div>
                </div>

                {/* Tracking stats in HUD */}
                <div className="mt-4 space-y-2.5">
                  <div className="flex justify-between text-xs font-mono text-zinc-400 border-b border-zinc-900 pb-2">
                    <span>ACTIVE SHOP QUEUE:</span>
                    <span className="text-white font-bold">14 Vehicles</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono text-zinc-400 border-b border-zinc-900 pb-2">
                    <span>AVG DIAGNOSTIC TIME:</span>
                    <span className="text-green-400 font-bold">18 Mins</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono text-zinc-400 pb-1">
                    <span>CERTIFIED TECHS ON DUTY:</span>
                    <span className="text-red-500 font-bold">8 Master Painters / Techs</span>
                  </div>
                </div>

                {/* Interactive button on hud */}
                <button
                  onClick={() => setActiveTab('diagnostics')}
                  className="w-full mt-4 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold py-2.5 rounded-lg border border-zinc-700 transition-colors"
                >
                  <Play className="w-3 h-3 text-red-500 fill-red-500" />
                  Run Diagnostics Simulator
                </button>
              </div>

              {/* Shadow effect backgrounds */}
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-red-600/10 rounded-2xl -z-10 border border-red-900/10" />
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS & ACCREDITATIONS OVERVIEW */}
      <section className="bg-zinc-950 py-10 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-4 text-center border-r border-zinc-900 last:border-0">
              <p className="text-4xl font-extrabold text-red-500 tracking-tight font-sans">15k+</p>
              <p className="text-xs text-zinc-500 tracking-widest uppercase font-mono mt-1">Cars Perfected</p>
            </div>
            <div className="p-4 text-center border-r border-zinc-900 lg:last:border-0">
              <p className="text-4xl font-extrabold text-white tracking-tight font-sans">100%</p>
              <p className="text-xs text-zinc-500 tracking-widest uppercase font-mono mt-1">Color Paint Matching</p>
            </div>
            <div className="p-4 text-center border-r border-zinc-900 last:border-0">
              <p className="text-4xl font-extrabold text-red-500 tracking-tight font-sans">&lt;48h</p>
              <p className="text-xs text-zinc-500 tracking-widest uppercase font-mono mt-1">Turnaround diagnostics</p>
            </div>
            <div className="p-4 text-center">
              <p className="text-4xl font-extrabold text-white tracking-tight font-sans">Lifetime</p>
              <p className="text-xs text-zinc-500 tracking-widest uppercase font-mono mt-1">Repair Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LATEST SERVICES SPECIALTIES SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Headline descriptor */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-mono font-bold text-red-500 tracking-widest uppercase">
            CERTIFIED WORKMANSHIP
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-white">
            Specialized Collision & Repair Services
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Our repair center utilizes high-tech computerized platforms combined with old-school, meticulous body-line craftsmanship to cover your three most critical vehicle requirements.
          </p>
        </div>

        {/* 3 Services Cards Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {quickServices.map((service, idx) => {
            const IconComp = service.icon;
            return (
              <div 
                key={service.id}
                className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col group hover:border-zinc-700 transition-all duration-300 relative"
              >
                {/* Visual Image Banner with fallback styling */}
                <div className="h-48 overflow-hidden relative bg-zinc-950">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Floating Action Badge */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-zinc-950/80 border border-zinc-800 text-[10px] font-mono font-extrabold text-red-500 py-1.5 px-3 rounded-full uppercase tracking-wider">
                    {service.tag}
                  </span>
                </div>

                {/* Card Content parameters */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <IconComp className="w-5 h-5 text-red-500" />
                      <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-red-400 transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    
                    <p className="text-xs font-mono font-semibold text-zinc-400 uppercase tracking-wide">
                      {service.short}
                    </p>

                    <p className="text-sm text-zinc-400 leading-relaxed font-sans mt-2">
                      {service.desc}
                    </p>
                  </div>

                  {/* Pricing and view detail trigger links */}
                  <div className="pt-6 border-t border-zinc-900 mt-6 flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-mono">
                      Aesthetic Excellence
                    </span>
                    <button
                      onClick={() => handleServiceClick(service.id)}
                      className="text-red-400 hover:text-red-500 font-bold tracking-wider flex items-center gap-1 group/btn cursor-pointer"
                    >
                      EXPLORE PACKAGE
                      <span className="group-hover/btn:translate-x-1.5 transition-transform duration-100">&rarr;</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* 4. THE TRUSTED CCC WORKFLOW (HOW WE RESTORE PERFECTION) */}
      <section className="bg-zinc-900/30 py-20 border-t border-b border-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-sans font-black tracking-tight text-white">
              Our Structural & Repair Blueprint
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We operate an fully transparent auto care pipeline. No surprise invoices, complete photographic proof, and total digital peace of mind.
            </p>
          </div>

          {/* Stepper Graphic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="bg-zinc-900/60 border border-zinc-800/80 p-6 rounded-xl relative hover:bg-zinc-900 transition-colors">
                <span className="text-4xl font-mono font-black text-red-950 absolute top-4 right-4 group-hover:text-red-900">
                  {step.num}
                </span>
                
                <h4 className="text-lg font-bold text-white tracking-tight mt-6 mb-2">
                  {step.title}
                </h4>
                
                <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                  {step.desc}
                </p>
                
                {i < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px] bg-gradient-to-r from-red-650 to-transparent z-10 pointer-events-none" />
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. METICULOUS ACCREDITATION OR FEATURES SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          
          {/* Accent lighting color */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-mono font-black text-red-500 uppercase tracking-wider">
                SOCIALLY APPROVED TRUSTED GARAGE
              </span>
              <h3 className="text-3xl font-sans font-black text-white tracking-tight">
                Why Select Our Workshop?
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                We repair and collision-restore vehicles of all kinds—EVs, classic sports, and family SUVs—using state-approved, EPA-compliant procedures.
              </p>
              
              <div className="pt-4">
                <button
                  onClick={() => setActiveTab('booking')}
                  className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  Schedule Initial Consultation
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {features.map((feat, i) => {
                const FeatIcon = feat.icon;
                return (
                  <div key={i} className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 flex flex-col space-y-3">
                    <div className="p-2.5 bg-zinc-900 rounded-lg w-fit">
                      <FeatIcon className={`w-5 h-5 ${feat.color}`} />
                    </div>
                    <h5 className="text-sm font-bold text-white tracking-wide">
                      {feat.title}
                    </h5>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
