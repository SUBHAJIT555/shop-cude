import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./css/style.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shop-cube.com"),
  title: "Shop Cube",
  description: "Shop Cube — online shopping for electronics, books, stationery, and garments.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/images/logo/icon.png", type: "image/png" }],
    apple: "/images/logo/icon.png",
  },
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
