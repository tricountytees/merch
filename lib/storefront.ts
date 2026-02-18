import { unstable_cache } from "next/cache";
import { deriveProducts, fetchSheetRows, orderProducts, type Product } from "@/lib/products";

const getCachedProducts = unstable_cache(
  async () => {
    const rows = await fetchSheetRows();
    return orderProducts(deriveProducts(rows));
  },
  ["products"],
  { revalidate: 120 }
);

export async function getProducts(): Promise<Product[]> {
  return getCachedProducts();
}

export async function getActiveProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((product) => product.status === "ACTIVE");
}

export async function getTrendingProducts(): Promise<Product[]> {
  const products = await getActiveProducts();
  return products.filter((product) => product.origin === "TREND");
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getActiveProducts();
  return products.find((product) => product.slug === slug);
}
