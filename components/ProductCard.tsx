import Link from "next/link";
import type { Product } from "@/lib/products";

const originLabel: Record<Product["origin"], string> = {
  TREND: "Trending",
  MANUAL: "Founder",
  EVERGREEN: "Evergreen"
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/p/${product.slug}`}
      className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="aspect-square w-full bg-gradient-to-br from-zinc-100 to-zinc-200 p-4">
        <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-zinc-400 text-sm text-zinc-600">
          Mockup Placeholder
        </div>
      </div>
      <div className="space-y-2 p-4">
        <span className="inline-flex rounded-full bg-zinc-900 px-2.5 py-1 text-xs font-semibold text-white">
          {originLabel[product.origin]}
        </span>
        <h3 className="line-clamp-2 text-base font-semibold text-zinc-900 group-hover:text-zinc-700">{product.title}</h3>
      </div>
    </Link>
  );
}
