"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const input =
  "rounded-md border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs text-muted">{label}</span>
      {children}
    </label>
  );
}

export default function ProfileSettings() {
  const supabase = createClient();
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [uid, setUid] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      setUid(user.id);
      setEmail(user.email ?? "");
      const { data: profile } = await supabase
        .from("users")
        .select("username, bio, avatar_url")
        .eq("id", user.id)
        .single();
      if (profile) {
        setUsername(profile.username ?? "");
        setBio(profile.bio ?? "");
        setAvatar(profile.avatar_url);
      }
    })();
  }, [supabase]);

  const saveProfile = async () => {
    if (!uid) return;
    const { error } = await supabase
      .from("users")
      .upsert({ id: uid, username, bio, avatar_url: avatar });
    setMessage(error ? error.message : "Profile saved.");
  };

  const pickAvatar = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !file.type.startsWith("image/") || !uid) return;
    const path = `${uid}/avatar-${Date.now()}`;
    const { error } = await supabase.storage
      .from("avatars")
      .upload(path, file, { upsert: true });
    if (error) {
      setMessage(error.message);
      return;
    }
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    setAvatar(data.publicUrl);
    await supabase
      .from("users")
      .upsert({ id: uid, username, bio, avatar_url: data.publicUrl });
    setMessage("Avatar updated.");
  };

  const changePassword = async () => {
    if (!newPw) return;
    const { error: check } = await supabase.auth.signInWithPassword({
      email,
      password: currentPw,
    });
    if (check) {
      setMessage("Current password is wrong.");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPw });
    setMessage(error ? error.message : "Password updated.");
    if (!error) {
      setCurrentPw("");
      setNewPw("");
    }
  };

  return (
    <>
      <section className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4">
        <h2 className="text-sm font-semibold">Profile</h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            title="Change avatar"
            className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-line bg-line/50 text-xs text-muted"
            onClick={() => avatarInputRef.current?.click()}
          >
            {avatar ? (
              <img
                src={avatar}
                alt="Avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              "Add"
            )}
          </button>
          <span className="text-sm text-accent">{email}</span>
          <input
            ref={avatarInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={pickAvatar}
          />
        </div>
        <Field label="Username">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={input}
          />
        </Field>
        <Field label="Bio">
          <input
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className={input}
          />
        </Field>
        <button
          type="button"
          className="w-fit rounded-full bg-accent px-4 py-2 text-sm text-white hover:bg-accent/90"
          onClick={saveProfile}
        >
          Save profile
        </button>
      </section>

      <section className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4">
        <h2 className="text-sm font-semibold">Password</h2>
        <Field label="Current password">
          <input
            type="password"
            autoComplete="current-password"
            value={currentPw}
            onChange={(e) => setCurrentPw(e.target.value)}
            className={input}
          />
        </Field>
        <Field label="New password">
          <input
            type="password"
            autoComplete="new-password"
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            className={input}
          />
        </Field>
        <button
          type="button"
          className="w-fit rounded-full border border-line px-4 py-2 text-sm hover:border-muted"
          onClick={changePassword}
        >
          Change password
        </button>
      </section>

      {message && (
        <p className="order-last text-xs text-muted md:col-span-2 lg:col-span-3">
          {message}
        </p>
      )}
    </>
  );
}
