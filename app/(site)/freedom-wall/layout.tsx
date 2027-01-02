import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freedom Wall",
  description: "Share your thoughts",
};

export default function FreedomWallLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative min-h-[calc(100vh-45px)] w-full select-none bg-surface p-6">
      {children}
    </div>
  );
}
