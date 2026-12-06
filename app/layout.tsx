import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mini Shop — A small storefront demo",
  description:
    "A small static storefront demo built with Next.js, TypeScript, Tailwind CSS and Zustand. Product search, filters, sorting and a cart.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
