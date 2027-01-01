import Link from "next/link";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import { getNote } from "../../../_data/notes";
import Reactions from "../../../_components/reactions";
import Comments from "../../../_components/comments";
import { timeAgo } from "@/lib/time";
import { moodLabel } from "@/lib/moods";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getNote(id);
  if (!post || !post.pinned) notFound();

  return (
    <div className="flex justify-center py-10">
      <article className="relative flex w-full max-w-md flex-col gap-3 rounded-sm bg-[#fdf3c9] p-5 pt-6 shadow-xl">
        <span
          aria-hidden
          className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-red-600 shadow"
        />
        <Link
          href="/freedom-wall"
          title="Back to the wall"
          className="absolute right-3 top-3 rounded-full p-1 text-muted hover:bg-surface hover:text-foreground"
        >
          <X size={16} />
        </Link>
        <p className="text-xs text-muted">
          {post.author ?? "Anonymous"} · {timeAgo(post.createdAt)}
          {moodLabel(post.mood) && (
            <span className="ml-2 rounded-full border border-line bg-surface/80 px-2 py-0.5">
              {moodLabel(post.mood)}
            </span>
          )}
        </p>
        {post.coverImage && (
          <img
            src={post.coverImage}
            alt=""
            className="h-56 w-full rounded object-cover"
          />
        )}
        <h1 className="text-xl font-semibold">{post.title}</h1>
        <div
          className="text-sm"
          dangerouslySetInnerHTML={{ __html: post.body }}
        />
        <div className="flex items-center gap-2">
          <Reactions noteId={post.id} reactions={post.reactions} />
          {post.commentsEnabled && (
            <span className="rounded-full border border-line bg-surface/80 px-2.5 py-1 text-xs text-muted">
              {post.comments.length} comments
            </span>
          )}
        </div>
        {post.commentsEnabled && <Comments initialComments={post.comments} />}
      </article>
    </div>
  );
}
