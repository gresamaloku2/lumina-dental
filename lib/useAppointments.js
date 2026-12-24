"use client";
import { useCallback, useEffect, useState } from "react";

export async function api(url, method = "GET", body) {
  const r = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || "Gabim. Provo përsëri."), { status: r.status });
  return j;
}

export const STATUS = {
  pending: "Në pritje",
  approved: "I aprovuar",
  completed: "I përfunduar",
  rejected: "I refuzuar",
  cancelled: "I anuluar",
};

export function useAppointments() {
  const [data, setData] = useState({ items: [], busy: [], clients: [], hours: [] });
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);
  const load = useCallback(() => api("/api/appointments").then(setData).catch(setError).finally(() => setReady(true)), []);
  useEffect(() => { load(); }, [load]);
  return {
    ...data, ready, error, reload: load,
    add: async (a) => { const { item } = await api("/api/appointments", "POST", a); await load(); return item; },
    setStatus: async (no, status) => { await api("/api/appointments", "PATCH", { no, status }); await load(); },
  };
}
