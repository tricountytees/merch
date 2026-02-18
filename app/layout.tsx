import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Merch Storefront",
  description: "Headless storefront powered by Google Sheets"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-zinc-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold tracking-tight">
              Merch
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium text-zinc-700">
              <Link href="/shop" className="hover:text-zinc-900">
                Shop
              </Link>
              <Link href="/trending" className="hover:text-zinc-900">
                Trending
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
