"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Paperclip } from "lucide-react";
import { setHearted, useHearted } from "@/lib/hearts";
import { DEFAULT_CARD, moodCard } from "@/lib/moods";
import Reactions from "./reactions";
import type { Note } from "../_data/notes";

const TILTS = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[0.5deg]"];

export default function WallCard({
  post,
  index,
  loggedIn = true,
}: {
  post: Note;
  index: number;
  loggedIn?: boolean;
}) {
  const router = useRouter();
  const hearted = useHearted(post.id);
  const [burst, setBurst] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const doubleTapHeart = () => {
    if (!loggedIn) {
      router.push("/login");
      return;
    }
    if (!hearted) {
      setHearted(post.id, true);
      clearTimeout(timer.current);
      setBurst(true);
      timer.current = setTimeout(() => setBurst(false), 600);
    }
  };

  return (
    <li
      onDoubleClick={doubleTapHeart}
      className={`relative flex flex-col rounded-sm p-4 pt-6 shadow-md transition select-none hover:z-10 hover:rotate-0 hover:shadow-lg ${
        moodCard(post.mood) ?? DEFAULT_CARD
      } ${TILTS[index % TILTS.length]}`}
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
      {burst && (
        <Heart
          aria-hidden
          size={48}
          fill="currentColor"
          className="heart-pop pointer-events-none absolute inset-0 z-20 m-auto text-red-500"
        />
      )}
      <h2 className="font-semibold">{post.title}</h2>
      <p className="mb-2 flex items-center gap-2 text-xs text-muted">
        - {post.author ?? "Anonymous"}
        {(post.coverImage || post.body.includes("<img")) && (
          <span title="has image" className="inline-flex">
            <Paperclip size={12} />
          </span>
        )}
      </p>
      <div
        className="line-clamp-4 overflow-hidden text-sm"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />
      <div className="relative z-10 mt-auto flex items-center gap-2 pt-3">
        <Reactions
          noteId={post.id}
          reactions={post.reactions}
          loggedIn={loggedIn}
        />
        {post.commentsEnabled && (
          <span className="rounded-full border border-line bg-surface/80 px-2.5 py-1 text-xs text-muted">
            {post.comments.length} pings
          </span>
        )}
      </div>
    </li>
  );
}
