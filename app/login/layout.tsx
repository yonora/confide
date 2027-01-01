import type { Metadata } from "next";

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
      <header className="bg-blue-200">
        <h1>New Note</h1>
      </header>
      <main className="container mx-auto p-4 bg-white flex-1">{children}</main>
    </>
  );
}
