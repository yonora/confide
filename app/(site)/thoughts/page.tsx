import { getAllNotes } from "../../_data/notes";
import ThoughtsLog from "../../_components/thoughts-log";

export const instant = false;

export default function ThoughtsPage() {
  const notes = getAllNotes();

  return (
    <div className="w-full lg:h-[calc(100dvh-77px)] lg:overflow-hidden">
      <ThoughtsLog notes={notes} />
    </div>
  );
}
