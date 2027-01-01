import EditorComponent from "../_components/editor";
import { getNote } from "../_data/notes";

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
      published={note?.published}
      commentsEnabled={note?.commentsEnabled}
    />
  );
}
