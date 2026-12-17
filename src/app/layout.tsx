import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "67 SNEAKERS · MISSI",
  description: "Management & Intelligent Sneaker Store Interface — 67 Sneakers Solo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
