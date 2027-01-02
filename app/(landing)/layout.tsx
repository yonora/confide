import { Suspense } from "react";
import SiteHeader from "../_components/site-header";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#c98d67] text-white">
      <Suspense
        fallback={
          <header className="sticky top-0 z-40 h-[45px] bg-[#c98d67]" />
        }
      >
        <SiteHeader />
      </Suspense>
      <main className="flex flex-1 flex-col pb-24 md:pb-0">{children}</main>
    </div>
  );
}
