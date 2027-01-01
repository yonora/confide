"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import type { Reaction } from "../_data/notes";

const TYPES = ["heart"];

export default function Reactions({ reactions }: { reactions: Reaction[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="flex gap-2">
      {TYPES.map((type) => {
        const count = reactions.find((r) => r.type === type)?.count ?? 0;
        const on = active === type;
        return (
          <button
            key={type}
            type="button"
            onClick={() => setActive(on ? null : type)}
            className={`flex items-center gap-1 rounded-full border px-3 py-1 text-sm ${
              on
                ? "border-red-400 bg-red-50 text-red-600"
                : "border-stone-200 text-stone-500 hover:border-stone-400"
            }`}
          >
            <Heart size={14} fill={on ? "currentColor" : "none"} />
            {count + (on ? 1 : 0)}
          </button>
        );
      })}
    </div>
  );
}
