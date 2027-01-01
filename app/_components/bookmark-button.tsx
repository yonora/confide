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
          ? "border-blue-400 bg-blue-50 text-blue-600"
          : "border-gray-200 text-gray-500 hover:border-gray-400"
      }`}
    >
      <Bookmark size={14} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
