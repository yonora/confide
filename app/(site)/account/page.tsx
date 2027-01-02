"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getArchivedNotes, getNotes } from "../../_data/notes";
import { createClient } from "@/lib/supabase/client";
import {
  getMutedTypes,
  setMutedTypes,
  type NotificationType,
} from "../../_data/notifications";
import ConfirmDialog from "../../_components/confirm-dialog";
import ProfileSettings from "../../_components/profile-settings";

export default function AccountPage() {
  const router = useRouter();
  const [heartedIds, setHeartedIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      setHeartedIds(
        JSON.parse(localStorage.getItem("confide-hearted") ?? "[]"),
      );
    } catch {}
  }, []);
  const hearted = getNotes().filter(
    (n) => n.pinned && (n.hearted || heartedIds.includes(n.id)),
  );
  const [archived, setArchived] = useState(getArchivedNotes());
  const [muted, setMuted] = useState<NotificationType[]>(getMutedTypes());
  const [confirmDelete, setConfirmDelete] = useState(false);

  const toggleMute = (type: NotificationType) => {
    const next = muted.includes(type)
      ? muted.filter((t) => t !== type)
      : [...muted, type];
    setMuted(next);
    setMutedTypes(next);
  };

  return (
    <div className="flex max-w-md flex-col gap-6">
      <h1 className="text-2xl font-semibold">Account</h1>

      <ProfileSettings />

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Posts you hearted</h2>
        {hearted.length === 0 ? (
          <p className="text-sm text-stone-400">Nothing hearted yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {hearted.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/freedom-wall/${post.id}`}
                  className="block rounded border border-stone-200 p-3 text-sm hover:border-stone-400"
                >
                  {post.title}
                  <span className="block text-xs text-stone-500">
                    by {post.author ?? "Anonymous"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Archived</h2>
        {archived.length === 0 ? (
          <p className="text-sm text-stone-400">Nothing archived.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {archived.map((note) => (
              <li
                key={note.id}
                className="flex items-center justify-between gap-2 rounded border border-stone-200 p-3 text-sm"
              >
                <Link
                  href={`/editor?id=${note.id}`}
                  className="hover:underline"
                >
                  {note.title}
                </Link>
                <button
                  type="button"
                  className="rounded border border-stone-300 px-2 py-0.5 text-xs text-stone-600 hover:border-stone-500"
                  onClick={() =>
                    setArchived(archived.filter((n) => n.id !== note.id))
                  }
                >
                  Restore
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Notifications</h2>
        <label className="flex items-center gap-2 text-sm text-stone-500">
          <input
            type="checkbox"
            checked={!muted.includes("reaction")}
            onChange={() => toggleMute("reaction")}
          />
          Notify me about reactions
        </label>
        <label className="flex items-center gap-2 text-sm text-stone-500">
          <input
            type="checkbox"
            checked={!muted.includes("comment")}
            onChange={() => toggleMute("comment")}
          />
          Notify me about pings
        </label>
      </section>

      <button
        type="button"
        className="w-fit rounded border border-stone-300 px-4 py-2 text-sm hover:border-stone-500"
        onClick={async () => {
          await createClient().auth.signOut();
          router.push("/");
          router.refresh();
        }}
      >
        Log out
      </button>

      <section className="flex flex-col gap-2 rounded border border-red-200 p-4">
        <h2 className="text-sm font-medium text-red-600">Danger zone</h2>
        <p className="text-sm text-stone-500">
          Deletes your account and all notes, pinned or not.
        </p>
        <button
          type="button"
          className="w-fit rounded bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          onClick={() => setConfirmDelete(true)}
        >
          Delete account
        </button>
      </section>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete your account?"
        message="All your notes — drafts, pinned, archived — are gone for good."
        confirmLabel="Delete everything"
        danger
        onCancel={() => setConfirmDelete(false)}
        onConfirm={() => router.push("/")}
      />
    </div>
  );
}
