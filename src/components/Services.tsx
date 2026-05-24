import React, { useState } from 'react';
import { Sparkles, Cpu, Flame, Check, HelpCircle, Calculator, Shield, Coins, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab, ServiceDetail } from '../types';

interface ServicesProps {
  setActiveTab: (tab: ActiveTab) => void;
  selectedServiceId: string | null;
  setSelectedServiceId: (id: string | null) => void;
}

export default function Services({ setActiveTab, selectedServiceId, setSelectedServiceId }: ServicesProps) {
  // 1. SERVICES METADATA
  const servicesList: ServiceDetail[] = [
    {
      id: 'detailing',
      name: 'Showroom Detailing',
      shortDesc: 'Aesthetic Deep Reconditioning & Protectants',
      description: 'Our aesthetic detailing suite goes beyond a simple clean. We execute deep multi-stage foam baths, extensive clay-bar decontamination, high-precision dual-action orbital machine polishing to correct micro-swirls, fine hand-buffing of precious trim elements, and optional multi-year ceramic hard-coats to safeguard physical longevity.',
      priceRange: '$150 - $1,200',
      duration: '4 - 12 Hours',
      features: [
        'Clay bar & iron fallout chemical decontamination',
        'Dual-action machine polishing paint correction',
        'Deep leather moisturizing, fabric shampooing & hot extraction',
        'Steam sanitization of high-contact touchpoints',
        'Trim, wheel barrel & engine bay detailing',
        'Optional ceramic quartz layer overlay (multi-year warranty)',
      ],
      specs: [
        { label: 'Correction level', value: 'Up to 95% swirl removal' },
        { label: 'Leather treatment', value: 'pH balanced non-greasy silk finish' },
        { label: 'Ceramic option', value: '9H Glass Coating standard' },
      ],
    },
    {
      id: 'diagnostics',
      name: 'Engine Diagnostics',
      shortDesc: 'High-Tech System Scanning & Telemetry Analysis',
      description: 'Modern cars are supercomputers on wheels. When warning lights glow or your car experiences mechanical misses, our certified system programmers plug premium diagnostic scan tools to query diagnostic trouble codes (DTCs). We perform real-time wave graph inspection, electrical wiring circuit analysis, fuel trim queries, and comprehensive emission system debugging.',
      priceRange: '$95 - $250 / scan',
      duration: '1 - 2 Hours',
      features: [
        'Full vehicle electronic module query (PCM, TCM, ABS, SRS)',
        'Check Engine, Airbag, and ABS sensor troubleshooting',
        'Live wave graph stream analysis on scope',
        'Fuel pressure, intake flow, & ignition system inspection',
        'Detailed electronic diagnostic inspection report',
        'Full software updates and module resets as required',
      ],
      specs: [
        { label: 'Query platform', value: 'Autel Elite & Snap-on Zeus' },
        { label: 'System warranty', value: '12 Months calibration' },
        { label: 'ADAS compliance', value: 'Radar & camera alignment ready' },
      ],
    },
    {
      id: 'painting',
      name: 'Precision Body Painting',
      shortDesc: 'Flawless Computerized Spray Application & Clearcoats',
      description: 'Whether returning deep structural integrity after an accident or delivering custom styling, our computerized photo-spectrometric readers evaluate multi-angle metallic pigments to guarantee a 100% color-match blend. Painting is executed in high-efficiency, pressurized downdraft booths to keep the coat sterile and bake-hardened to a durable, brilliant shine.',
      priceRange: '$450 - $4,500+',
      duration: '2 - 7 Days',
      features: [
        'Electronic multi-angle spectrophotometer paint color matching',
        'State Of San-Luis dust-free pressurized baking booth',
        'High-solids premium UV protective clearcoats',
        'Panel dent profiling and filler block-sanding',
        'OEM-certified PPG Envirorush waterborne paints',
        'Lifetime panel paint peel-off & bubbling guarantee',
      ],
      specs: [
        { label: 'Paint product', value: 'PPG Line, solvent waterborne blend' },
        { label: 'Equipment', value: 'SATA Sprayguns & computerized scales' },
        { label: 'Oven bake time', value: '30 mins at 140°F curing cycle' },
      ],
    },
  ];

  const currentService = servicesList.find((s) => s.id === (selectedServiceId || 'detailing')) || servicesList[0];

  // 2. DYNAMIC ESTIMATOR STATE
  const [vehicleSize, setVehicleSize] = useState<'sedan' | 'suv' | 'truck'>('sedan');
  const [detailingLevel, setDetailingLevel] = useState<'bronze' | 'silver' | 'gold' | 'ceramic'>('silver');
  const [diagnosticsOption, setDiagnosticsOption] = useState<'basic' | 'comprehensive' | 'module_reset'>('comprehensive');
  const [paintingPanels, setPaintingPanels] = useState<string[]>(['bumper']);
  const [damageSeverity, setDamageSeverity] = useState<'scratch' | 'crease' | 'dent_repair'>('crease');

  const panelsAvailable = [
    { id: 'bumper', label: 'Front/Rear Bumper', basePrice: 450 },
    { id: 'hood', label: 'Engine Hood Pin', basePrice: 650 },
    { id: 'fender', label: 'Quarter Panel / Fender', basePrice: 380 },
    { id: 'door', label: 'Car Side Door', basePrice: 500 },
    { id: 'roof', label: 'Roof Panel', basePrice: 850 },
  ];

  const handlePanelToggle = (panelId: string) => {
    if (paintingPanels.includes(panelId)) {
      if (paintingPanels.length > 1) { // keep at least one
        setPaintingPanels(paintingPanels.filter((p) => p !== panelId));
      }
    } else {
      setPaintingPanels([...paintingPanels, panelId]);
    }
  };

  // 3. PRICING CALCULATORS
  const calculateEstimate = () => {
    let price = 0;
    const sizeMultiplier = vehicleSize === 'sedan' ? 1.0 : vehicleSize === 'suv' ? 1.25 : 1.4;

    if (currentService.id === 'detailing') {
      const baseDetail = 
        detailingLevel === 'bronze' ? 120 :
        detailingLevel === 'silver' ? 220 :
        detailingLevel === 'gold' ? 380 : 850;
      price = baseDetail * sizeMultiplier;
    } else if (currentService.id === 'diagnostics') {
      price = 
        diagnosticsOption === 'basic' ? 95 :
        diagnosticsOption === 'comprehensive' ? 180 : 250;
    } else if (currentService.id === 'painting') {
      let basePanelsSum = paintingPanels.reduce((sum, pId) => {
        const found = panelsAvailable.find((p) => p.id === pId);
        return sum + (found ? found.basePrice : 0);
      }, 0);

      const severityMultiplier = 
        damageSeverity === 'scratch' ? 0.8 :
        damageSeverity === 'crease' ? 1.1 : 1.5;

      price = basePanelsSum * severityMultiplier * sizeMultiplier;
    }

    return Math.round(price);
  };

  const finalCostEst = calculateEstimate();

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner header info */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-red-500 font-mono text-xs font-black tracking-widest uppercase">
            Service catalog
          </p>
          <h1 className="text-3xl sm:text-4xl font-sans font-black tracking-tight">
            Our Care Capabilities
          </h1>
          <p className="text-zinc-400 text-sm">
            Select a service tab to review structural specifications, features, and run our real-time price estimating tool.
          </p>
        </div>

        {/* Dynamic Service selection Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-10">
          {servicesList.map((service) => {
            const isSel = currentService.id === service.id;
            const Icon = 
              service.id === 'detailing' ? Sparkles : 
              service.id === 'diagnostics' ? Cpu : Flame;
            
            return (
              <button
                key={service.id}
                id={`tab-${service.id}`}
                onClick={() => setSelectedServiceId(service.id)}
                className={`flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-bold tracking-wide transition-all border
                  ${isSel 
                    ? 'bg-zinc-900 border-red-500 text-red-500 shadow-[0_4px_16px_rgba(239,68,68,0.2)]' 
                    : 'bg-zinc-900/40 border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900/80 hover:border-zinc-700'
                  }`}
              >
                <Icon className={`w-5 h-5 ${isSel ? 'text-red-500' : 'text-zinc-400'}`} />
                <span className="text-sm">{service.name}</span>
              </button>
            );
          })}
        </div>

        {/* Tab contents Grid details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Complete Specifications & features details */}
          <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
            
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-red-500 bg-red-950/40 px-3 py-1 rounded-full uppercase border border-red-900/30">
                {currentService.duration} Average Wait
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-3">
                {currentService.name}
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-semibold uppercase tracking-wider font-mono">
                {currentService.shortDesc}
              </p>
            </div>

            <p className="text-zinc-350 text-sm leading-relaxed sm:text-base font-sans">
              {currentService.description}
            </p>

            {/* Quick specifications grid check */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-zinc-850 py-5">
              {currentService.specs.map((spec, sIdx) => (
                <div key={sIdx} className="bg-zinc-950 p-4 rounded-lg border border-zinc-850">
                  <p className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-white mt-1">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Structured inclusion checks */}
            <div className="space-y-3.5">
              <h4 className="text-sm font-mono tracking-wider text-zinc-300 font-black">
                WHAT IS INCLUDED IN THIS PACKAGE:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentService.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5">
                    <div className="bg-red-950 p-0.5 rounded text-red-400 mt-0.5 border border-red-900/30">
                      <Check className="w-3.5 h-3.5 font-bold" />
                    </div>
                    <span className="text-xs sm:text-sm text-zinc-400 font-sans leading-snug">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Final CTA link */}
            <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-xl flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-400" />
                <span className="text-zinc-400">CCC Standard 24-Month Fault Guarantee</span>
              </div>
              <button
                _id="appointment-redirect-btn"
                onClick={() => setActiveTab('booking')}
                className="text-red-500 font-bold hover:underline"
              >
                Inquire &rarr;
              </button>
            </div>

          </div>

          {/* RIGHT: High-Interactive Repair Cost Calculator HUD */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative">
            
            {/* Calculator Header banner */}
            <div className="flex items-center gap-2 mb-6 border-b border-zinc-850 pb-4">
              <Calculator className="w-5 h-5 text-red-500" />
              <div>
                <h3 className="text-lg font-bold text-white leading-none">Estimate Generator</h3>
                <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase">Dynamic price estimator</p>
              </div>
            </div>

            {/* Input steps for dynamic calculator */}
            <div className="space-y-6">
              
              {/* Step 1: Vehicle Size configuration (applies to most details) */}
              {currentService.id !== 'diagnostics' && (
                <div className="space-y-2.5">
                  <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                    Step 1: Vehicle Category
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'sedan', label: 'Sedan / Hatch', desc: '1.0x Base' },
                      { id: 'suv', label: 'SUV / Crossover', desc: '1.25x Base' },
                      { id: 'truck', label: 'Pickup / Van', desc: '1.4x Base' },
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setVehicleSize(type.id as any)}
                        className={`p-3.5 rounded-lg border text-center transition-all cursor-pointer
                          ${vehicleSize === type.id 
                            ? 'bg-red-950/20 border-red-500 text-red-500' 
                            : 'bg-zinc-950 border-zinc-850 hover:border-zinc-700 text-zinc-300'
                          }`}
                      >
                        <p className="text-xs font-bold leading-tight">{type.label}</p>
                        <p className="text-[9px] font-mono text-zinc-500 mt-1">{type.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Service Level options based on active tab */}
              {currentService.id === 'detailing' && (
                <div className="space-y-2.5">
                  <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                    Step 2: Custom Detailing Packages
                    <HelpCircle className="w-3.5 h-3.5 text-zinc-500 invisible sm:visible" />
                  </label>
                  <div className="space-y-2">
                    {[
                      { id: 'bronze', title: 'Bronze: Wash & Protection', price: '$120 Base', desc: 'Foam bath, interior vac, high spray sealant.' },
                      { id: 'silver', title: 'Silver: Full Rejuvenation', price: '$220 Base', desc: 'Iron de-con, machine wax gloss, seat extraction.' },
                      { id: 'gold', title: 'Gold: 1-Step Paint Correction', price: '$380 Base', desc: 'Swirl elimination, leather moisturizer premium wash.' },
                      { id: 'ceramic', title: 'Platinum: 9H Hard Ceramic Coating', price: '$850 Base', desc: 'Dual step corrective polishing, full glass sealant paint protection.' },
                    ].map((pack) => (
                      <button
                        key={pack.id}
                        onClick={() => setDetailingLevel(pack.id as any)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex justify-between items-start gap-3 cursor-pointer
                          ${detailingLevel === pack.id 
                            ? 'bg-red-950/15 border-red-500' 
                            : 'bg-zinc-950 border-zinc-850 hover:bg-zinc-950/80 hover:border-zinc-700'
                          }`}
                      >
                        <div className="space-y-1 max-w-[70%]">
                          <p className={`text-xs font-bold ${detailingLevel === pack.id ? 'text-red-500' : 'text-white'}`}>
                            {pack.title}
                          </p>
                          <p className="text-[10px] text-zinc-400 font-sans leading-tight">
                            {pack.desc}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-bold bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-zinc-300">
                          {pack.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentService.id === 'diagnostics' && (
                <div className="space-y-2.5">
                  <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                    Step 1: Diagnostics Mode
                  </label>
                  <div className="space-y-2">
                    {[
                      { id: 'basic', title: 'Standard OBD II Code Reading', price: '$95 Base', desc: 'Query DTC error codes, reset CEL lights, simple scan log.' },
                      { id: 'comprehensive', title: 'Comprehensive Live Wave Analysis', price: '$180 Base', desc: 'Electronic pinout testing, ignition check, wave mapping.' },
                      { id: 'module_reset', title: 'Advanced SRS/ABS Module Recalibration', price: '$250 Base', desc: 'Software updates, sensor alignments, deep ECU updates.' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setDiagnosticsOption(opt.id as any)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex justify-between items-start gap-3 cursor-pointer
                          ${diagnosticsOption === opt.id 
                            ? 'bg-red-950/15 border-red-500' 
                            : 'bg-zinc-950 border-zinc-850 hover:border-zinc-750'
                          }`}
                      >
                        <div className="space-y-1">
                          <p className={`text-xs font-bold ${diagnosticsOption === opt.id ? 'text-red-500' : 'text-white'}`}>
                            {opt.title}
                          </p>
                          <p className="text-[10px] text-zinc-400 leading-tight">
                            {opt.desc}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-bold bg-zinc-900 px-2 py-0.5 border border-zinc-800 rounded">
                          {opt.price}
                        </span>
                      </button>
                    ))}
                  </div>
                  
                  {/* Floating helpful prompt redirection */}
                  <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-xl space-y-2 text-xs">
                    <p className="font-sans font-semibold text-zinc-300 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      Do you have an active trouble code?
                    </p>
                    <p className="text-zinc-550 leading-relaxed font-sans text-[11px]">
                      Our website provides an active, simulated real-time OBD code scanner lookup! Run sensor diagnostics right away.
                    </p>
                    <button
                      onClick={() => setActiveTab('diagnostics')}
                      className="text-red-400 font-extrabold flex items-center gap-1 text-[10px] font-mono mt-1"
                    >
                      OPEN SIMULATOR DEVICE &rarr;
                    </button>
                  </div>
                </div>
              )}

              {currentService.id === 'painting' && (
                <>
                  {/* Step 2: Panel choosing panel selection (checkbox multiple) */}
                  <div className="space-y-2.5">
                    <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      Step 2: Choose Damaged Panels
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {panelsAvailable.map((panel) => {
                        const isChecked = paintingPanels.includes(panel.id);
                        return (
                          <button
                            key={panel.id}
                            onClick={() => handlePanelToggle(panel.id)}
                            className={`p-3.5 rounded-lg border text-left transition-all relative flex flex-col justify-between cursor-pointer
                              ${isChecked 
                                ? 'bg-red-950/20 border-red-500 text-white' 
                                : 'bg-zinc-950 border-zinc-850 text-zinc-300'
                              }`}
                          >
                            <span className="text-xs font-bold leading-tight">{panel.label}</span>
                            <span className="text-[10px] text-zinc-500 font-mono mt-2">${panel.basePrice} base</span>
                            {isChecked && (
                              <span className="absolute top-2 right-2 bg-red-600 rounded-full p-0.5 text-white text-[9px] font-extrabold">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Damage depth/severity */}
                  <div className="space-y-2.5">
                    <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      Step 3: Damage Depth
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'scratch', label: 'Scratch / Polish', desc: '0.8x base' },
                        { id: 'crease', label: 'Crease & Paint Scrapes', desc: '1.1x base' },
                        { id: 'dent_repair', label: 'Severe Dent / Collision Frame-out', desc: '1.5x base' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setDamageSeverity(item.id as any)}
                          className={`p-3.5 rounded-lg border text-center transition-all cursor-pointer
                            ${damageSeverity === item.id 
                              ? 'bg-red-950/20 border-red-500 text-red-500' 
                              : 'bg-zinc-950 border-zinc-850 hover:border-zinc-700 text-zinc-300'
                            }`}
                        >
                          <p className="text-xs font-bold leading-tight">{item.label}</p>
                          <p className="text-[9px] font-mono text-zinc-500 mt-1">{item.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* 4. TOTAL COST RESULTS BLOCK */}
            <div className="mt-8 pt-6 border-t border-zinc-850 bg-zinc-950 rounded-xl p-5 border border-zinc-850">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mb-1">Estimated ballpark price</p>
                  <p className="text-4xl font-extrabold font-mono text-red-500 tracking-tight">
                    ${finalCostEst.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('booking')}
                  className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold py-3.5 px-6 rounded-lg transition-colors cursor-pointer"
                >
                  Book Instant Estimate
                </button>
              </div>

              <div className="mt-4 flex items-start gap-1.5 text-[10px] text-zinc-500 font-sans leading-relaxed">
                <Coins className="w-3.5 h-3.5 shrink-0 text-yellow-500/80 mt-0.5" />
                <span>
                  Estimator calculations assume default OEM replacement criteria. Real estimates depend on physical paint code thickness, metal frame diagnostics, and direct structural analysis scans.
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
