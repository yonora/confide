"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/thoughts";

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const supabase = createClient();

    const { error } =
      mode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: { data: { username } },
          });

    setBusy(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    if (mode === "signup") {
      setMode("signin");
      return;
    }
    router.push(next);
    router.refresh();
  };

  const inputCls =
    "rounded-lg border border-line bg-surface px-3 py-2.5 text-sm outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-8 shadow-sm">
      <div className="mb-6 text-center">
        <h2 className="text-xl font-semibold">
          {mode === "signin" ? "Welcome back" : "Create your space"}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {mode === "signin"
            ? "Your thoughts missed you."
            : "Private first. Public only if you say so."}
        </p>
      </div>
      <form className="flex flex-col gap-3" onSubmit={submit}>
        {mode === "signup" && (
          <input
            type="text"
            required
            autoComplete="username"
            spellCheck={false}
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={inputCls}
          />
        )}
        <input
          type="email"
          required
          autoComplete="email"
          spellCheck={false}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />
        <input
          type="password"
          required
          minLength={6}
          autoComplete={mode === "signin" ? "current-password" : "new-password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputCls}
        />
        <button
          type="submit"
          disabled={busy}
          className="mt-1 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/90 disabled:opacity-50"
        >
          {busy ? "…" : mode === "signin" ? "Log in" : "Create account"}
        </button>
        {message && (
          <p className="text-center text-sm text-red-600">{message}</p>
        )}
      </form>
      <button
        type="button"
        className="mt-4 w-full text-center text-sm text-muted hover:text-foreground"
        onClick={() => {
          setMode(mode === "signin" ? "signup" : "signin");
          setMessage(null);
        }}
      >
        {mode === "signin"
          ? "No account yet? Sign up"
          : "Already have an account? Log in"}
      </button>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Confide</h1>
        <p className="text-sm text-muted">a friend that listens</p>
      </div>
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}
