import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Supabase + Next.js Demo",
  description: "A simple user and product listing powered by Prisma and Supabase PostgreSQL.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
