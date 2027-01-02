import Link from "next/link";
import NotificationBell from "./notification-bell";
import NavLinks from "./nav-links";
import HeaderShell from "./header-shell";
import MobileDock from "./mobile-dock";
import { createClient } from "@/lib/supabase/server";

export default async function SiteHeader() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  return (
    <HeaderShell>
      <Link href="/" className="text-lg font-semibold">
        Confide
      </Link>
      <nav className="flex items-center gap-5 text-sm">
        <NavLinks
          loggedIn={!!data?.claims}
          bell={
            data?.claims ? (
              <NotificationBell light={false} />
            ) : undefined
          }
        />
        {data?.claims && (
          <NotificationBell light={false} dropUp={false} />
        )}
      </nav>
      <MobileDock loggedIn={!!data?.claims} />
    </HeaderShell>
  );
}
