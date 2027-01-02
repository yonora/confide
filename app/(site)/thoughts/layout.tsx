import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your thoughts",
  description: "Your private notes",
};

export default function ThoughtsLayout({ children }: LayoutProps<"/">) {
  return <div className="p-6">{children}</div>;
}
