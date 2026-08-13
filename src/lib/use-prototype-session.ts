"use client";
import { useEffect, useState } from "react";
import type { PrototypeSession } from "@/types";
import { cacheSession } from "@/lib/prototype-auth";
export function notifyPrototypeSessionChanged() { if (typeof window !== "undefined") window.dispatchEvent(new Event("surecure:session-changed")); }
export function usePrototypeSession() { const [session, setSession] = useState<PrototypeSession | null>(null); useEffect(() => { let active = true; const load = async () => { const response = await fetch("/api/auth/session", { cache: "no-store" }); const next = response.ok ? ((await response.json()) as { session: PrototypeSession }).session : null; cacheSession(next); if (active) setSession(next); }; void load(); const refresh = () => void load(); window.addEventListener("surecure:session-changed", refresh); return () => { active = false; window.removeEventListener("surecure:session-changed", refresh); }; }, []); return session; }
