"use client";
import type { UserRole } from "@/types";
import { usePrototypeSession } from "@/lib/use-prototype-session";
export default function WorkspaceSessionBridge({ role: _role }: { role: UserRole }) { usePrototypeSession(); return null; }
