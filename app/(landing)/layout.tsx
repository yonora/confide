import SiteHeader from "../_components/site-header";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#c98d67] text-white">
      <SiteHeader />
      <main className="flex flex-1 flex-col pb-24 md:pb-0">{children}</main>
    </div>
  );
}
