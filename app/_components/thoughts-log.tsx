"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { DEFAULT_CARD, moodCard } from "@/lib/moods";
import type { Note } from "../_data/notes";

const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const stripHtml = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const QUIET = "bg-[#efeae1]";
const CHECKED = "bg-[#a8e6a3]";
const OVERTHINKING = "bg-[#d6c6ee]";

export default function ThoughtsLog({ notes }: { notes: Note[] }) {
  const today = toKey(new Date());
  const [month, setMonth] = useState(() => new Date(`${today}T00:00:00`));
  const [selected, setSelected] = useState(today);
  const [showArchived, setShowArchived] = useState(false);
  const [restored, setRestored] = useState<string[]>([]);
  const [archivedIds, setArchivedIds] = useState<string[]>([]);
  const [filterDay, setFilterDay] = useState<string | null>(null);

  // archived includes notes flagged in data + ones archived locally this session
  const isArchived = (n: Note) =>
    (n.archived || archivedIds.includes(n.id)) && !restored.includes(n.id);

  const byDate = useMemo(() => {
    const map = new Map<string, Note[]>();
    for (const n of notes) {
      map.set(n.createdAt, [...(map.get(n.createdAt) ?? []), n]);
    }
    return map;
  }, [notes]);

  const year = month.getFullYear();
  const monthIdx = month.getMonth();
  const firstDow = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();

  const cells = [
    ...Array.from({ length: firstDow }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const dayNotes = byDate.get(selected) ?? [];
  const liveNotes = dayNotes.filter((n) => !isArchived(n));
  const archivedNotes = dayNotes.filter(isArchived);
  const selectedDate = new Date(`${selected}T00:00:00`);
  const isToday = selected === today;
  const dayLabel = `${isToday ? "Today" : selectedDate.toLocaleDateString("en-US", { weekday: "short" })}, ${selectedDate.toLocaleDateString("en-US", { month: "long", day: "numeric" })}`;

  const pick = (key: string) => {
    setSelected(key);
    setShowArchived(false);
  };

  // mobile week strip: week (Sun–Sat) containing the selected date
  const weekStart = new Date(`${selected}T00:00:00`);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return d;
  });

  const feed = notes
    .filter((n) => !isArchived(n))
    .filter((n) => !filterDay || n.createdAt === filterDay)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const months = Array.from(
    { length: 12 },
    (_, i) => new Date(year, i, 1),
  );

  return (
    <>
    {/* mobile: week strip + feed */}
    <div className="flex flex-col gap-4 lg:hidden">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Your thoughts</h1>
        <select
          aria-label="Month"
          value={monthIdx}
          onChange={(e) => {
            const m = Number(e.target.value);
            setMonth(new Date(year, m, 1));
            setSelected(toKey(new Date(year, m, 1)));
            setFilterDay(null);
          }}
          className="rounded-md bg-transparent text-sm text-foreground outline-none"
        >
          {months.map((m, i) => (
            <option key={i} value={i}>
              {m.toLocaleString("en-US", { month: "short" })} {year}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-1.5">
        {weekDays.map((d) => {
          const key = toKey(d);
          const count = byDate.get(key)?.length ?? 0;
          const active = filterDay === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setSelected(key);
                setFilterDay(active ? null : key);
                setMonth(new Date(key + "T00:00:00"));
              }}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl border py-2 text-xs ${
                active
                  ? "border-2 border-foreground bg-surface"
                  : count > 0
                    ? `border-transparent ${CHECKED}`
                    : "border-line bg-surface"
              }`}
            >
              <span className="text-[10px] text-muted">
                {d.toLocaleDateString("en-US", { weekday: "narrow" })}
              </span>
              <span className="text-sm font-medium">{d.getDate()}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
          <h3 className="font-semibold">
            {filterDay ? dayLabel : "Recent thoughts"}
            {filterDay &&
              liveNotes.length > 0 &&
              ` · ${liveNotes.length} log${liveNotes.length === 1 ? "" : "s"}`}
          </h3>
          {filterDay && archivedNotes.length > 0 && (
            <button
              type="button"
              className="text-xs text-muted hover:text-foreground"
              onClick={() => setShowArchived(true)}
            >
              Archived ({archivedNotes.length})
            </button>
          )}
        </div>
        {feed.length === 0 && (
          <p className="text-sm text-muted">
            {filterDay ? "No thoughts logged." : "Nothing logged yet."}
          </p>
        )}
        {feed.map((note) => (
          <Link
            key={note.id}
            href={`/editor?id=${note.id}`}
            className={`flex flex-col gap-1 rounded-lg p-4 shadow-md ${
              moodCard(note.mood) ?? DEFAULT_CARD
            }`}
          >
            <div className="flex items-center justify-between text-xs text-muted">
              <span>
                {new Date(`${note.createdAt}T00:00:00`).toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric" },
                )}
              </span>
              <span>{note.pinned ? "On the wall" : "Only me"}</span>
            </div>
            <h4 className="font-semibold">{note.title}</h4>
            <p className="line-clamp-2 text-sm">{stripHtml(note.body)}</p>
          </Link>
        ))}
      </div>

      <Link
        href="/editor"
        aria-label="New thought"
        className="fixed bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg hover:bg-accent/90"
      >
        <Plus size={22} />
      </Link>
    </div>

    {/* desktop: month calendar + day panel */}
    <div className="hidden flex-col gap-6 lg:flex lg:h-full lg:min-h-0 lg:flex-row">
      {/* calendar */}
      <div className="hidden flex-col lg:w-130 mx-auto lg:flex">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            {month.toLocaleString("en-US", { month: "long" })} {year}
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous month"
              className="rounded p-1 text-foreground hover:bg-surface"
              onClick={() => setMonth(new Date(year, monthIdx - 1, 1))}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next month"
              className="rounded p-1 text-foreground hover:bg-surface"
              onClick={() => setMonth(new Date(year, monthIdx + 1, 1))}
            >
              <ChevronRight size={18} />
            </button>
          </div>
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
              count === 0 ? QUIET : count < 4 ? CHECKED : OVERTHINKING;
            return (
              <button
                key={key}
                type="button"
                onClick={() => pick(key)}
                className={`flex aspect-square flex-col items-start justify-start rounded-lg p-2 text-sm transition ${tint} ${
                  selected === key
                    ? "border-2 border-foreground"
                    : "border border-transparent hover:border-muted"
                }`}
              >
                <span>{day}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <span className={`h-3 w-3 rounded-sm border border-line ${QUIET}`} />
            Quiet days - no logs
          </span>
          <span className="flex items-center gap-1.5">
            <span className={`h-3 w-3 rounded-sm ${CHECKED}`} />
            Checked in - 1 - 3
          </span>
          <span className="flex items-center gap-1.5">
            <span className={`h-3 w-3 rounded-sm ${OVERTHINKING}`} />
            Overthinking - 4+
          </span>
        </div>
      </div>

      {/* day panel */}
      <aside className="flex w-full flex-col gap-3 lg:h-full lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
        {showArchived ? (
          <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4">
            <button
              type="button"
              className="self-start text-sm text-foreground hover:underline"
              onClick={() => setShowArchived(false)}
            >
              ← Back to today
            </button>
            <h3 className="text-lg font-semibold">
              Archived ({archivedNotes.length})
            </h3>
            {archivedNotes.map((note) => (
              <div
                key={note.id}
                className="flex flex-col gap-1.5 rounded-lg border border-line p-3"
              >
                <h4 className="font-semibold">{note.title}</h4>
                <p className="text-xs text-muted">Only you can see this</p>
                <button
                  type="button"
                  className="mt-1 w-fit rounded-full border border-line px-3 py-1 text-xs hover:border-muted"
                  onClick={() => setRestored([...restored, note.id])}
                >
                  Restore
                </button>
              </div>
            ))}
            <p className="mt-2 text-xs text-muted">
              Archived notes still count toward the day's color.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                {dayLabel}
                {liveNotes.length > 0 &&
                  ` · ${liveNotes.length} log${liveNotes.length === 1 ? "" : "s"}`}
              </h3>
              {archivedNotes.length > 0 && (
                <button
                  type="button"
                  className="text-xs text-muted hover:text-foreground"
                  onClick={() => setShowArchived(true)}
                >
                  Archived ({archivedNotes.length})
                </button>
              )}
            </div>
            {liveNotes.length === 0 && (
              <>
                <p className="text-sm text-muted">
                  {isToday
                    ? "Nothing logged yet. How was today?"
                    : "No thoughts logged."}
                </p>
                {isToday && (
                  <Link
                    href="/editor"
                    className="w-full rounded-full bg-foreground px-6 py-2.5 text-center text-sm font-medium text-surface hover:bg-foreground/90"
                  >
                    + New thought
                  </Link>
                )}
              </>
            )}
            {liveNotes.map((note) => (
              <DayCard
                key={note.id}
                note={note}
                onArchive={() => setArchivedIds([...archivedIds, note.id])}
              />
            ))}
          </>
        )}
      </aside>
    </div>
    </>
  );
}

function DayCard({
  note,
  onArchive,
}: {
  note: Note;
  onArchive: () => void;
}) {
  const [pinned, setPinned] = useState(note.pinned);

  return (
    <div
      className={`flex flex-col gap-2 rounded-lg p-4 shadow-md ${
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
          className="rounded-full border border-line px-3 py-1 text-xs hover:border-muted"
        >
          {pinned ? "Unpin" : "Pin"}
        </button>
        <button
          type="button"
          onClick={onArchive}
          className="rounded-full border border-line px-3 py-1 text-xs hover:border-muted"
        >
          Archive
        </button>
      </div>
    </div>
  );
}
