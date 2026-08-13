// Patient domain types for the SureCure patient portal.
// These are designed as API-ready contracts and use strict typing.

export type MedicalRecordType =
  | "blood-test"
  | "radiology"
  | "prescription"
  | "cardiology"
  | "pathology"
  | "diagnostics"
  | "discharge-summary"
  | "immunization"
  | "consultation-note";

export type MedicalRecordStatus =
  | "active"
  | "final"
  | "pending"
  | "archived";

export type MedicalRecordSource =
  | "provider"
  | "facility"
  | "patient-upload"
  | "system";

export interface PatientMedicalRecord {
  id: string;
  patientId: string;
  type: MedicalRecordType;
  title: string;
  providerId?: string;
  facilityId?: string;
  providerName?: string;
  facilityName?: string;
  issuedAt: string;
  status: MedicalRecordStatus;
  summary?: string;
  fileId?: string;
  fileName?: string;
  mimeType?: string;
  source: MedicalRecordSource;
  createdAt: string;
  updatedAt: string;
}

export type PatientAppointmentStatus =
  | "requested"
  | "confirmed"
  | "upcoming"
  | "completed"
  | "cancelled";

export type PatientAppointmentVisitMode =
  | "in-person"
  | "video"
  | "home-visit";

export interface PatientAppointment {
  id: string;
  patientId: string;
  providerId: string;
  providerName: string;
  providerImage?: string;
  specialty: string;
  facilityId?: string;
  facilityName?: string;
  scheduledStart: string;
  scheduledEnd?: string;
  visitMode: PatientAppointmentVisitMode;
  status: PatientAppointmentStatus;
  reason?: string;
  bookingReference?: string;
  meetingLink?: string;
  location?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface CommunicationPreferences {
  smsAppointmentReminders: boolean;
  emailHealthInsights: boolean;
  whatsappNotifications: boolean;
  pushNotifications: boolean;
}

export interface PatientProfile {
  id: string;
  userId: string;
  fullName: string;
  profileImage?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  preferredLanguage?: string;
  preferredConsultationMode?: PatientAppointmentVisitMode;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  locationPermissions?: boolean;
  healthThoughtsPreferences?: string[];
  emergencyContact?: EmergencyContact;
  communicationPreferences: CommunicationPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface PatientPreferences {
  preferredConsultationMode?: PatientAppointmentVisitMode;
  preferredLanguage?: string;
  locationPermissions?: boolean;
  healthThoughtsPreferences?: string[];
}

export type PatientLocationSource =
  | "device"
  | "manual"
  | "onboarding"
  | "profile"
  | "fallback";

export interface PatientLocation {
  latitude: number;
  longitude: number;
  accuracyMeters?: number;
  city?: string;
  district?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  formattedLabel: string;
  source: PatientLocationSource;
  updatedAt: string;
}
