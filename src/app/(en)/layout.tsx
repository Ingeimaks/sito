import type { Metadata, Viewport } from "next";
import { Radice } from "@/components/Radice";
import { metaBase } from "@/lib/seo";
import "../globals.css";

// Layout principale della versione inglese del sito.
export const metadata: Metadata = metaBase("en");

export const viewport: Viewport = {
  themeColor: "#f3efe6",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Radice lingua="en">{children}</Radice>;
}
