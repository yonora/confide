import Link from "next/link";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import { getNote } from "../../../_data/notes";
import Reactions from "../../../_components/reactions";
import Comments from "../../../_components/comments";
import { timeAgo } from "@/lib/time";
import { DEFAULT_CARD, moodCard, moodLabel } from "@/lib/moods";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getNote(id);
  if (!post || !post.pinned) notFound();

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const loggedIn = !!data?.claims;

  return (
    <div className="flex justify-center py-10">
      <article
        className={`relative flex w-full max-w-md flex-col gap-3 rounded-sm p-5 pt-6 shadow-xl ${
          moodCard(post.mood) ?? DEFAULT_CARD
        }`}
      >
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
          <Reactions
            noteId={post.id}
            reactions={post.reactions}
            loggedIn={loggedIn}
          />
        </div>
        {post.commentsEnabled && (
          <Comments initialComments={post.comments} loggedIn={loggedIn} />
        )}
      </article>
    </div>
  );
}
