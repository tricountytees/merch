import { notFound } from "next/navigation";
import { ProductOptions } from "@/components/ProductOptions";
import { getProductBySlug } from "@/lib/storefront";

export const revalidate = 120;

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="aspect-square rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200 p-6">
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-zinc-400 text-zinc-600">
            Product Mockup Placeholder
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">{product.origin}</p>
          <h1 className="text-3xl font-bold tracking-tight">{product.title}</h1>
          <p className="text-sm text-zinc-600">Blank: {product.blank_model}</p>
          <p className="text-sm text-zinc-600">Category: {product.category || "General"}</p>
          <ProductOptions product={product} />
        </div>
      </div>
    </section>
  );
}
