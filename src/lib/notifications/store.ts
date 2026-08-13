import "server-only";
import type { UserRole } from "@/types";
import type { AppNotification, CreateNotificationInput } from "./types";

const STORE_KEY = Symbol.for("surecure.notification-store");
type NotificationStore = Map<string, AppNotification>;

const seed: Array<Omit<AppNotification, "createdAt"> & { minutesAgo: number }> = [
  { id: "patient-appointment", role: "patient", kind: "appointment", title: "Appointment reminder", message: "Your upcoming consultation is scheduled for tomorrow at 10:30 AM.", href: "/patient/appointments", minutesAgo: 12 },
  { id: "patient-report", role: "patient", kind: "report", title: "Report ready", message: "Your latest diagnostic report is ready to review.", href: "/patient/reports", minutesAgo: 48 },
  { id: "doctor-request", role: "doctor", kind: "appointment", title: "New appointment request", message: "A patient requested an in-person consultation for tomorrow.", href: "/doctor/requests", minutesAgo: 7 },
  { id: "doctor-message", role: "doctor", kind: "message", title: "Patient follow-up", message: "A follow-up note was added to an active patient record.", href: "/doctor/patients", minutesAgo: 36 },
  { id: "vendor-enquiry", role: "vendor", kind: "message", title: "New facility enquiry", message: "A patient has enquired about diagnostic services.", href: "/vendor/enquiries", minutesAgo: 18 },
  { id: "ambulance-sos", role: "ambulance", kind: "emergency", title: "Urgent dispatch request", message: "A new emergency transport request needs review.", href: "/ambulance/requests", minutesAgo: 3 },
  { id: "rep-followup", role: "medical-representative", kind: "appointment", title: "Follow-up due", message: "A scheduled hospital follow-up is due today.", href: "/medical-representative/follow-ups", minutesAgo: 22 },
];

function notifications(): NotificationStore {
  const root = globalThis as typeof globalThis & { [STORE_KEY]?: NotificationStore };
  if (!root[STORE_KEY]) {
    const now = Date.now();
    root[STORE_KEY] = new Map(seed.map(({ minutesAgo, ...item }) => [item.id, { ...item, createdAt: new Date(now - minutesAgo * 60_000).toISOString() }]));
  }
  return root[STORE_KEY];
}

export function listNotifications(role: UserRole) {
  return [...notifications().values()].filter((item) => item.role === role).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createNotification(input: CreateNotificationInput) {
  const record: AppNotification = { ...input, id: `NTF-${crypto.randomUUID()}`, createdAt: new Date().toISOString() };
  notifications().set(record.id, record);
  return record;
}

export function markNotificationRead(id: string, role: UserRole) {
  const current = notifications().get(id);
  if (!current || current.role !== role) return null;
  const record = { ...current, readAt: current.readAt ?? new Date().toISOString() };
  notifications().set(id, record);
  return record;
}

export function markAllNotificationsRead(role: UserRole) {
  const readAt = new Date().toISOString();
  for (const item of listNotifications(role)) notifications().set(item.id, { ...item, readAt: item.readAt ?? readAt });
  return listNotifications(role);
}
