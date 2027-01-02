"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPinnedNotes } from "../../_data/notes";
import WallCard from "../../_components/wall-card";

export default function FreedomWallPage() {
  const [lovedOnly, setLovedOnly] = useState(false);
  const [heartedIds, setHeartedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      setHeartedIds(
        JSON.parse(localStorage.getItem("confide-hearted") ?? "[]"),
      );
    } catch {}
  }, []);

  const posts = getPinnedNotes().filter(
    (p) => !lovedOnly || p.hearted || heartedIds.includes(p.id),
  );

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-white">Freedom Wall</h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLovedOnly(false)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              lovedOnly
                ? "bg-surface/80 text-foreground/70 hover:bg-surface"
                : "bg-surface text-foreground"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setLovedOnly(true)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              lovedOnly
                ? "bg-surface text-foreground"
                : "bg-surface/80 text-foreground/70 hover:bg-surface"
            }`}
          >
            ♥ Loved
          </button>
          <Link
            href="/thoughts"
            className="rounded-full bg-[#5b3a24] px-4 py-1.5 text-sm font-medium text-surface hover:bg-[#5b3a24]/90"
          >
            + Pin a thought
          </Link>
        </div>
      </div>
      {posts.length === 0 ? (
        <p className="text-sm text-white/80">
          {lovedOnly
            ? "Nothing loved yet — heart a note and it lands here."
            : "Nothing on the wall yet."}
        </p>
      ) : (
        <ul className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post, i) => (
            <WallCard key={post.id} post={post} index={i} />
          ))}
        </ul>
      )}
    </div>
  );
}
