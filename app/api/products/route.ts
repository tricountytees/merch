import { NextResponse } from "next/server";
import { deriveProducts, fetchSheetRows, orderProducts } from "@/lib/products";

export const revalidate = 120;

export async function GET() {
  try {
    const rows = await fetchSheetRows();
    const products = orderProducts(deriveProducts(rows));

    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
