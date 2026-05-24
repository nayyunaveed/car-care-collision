import React, { useState } from 'react';
import { Search, ShieldAlert, CheckCircle, Flame, Cpu, Settings, Activity, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DiagnosticCode, ActiveTab } from '../types';

interface DiagnosticsProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function DiagnosticsLookup({ setActiveTab }: DiagnosticsProps) {
  const commonCodes: DiagnosticCode[] = [
    {
      code: 'P0300',
      title: 'Random / Multiple Cylinder Misfire Detected',
      severity: 'high',
      symptoms: ['Engine shaking or vibration at stoplights', 'Noticeable loss of horsepower during acceleration', 'Flashing engine light (Critical catalytic hazard)'],
      likelyCause: 'Faulty spark plugs, worn ignition coils, or vacuum leak introducing unmetered trunk air.',
      recommendation: 'Replace carbon-fouled spark plugs, query individual engine cylinder coil packs, and perform diagnostic vacuum smoke test.',
      estimatedFixCost: '$150 - $450',
    },
    {
      code: 'P0171',
      title: 'System Too Lean (Cylinder Bank 1)',
      severity: 'medium',
      symptoms: ['Rough engine idle rotation', 'Decreased fuel economy metrics', 'Hesitation when pressing the gas pedal'],
      likelyCause: 'Unmetered air leaks after the Mass Airflow Sensor (MAF), clogged fuel injectors, or weak fuel pump.',
      recommendation: 'Clean engine Mass Air Flow sensor with chemical contact spray, inspect air intake tubes, and scan active oxygen sensor voltages.',
      estimatedFixCost: '$120 - $350',
    },
    {
      code: 'P0420',
      title: 'Catalyst System Efficiency Below Threshold (Bank 1)',
      severity: 'medium',
      symptoms: ['Sulfur or rotten-egg odor from the back exhaust', 'Reduced engine performance', 'Vehicle fails local state tailpipe emissions query'],
      likelyCause: 'Worn out/degraded catalytic converter inner core, oxygen sensor exhaust leaks, or structural exhaust fracture.',
      recommendation: 'Query upstream & downstream oxygen sensor waveforms. Ensure no raw fuel misfires are leaking downstream before converter replacement.',
      estimatedFixCost: '$650 - $1,800',
    },
    {
      code: 'P0351',
      title: 'Ignition Coil A Primary/Secondary Circuit Malfunction',
      severity: 'high',
      symptoms: ['Constant severe engine misfires', 'Cylinder misfire code (typically P0301) active', 'Raw fuel smell from exhaust system'],
      likelyCause: 'Broken wiring harness pins connecting to coil #1, failed coil copper ignition winding, or physical water damage.',
      recommendation: 'Swap ignition coil #1 to cylinder #2 to test if misfire migrates. Repair harness connectors with heat-shrink tubing.',
      estimatedFixCost: '$180 - $280',
    },
    {
      code: 'P0113',
      title: 'Intake Air Temperature (IAT) Sensor Circuit High Input',
      severity: 'low',
      symptoms: ['Slightly increased idle rev speed', 'Poor cold starting calibration', 'Slightly high fuel usage'],
      likelyCause: 'Failed or disconnected IAT sensor resistor pins (often detached during engine air filter changes).',
      recommendation: 'Inspect air box connection snaps. Measure sensor resistance using diagnostic multimeter; replace sensor unit if reading open circuit.',
      estimatedFixCost: '$80 - $160',
    },
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCode, setActiveCode] = useState<DiagnosticCode | null>(commonCodes[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Search logic
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const matched = commonCodes.find(
      (c) => c.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
             c.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Trigger funny computer OBD scan simulation!
    setIsScanning(true);
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          
          if (matched) {
            setActiveCode(matched);
          } else {
            // Generate standard placeholder answer for random code:
            setActiveCode({
              code: searchQuery.toUpperCase(),
              title: `Powertrain System Trouble Code: ${searchQuery.toUpperCase()}`,
              severity: 'medium',
              symptoms: ['Check Engine Light illumination', 'Reduced engine power mode fallback', 'Unusual sensor values logged'],
              likelyCause: `Engine controller logged voltage outliers surrounding component ${searchQuery.toUpperCase()}.`,
              recommendation: 'Plug live scanning equipment to monitor PID values under engine load, check for ground circuits rust.',
              estimatedFixCost: '$95 - $250 Diagnostic Fee',
            });
          }
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  const handleQuickCodeSelect = (c: DiagnosticCode) => {
    setIsScanning(true);
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setActiveCode(c);
          return 100;
        }
        return prev + 20;
      });
    }, 120);
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner header details */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-red-500 font-mono text-xs font-black tracking-widest uppercase">
            Computer diagnosis simulator
          </p>
          <h1 className="text-3xl sm:text-4xl font-sans font-black tracking-tight">
            OBD II Error Decoder
          </h1>
          <p className="text-zinc-400 text-sm">
            Check Engine light on? Search your dashboard trouble code or click one of our preset engine scans below to analyze symptoms, causes, and estimated rates.
          </p>
        </div>

        {/* Decoder Layout details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left panel: OBD Scanner Form and Select Grid */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
            
            {/* Interactive Search form */}
            <form onSubmit={handleSearchSubmit} className="space-y-3">
              <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                Dashboard OBD Code Search
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. P0300, P0171..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 focus:border-red-500 rounded-xl px-4 py-3 text-sm font-mono font-bold text-white tracking-widest uppercase outline-none transition-all placeholder-zinc-650"
                  maxLength={10}
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1.5 bg-red-600 hover:bg-red-500 px-3.5 py-1.5 rounded-lg text-white text-xs font-mono font-bold transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-zinc-500 font-sans leading-tight">
                Any standard automotive trouble code starting with P, C, B, or U.
              </p>
            </form>

            {/* Quick list select section */}
            <div className="space-y-3">
              <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                Preset Code Scans
              </label>
              
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {commonCodes.map((c) => {
                  const isCur = activeCode?.code === c.code;
                  return (
                    <button
                      key={c.code}
                      onClick={() => handleQuickCodeSelect(c)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex justify-between items-center gap-4 cursor-pointer
                        ${isCur 
                          ? 'bg-red-950/20 border-red-500' 
                          : 'bg-zinc-950/60 border-zinc-850 hover:bg-zinc-950 hover:border-zinc-700'
                        }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-xs font-mono font-black ${isCur ? 'text-red-500' : 'text-zinc-300'}`}>
                            {c.code}
                          </span>
                          <span className={`h-1.5 w-1.5 rounded-full ${c.severity === 'high' ? 'bg-red-500' : c.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                        </div>
                        <p className="text-[10.5px] text-zinc-400 font-sans truncate max-w-[200px] sm:max-w-[260px]">
                          {c.title}
                        </p>
                      </div>

                      <span className="text-[10px] bg-zinc-900 border border-zinc-850 text-zinc-400 px-2 py-0.5 rounded font-mono">
                        SCAN CODE
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Visual scan tool HUD card */}
            <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-xl flex items-center gap-3 relative overflow-hidden">
              <Activity className="w-5 h-5 text-red-500 animate-pulse shrink-0" />
              <div className="text-xs font-mono">
                <p className="text-zinc-500">OBD DEVICE STATUS:</p>
                <p className="font-bold text-white uppercase mt-0.5">READY FOR INTERROGATION</p>
              </div>
            </div>

          </div>

          {/* Right panel: Active trouble code explanation simulator output */}
          <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 relative min-h-[460px] flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              {isScanning ? (
                /* 1. COMPONENT SCANNING SCREEN STATE */
                <motion.div
                  key="scanning-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col justify-center items-center py-20 text-center space-y-5"
                >
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-zinc-800 border-t-red-500 animate-spin" />
                    <Cpu className="w-6 h-6 text-zinc-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div>
                    <h4 className="text-lg font-mono font-bold text-white uppercase tracking-widest leading-none">
                      Interrogating Vehicle ECU
                    </h4>
                    <p className="text-xs text-zinc-500 font-mono mt-1.5">
                      Establishing handshake on can-bus pin 6 & 14... {scanProgress}%
                    </p>
                  </div>
                </motion.div>
              ) : activeCode ? (
                /* 2. SPECIFIC OBD EXPLANATION CARD STATE */
                <motion.div
                  key="results-state"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  
                  {/* Title Info */}
                  <div className="space-y-3 pb-5 border-b border-zinc-850">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-3xl font-mono font-black border border-red-500/20 bg-red-950/40 text-red-500 px-4 py-1.5 rounded-lg select-all">
                        {activeCode.code}
                      </span>
                      
                      <span className={`text-[10px] font-mono font-extrabold uppercase py-1 px-3.5 rounded-full border
                        ${activeCode.severity === 'high' 
                          ? 'bg-red-950/40 border-red-900/60 text-red-400' 
                          : activeCode.severity === 'medium' ? 'bg-yellow-950/40 border-yellow-900/40 text-yellow-400' : 'bg-green-950/40 border-green-900/40 text-green-400'
                        }`}
                      >
                        {activeCode.severity} SEVERITY FAULT
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-white font-sans mt-3">
                      {activeCode.title}
                    </h3>
                  </div>

                  {/* Body Info Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-1">
                    
                    {/* Symptoms Checklist */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-zinc-500" />
                        VEHICLE SYMPTOMS:
                      </h4>
                      <ul className="space-y-2.5">
                        {activeCode.symptoms.map((sym, i) => (
                          <li key={i} className="flex gap-2 text-xs sm:text-sm text-zinc-350 leading-snug font-sans">
                            <span className="text-red-500 font-bold shrink-0">&bull;</span>
                            {sym}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Root causes */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Settings className="w-4 h-4 text-zinc-500 animate-spin" style={{ animationDuration: '8s' }} />
                        LIKELY REPAIR CAUSE:
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-350 leading-relaxed font-sans">
                        {activeCode.likelyCause}
                      </p>

                      <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 pt-3">
                        <CheckCircle className="w-4 h-4 text-zinc-500" />
                        RECOMMENDED FIX:
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-350 leading-relaxed font-sans">
                        {activeCode.recommendation}
                      </p>
                    </div>

                  </div>

                  {/* Price & call action alignment */}
                  <div className="mt-8 pt-6 border-t border-zinc-850 flex flex-col sm:flex-row justify-between items-center bg-zinc-950/80 border border-zinc-850 p-5 rounded-xl gap-4">
                    <div>
                      <p className="text-[9px] font-mono text-zinc-500 tracking-wider uppercase mb-1">Standard Calibration Rate</p>
                      <p className="text-2xl font-black font-mono text-white tracking-tight">{activeCode.estimatedFixCost}</p>
                    </div>
                    
                    <button
                      id="book-dtc-fix-btn"
                      onClick={() => setActiveTab('booking')}
                      className="w-full sm:w-auto px-5 py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-lg transition-colors text-center cursor-pointer"
                    >
                      Schedule DTC Inspection
                    </button>
                  </div>

                </motion.div>
              ) : (
                /* 3. BLANK STATE FALLBACK */
                <div className="flex-1 flex flex-col justify-center items-center py-20 text-center">
                  <Search className="w-12 h-12 text-zinc-650 mb-3" />
                  <p className="text-sm text-zinc-500">Search a trouble code on the left device to begin decoder simulation.</p>
                </div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </div>
  );
}
