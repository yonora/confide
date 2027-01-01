import Link from "next/link";
import { getPublishedNotes } from "../../_data/notes";
import Reactions from "../../_components/reactions";
import BookmarkButton from "../../_components/bookmark-button";

export default function FreedomWallPage() {
  const posts = getPublishedNotes();

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Freedom Wall</h1>
      <ul className="flex flex-col gap-3">
        {posts.map((post) => (
          <li
            key={post.id}
            className="rounded border border-stone-200 p-4 hover:border-stone-400"
          >
            {post.coverImage && (
              <img
                src={post.coverImage}
                alt=""
                className="mb-3 h-40 w-full rounded object-cover"
              />
            )}
            <div className="flex items-center justify-between gap-2">
              <Link href={`/freedom-wall/${post.id}`}>
                <h2 className="text-lg font-medium">{post.title}</h2>
              </Link>
              {post.mood && (
                <span
                  title="author's mood"
                  className="rounded-full border border-line bg-background px-2 py-0.5 text-sm"
                >
                  {post.mood}
                </span>
              )}
            </div>
            <p className="mb-2 text-sm text-stone-500">
              by {post.author ?? "Anonymous"} · {post.createdAt}
            </p>
            <div
              className="line-clamp-4 overflow-hidden"
              dangerouslySetInnerHTML={{ __html: post.body }}
            />
            <Link
              href={`/freedom-wall/${post.id}`}
              className="mt-1 inline-block text-sm text-stone-500 hover:text-foreground"
            >
              Read more →
            </Link>
            <div className="mt-3 flex items-center gap-2">
              <Reactions reactions={post.reactions} />
              <BookmarkButton bookmarked={post.bookmarked} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
