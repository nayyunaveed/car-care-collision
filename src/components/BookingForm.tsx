import React, { useState } from 'react';
import { Calendar, User, Phone, Mail, Car, MessageCircle, CheckCircle2, Copy, BadgeCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ActiveTab, BookingRequest } from '../types';

interface BookingProps {
  setActiveTab: (tab: ActiveTab) => void;
  onNewBookingCreated: (req: BookingRequest) => void;
}

export default function BookingForm({ setActiveTab, onNewBookingCreated }: BookingProps) {
  // 1. STATE INPUTS
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    serviceType: 'detailing',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '',
    preferredDate: '',
    preferredTime: '09:00',
    message: '',
  });

  const [submittedRequest, setSubmittedRequest] = useState<BookingRequest | null>(null);
  const [copied, setCopied] = useState(false);

  // 2. SUBMIT INTAKE CONTROLLER
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Core validation checks
    if (!formData.customerName || !formData.email || !formData.phone || !formData.vehicleMake || !formData.vehicleModel || !formData.preferredDate) {
      alert('Please fill out all required fields marked with *');
      return;
    }

    // Generate random 4-digit code for Job ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newJobId = `CCC-${randomNum}`;

    const newRequest: BookingRequest = {
      id: newJobId,
      customerName: formData.customerName,
      email: formData.email,
      phone: formData.phone,
      serviceType: formData.serviceType,
      vehicleMake: formData.vehicleMake,
      vehicleModel: formData.vehicleModel,
      vehicleYear: formData.vehicleYear || new Date().getFullYear().toString(),
      preferredDate: formData.preferredDate,
      preferredTime: formData.preferredTime,
      message: formData.message,
      status: 'confirmed', // confirmed instantly in the interactive system
    };

    // Callback to parent index to push job tracker data live!
    onNewBookingCreated(newRequest);
    setSubmittedRequest(newRequest);
  };

  const handleCopyJobId = () => {
    if (!submittedRequest) return;
    navigator.clipboard.writeText(submittedRequest.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Quick tab jumper to tracking
  const handleJumpToTracker = () => {
    setActiveTab('tracking');
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Headers header info */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <p className="text-red-500 font-mono text-xs font-black tracking-widest uppercase">
            Repair scheduling pipeline
          </p>
          <h1 className="text-3xl sm:text-4xl font-sans font-black tracking-tight">
            Schedule Appointment
          </h1>
          <p className="text-zinc-400 text-sm">
            Complete vehicle structural logs or schedule priority inspection. Once submitted, inspect the dynamic step-by-step repair tracker.
          </p>
        </div>

        {submittedRequest ? (
          /* SUCCESS INTERACTIVE TICKET RECEIPT DISPLAY SCREEN */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden"
          >
            {/* Visual background check accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl" />
            
            {/* Ticket header details */}
            <div className="flex flex-col items-center text-center space-y-3 border-b border-zinc-850 pb-8">
              <div className="bg-red-950/40 p-3 rounded-full text-red-500 border border-red-900/40">
                <CheckCircle2 className="w-10 h-10 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-red-400 bg-red-950 rounded border border-red-900/30 px-3 py-1 uppercase">
                  APPOINTMENT BOOKED SECURELY
                </span>
                <h3 className="text-2xl font-black text-white font-sans mt-3">
                  Vehicle Intake Confirmed!
                </h3>
                <p className="text-zinc-400 text-sm max-w-md mt-1 font-sans">
                  Hello <strong className="text-white">{submittedRequest.customerName}</strong>, our diagnostics board has confirmed space for your vehicle on our floor.
                </p>
              </div>
            </div>

            {/* Simulated Printed invoice ticket params */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-zinc-950/60 border border-zinc-850 p-6 rounded-xl relative">
              <div className="space-y-4">
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest font-black">Intake Summary</h4>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span className="text-zinc-400">Owner Brand:</span>
                    <span className="text-zinc-200 font-semibold">{submittedRequest.customerName}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span className="text-zinc-400">Vehicle Make:</span>
                    <span className="text-white font-bold uppercase">{submittedRequest.vehicleYear} {submittedRequest.vehicleMake} {submittedRequest.vehicleModel}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span className="text-zinc-400">Chosen Service:</span>
                    <span className="text-red-500 font-bold uppercase tracking-wide">{submittedRequest.serviceType}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span className="text-zinc-400">Preffered Time:</span>
                    <span className="text-zinc-300 font-mono font-bold">{submittedRequest.preferredDate} @ {submittedRequest.preferredTime}</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Job QR code equivalent block (Tracking Code ID setup) */}
              <div className="flex flex-col justify-center items-center text-center p-4 bg-zinc-950 border border-zinc-850 rounded-xl space-y-4">
                <div>
                  <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mb-1">Live Tracking Job Code ID</p>
                  <div className="flex items-center gap-1.5 justify-center">
                    <p className="text-2xl sm:text-3xl font-black font-mono text-white tracking-widest select-all bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-lg">
                      {submittedRequest.id}
                    </p>
                    <button
                      onClick={handleCopyJobId}
                      className="p-2 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      title="Copy Tracking ID"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  {copied && (
                    <p className="text-[10px] text-green-400 font-mono mt-1">Copied to clipboard!</p>
                  )}
                </div>

                <div className="space-y-1.5 text-center">
                  <p className="text-xs text-zinc-400 leading-snug">
                    Use this tracking key to check stage progress (e.g., painting, diagnostics, final checks) as your repair takes place.
                  </p>
                </div>
              </div>
            </div>

            {/* Jump visual actions */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-4">
              <button
                _id="jump-to-status-tracker-btn"
                onClick={handleJumpToTracker}
                className="w-full flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-500 text-white font-black py-4 px-6 rounded-xl transition-transform duration-100 hover:-translate-y-0.5 shadow-lg shadow-red-950 cursor-pointer"
              >
                <BadgeCheck className="w-5 h-5" />
                Inspect Stage Repair Tracker
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setSubmittedRequest(null)}
                className="w-full sm:w-auto px-6 py-4 bg-zinc-950 border border-zinc-850 hover:border-zinc-700 font-bold text-zinc-350 rounded-xl hover:text-white transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>

          </motion.div>
        ) : (
          /* STANDARD FORM VIEW */
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-10 shadow-2xl relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Owners section info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-mono text-zinc-400 font-bold tracking-widest uppercase border-b border-zinc-850 pb-2 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-red-500" />
                    1. Customer Information
                  </h3>
                  
                  <div className="space-y-3.5">
                    <div>
                      <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3 px-4 rounded-lg outline-none text-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3 px-4 rounded-lg outline-none text-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 019-2834"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3 px-4 rounded-lg outline-none text-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Vehicle specifications */}
                <div className="space-y-4">
                  <h3 className="text-sm font-mono text-zinc-400 font-bold tracking-widest uppercase border-b border-zinc-850 pb-2 flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-red-500" />
                    2. Vehicle & Service Details
                  </h3>
                  
                  <div className="space-y-3.5">
                    
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="col-span-2">
                        <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                          Make / Brand *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Toyota, Tesla..."
                          value={formData.vehicleMake}
                          onChange={(e) => setFormData({ ...formData, vehicleMake: e.target.value })}
                          className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3 px-4 rounded-lg outline-none text-white transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                          Model Year *
                        </label>
                        <input
                          type="number"
                          placeholder="2024"
                          min="1980"
                          max="2027"
                          value={formData.vehicleYear}
                          onChange={(e) => setFormData({ ...formData, vehicleYear: e.target.value })}
                          className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3 px-4 rounded-lg outline-none text-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                        Model Version *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Camry, Model 3..."
                        value={formData.vehicleModel}
                        onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3 px-4 rounded-lg outline-none text-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                        Primary Repair Service Required
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3.5 px-4 rounded-lg outline-none text-white transition-colors cursor-pointer"
                      >
                        <option value="detailing">Detailing ($150 - $1,200)</option>
                        <option value="diagnostics">Engine Diagnostics Scan ($95 - $250)</option>
                        <option value="painting">Body Painting ($450 - $4,500+)</option>
                        <option value="general_collision_inspection">General Collision Assessment (Free)</option>
                      </select>
                    </div>

                  </div>
                </div>

              </div>

              {/* Date selection & times */}
              <div className="space-y-4 pt-4 border-t border-zinc-850">
                <h3 className="text-sm font-mono text-zinc-400 font-bold tracking-widest uppercase pb-2 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-red-500" />
                  3. Preferred Schedule
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                      Service Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3 px-4 rounded-lg outline-none text-white transition-colors cursor-pointer font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-zinc-450 uppercase tracking-wider block mb-1.5">
                      Hour Time Window *
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3.5 px-4 rounded-lg outline-none text-white transition-colors cursor-pointer font-mono"
                    >
                      <option value="08:00">08:00 AM - Priority Intake</option>
                      <option value="10:00">10:00 AM - Morning Slot</option>
                      <option value="13:00">01:00 PM - Afternoon Inspection</option>
                      <option value="15:00">03:00 PM - Late Assessment</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Message Details */}
              <div className="space-y-2 pt-4 border-t border-zinc-850">
                <label className="text-xs font-mono text-zinc-450 uppercase tracking-widest flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-zinc-500" />
                  Message / Special Instructions (Optional)
                </label>
                <textarea
                  placeholder="Tell us about warning lights, panels involved, or specific detailing requests..."
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-750 focus:border-red-500 text-sm py-3 px-4 rounded-lg outline-none text-white transition-colors placeholder-zinc-650"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-6 border-t border-zinc-850 flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                  * By submitting, you grant permission to contact you concerning pricing details, photos, and general diagnostic inspections.
                </p>
                <button
                  type="submit"
                  id="intake-submit-btn"
                  className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-black text-sm tracking-wide rounded-xl transition-all shadow-lg transform hover:-translate-y-0.5"
                >
                  Send Booking Request
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
