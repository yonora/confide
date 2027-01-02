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
              <span className="inline-block rounded-sm bg-[#f3ead6] px-2.5 py-1 shadow-sm">
                <NotificationBell light={false} />
              </span>
            ) : undefined
          }
        />
        {data?.claims && (
          <span className="inline-block rounded-sm bg-[#f3ead6] px-2.5 py-1 shadow-sm md:hidden">
            <NotificationBell light={false} dropUp={false} />
          </span>
        )}
      </nav>
      <MobileDock loggedIn={!!data?.claims} />
    </HeaderShell>
  );
}
