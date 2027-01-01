import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Freedom Wall",
  description: "Share your thoughts",
};

export default function FreedomWallLayout({ children }: LayoutProps<"/">) {
  return <div className="select-none">{children}</div>;
}
