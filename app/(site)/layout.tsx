import Link from "next/link";
import NotificationBell from "../_components/notification-bell";
import { createClient } from "@/lib/supabase/server";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  return (
    <>
      <header className="flex items-center justify-between border-b border-line bg-surface px-4 py-2">
        <Link href="/" className="text-lg font-semibold">
          Confide
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/freedom-wall">Freedom Wall</Link>
          {data?.claims && <NotificationBell />}
          <Link href="/login">Log in</Link>
        </nav>
      </header>
      <main className="container mx-auto flex-1 bg-surface p-4">{children}</main>
    </>
  );
}
