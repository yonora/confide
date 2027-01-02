import SiteHeader from "../_components/site-header";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="container mx-auto flex-1 bg-surface p-4 pb-24 md:pb-4">{children}</main>
    </>
  );
}
