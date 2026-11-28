import type { Metadata } from "next";
import { Gloock, Figtree, JetBrains_Mono, Caveat } from "next/font/google";
import { profile } from "@/content/profile";
import { asset } from "@/lib/asset";
import "./globals.css";

const display = Gloock({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const sans = Figtree({ variable: "--font-sans", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
const hand = Caveat({ variable: "--font-hand", weight: ["600", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(profile.seo.siteUrl),
  title: profile.seo.title,
  description: profile.seo.description,
  openGraph: {
    title: profile.seo.title,
    description: profile.seo.description,
    images: ["/images/og.png"],
    type: "profile",
  },
  twitter: { card: "summary_large_image", images: ["/images/og.png"] },
  icons: { icon: asset("/images/monogram.png") },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${hand.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
