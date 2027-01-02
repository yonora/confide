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
      <header className="flex items-center gap-4 bg-surface border-b border-line px-4 py-2">
        <Link href="/thoughts" className="text-sm hover:underline">
          ←
        </Link>
        <h1 className="text-lg font-semibold">Sticky Note</h1>
      </header>
      <main className="container mx-auto p-4 bg-surface flex-1">{children}</main>
    </>
  );
}
