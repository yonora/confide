"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Heart, MessageCircle } from "lucide-react";
import { getMutedTypes, getNotifications } from "../_data/notifications";

export default function NotificationBell({
  light = true,
  dropUp = false,
}: {
  light?: boolean;
  dropUp?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState<string[]>([]);

  const muted = getMutedTypes();
  const items = getNotifications().filter((n) => !muted.includes(n.type));
  const unread = items.filter((n) => !n.read && !readIds.includes(n.id));

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Notifications"
        className={`relative ${light ? "text-white/80 hover:text-white" : "text-muted hover:text-foreground"}`}
        onClick={() => {
          setOpen(!open);
          setReadIds(items.map((n) => n.id));
        }}
      >
        <Bell size={18} />
        {unread.length > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
            {unread.length}
          </span>
        )}
      </button>
      {open && (
        <div
          className={`absolute right-0 z-50 w-72 rounded-lg border border-line bg-surface shadow-lg ${
            dropUp ? "bottom-full mb-2" : "mt-2"
          }`}
        >
          {items.length === 0 ? (
            <p className="p-4 text-sm text-muted">No notifications.</p>
          ) : (
            <ul className="max-h-80 divide-y divide-line overflow-y-auto">
              {items.map((n) => (
                <li key={n.id}>
                  <Link
                    href={`/freedom-wall/${n.postId}`}
                    className="flex items-start gap-3 p-3 text-sm hover:bg-line/30"
                    onClick={() => setOpen(false)}
                  >
                    {n.type === "reaction" ? (
                      <Heart size={16} className="mt-0.5 shrink-0 text-red-400" />
                    ) : (
                      <MessageCircle
                        size={16}
                        className="mt-0.5 shrink-0 text-amber-600"
                      />
                    )}
                    <span>
                      {n.text}
                      <span className="block text-xs text-muted">
                        {n.createdAt}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
