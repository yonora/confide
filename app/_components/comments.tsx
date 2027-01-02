"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import type { Comment } from "../_data/notes";

export default function Comments({
  initialComments,
  loggedIn = true,
}: {
  initialComments: Comment[];
  loggedIn?: boolean;
}) {
  const router = useRouter();
  const [comments, setComments] = useState(initialComments);
  const [hearted, setHearted] = useState<Set<string>>(new Set());
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [body, setBody] = useState("");
  const [anonymous, setAnonymous] = useState(true);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = body.trim();
    if (!text) return;
    setComments([
      ...comments,
      {
        id: `local-${Date.now()}`,
        parentId: replyTo,
        author: anonymous ? null : "you",
        body: text,
        hearts: 0,
        createdAt: new Date().toISOString().slice(0, 10),
      },
    ]);
    setBody("");
    setReplyTo(null);
  };

  const toggleHeart = (id: string) => {
    const next = new Set(hearted);
    const on = !next.has(id);
    if (on) next.add(id);
    else next.delete(id);
    setHearted(next);
    setComments(
      comments.map((c) =>
        c.id === id ? { ...c, hearts: c.hearts + (on ? 1 : -1) } : c,
      ),
    );
  };

  const render = (c: Comment, depth: number) => (
    <li key={c.id} className={depth > 0 ? "ml-4 border-l border-line pl-3" : ""}>
      <p className="text-sm">
        <span className="font-medium">{c.author ?? "Anonymous"}</span>
        <span className="text-muted"> · {c.body}</span>
      </p>
      <div className="flex items-center gap-3 text-xs text-muted">
        <button
          type="button"
          aria-label={hearted.has(c.id) ? "Unheart" : "Heart"}
          onClick={() => (loggedIn ? toggleHeart(c.id) : router.push("/login"))}
          className={`flex items-center gap-1 ${hearted.has(c.id) ? "text-red-600" : "hover:text-foreground"}`}
        >
          <Heart size={12} fill={hearted.has(c.id) ? "currentColor" : "none"} />
          {c.hearts}
        </button>
        {depth === 0 && loggedIn && (
          <button
            type="button"
            onClick={() => setReplyTo(replyTo === c.id ? null : c.id)}
            className="hover:text-foreground"
          >
            Reply
          </button>
        )}
      </div>
      {replyTo === c.id && <p className="text-xs text-muted">Replying to {c.author ?? "Anonymous"}…</p>}
      <ul className="mt-2 flex flex-col gap-2">
        {comments.filter((r) => r.parentId === c.id).map((r) => render(r, 1))}
      </ul>
    </li>
  );

  return (
    <section className="flex flex-col bg-surface gap-3 border-t border-line pt-4 rounded-lg p-4">
      <h3 className="text-sm font-semibold">{comments.length} Pings</h3>
      <ul className="flex flex-col gap-2">
        {comments.filter((c) => c.parentId === null).map((c) => render(c, 0))}
        {comments.length === 0 && (
          <li className="text-sm text-muted">No pings yet.</li>
        )}
      </ul>
      {loggedIn ? (
        <form className="flex gap-2" onSubmit={send}>
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={replyTo ? "Reply" : "Leave a message…"}
          className="flex-1 rounded-full border border-line bg-surface px-4 py-1.5 text-sm outline-none placeholder:text-muted focus:border-accent"
        />
        <button
          type="submit"
          className="rounded-full bg-foreground px-4 py-1.5 text-sm text-surface hover:bg-foreground/90"
        >
          Send
        </button>
        </form>
      ) : (
        <Link
          href="/login"
          className="text-sm text-muted hover:text-foreground border border-line rounded-full px-4 py-1.5 text-center"
        >
          Log in to leave a ping
        </Link>
      )}
      {loggedIn && (
        <label className="flex items-center gap-2 text-xs text-muted">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
          />
          Ping anonymously
        </label>
      )}
    </section>
  );
}
