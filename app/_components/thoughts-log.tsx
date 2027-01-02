"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DEFAULT_CARD, moodCard } from "@/lib/moods";
import type { Note } from "../_data/notes";

const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const stripHtml = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export default function ThoughtsLog({ notes }: { notes: Note[] }) {
  const byDate = useMemo(() => {
    const map = new Map<string, Note[]>();
    for (const n of notes.filter((n) => !n.archived)) {
      map.set(n.createdAt, [...(map.get(n.createdAt) ?? []), n]);
    }
    return map;
  }, [notes]);

  const today = toKey(new Date());
  const [month, setMonth] = useState(() => new Date(`${today}T00:00:00`));
  const [selected, setSelected] = useState(today);

  const year = month.getFullYear();
  const monthIdx = month.getMonth();
  const firstDow = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();

  const cells = [
    ...Array.from({ length: firstDow }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const selectedNotes = byDate.get(selected) ?? [];
  const selectedDate = new Date(`${selected}T00:00:00`);

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      {/* calendar */}
      <div className="flex-1">
        <div className="bg-surface rounded-lg m-auto">
          <div className="mb-2 flex items-center justify-between">
            <button
                type="button"
                aria-label="Previous month"
                className="rounded p-1 text-muted hover:bg-surface hover:text-foreground"
                onClick={() => setMonth(new Date(year, monthIdx - 1, 1))}
              >
                <ChevronLeft size={16} />
              </button>
            <h2 className="text-lg font-semibold">
              {month.toLocaleString("en-US", { month: "long" })} {year}
            </h2>
            <button
              type="button"
              aria-label="Next month"
              className="rounded p-1 text-muted hover:bg-surface hover:text-foreground"
              onClick={() => setMonth(new Date(year, monthIdx + 1, 1))}
            >
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-xs text-muted">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-2">
            {cells.map((day, i) => {
              if (day === null) return <span key={i} />;
              const key = `${year}-${pad(monthIdx + 1)}-${pad(day)}`;
              const count = byDate.get(key)?.length ?? 0;
              const tint =
                count === 0
                  ? "bg-surface"
                  : count < 4
                    ? "bg-[#f8dbe2]"
                    : "bg-[#e4e2dd]";
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className={`flex aspect-square flex-col items-center justify-center rounded-md border border-line text-sm transition hover:border-muted ${tint} ${
                    selected === key ? "ring-2 ring-foreground" : ""
                  }`}
                >
                  <span>{day}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm border border-line bg-surface" />
              Quiet days · no logs
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-[#f8dbe2]" />
              Checked in · 1–3
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-[#e4e2dd]" />
              Overthinking · 4+
            </span>
          </div>
        </div>
      </div>

      {/* day panel */}
      <aside className="flex w-full flex-col gap-3 overflow-y-auto lg:max-h-[calc(100dvh-9rem)] lg:flex-1">
        <h3 className="font-semibold">
          {selectedDate.toLocaleDateString("en-US", {
            weekday: "short",
            month: "long",
            day: "numeric",
          })}{" "}
          · {selectedNotes.length} log{selectedNotes.length === 1 ? "" : "s"}
        </h3>
        {selectedNotes.length === 0 && (
          <p className="rounded-md border border-line bg-surface p-4 text-sm text-muted">
            Nothing logged this day.
          </p>
        )}
        {selectedNotes.map((note) => (
          <DayCard key={note.id} note={note} />
        ))}
      </aside>
    </div>
  );
}

function DayCard({ note }: { note: Note }) {
  const [pinned, setPinned] = useState(note.pinned);
  const [archived, setArchived] = useState(note.archived);

  if (archived) return null;

  return (
    <div
      className={`flex flex-col gap-2 rounded-sm p-4 shadow-md ${
        moodCard(note.mood) ?? DEFAULT_CARD
      }`}
    >
      <span className="text-xs text-muted">
        {pinned ? "On the wall" : "Only me"}
      </span>
      <h4 className="font-semibold">{note.title}</h4>
      <p className="line-clamp-3 text-sm">{stripHtml(note.body)}</p>
      <div className="mt-1 flex gap-2">
        <Link
          href={`/editor?id=${note.id}`}
          className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-surface hover:bg-foreground/90"
        >
          Open
        </Link>
        <button
          type="button"
          onClick={() => setPinned(!pinned)}
          className="rounded-full border border-stone-400 px-3 py-1 text-xs hover:border-stone-600"
        >
          {pinned ? "Unpin" : "Pin"}
        </button>
        <button
          type="button"
          onClick={() => setArchived(true)}
          className="rounded-full border border-stone-400 px-3 py-1 text-xs hover:border-stone-600"
        >
          Archive
        </button>
      </div>
    </div>
  );
}
