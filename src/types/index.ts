// User Roles
export type { WhatsAppContact } from "./contact";
import type { WhatsAppContact } from "./contact";
export type UserRole =
  | "patient"
  | "doctor"
  | "vendor"
  | "ambulance"
  | "medical-representative";

// Prototype Session
export interface PrototypeSession {
  authenticated: boolean;
  role: UserRole;
  name: string;
  email?: string;
  image?: string;
}

// Provider Types
export interface Provider {
  id: string;
  name: string;
  specialty: string; // canonical specialization id or legacy label
  specializationId?: string;
  medicalSystemId?: string;
  secondarySpecializationIds?: string[];
  rating: number;
  reviewCount: number;
  image?: string;
  location?: string;
  distance?: string;
  availability?: string;
  verified?: boolean;
  latitude?: number;
  longitude?: number;
  whatsappContact?: WhatsAppContact;
}

// Hospital/Facility Types
export interface Hospital {
  id: string;
  name: string;
  type: "hospital" | "clinic" | "laboratory" | "diagnostic-center" | "pharmacy" | "blood-bank";
  hospitalTypeId?: string;
  ownershipId?: string;
  capacityId?: string;
  careLevelId?: string;
  facilityTypeId?: string;
  diagnosticTypeId?: string;
  labSpecializationId?: string;
  location: string;
  distance?: string;
  rating: number;
  reviewCount: number;
  emergencyAvailable?: boolean;
  open24Hours?: boolean;
  specialties: string[]; // legacy / display labels or canonical department ids
  departmentIds?: string[];
  image?: string;
  verified?: boolean;
  whatsappContact?: WhatsAppContact;
}

// Appointment Types
export type AppointmentStatus =
  | "requested"
  | "confirmed"
  | "upcoming"
  | "completed"
  | "cancelled";

export type VisitType = "in-person" | "video-consultation" | "home-visit";

export interface Appointment {
  id: string;
  providerId: string;
  providerName: string;
  specialty: string;
  facility: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  visitType: VisitType;
  notes?: string;
}

// Medical Report Types
export type ReportCategory =
  | "blood-test"
  | "radiology"
  | "prescription"
  | "consultation"
  | "cardiology"
  | "pathology"
  | "diagnostics";

export interface MedicalReport {
  id: string;
  title: string;
  provider: string;
  category: ReportCategory;
  date: string;
  status: "ready" | "pending";
  viewUrl?: string;
}

// Health Thought Types
export type HealthThoughtCategory =
  | "wellness"
  | "nutrition"
  | "mental-health"
  | "cardiology"
  | "mobility"
  | "preventive-care";

export interface HealthThought {
  id: string;
  author: string;
  authorType: string;
  category: HealthThoughtCategory;
  title: string;
  excerpt: string;
  image?: string;
  likes: number;
  comments: number;
  readTime: string;
  timestamp: string;
  verified: boolean;
}

// Healthcare Categories
export interface HealthcareCategory {
  id: string;
  name: string;
  icon: string;
  count?: number;
}

// Location Types
export interface Location {
  id: string;
  name: string;
  address: string;
  latitude?: number;
  longitude?: number;
}

// Saved Provider
export interface SavedProvider {
  providerId: string;
  savedAt: string;
}

// Doctor-specific Types
export interface DoctorAppointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  date: string;
  time: string;
  reason: string;
  visitType: "in-person" | "video-consultation" | "home-visit";
  status: "confirmed" | "pending" | "completed" | "cancelled";
  notes?: string;
}

export interface DoctorPatient {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  lastVisit: string;
  nextAppointment?: string;
  activeConditions: string[];
  mainConcern: string;
  lastReport?: string;
}

export interface DoctorReport {
  id: string;
  patientId: string;
  patientName: string;
  title: string;
  type: "blood-test" | "ecg" | "radiology" | "pathology" | "prescription" | "consultation";
  date: string;
  status: "pending-review" | "reviewed";
  notes?: string;
}

export interface AppointmentRequest {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  requestedDate: string;
  requestedTime: string;
  reason: string;
  visitType: "in-person" | "video-consultation" | "home-visit";
  status: "pending" | "accepted" | "declined" | "reschedule-requested";
  patientNote?: string;
}

export interface DoctorThought {
  id: string;
  title: string;
  category: "cardiology" | "preventive-care" | "nutrition" | "lifestyle" | "wellness" | "patient-education";
  content: string;
  publishedAt: string;
  status: "published" | "draft";
  likes: number;
  comments: number;
  views: number;
}

// Vendor-specific Types
export interface VendorEnquiry {
  id: string;
  name: string;
  service: string;
  message: string;
  date: string;
  time: string;
  status: "new" | "in-progress" | "responded" | "closed";
  contactPreference: "email" | "phone" | "in-person";
}

export interface VendorDepartment {
  id: string;
  name: string;
  head: string;
  doctorCount: number;
  operatingHours: string;
  status: "active" | "inactive";
}

export interface VendorTeamMember {
  id: string;
  name: string;
  role: "doctor" | "nurse" | "technician" | "administrator";
  department: string;
  availability: "available" | "on-duty" | "unavailable";
  shift: string;
}

export interface VendorService {
  id: string;
  name: string;
  category: string;
  price: number;
  availability: "available" | "unavailable";
  turnaroundTime: string;
  status: "active" | "inactive";
}

export interface VendorReview {
  id: string;
  reviewer: string;
  rating: number;
  excerpt: string;
  date: string;
  status: "published" | "hidden";
  response?: string;
}

// Ambulance-specific Types
export interface AmbulanceRequest {
  id: string;
  patientName: string;
  pickup: string;
  destination: string;
  distance: string;
  priority: "critical" | "urgent" | "routine";
  status: "new" | "assigned" | "en-route" | "completed" | "cancelled";
  requestTime: string;
  assignedVehicle?: string;
  medicalNotes?: string;
}

export interface AmbulanceVehicle {
  id: string;
  vehicleId: string;
  type: "als" | "bls" | "icu" | "patient-transport" | "neonatal";
  driver: string;
  crew: string;
  location: string;
  availability: "available" | "on-trip" | "maintenance";
  currentAssignment?: string;
}

export interface AmbulanceCrewMember {
  id: string;
  name: string;
  role: "driver" | "paramedic" | "emt";
  assignedVehicle: string;
  shift: string;
  status: "on-duty" | "available" | "on-trip" | "off-duty";
  phone: string;
}

// Medical Representative-specific Types
export interface MedicalRepContact {
  id: string;
  name: string;
  type: "doctor" | "hospital" | "clinic" | "pharmacy" | "diagnostic-center";
  specialty?: string;
  organization: string;
  location: string;
  lastVisit: string;
  nextFollowUp?: string;
}

export interface MedicalRepProduct {
  id: string;
  name: string;
  category: string;
  keyUse: string;
  targetSpecialties: string[];
  discussionCount: number;
}

export interface MedicalRepVisit {
  id: string;
  professional: string;
  organization: string;
  date: string;
  time: string;
  purpose: string;
  productsDiscussed: string[];
  notes?: string;
  status: "scheduled" | "confirmed" | "completed" | "cancelled";
}

export interface MedicalRepFollowUp {
  id: string;
  contact: string;
  organization: string;
  reason: string;
  dueDate: string;
  relatedProduct?: string;
  notes?: string;
  status: "due-today" | "upcoming" | "overdue" | "completed";
}

export * from "./discovery";
