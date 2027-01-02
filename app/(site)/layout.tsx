import { Suspense } from "react";
import SiteHeader from "../_components/site-header";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense
        fallback={
          <header className="sticky top-0 z-40 h-[45px] bg-[#c98d67]" />
        }
      >
        <SiteHeader />
      </Suspense>
      <main className="mx-auto w-full flex-1 bg-surface">{children}</main>
    </>
  );
}
