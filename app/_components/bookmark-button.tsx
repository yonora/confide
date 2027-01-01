"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";

export default function BookmarkButton({
  bookmarked,
}: {
  bookmarked: boolean;
}) {
  const [on, setOn] = useState(bookmarked);

  return (
    <button
      type="button"
      title={on ? "Remove bookmark" : "Bookmark"}
      onClick={() => setOn(!on)}
      className={`rounded-full border p-1.5 ${
        on
          ? "border-amber-400 bg-amber-50 text-amber-800"
          : "border-stone-200 text-stone-500 hover:border-stone-400"
      }`}
    >
      <Bookmark size={14} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
