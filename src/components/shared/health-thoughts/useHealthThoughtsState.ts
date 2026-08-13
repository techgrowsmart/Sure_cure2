"use client";

import { useCallback, useEffect, useState } from "react";

type ThoughtState = { liked: string[]; saved: string[]; followedAuthors: string[] };
const STORAGE_KEY = "surecure_health_thoughts_state";
const EVENT = "surecure:health-thoughts-change";
const empty: ThoughtState = { liked: [], saved: [], followedAuthors: [] };

function readState(): ThoughtState {
  if (typeof window === "undefined") return empty;
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return {
      liked: Array.isArray(value.liked) ? value.liked : [],
      saved: Array.isArray(value.saved) ? value.saved : [],
      followedAuthors: Array.isArray(value.followedAuthors) ? value.followedAuthors : [],
    };
  } catch { return empty; }
}

export function useHealthThoughtsState() {
  const [state, setState] = useState<ThoughtState>(empty);
  useEffect(() => { const sync = () => setState(readState()); queueMicrotask(sync); window.addEventListener(EVENT, sync); window.addEventListener("storage", sync); return () => { window.removeEventListener(EVENT, sync); window.removeEventListener("storage", sync); }; }, []);
  const toggle = useCallback((key: keyof ThoughtState, id: string) => { const current = readState(); const values = new Set(current[key]); if (values.has(id)) values.delete(id); else values.add(id); const next = { ...current, [key]: [...values] }; localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); window.dispatchEvent(new Event(EVENT)); }, []);
  return { state, toggleLiked: (id: string) => toggle("liked", id), toggleSaved: (id: string) => toggle("saved", id), toggleFollowed: (id: string) => toggle("followedAuthors", id) };
}
