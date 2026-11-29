import type { Metadata } from "next";

export const metadata: Metadata = { title: "Работа с децата" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
