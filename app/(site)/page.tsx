import Link from "next/link";

const moods = [
  {
    emoji: "🙂",
    line: "Savor it twice — once lived, once written.",
  },
  {
    emoji: "😢",
    line: "Write it down, instead of having a breakdown.",
  },
  {
    emoji: "😡",
    line: "Choose violence… on paper.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center gap-10 px-4 py-20 text-center">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
          Your thoughts, your space,
          <br />
          your rules.
        </h1>
        <p className="mx-auto max-w-md text-sm text-muted">
          A safe space for everything you can't say out loud. Keep it private —
          or post it on the wall.
        </p>
      </div>

      <div className="flex w-full max-w-md flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-widest text-muted">
          moodboard
        </p>
        <div className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
          {moods.map((m) => (
            <div key={m.emoji} className="flex gap-3 px-5 py-4 text-left text-sm">
              <span className="w-8 shrink-0 text-lg">{m.emoji}</span>
              <span className="text-muted">{m.line}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition hover:bg-accent/90"
        >
          Start your journal
        </Link>
        <Link
          href="/freedom-wall"
          className="rounded-lg border border-line bg-surface px-6 py-2.5 text-sm font-medium transition hover:border-muted"
        >
          Explore Freedom Wall
        </Link>
      </div>
    </div>
  );
}
