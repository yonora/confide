"use client";

import { useRef, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { ImagePlus, Save } from "lucide-react";
import ConfirmDialog from "./confirm-dialog";

const DRAFT_KEY = "confide-offline-draft";

type Draft = {
  title: string;
  body: string;
  cover: string | null;
  mood: string | null;
};

const MOODS = ["🙂", "😢", "😡", "😴", "🤯", "🥺", "✨"];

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
  published = false,
  commentsEnabled = false,
}: {
  initialTitle?: string;
  initialBody?: string;
  initialCover?: string | null;
  initialMood?: string | null;
  published?: boolean;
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
  const [isPublished, setIsPublished] = useState(published);
  const [anonymous, setAnonymous] = useState(false);
  const [comments, setComments] = useState(commentsEnabled);
  const [confirm, setConfirm] = useState<"publish" | "unpublish" | null>(null);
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
      <div className="flex flex-col gap-2">
        {cover ? (
          <img
            src={cover}
            alt="Cover"
            className="h-48 w-full rounded object-cover"
          />
        ) : null}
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
        <input
          ref={coverInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={pickCover}
        />
        <button
          type="button"
          title={cover ? "Change cover image" : "Add cover image"}
          className="flex items-center gap-1 self-start text-sm text-stone-500 hover:text-stone-800"
          onClick={() => coverInputRef.current?.click()}
        >
          <ImagePlus size={18} />
          {cover ? "Change cover" : "Add cover"}
        </button>
        <div className="flex items-center gap-1.5">
          <span className="text-sm text-muted">Mood</span>
          {MOODS.map((m) => (
            <button
              key={m}
              type="button"
              title={m}
              onClick={() => setMood(mood === m ? null : m)}
              className={`rounded-full px-1.5 py-0.5 text-lg transition ${
                mood === m
                  ? "bg-accent/15 ring-1 ring-accent"
                  : "hover:bg-stone-100"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="flex items-center gap-1 rounded border border-stone-300 px-4 py-2 text-sm hover:border-stone-500"
          onClick={saveOffline}
        >
          <Save size={14} />
          {saved ? "Saved" : "Save offline"}
        </button>
        <button
          type="button"
          className="rounded bg-accent px-4 py-2 text-sm text-white hover:bg-accent/90"
          onClick={() => setConfirm(isPublished ? "unpublish" : "publish")}
        >
          {isPublished ? "Unpublish" : "Publish"}
        </button>
        <label className="flex items-center gap-2 text-sm text-stone-500">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
          />
          Publish anonymously
        </label>
        <label className="flex items-center gap-2 text-sm text-stone-500">
          <input
            type="checkbox"
            checked={comments}
            onChange={(e) => setComments(e.target.checked)}
          />
          Allow comments
        </label>
      </div>

      <ConfirmDialog
        open={confirm !== null}
        title={confirm === "publish" ? "Publish to the Freedom Wall?" : "Unpublish this note?"}
        message={
          confirm === "publish"
            ? `It will appear publicly on the wall${anonymous ? " anonymously" : ""}.`
            : "It will be removed from the Freedom Wall and stay in your notes."
        }
        confirmLabel={confirm === "publish" ? "Publish" : "Unpublish"}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setIsPublished(confirm === "publish");
          setConfirm(null);
        }}
      />
    </div>
  );
}
