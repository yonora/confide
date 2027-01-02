"use client";

import { useRef, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { ImagePlus } from "lucide-react";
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
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <div
        className={`flex min-h-[60vh] flex-1 flex-col gap-2 rounded-sm p-6 shadow-md ${
          moodCard(mood) ?? DEFAULT_CARD
        }`}
      >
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

      <aside className="flex w-full flex-col gap-4 lg:w-72">
        <div className="flex flex-col gap-1.5">
          <span className="text-sm text-muted">How are you feeling?</span>
          <div className="grid grid-cols-6 gap-2 md:grid-cols-2">
            {MOODS.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setMood(mood === m.key ? null : m.key)}
                className={`rounded-full px-2 py-1.5 transition ${m.card} text-xs md:text-sm md:px-3 ${
                  mood === m.key
                    ? "border border-foreground/60 font-medium text-foreground"
                    : "border border-transparent text-foreground/70 hover:border-muted"
                }`}
              >
                {mood === m.key ? "✓ " : ""}
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {cover ? (
            <img
              src={cover}
              alt="Cover"
              className="h-40 w-full rounded-md object-cover"
            />
          ) : (
            <button
              type="button"
              className="flex h-40 w-full items-center justify-center gap-2 rounded-md bg-[#8fa3bd] text-sm text-white/80 transition hover:bg-[#8fa3bd]/90"
              onClick={() => coverInputRef.current?.click()}
            >
              <ImagePlus size={18} />
              Upload an image
            </button>
          )}
          {cover && (
            <div className="flex gap-2">
              <button
                type="button"
                className="flex-1 rounded-full border border-line px-3 py-1.5 text-sm hover:border-muted"
                onClick={() => coverInputRef.current?.click()}
              >
                Change cover
              </button>
              <button
                type="button"
                className="flex-1 rounded-full border border-line px-3 py-1.5 text-sm hover:border-muted"
                onClick={() => setCover(null)}
              >
                Remove
              </button>
            </div>
          )}
          <input
            ref={coverInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={pickCover}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              className="accent-accent"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
            />
            Pin anonymously
          </label>
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              className="accent-accent"
              checked={comments}
              onChange={(e) => setComments(e.target.checked)}
            />
            Allow pings
          </label>
          <p className="text-xs text-muted">
            {anonymous
              ? 'On the wall, this shows as "Anonymous".'
              : "Pinning makes this visible on the Freedom Wall."}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="w-full rounded-full border border-line px-4 py-2 text-sm hover:border-muted"
            onClick={saveOffline}
          >
            {saved ? "Saved" : "Keep private"}
          </button>
          <button
            type="button"
            className="w-full rounded-full bg-foreground px-5 py-2 text-sm font-medium text-surface hover:bg-foreground/90"
            onClick={() => setConfirm(isPinned ? "unpin" : "pin")}
          >
            {isPinned ? "Unpin" : "Pin to wall"}
          </button>
        </div>
      </aside>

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
