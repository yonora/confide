import Link from "next/link";
import { getPinnedNotes } from "../../_data/notes";
import WallCard from "../../_components/wall-card";

export default function FreedomWallPage() {
  const posts = getPinnedNotes();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="rounded-md bg-surface px-3 py-1.5 text-xl font-semibold">
          Freedom Wall
        </h1>
        <Link
          href="/thoughts"
          className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-surface hover:bg-foreground/90"
        >
          Pin a thought
        </Link>
      </div>
      <ul className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((post, i) => (
          <WallCard key={post.id} post={post} index={i} />
        ))}
      </ul>
    </div>
  );
}
