"use client";

import { useRef, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { ImagePlus, Save } from "lucide-react";
import ConfirmDialog from "./confirm-dialog";
import { DEFAULT_CARD, MOODS, moodCard } from "@/lib/moods";

const DRAFT_KEY = "confide-offline-draft";

type Draft = {
  title: string;
  body: string;
  cover: string | null;
  mood: string | null;
};

const readDraft = (): Draft | null => {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
  } catch {
    return null;
  }
};

export default function EditorComponent({
  initialTitle,
  initialBody,
  initialCover,
  initialMood,
  pinned = false,
  commentsEnabled = false,
}: {
  initialTitle?: string;
  initialBody?: string;
  initialCover?: string | null;
  initialMood?: string | null;
  pinned?: boolean;
  commentsEnabled?: boolean;
}) {
  const titleRef = useRef<any>(null);
  const bodyRef = useRef<any>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [draft] = useState<Draft | null>(() =>
    initialTitle || initialBody || initialCover ? null : readDraft(),
  );
  const [cover, setCover] = useState(initialCover ?? draft?.cover ?? null);
  const [mood, setMood] = useState<string | null>(
    initialMood ?? draft?.mood ?? null,
  );
  const [isPinned, setIsPined] = useState(pinned);
  const [anonymous, setAnonymous] = useState(false);
  const [comments, setComments] = useState(commentsEnabled);
  const [confirm, setConfirm] = useState<"pin" | "unpin" | null>(null);
  const [saved, setSaved] = useState(false);

  const pickCover = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setCover(reader.result as string);
    reader.readAsDataURL(file);
  };

  const saveOffline = () => {
    const data: Draft = {
      title: titleRef.current?.getContent() ?? "",
      body: bodyRef.current?.getContent() ?? "",
      cover,
      mood,
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-sm text-muted">How are you feeling?</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {MOODS.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => setMood(mood === m.key ? null : m.key)}
              className={`rounded-full px-3 py-1 text-sm transition ${m.card} ${
                mood === m.key
                  ? "ring-2 ring-accent text-foreground"
                  : "text-foreground/70 hover:ring-1 hover:ring-muted"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`mx-auto flex w-full max-w-xl flex-col gap-2 rounded-sm p-6 shadow-md ${
          moodCard(mood) ?? DEFAULT_CARD
        }`}
      >
        {cover ? (
          <div className="relative">
            <img
              src={cover}
              alt="Cover"
              className="h-48 w-full rounded-sm object-cover"
            />
            <div className="absolute bottom-2 right-2 flex gap-1">
              <button
                type="button"
                className="rounded-full bg-surface/90 px-3 py-1 text-xs text-stone-600 shadow hover:text-foreground"
                onClick={() => coverInputRef.current?.click()}
              >
                Change cover
              </button>
              <button
                type="button"
                className="rounded-full bg-surface/90 px-3 py-1 text-xs text-stone-600 shadow hover:text-foreground"
                onClick={() => setCover(null)}
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="flex h-32 w-full items-center justify-center gap-2 rounded-sm border-2 border-dashed border-line text-sm text-muted transition hover:border-muted hover:text-foreground"
            onClick={() => coverInputRef.current?.click()}
          >
            <ImagePlus size={18} />
            Upload an image
          </button>
        )}
        <input
          ref={coverInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={pickCover}
        />
        <div className="text-2xl font-semibold">
          <Editor
            tinymceScriptSrc="/tinymce/tinymce.min.js"
            licenseKey="gpl"
            inline
            initialValue={initialTitle ?? draft?.title}
            onInit={(_evt, editor) => (titleRef.current = editor)}
            init={{
              menubar: false,
              plugins: "quickbars",
              toolbar: false,
              quickbars_selection_toolbar:
                "bold italic underline strikethrough | fontfamily fontsize | forecolor backcolor | removeformat",
              quickbars_insert_toolbar: false,
              quickbars_image_toolbar: false,
              placeholder: "What's on your mind?",
            }}
          />
        </div>
        <div className="text-base">
          <Editor
            tinymceScriptSrc="/tinymce/tinymce.min.js"
            licenseKey="gpl"
            inline
            id="note-body"
            initialValue={initialBody ?? draft?.body}
            onInit={(_evt, editor) => (bodyRef.current = editor)}
            init={{
              menubar: false,
              plugins: "lists link image autolink quickbars",
              toolbar: false,
              quickbars_selection_toolbar:
                "bold italic underline strikethrough | fontfamily fontsize | forecolor | bullist numlist | blockquote link | removeformat",
              quickbars_insert_toolbar: false,
              quickbars_image_toolbar: "alignleft aligncenter alignright",
              placeholder: "Tell me about it...",
              paste_data_images: true,
            }}
          />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-stone-600">
          <input
            type="checkbox"
            className="accent-accent"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
          />
          Pin anonymously
        </label>
        <label className="flex items-center gap-2 text-sm text-stone-600">
          <input
            type="checkbox"
            className="accent-accent"
            checked={comments}
            onChange={(e) => setComments(e.target.checked)}
          />
          Allow pings
        </label>
      </div>

      <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Pinning makes this visible on the Freedom Wall.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex items-center gap-1 rounded-full border border-stone-400 px-4 py-2 text-sm hover:border-stone-600"
            onClick={saveOffline}
          >
            <Save size={14} />
            {saved ? "Saved" : "Confide"}
          </button>
          <button
            type="button"
            className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-surface hover:bg-foreground/90"
            onClick={() => setConfirm(isPinned ? "unpin" : "pin")}
          >
            {isPinned ? "Unpin" : "Pin to wall"}
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirm !== null}
        title={confirm === "pin" ? "Pin to the Freedom Wall?" : "Unpin this note?"}
        message={
          confirm === "pin"
            ? `It will appear publicly on the wall${anonymous ? " anonymously" : ""}.`
            : "It will be removed from the Freedom Wall and stay in your notes."
        }
        confirmLabel={confirm === "pin" ? "Pin" : "Unpin"}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setIsPined(confirm === "pin");
          setConfirm(null);
        }}
      />
    </div>
  );
}
