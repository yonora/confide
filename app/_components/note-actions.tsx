"use client";

import { useState } from "react";
import ConfirmDialog from "./confirm-dialog";

export default function NoteActions({
  pinned,
}: {
  pinned: boolean;
}) {
  const [isPinned, setIsPined] = useState(pinned);
  const [isArchived, setIsArchived] = useState(false);
  const [confirmArchive, setConfirmArchive] = useState(false);

  if (isArchived) {
    return <span className="text-sm text-stone-400">Archived</span>;
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-stone-500">
        {isPinned ? "Pined" : "Draft"}
      </span>
      <button
        type="button"
        onClick={() => setIsPined(!isPinned)}
        className="rounded border border-stone-300 px-2 py-0.5 text-xs text-stone-600 hover:border-stone-500"
      >
        {isPinned ? "Unpin" : "Pin"}
      </button>
      <button
        type="button"
        onClick={() => setConfirmArchive(true)}
        className="rounded border border-stone-300 px-2 py-0.5 text-xs text-stone-600 hover:border-stone-500"
      >
        Archive
      </button>
      <ConfirmDialog
        open={confirmArchive}
        title="Archive this note?"
        message="It'll leave the Freedom Wall if pinned, and move to your archive in Account."
        confirmLabel="Archive"
        onCancel={() => setConfirmArchive(false)}
        onConfirm={() => {
          setIsArchived(true);
          setIsPined(false);
          setConfirmArchive(false);
        }}
      />
    </div>
  );
}
