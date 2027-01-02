"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/thoughts", label: "Thoughts Log", auth: true },
  { href: "/freedom-wall", label: "Freedom Wall", auth: false },
];

const NOTE =
  "inline-block rounded-sm px-4 py-1.5 text-sm font-medium text-[#4a3626] shadow-sm transition-transform";

export default function NavLinks({
  loggedIn,
  bell,
}: {
  loggedIn: boolean;
  bell?: React.ReactNode;
}) {
  const pathname = usePathname();
  const cls = (href: string) =>
    pathname === href
      ? `${NOTE} -rotate-1 bg-surface border-b-[3px] border-[#c0392b]`
      : `${NOTE} bg-[#f3ead6] hover:-rotate-1 hover:bg-surface`;

  return (
    <span className="hidden items-center gap-4 md:flex">
      {bell}
      {LINKS.filter((l) => !l.auth || loggedIn).map((l) => (
        <Link key={l.href} href={l.href} className={cls(l.href)}>
          {l.label}
        </Link>
      ))}
      {loggedIn ? (
        <Link href="/account" className={cls("/account")}>
          Account
        </Link>
      ) : (
        <Link href="/login" className={`${NOTE} bg-[#f3ead6] hover:-rotate-1 hover:bg-surface`}>
          Log in
        </Link>
      )}
    </span>
  );
}
