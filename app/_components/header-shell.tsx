export default function HeaderShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-[#c98d67] px-6 py-3 text-white">
      {children}
    </header>
  );
}
