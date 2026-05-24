import React, { useState } from 'react';
import { Search, BadgeCheck, Clock, Hammer, ShieldCheck, Play, Sparkles, CheckCircle, ChevronRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RepairTracker, ActiveTab } from '../types';

interface TrackingProps {
  setActiveTab: (tab: ActiveTab) => void;
  activeTrackerList: RepairTracker[];
}

export default function RepairStatus({ setActiveTab, activeTrackerList }: TrackingProps) {
  const [searchCode, setSearchCode] = useState('');
  const [activeJob, setActiveJob] = useState<RepairTracker | null>(activeTrackerList[0]);
  const [trackError, setTrackError] = useState('');

  const handleSearchTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;

    const query = searchCode.trim().toUpperCase();
    const found = activeTrackerList.find((j) => j.jobId === query);

    if (found) {
      setActiveJob(found);
      setTrackError('');
    } else {
      setTrackError(`DTC/Tracking ID "${query}" not found in current shop queue. Ensure you use a code like CCC-9842 or submit a booked request.`);
    }
  };

  const handleSelectPreloadedJob = (job: RepairTracker) => {
    setActiveJob(job);
    setSearchCode(job.jobId);
    setTrackError('');
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Headers info */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-red-500 font-mono text-xs font-black tracking-widest uppercase">
            Active shop monitoring portal
          </p>
          <h1 className="text-3xl sm:text-4xl font-sans font-black tracking-tight">
            Repair Status Tracker
          </h1>
          <p className="text-zinc-400 text-sm">
            Check the live step-by-step progress of your vehicle inside our workshop bays. Enter your Job ID below or inspect one of our current active repair files.
          </p>
        </div>

        {/* Tracker Page Grid details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Search input and Preloaded checklist keys */}
          <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
            
            {/* Main Search input */}
            <form onSubmit={handleSearchTrackSubmit} className="space-y-3.5">
              <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                Enter Repair Job ID
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. CCC-9842..."
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-700 focus:border-red-500 rounded-xl px-4 py-3 text-sm font-mono font-bold text-white tracking-widest uppercase outline-none transition-all placeholder-zinc-700 text-center"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1.5 bg-red-600 hover:bg-red-500 p-1.5 rounded-lg text-white transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>

              {trackError && (
                <p className="text-xs text-red-500 font-sans leading-relaxed font-semibold">
                  {trackError}
                </p>
              )}
            </form>

            {/* active listing in bay cards */}
            <div className="space-y-3.5">
              <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest block">
                Active Repair Files in Bays
              </label>

              <div className="space-y-2.5">
                {activeTrackerList.map((job) => {
                  const isAct = activeJob?.jobId === job.jobId;
                  const currentStep = job.steps[job.currentStepIndex];
                  
                  return (
                    <button
                      key={job.jobId}
                      onClick={() => handleSelectPreloadedJob(job)}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center gap-4 cursor-pointer
                        ${isAct 
                          ? 'bg-red-950/20 border-red-500 text-white shadow-[0_4px_12px_rgba(239,68,68,0.15)]' 
                          : 'bg-zinc-950/60 border-zinc-850 hover:bg-zinc-950 hover:border-zinc-700'
                        }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-mono font-bold bg-zinc-900 border px-2 py-0.5 rounded text-zinc-300 ${isAct ? 'border-red-900/60' : 'border-zinc-800'}`}>
                            {job.jobId}
                          </span>
                          <span className="text-[10px] text-zinc-500 font-mono font-semibold truncate max-w-[120px]">
                            {job.vehicle}
                          </span>
                        </div>
                        <p className="text-xs font-sans font-bold text-zinc-350">
                          {currentStep?.label || 'Processing'}
                        </p>
                      </div>

                      <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notice tracker helpful information */}
            <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-xl flex items-start gap-2 text-xs">
              <Info className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <div className="space-y-1 font-sans">
                <p className="font-semibold text-zinc-200">How to register your car?</p>
                <p className="text-zinc-500 leading-snug">
                  Please book an inspection via our online portal. Your unique, live tracking receipt is instantly logged into our active bay registry.
                </p>
                <button
                  onClick={() => setActiveTab('booking')}
                  className="text-red-400 font-extrabold flex items-center gap-1 text-[10px] font-mono mt-1"
                >
                  GO SUBMIT BOOKING &rarr;
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT: Active repair stage sequence list display visualizer */}
          <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-8">
            
            <AnimatePresence mode="wait">
              {activeJob ? (
                <motion.div
                  key={activeJob.jobId}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  
                  {/* Status header summary details */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-zinc-950 border border-zinc-850 p-5 rounded-xl gap-4 relative">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-black border border-red-500/20 bg-red-950 text-red-500 py-1 px-3.5 rounded-md">
                          {activeJob.jobId}
                        </span>
                        <span className="text-xs text-zinc-500 font-mono font-semibold">Active bay file</span>
                      </div>
                      <h4 className="text-xl font-black text-white font-sans uppercase">
                        {activeJob.vehicle}
                      </h4>
                      <p className="text-xs text-zinc-400 font-sans">
                        Client Profile: <strong className="text-zinc-200">{activeJob.customerName}</strong>
                      </p>
                    </div>

                    <div className="border-t sm:border-t-0 sm:border-l border-zinc-850 pt-4 sm:pt-0 sm:pl-6 text-xs font-mono flex flex-col justify-center">
                      <div className="flex items-center gap-1.5 text-zinc-500">
                        <Clock className="w-3.5 h-3.5" />
                        ESTIMATED COMPLETION:
                      </div>
                      <p className="text-lg font-bold text-red-500 tracking-tight mt-1 font-mono">
                        {activeJob.estimatedCompletion}
                      </p>
                    </div>
                  </div>

                  {/* Vertical sequence tracker timeline */}
                  <div className="space-y-4">
                    <h5 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      Physical Repair Pipeline Progress:
                    </h5>

                    <div className="space-y-0 relative pl-4 sm:pl-8 before:absolute before:bottom-6 before:top-6 before:left-6 sm:before:left-10 before:w-[2px] before:bg-zinc-800">
                      {activeJob.steps.map((step, idx) => {
                        const isCompleted = idx < activeJob.currentStepIndex;
                        const isCurrent = idx === activeJob.currentStepIndex;
                        const isPending = idx > activeJob.currentStepIndex;

                        let IconObj = BadgeCheck;
                        if (isCurrent) IconObj = Clock;
                        if (isPending) IconObj = Hammer;

                        return (
                          <div 
                            key={step.id}
                            className={`flex items-start gap-4 sm:gap-6 pb-8 last:pb-0 relative text-left 
                              ${isCurrent ? 'bg-zinc-900/50 p-4 border border-zinc-850 rounded-xl -ml-2 sm:-ml-4' : ''}`}
                          >
                            
                            {/* Visual Bullet Connector Icon */}
                            <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 z-10 border transition-all duration-300
                              ${isCompleted 
                                ? 'bg-green-950 border-green-500 text-green-400' 
                                : isCurrent 
                                  ? 'bg-red-950 border-red-500 text-red-400 ring-4 ring-red-950' 
                                  : 'bg-zinc-950 border-zinc-800 text-zinc-650'
                              }`}
                            >
                              <IconObj className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 font-bold" />
                            </div>

                            {/* Bullet Text content */}
                            <div className="space-y-1.5 flex-1">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                                <h6 className={`text-sm sm:text-base font-bold tracking-wide
                                  ${isCompleted ? 'text-zinc-300 line-through decoration-zinc-800' : isCurrent ? 'text-white' : 'text-zinc-550'}`}
                                >
                                  {step.label}
                                </h6>
                                
                                {step.timestamp && (
                                  <span className="text-[10px] sm:text-xs font-mono text-zinc-500 bg-zinc-950 border border-zinc-850 px-2 py-0.5 rounded">
                                    {step.timestamp}
                                  </span>
                                )}
                              </div>
                              <p className={`text-xs sm:text-sm font-sans leading-relaxed
                                ${isCompleted ? 'text-zinc-500' : isCurrent ? 'text-zinc-300' : 'text-zinc-600'}`}
                              >
                                {step.description}
                              </p>
                            </div>

                          </div>
                        );
                      })}
                    </div>
                  </div>

                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-20">
                  <BadgeCheck className="w-12 h-12 text-zinc-700 mb-2" />
                  <p className="text-sm text-zinc-500">No active job selected. Type/search a tracking ID or click a preset file to display visualizer.</p>
                </div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </div>
  );
}
