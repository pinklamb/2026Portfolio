import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const DESCRIPTION =
  "Chanelle Legrand: AI product engineer and full-stack software engineer in Washington, DC. LLM agents, Common Spaces, Krypton, Pulse and SafeRouteDC.";

// The Open Graph image is app/opengraph-image.png (with its alt text in opengraph-image.alt.txt).
export const metadata: Metadata = {
  metadataBase: new URL("https://chanellelegrand.dev"),
  title: "Chanelle Legrand",
  description: DESCRIPTION,
  openGraph: {
    title: "Chanelle Legrand",
    description: DESCRIPTION,
    url: "/",
    siteName: "Chanelle Legrand",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. Night Eye) add attributes to <html> before React loads.
    // It only covers this tag's own attributes, so real mismatches elsewhere still show.
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
