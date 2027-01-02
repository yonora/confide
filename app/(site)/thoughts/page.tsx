import Link from "next/link";
import { getNotes } from "../../_data/notes";
import ThoughtsLog from "../../_components/thoughts-log";

export default function ThoughtsPage() {
  const notes = getNotes();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Thoughts Log</h1>
        <div className="flex items-center gap-3">
          <Link
            href="/editor"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-surface hover:bg-foreground/90"
          >
            + New thought
          </Link>
        </div>
      </div>
      <div className="w-full">
        <ThoughtsLog notes={notes} />
      </div>
    </div>
  );
}
