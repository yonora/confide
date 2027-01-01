"use client";

import { useState } from "react";
import type { Comment } from "../_data/notes";

export default function Comments({
  initialComments,
}: {
  initialComments: Comment[];
}) {
  const [comments, setComments] = useState(initialComments);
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
        author: anonymous ? null : "you",
        body: text,
        createdAt: new Date().toISOString().slice(0, 10),
      },
    ]);
    setBody("");
  };

  return (
    <section className="flex flex-col gap-3 border-t border-line pt-4">
      <ul className="flex flex-col gap-2">
        {comments.map((c) => (
          <li key={c.id} className="text-sm">
            <span className="font-medium">{c.author ?? "Anonymous"}</span>
            <span className="text-muted"> · {c.body}</span>
          </li>
        ))}
        {comments.length === 0 && (
          <li className="text-sm text-muted">No comments yet.</li>
        )}
      </ul>
      <form className="flex gap-2" onSubmit={send}>
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Say something kind…"
          className="flex-1 rounded-full border border-line bg-surface px-4 py-1.5 text-sm outline-none placeholder:text-muted focus:border-accent"
        />
        <button
          type="submit"
          className="rounded-full bg-foreground px-4 py-1.5 text-sm text-surface hover:bg-foreground/90"
        >
          Send
        </button>
      </form>
      <label className="flex items-center gap-2 text-xs text-muted">
        <input
          type="checkbox"
          checked={anonymous}
          onChange={(e) => setAnonymous(e.target.checked)}
        />
        Comment anonymously
      </label>
    </section>
  );
}
