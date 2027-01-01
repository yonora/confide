import Link from "next/link";
import { Smile, Frown, Angry } from "lucide-react";

const moods = [
  {
    icon: Smile,
    line: "Savor it twice — once lived, once written.",
    card: "bg-[#fbeec2] text-[#8a6d2f]",
  },
  {
    icon: Frown,
    line: "Break down and write it down.",
    card: "bg-[#dcebf5] text-[#3d5a73]",
  },
  {
    icon: Angry,
    line: "Choose violence… on paper.",
    card: "bg-[#f6ddd4] text-[#8a4a34]",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-12 px-6 py-16 text-center">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold sm:text-5xl">Unsaid thoughts</h1>
        <p className="text-sm text-white/80">
          Write it for yourself, or pin it on the Freedom Wall.
        </p>
        <div className="mt-2 flex gap-3">
          <Link
            href="/login"
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-[#8a5a34] transition hover:bg-white/90"
          >
            Start your journal
          </Link>
          <Link
            href="/freedom-wall"
            className="rounded-full bg-[#5f3d22] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#5f3d22]/90"
          >
            Explore Freedom Wall
          </Link>
        </div>
      </div>

      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        {moods.map((m) => (
          <div
            key={m.line}
            className={`flex flex-col items-start gap-8 rounded-2xl ${m.card} p-5 text-left`}
          >
            <m.icon size={36} strokeWidth={1.5} />
            <span className="text-sm">{m.line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
