"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { setHearted, useHearted } from "@/lib/hearts";
import type { Reaction } from "../_data/notes";

export default function Reactions({
  noteId,
  reactions,
  loggedIn = true,
}: {
  noteId: string;
  reactions: Reaction[];
  loggedIn?: boolean;
}) {
  const router = useRouter();
  const active = useHearted(noteId);
  const toggle = () =>
    loggedIn ? setHearted(noteId, !active) : router.push("/login");

  const count = reactions.find((r) => r.type === "heart")?.count ?? 0;

  return (
    <button
      type="button"
      onClick={toggle}
      className={`flex items-center gap-1 rounded-full border px-3 py-1 text-sm ${
        active
          ? "border-red-400 bg-red-50 text-red-600"
          : "border-line text-muted hover:border-line"
      }`}
    >
      <Heart size={14} fill={active ? "currentColor" : "none"} />
      {count + (active ? 1 : 0)}
    </button>
  );
}
