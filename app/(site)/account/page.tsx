"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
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
    <div className="flex flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">Account</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ProfileSettings />

        <div className="flex flex-col gap-4">
          <section className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-4">
            <h2 className="text-sm font-semibold">Notifications</h2>
            <label className="flex items-center gap-2 text-sm text-muted">
              <input
                type="checkbox"
                className="accent-accent"
                checked={!muted.includes("reaction")}
                onChange={() => toggleMute("reaction")}
              />
              Hearts on my notes
            </label>
            <label className="flex items-center gap-2 text-sm text-muted">
              <input
                type="checkbox"
                className="accent-accent"
                checked={!muted.includes("comment")}
                onChange={() => toggleMute("comment")}
              />
              Pings
            </label>
          </section>

          <section className="flex flex-col gap-2 rounded-lg border border-red-200 bg-surface p-4">
            <h2 className="text-sm font-semibold text-red-600">
              Delete account
            </h2>
            <p className="text-sm text-muted">
              Deletes your account and all notes, pinned or not. This cannot be
              undone.
            </p>
            <button
              type="button"
              className="w-fit rounded-full border border-red-400 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              onClick={() => setConfirmDelete(true)}
            >
              Delete account…
            </button>
          </section>

          <button
            type="button"
            className="w-full rounded-full border border-line px-4 py-2 text-sm hover:border-muted"
            onClick={async () => {
              await createClient().auth.signOut();
              router.push("/");
              router.refresh();
            }}
          >
            Log out
          </button>
        </div>
      </div>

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
