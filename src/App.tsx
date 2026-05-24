import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import DiagnosticsLookup from './components/DiagnosticsLookup';
import BookingForm from './components/BookingForm';
import RepairStatus from './components/RepairStatus';
import Footer from './components/Footer';
import { ActiveTab, BookingRequest, RepairTracker } from './types';

// Seeding default active trackers
const initialTrackers: RepairTracker[] = [
  {
    jobId: 'CCC-9842',
    customerName: 'Sarah Jenkins',
    vehicle: '2023 Tesla Model Y (Midnight Silver)',
    currentStepIndex: 2, // Step 3
    estimatedCompletion: 'Tomorrow @ 3:00 PM',
    steps: [
      { id: 1, label: 'Intake Inspection & Scan', description: 'Full mechanical damage blueprinting and electronic ECU scanning completed.', status: 'completed', timestamp: 'May 23, 10:15 AM' },
      { id: 2, label: 'Structural Panel Alignment', description: 'Frame evaluation and computerized unibody structural squaring completed.', status: 'completed', timestamp: 'May 23, 02:30 PM' },
      { id: 3, label: 'Precision Spray Painting', description: 'Computerized multi-angle PPG color blending and clearcoat backing in pressurized baking oven.', status: 'current', timestamp: 'Active Now' },
      { id: 4, label: 'Showroom Detail Prep', description: 'Multi-stage leather conditioning, wet vaccuming, and paint buffing correction.', status: 'pending' },
      { id: 5, label: 'Final Quality Certification', description: 'Double electronics check and master technicians hand-test signature.', status: 'pending' },
    ],
  },
  {
    jobId: 'CCC-4312',
    customerName: 'Robert Chen',
    vehicle: '2022 Porsche 911 GT3 (Chalk Gray)',
    currentStepIndex: 4, // Step 5
    estimatedCompletion: 'READY FOR PICKUP',
    steps: [
      { id: 1, label: 'Intake Inspection & Scan', description: 'Initial deep paint thickness profiling and decontamination completed.', status: 'completed', timestamp: 'May 22, 09:00 AM' },
      { id: 2, label: 'Paint Correction Polish', description: 'Clay-bar wash and dual-action orbital machine micro-swirl removing completed.', status: 'completed', timestamp: 'May 22, 01:00 PM' },
      { id: 3, label: '9H Ceramic Quartz Coating', description: 'Hand-buffing three hydrophobic ceramic layers to shield future physical paint integrity.', status: 'completed', timestamp: 'May 22, 05:40 PM' },
      { id: 4, label: 'Curing Inspection', description: 'Full inspection of glass layer hardening under professional infrared wave lamp grids.', status: 'completed', timestamp: 'May 23, 09:00 AM' },
      { id: 5, label: 'Showroom Presentation Handover', description: 'Buffed and detailed, keys cleaned. Ready to return to client.', status: 'completed', timestamp: 'Ready for Pickup' },
    ],
  },
  {
    jobId: 'CCC-2089',
    customerName: 'Marcus Miller',
    vehicle: '2021 Ford F-150 Raptor (Obsidian Black)',
    currentStepIndex: 0, // Step 1
    estimatedCompletion: 'In 2 Days',
    steps: [
      { id: 1, label: 'OBD II Sensor Wave Scans', description: 'Interrogating can-bus circuit waveforms and oxygen sensor voltage ranges to identify rough idle.', status: 'current', timestamp: 'Active Now' },
      { id: 2, label: 'Spark Plug & Coil Exchange', description: 'Replacement of carbon-fouled engine spark plug heads and swapping coil pack A to check misfire behavior.', status: 'pending' },
      { id: 3, label: 'Double Check-Out Diagnostics', description: 'Ensuring zero fuel trim imbalances, resetting trouble codes, and road-testing vehicle gauges.', status: 'pending' },
    ],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>('detailing');
  const [activeTrackers, setActiveTrackers] = useState<RepairTracker[]>(initialTrackers);

  // Dynamic booking connector pipeline
  const handleNewBookingCreated = (req: BookingRequest) => {
    // Generate a fresh tracking step timeline for their actual custom booking input
    let chosenServiceName = 'Showroom Detailing Service';
    let prepDescription = 'Meticulous micro-swirl dual-action polish prep.';
    
    if (req.serviceType === 'diagnostics') {
      chosenServiceName = 'Engine ECU Multipoint Diagnostics';
      prepDescription = 'Circuit board wiring test and live-stream wave graph analysis.';
    } else if (req.serviceType === 'painting') {
      chosenServiceName = 'Collision Structural Body Painting';
      prepDescription = 'Multi-angle computerized paint match blend and high-heat clear coat bake.';
    }

    const newTracker: RepairTracker = {
      jobId: req.id,
      customerName: req.customerName,
      vehicle: `${req.vehicleYear} ${req.vehicleMake} ${req.vehicleModel}`,
      currentStepIndex: 0,
      estimatedCompletion: 'In 48 Hours',
      steps: [
        { 
          id: 1, 
          label: 'Client Intake & OBD Scanning', 
          description: `Vehicle registered in active bay queue. Reviewing physical panels and connecting computers for OBD live diagnostics scan.`, 
          status: 'current', 
          timestamp: 'Just Booked' 
        },
        { 
          id: 2, 
          label: `Active Technical Work: ${chosenServiceName}`, 
          description: `Executing premium structural workmanship: ${prepDescription}`, 
          status: 'pending' 
        },
        { 
          id: 3, 
          label: 'Dual Quality Road-Scans & Delivery', 
          description: 'Resetting dashboard trouble codes, physical detailing inspection, and returning keys to client in mint condition.', 
          status: 'pending' 
        },
      ],
    };

    // Push live tracking files in bay queue
    setActiveTrackers([newTracker, ...activeTrackers]);
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Hero 
            setActiveTab={setActiveTab} 
            onSelectService={setSelectedServiceId} 
          />
        );
      case 'services':
        return (
          <Services 
            setActiveTab={setActiveTab}
            selectedServiceId={selectedServiceId}
            setSelectedServiceId={setSelectedServiceId}
          />
        );
      case 'diagnostics':
        return (
          <DiagnosticsLookup 
            setActiveTab={setActiveTab} 
          />
        );
      case 'tracking':
        return (
          <RepairStatus 
            setActiveTab={setActiveTab}
            activeTrackerList={activeTrackers}
          />
        );
      case 'booking':
        return (
          <BookingForm 
            setActiveTab={setActiveTab}
            onNewBookingCreated={handleNewBookingCreated}
          />
        );
      default:
        return (
          <Hero 
            setActiveTab={setActiveTab} 
            onSelectService={setSelectedServiceId} 
          />
        );
    }
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-white font-sans flex flex-col justify-between selection:bg-red-500 selection:text-white">
      <div>
        {/* Navigation Headed element */}
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* Active View Body containing screen slides */}
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {renderActiveScreen()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Static Footer Section elements */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
