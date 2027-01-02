"use client";

import { Heart } from "lucide-react";
import { setHearted, useHearted } from "@/lib/hearts";
import type { Reaction } from "../_data/notes";

export default function Reactions({
  noteId,
  reactions,
}: {
  noteId: string;
  reactions: Reaction[];
}) {
  const active = useHearted(noteId);
  const toggle = () => setHearted(noteId, !active);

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
