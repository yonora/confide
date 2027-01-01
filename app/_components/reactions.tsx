"use client";

import { useState } from "react";
import { Heart, HandHeart } from "lucide-react";
import type { Reaction } from "../_data/notes";

const ICONS: Record<string, typeof Heart> = {
  heart: Heart,
  hug: HandHeart,
};

export default function Reactions({ reactions }: { reactions: Reaction[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="flex gap-2">
      {reactions.map((r) => {
        const Icon = ICONS[r.type] ?? Heart;
        const on = active === r.type;
        return (
          <button
            key={r.type}
            type="button"
            onClick={() => setActive(on ? null : r.type)}
            className={`flex items-center gap-1 rounded-full border px-3 py-1 text-sm ${
              on
                ? "border-red-400 bg-red-50 text-red-600"
                : "border-stone-200 text-stone-500 hover:border-stone-400"
            }`}
          >
            <Icon size={14} />
            {r.count + (on ? 1 : 0)}
          </button>
        );
      })}
    </div>
  );
}
