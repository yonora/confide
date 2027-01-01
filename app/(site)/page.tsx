import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center gap-6 py-16 text-center">
      <h1 className="text-5xl font-bold">Your thoughts, your space.</h1>
      <p className="max-w-md text-sm text-gray-500">
        Keep it to yourself — or let it out, anonymously. We're listening.
      </p>
      <div className="flex gap-4">
        <Link
          href="/login"
          className="rounded bg-black px-5 py-2 text-white hover:bg-gray-800"
        >
          Start your journal
        </Link>
        <Link
          href="/freedom-wall"
          className="rounded border border-gray-300 px-5 py-2 hover:border-gray-500"
        >
          Explore Freedom Wall
        </Link>
      </div>
    </div>
  );
}
