export type SOSCareType = "ambulance" | "doctor" | "facility";
export type SOSRequestStatus = "new" | "assigned" | "en-route" | "completed" | "cancelled";

export interface SOSRequestRecord {
  id: string;
  careType: SOSCareType;
  status: SOSRequestStatus;
  priority: "urgent" | "critical";
  patientName: string;
  patientContact: string;
  pickupAddress: string;
  destination?: string;
  medicalNotes?: string;
  providerId?: string;
  providerName?: string;
  coordinates?: { latitude: number; longitude: number };
  assignedVehicle?: string;
  assignedCrewIds?: string[];
  acceptedAt?: string;
  dispatchedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSOSRequestInput {
  careType: SOSCareType;
  patientName: string;
  patientContact: string;
  pickupAddress: string;
  destination?: string;
  medicalNotes?: string;
  providerId?: string;
  providerName?: string;
  coordinates?: { latitude: number; longitude: number };
  critical?: boolean;
}
