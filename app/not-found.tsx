import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="space-y-4 py-16 text-center">
      <h1 className="text-3xl font-bold">Product not found</h1>
      <p className="text-zinc-600">The product you are looking for is unavailable.</p>
      <Link href="/shop" className="inline-flex rounded-lg bg-zinc-900 px-4 py-2 text-white">
        Back to Shop
      </Link>
    </section>
  );
}
