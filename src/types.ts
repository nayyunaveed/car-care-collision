export type ActiveTab = 'home' | 'services' | 'diagnostics' | 'tracking' | 'booking';

export interface ServiceDetail {
  id: string;
  name: string;
  shortDesc: string;
  description: string;
  priceRange: string;
  duration: string;
  features: string[];
  specs: { label: string; value: string }[];
}

export interface BookingRequest {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  serviceType: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'completed';
}

export interface DiagnosticCode {
  code: string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  symptoms: string[];
  likelyCause: string;
  recommendation: string;
  estimatedFixCost: string;
}

export interface RepairProgressStep {
  id: number;
  label: string;
  description: string;
  status: 'pending' | 'current' | 'completed';
  timestamp?: string;
}

export interface RepairTracker {
  jobId: string;
  customerName: string;
  vehicle: string;
  currentStepIndex: number;
  estimatedCompletion: string;
  steps: RepairProgressStep[];
}
