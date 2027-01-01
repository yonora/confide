import Link from "next/link";
import { getNotes } from "../../_data/notes";
import NoteActions from "../../_components/note-actions";
import { moodLabel } from "@/lib/moods";

export default function ThoughtsPage() {
  const notes = getNotes();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Your thoughts</h1>
        <div className="flex items-center gap-3">
          <Link
            href="/account"
            className="text-sm text-stone-500 hover:text-foreground"
          >
            Account
          </Link>
          <Link
            href="/freedom-wall"
            className="text-sm text-stone-500 hover:text-foreground"
          >
            Explore Freedom Wall →
          </Link>
          <Link
            href="/editor"
            className="rounded bg-accent px-4 py-2 text-sm text-white hover:bg-accent/90"
          >
            + New note
          </Link>
        </div>
      </div>
      <ul className="flex flex-col gap-3">
        {notes.map((note) => (
          <li
            key={note.id}
            className="rounded border border-stone-200 p-4 hover:border-stone-400"
          >
            <Link href={`/editor?id=${note.id}`}>
              <h2 className="text-lg font-medium">
                {note.title}
                {moodLabel(note.mood) && (
                  <span className="ml-2 rounded-full border border-line bg-surface px-2 py-0.5 text-xs font-normal text-muted">
                    {moodLabel(note.mood)}
                  </span>
                )}
              </h2>
            </Link>
            <div className="mt-1 flex items-center gap-3">
              <NoteActions pinned={note.pinned} />
              <span className="text-sm text-stone-500">{note.createdAt}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
