"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import type { Reaction } from "../_data/notes";

const HEARTED_KEY = "confide-hearted";

const getHeartedIds = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(HEARTED_KEY) ?? "[]");
  } catch {
    return [];
  }
};

export default function Reactions({
  noteId,
  reactions,
}: {
  noteId: string;
  reactions: Reaction[];
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(getHeartedIds().includes(noteId));
  }, [noteId]);

  const toggle = () => {
    const next = !active;
    setActive(next);
    const ids = getHeartedIds();
    localStorage.setItem(
      HEARTED_KEY,
      JSON.stringify(
        next ? [...new Set([...ids, noteId])] : ids.filter((i) => i !== noteId),
      ),
    );
  };

  const count = reactions.find((r) => r.type === "heart")?.count ?? 0;

  return (
    <button
      type="button"
      onClick={toggle}
      className={`flex items-center gap-1 rounded-full border px-3 py-1 text-sm ${
        active
          ? "border-red-400 bg-red-50 text-red-600"
          : "border-stone-200 text-stone-500 hover:border-stone-400"
      }`}
    >
      <Heart size={14} fill={active ? "currentColor" : "none"} />
      {count + (active ? 1 : 0)}
    </button>
  );
}
