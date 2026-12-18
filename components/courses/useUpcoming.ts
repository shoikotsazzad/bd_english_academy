"use client";

import { useSyncExternalStore } from "react";

// Today's date as YYYY-MM-DD in the visitor's time zone. On the server (static build) every batch is shown;
// in the browser, batches that have already started are removed.
const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const subscribe = () => () => {};

export function useToday(): string | null {
  return useSyncExternalStore(subscribe, todayISO, () => null);
}

export function useUpcoming<T extends { startDate: string }>(batches: T[]): T[] {
  const today = useToday();
  return today ? batches.filter((b) => b.startDate >= today) : batches;
}
