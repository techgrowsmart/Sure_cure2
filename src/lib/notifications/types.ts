import type { UserRole } from "@/types";

export type NotificationKind = "appointment" | "report" | "emergency" | "message" | "system";

export interface AppNotification {
  id: string;
  role: UserRole;
  kind: NotificationKind;
  title: string;
  message: string;
  href?: string;
  createdAt: string;
  readAt?: string;
}

export interface CreateNotificationInput {
  role: UserRole;
  kind: NotificationKind;
  title: string;
  message: string;
  href?: string;
}
