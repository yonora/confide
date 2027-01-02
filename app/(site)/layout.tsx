import SiteHeader from "../_components/site-header";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="w-full mx-auto flex-1 bg-surface">{children}</main>
    </>
  );
}
