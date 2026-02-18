import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-6 py-10">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Google Sheets-Powered Merch Storefront</h1>
      <p className="max-w-2xl text-zinc-700">
        Fast, mobile-first storefront using Next.js App Router. Products are controlled from one Google Sheet.
      </p>
      <Link
        href="/shop"
        className="inline-flex rounded-lg bg-zinc-900 px-5 py-2.5 font-semibold text-white transition hover:bg-zinc-700"
      >
        Browse Shop
      </Link>
    </section>
  );
}
