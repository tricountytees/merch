import { ProductCard } from "@/components/ProductCard";
import { getActiveProducts } from "@/lib/storefront";

export const revalidate = 120;

export default async function ShopPage() {
  const products = await getActiveProducts();

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Shop</h1>
      {products.length === 0 ? (
        <p className="text-zinc-600">No active products found.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
