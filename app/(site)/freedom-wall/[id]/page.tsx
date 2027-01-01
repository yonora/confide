import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote } from "../../../_data/notes";
import Reactions from "../../../_components/reactions";
import BookmarkButton from "../../../_components/bookmark-button";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getNote(id);
  if (!post || !post.published) notFound();

  return (
    <article className="flex flex-col gap-4">
      <Link
        href="/freedom-wall"
        className="text-sm text-stone-500 hover:text-foreground"
      >
        ← Back to the wall
      </Link>
      {post.coverImage && (
        <img
          src={post.coverImage}
          alt=""
          className="h-64 w-full rounded object-cover"
        />
      )}
      <h1 className="text-3xl font-semibold">
        {post.mood && <span className="mr-2">{post.mood}</span>}
        {post.title}
      </h1>
      <p className="text-sm text-stone-500">
        by {post.author ?? "Anonymous"} · {post.createdAt}
      </p>
      <div dangerouslySetInnerHTML={{ __html: post.body }} />
      <div className="flex items-center gap-2">
        <Reactions reactions={post.reactions} />
        <BookmarkButton bookmarked={post.bookmarked} />
      </div>

      {post.commentsEnabled && (
        <section className="mt-6 flex flex-col gap-3 border-t border-stone-200 pt-4">
          <h2 className="text-lg font-medium">Comments</h2>
          <ul className="flex flex-col gap-2">
            {post.comments.map((c) => (
              <li key={c.id} className="rounded bg-stone-50 p-3 text-sm">
                <p className="text-stone-500">
                  {c.author ?? "Anonymous"} · {c.createdAt}
                </p>
                <p>{c.body}</p>
              </li>
            ))}
            {post.comments.length === 0 && (
              <li className="text-sm text-stone-400">No comments yet.</li>
            )}
          </ul>
          <textarea
            placeholder="Say something kind…"
            rows={3}
            className="rounded border border-stone-300 p-2 text-sm"
          />
          <button
            type="button"
            className="self-start rounded bg-accent px-4 py-1.5 text-sm text-white hover:bg-accent/90"
          >
            Comment
          </button>
        </section>
      )}
    </article>
  );
}
