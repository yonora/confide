import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freedom Wall",
  description: "Share your thoughts",
};

export default function FreedomWallLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative left-1/2 -mt-4 min-h-[calc(100vh-45px)] w-screen -translate-x-1/2 select-none bg-[#9c6b43] px-6 py-6">
      {children}
    </div>
  );
}
