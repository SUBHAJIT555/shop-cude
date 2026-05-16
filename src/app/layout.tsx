import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./css/style.css";

export const metadata: Metadata = {
  title: "Shop Cube",
  description: "Shop Cube — online shopping for electronics, books, stationery, and garments.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className={`${GeistSans.className} antialiased`}>{children}</body>
    </html>
  );
}
