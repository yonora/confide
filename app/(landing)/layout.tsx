import Link from "next/link";
import NotificationBell from "../_components/notification-bell";
import { createClient } from "@/lib/supabase/server";

export default async function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  return (
    <div className="flex min-h-screen flex-col bg-[#c98d67] text-white">
      <header className="flex items-center justify-between px-6 py-3">
        <Link href="/" className="text-lg font-semibold">
          Confide
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/freedom-wall">Freedom Wall</Link>
          {data?.claims && <NotificationBell />}
          <Link href="/login">Log in</Link>
        </nav>
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
