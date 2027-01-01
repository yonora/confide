import Link from "next/link";
import { Paperclip } from "lucide-react";
import { getPinnedNotes } from "../../_data/notes";
import Reactions from "../../_components/reactions";
import ReadMore from "../../_components/read-more";
import { timeAgo } from "@/lib/time";
import { moodCard, moodLabel } from "@/lib/moods";

const PAPERS = ["bg-[#fdf3c9]", "bg-[#f6ddd4]", "bg-[#dcebf5]", "bg-[#e4ecd8]"];
const TILTS = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[0.5deg]"];

export default function FreedomWallPage() {
  const posts = getPinnedNotes();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="rounded-md bg-surface px-3 py-1.5 text-xl font-semibold">
          Freedom Wall
        </h1>
        <Link
          href="/editor"
          className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-surface hover:bg-foreground/90"
        >
          Pin a thought
        </Link>
      </div>
      <ul className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((post, i) => (
          <li
            key={post.id}
            className={`relative flex flex-col rounded-sm p-4 pt-6 shadow-md transition hover:z-10 hover:rotate-0 hover:shadow-lg ${
              moodCard(post.mood) ?? PAPERS[i % PAPERS.length]
            } ${TILTS[i % TILTS.length]}`}
          >
            <Link
              href={`/freedom-wall/${post.id}`}
              aria-label={post.title}
              className="absolute inset-0"
            />
            <span
              aria-hidden
              className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-red-600 shadow"
            />
            <h2 className="font-semibold">{post.title}</h2>
            <p className="mb-2 flex items-center gap-2 text-xs text-muted">
              - {post.author ?? "Anonymous"}
              {(post.coverImage || post.body.includes("<img")) && (
                <span title="has image" className="inline-flex">
                  <Paperclip size={12} />
                </span>
              )}
            </p>
            <ReadMore html={post.body} />
            <div className="relative z-10 mt-auto flex items-center gap-2 pt-3">
              <Reactions noteId={post.id} reactions={post.reactions} />
              {post.commentsEnabled && (
                <span className="rounded-full border border-line bg-surface/80 px-2.5 py-1 text-xs text-muted">
                  {post.comments.length} comments
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
