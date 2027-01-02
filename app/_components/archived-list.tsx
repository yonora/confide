"use client";

import { useState } from "react";
import Link from "next/link";
import type { Note } from "../_data/notes";

export default function ArchivedList({ notes }: { notes: Note[] }) {
  const [items, setItems] = useState(notes);
  const [open, setOpen] = useState(false);

  if (items.length === 0) return null;

  return (
    <section className="flex flex-col gap-2">
      <button
        type="button"
        className="self-start text-sm text-muted hover:text-foreground"
        onClick={() => setOpen(!open)}
      >
        Archived ({items.length}) {open ? "▴" : "▾"}
      </button>
      {open && (
        <ul className="flex flex-col gap-2">
          {items.map((note) => (
            <li
              key={note.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface p-3 text-sm"
            >
              <Link href={`/editor?id=${note.id}`} className="hover:underline">
                {note.title}
              </Link>
              <button
                type="button"
                className="rounded-full border border-line px-3 py-1 text-xs hover:border-muted"
                onClick={() => setItems(items.filter((n) => n.id !== note.id))}
              >
                Restore
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
