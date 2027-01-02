"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ProfileSettings() {
  const supabase = createClient();
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [uid, setUid] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [password, setPassword] = useState("");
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
    await supabase.from("users").upsert({ id: uid, username, bio, avatar_url: data.publicUrl });
    setMessage("Avatar updated.");
  };

  const changePassword = async () => {
    if (!password) return;
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(error ? error.message : "Password updated.");
    if (!error) setPassword("");
  };

  const input =
    "rounded border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent";

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-medium">Profile</h2>
      <div className="flex items-center gap-3">
        <button
          type="button"
          title="Change avatar"
          className="h-16 w-16 overflow-hidden rounded-full border border-line bg-stone-100 text-xs text-muted"
          onClick={() => avatarInputRef.current?.click()}
        >
          {avatar ? (
            <img src={avatar} alt="Avatar" className="h-full w-full object-cover" />
          ) : (
            "Add"
          )}
        </button>
        <div className="text-sm text-stone-500">{email}</div>
        <input
          ref={avatarInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={pickAvatar}
        />
      </div>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        className={input}
      />
      <textarea
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        placeholder="Bio"
        rows={2}
        className={input}
      />
      <button
        type="button"
        className="w-fit rounded-full bg-accent px-4 py-2 text-sm text-white hover:bg-accent/90"
        onClick={saveProfile}
      >
        Save profile
      </button>

      <h2 className="mt-2 text-sm font-medium">Password</h2>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="New password"
        className={input}
      />
      <button
        type="button"
        className="w-fit rounded-full border border-stone-400 px-4 py-2 text-sm hover:border-stone-600"
        onClick={changePassword}
      >
        Change password
      </button>
      {message && <p className="text-xs text-muted">{message}</p>}
    </section>
  );
}
