import EditorComponent from "../_components/editor";
import { getNote } from "../_data/notes";

export const instant = false;

export default async function EditorPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  const note = id ? getNote(id) : undefined;

  return (
    <EditorComponent
      key={note?.id ?? "new"}
      initialTitle={note?.title}
      initialBody={note?.body}
      initialCover={note?.coverImage}
      initialMood={note?.mood}
      pinned={note?.pinned}
      commentsEnabled={note?.commentsEnabled}
    />
  );
}
