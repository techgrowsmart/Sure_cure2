"use client";
import { useEffect, useState } from "react";
export function useMedicalRepItems<T>(kind: "CONTACT" | "PRODUCT") { const [items, setItems] = useState<T[]>([]); useEffect(() => { fetch(`/api/medical-representative/operations?kind=${kind}`, { cache: "no-store" }).then(response => response.ok ? response.json() : Promise.reject()).then(payload => setItems(payload.items ?? [])).catch(() => setItems([])); }, [kind]); return items; }
