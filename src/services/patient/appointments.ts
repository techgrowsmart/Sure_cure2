import type { PatientAppointment, PatientAppointmentVisitMode } from "@/types/patient";
const endpoint = "/api/appointments";
async function request<T>(url: string, init?: RequestInit): Promise<T> { const response = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...init?.headers }, cache: "no-store" }); if (!response.ok) throw new Error((await response.json().catch(() => ({ error: "Request failed" }))).error); return response.json() as Promise<T>; }
export async function getPatientAppointments() { return (await request<{ appointments: PatientAppointment[] }>(endpoint)).appointments; }
export async function getPatientAppointment(id: string) { return (await getPatientAppointments()).find((appointment) => appointment.id === id); }
export async function cancelAppointment(id: string, reason?: string) { await request(`${endpoint}/${id}`, { method: "PATCH", body: JSON.stringify({ action: "cancel", reason }) }); return getPatientAppointment(id); }
export async function rescheduleAppointment(id: string, scheduledStart: string) { await request(`${endpoint}/${id}`, { method: "PATCH", body: JSON.stringify({ action: "reschedule", scheduledStart }) }); return getPatientAppointment(id); }
export interface BookAppointmentInput { patientId: string; providerId: string; providerName: string; specialty: string; facilityName?: string; scheduledStart: string; visitMode: PatientAppointmentVisitMode; reason?: string; }
export async function bookAppointment(input: BookAppointmentInput) { return (await request<{ appointment: PatientAppointment }>(endpoint, { method: "POST", body: JSON.stringify({ providerId: input.providerId, scheduledStart: input.scheduledStart, visitMode: input.visitMode, reason: input.reason }) })).appointment; }
