import Link from "next/link";

const moods = [
  {
    mood: "Happy?",
    line: "Document it — a memory worth remembering.",
  },
  {
    mood: "Sad?",
    line: "Write it down, instead of having a breakdown.",
  },
  {
    mood: "Angry?",
    line: "You can always choose violence — or not. Writing crimes doesn't send us to prison.",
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
          or set it free on the wall.
        </p>
      </div>

      <div className="flex w-full max-w-md flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
        {moods.map((m) => (
          <div key={m.mood} className="flex gap-3 px-5 py-4 text-left text-sm">
            <span className="w-14 shrink-0 font-semibold text-accent">
              {m.mood}
            </span>
            <span className="text-muted">{m.line}</span>
          </div>
        ))}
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
