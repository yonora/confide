import Link from "next/link";
import NotificationBell from "../_components/notification-bell";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="flex items-center justify-between bg-surface border-b border-line px-4 py-2">
        <Link href="/" className="text-lg font-semibold">
          Confide
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <NotificationBell />
          <Link href="/login">Log in</Link>
        </nav>
      </header>
      <main className="container mx-auto p-4 bg-surface flex-1">{children}</main>
    </>
  );
}
