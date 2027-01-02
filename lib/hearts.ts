import { useSyncExternalStore } from "react";

const KEY = "confide-hearted";
const listeners = new Set<() => void>();
let cache: string[] | null = null;

const read = (): string[] => {
  if (cache === null) {
    try {
      cache = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    } catch {
      cache = [];
    }
  }
  return cache ?? [];
};

export const setHearted = (id: string, on: boolean) => {
  const ids = read();
  const next = on ? [...new Set([...ids, id])] : ids.filter((i) => i !== id);
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useHearted = (id: string) =>
  useSyncExternalStore(
    subscribe,
    () => read().includes(id),
    () => false,
  );
