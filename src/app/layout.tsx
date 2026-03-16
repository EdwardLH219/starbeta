import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://starbeta.ai"),
  title: "StarBeta — AI Venture Accelerator",
  description:
    "StarBeta is a venture accelerator where breakthrough AI ideas become globally scalable companies. Backed by R&D serving 200M+ users.",
  keywords: [
    "AI accelerator",
    "AI venture builder",
    "AI incubator",
    "startup accelerator",
    "venture studio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://starbeta.ai",
    siteName: "StarBeta",
    title: "StarBeta — AI Venture Accelerator",
    description:
      "Where breakthrough AI ideas become globally scalable companies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "StarBeta — AI Venture Accelerator",
    description:
      "Where breakthrough AI ideas become globally scalable companies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
