"use client";

import { useEffect, useState } from "react";
import { getPinnedNotes } from "../../_data/notes";
import WallCard from "../../_components/wall-card";
import { createClient } from "@/lib/supabase/client";
import { Bookmark, Heart } from "lucide-react";

type Filter = "none" | "loved" | "mine";

export default function FreedomWallPage() {
  const [filter, setFilter] = useState<Filter>("none");
  const [heartedIds, setHeartedIds] = useState<string[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    try {
      setHeartedIds(
        JSON.parse(localStorage.getItem("confide-hearted") ?? "[]"),
      );
    } catch {}

    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUserId(user?.id ?? null);
      setUsername(user?.user_metadata?.username ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user?.id ?? null);
      setUsername(session?.user?.user_metadata?.username ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const activeFilter: Filter = userId ? filter : "none";

  const posts = getPinnedNotes().filter((p) => {
    if (activeFilter === "loved")
      return p.hearted || heartedIds.includes(p.id);
    if (activeFilter === "mine")
      return username !== null && p.userId === username;
    return true;
  });

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div className="flex flex-col items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-black">Freedom Wall</h1>
        {userId && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter(filter === "loved" ? "none" : "loved")}
              className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${
                filter === "loved"
                  ? "bg-red-500 text-surface"
                  : "border border-line border-red-500 bg-surface text-red-500"
              }`}
            >
              <Heart size={16} fill={filter === "loved" ? "none" : "red"} />
              Loved
            </button>
            <button
              type="button"
              onClick={() => setFilter(filter === "mine" ? "none" : "mine")}
              className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${
                filter === "mine"
                  ? "bg-[#5b3a24] text-surface"
                  : "border border-line border-[#5b3a24] bg-surface text-[#5b3a24]"
              }`}
            >
              <Bookmark size={16} fill={filter === "mine" ? "none" : "#5b3a24"} />
              My Pinned Thoughts
            </button>
          </div>
        )}
      </div>
      {posts.length === 0 ? (
        <p className="text-sm text-muted">
          {filter === "loved"
            ? "Nothing loved yet — heart a note and it lands here."
            : filter === "mine"
              ? "You haven't pinned anything yet."
              : "Nothing on the wall yet."}
        </p>
      ) : (
        <ul className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post, i) => (
            <WallCard
              key={post.id}
              post={post}
              index={i}
              loggedIn={userId !== null}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
