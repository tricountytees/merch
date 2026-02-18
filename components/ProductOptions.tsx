"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/products";

export function ProductOptions({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const selectedVariant = useMemo(
    () => product.variants.find((variant) => variant.color === selectedColor && variant.size === selectedSize),
    [product.variants, selectedColor, selectedSize]
  );

  return (
    <div className="space-y-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Color</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={`rounded-full border px-3 py-1.5 text-sm ${
                color === selectedColor
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-300 bg-white text-zinc-800"
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Size</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`min-w-14 rounded-md border px-3 py-1.5 text-sm ${
                size === selectedSize
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-300 bg-white text-zinc-800"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-zinc-100 p-3 text-xs text-zinc-700">
        <p className="font-medium">SKU</p>
        <p className="break-all">{selectedVariant?.sku ?? "N/A"}</p>
      </div>

      <button
        type="button"
        disabled
        className="w-full cursor-not-allowed rounded-lg bg-zinc-300 px-4 py-2.5 font-semibold text-zinc-600"
      >
        Checkout (Coming Soon)
      </button>
    </div>
  );
}
