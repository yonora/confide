"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function DockItem({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-3 py-1.5 text-sm ${
        active
          ? "bg-foreground font-medium text-surface"
          : "text-muted hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}

export default function MobileDock({ loggedIn }: { loggedIn: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-surface px-3 py-2 shadow-lg md:hidden"
    >
      {loggedIn && (
        <DockItem
          href="/thoughts"
          label="Thoughts"
          active={pathname === "/thoughts"}
        />
      )}
      <DockItem
        href="/freedom-wall"
        label="Wall"
        active={pathname.startsWith("/freedom-wall")}
      />
      <DockItem
        href={loggedIn ? "/account" : "/login"}
        label={loggedIn ? "Account" : "Log in"}
        active={pathname === "/account"}
      />
    </nav>
  );
}
