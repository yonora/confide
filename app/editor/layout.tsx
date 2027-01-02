import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Editor",
  description: "Write your thoughts",
};

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="sticky top-0 z-40 flex items-center gap-4 bg-[#c98d67] px-6 py-3 text-white">
        <Link
          href="/thoughts"
          aria-label="Back to thoughts"
          className="text-white/80 hover:text-white"
        >
          ←
        </Link>
        <h1 className="text-lg font-semibold">Sticky Note</h1>
      </header>
      <main className="container mx-auto flex-1 bg-surface p-4">{children}</main>
    </>
  );
}
