import Link from "next/link";
import NotificationBell from "./notification-bell";
import { createClient } from "@/lib/supabase/server";

export default async function SiteHeader({
  variant = "site",
}: {
  variant?: "site" | "landing";
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const landing = variant === "landing";

  return (
    <header
      className={`flex items-center justify-between px-4 py-2 ${
        landing ? "" : "border-b border-line bg-surface"
      }`}
    >
      <Link href="/" className="text-lg font-semibold">
        Confide
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        {data?.claims && (
          <Link
            href="/freedom-wall"
            className={landing ? "hover:text-white/80" : "text-stone-500 hover:text-foreground"}
          >
            Freedom Wall
          </Link>
        )}
        {data?.claims && <NotificationBell />}
        {data?.claims ? (
          <Link href="/account">Account</Link>
        ) : (
          <Link href="/login">Log in</Link>
        )}
      </nav>
    </header>
  );
}
