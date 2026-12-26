import type { Metadata } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";

const heading = Red_Hat_Display({ variable: "--font-heading", subsets: ["latin"] });
const text = Red_Hat_Text({ variable: "--font-text", subsets: ["latin"] });

const title = "Nidhi Life Care - G. S. Kamath";
const description =
  "To be recognized as a leading healthcare service provider, setting benchmarks for excellence and innovation in the industry while positively impacting communities through our products and unmatched services.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Nidhi Life Care", type: "website", locale: "en_IN" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${heading.variable} ${text.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
