import crypto from "node:crypto";
import slugify from "slugify";
import { google } from "googleapis";

export type ProductRow = {
  phrase_text: string;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  origin: "MANUAL" | "TREND" | "EVERGREEN";
  category: string;
  priority: number;
  preferred_color: string;
  color_mode: "DEFAULT" | "DEFAULT_PLUS" | "CUSTOM";
  extra_colors: string;
  force_colors: "TRUE" | "FALSE";
  design_override: string;
  notes: string;
};

export type ProductVariant = {
  sku: string;
  color: string;
  size: string;
};

export type Product = {
  id: string;
  title: string;
  slug: string;
  status: ProductRow["status"];
  origin: ProductRow["origin"];
  category: string;
  priority: number;
  blank_model: "GILDAN_5000";
  colors: string[];
  sizes: string[];
  variants: ProductVariant[];
  notes: string;
  rowIndex: number;
};

const CLASSIC_COLORS = ["Black", "White", "Sport Grey", "Navy"];
const DEFAULT_PLUS_COLORS = ["Military Green", "Maroon", "Red"];
const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];
const BLANK_MODEL = "GILDAN_5000";
const SHEET_RANGE = "A:K";

const baseColorCodes: Record<string, string> = {
  black: "BLK",
  white: "WHT",
  "sport grey": "SPGR",
  navy: "NVY"
};

export async function fetchSheetRows(): Promise<ProductRow[]> {
  const sheetId = process.env.GOOGLE_SHEETS_ID;
  const serviceAccountRaw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;

  if (!sheetId || !serviceAccountRaw) {
    throw new Error("Missing GOOGLE_SHEETS_ID or GOOGLE_SERVICE_ACCOUNT_JSON");
  }

  const credentials = JSON.parse(serviceAccountRaw);

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"]
  });

  const sheets = google.sheets({ version: "v4", auth });
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: SHEET_RANGE
  });

  const rows = response.data.values ?? [];
  if (rows.length < 2) {
    return [];
  }

  const headers = rows[0].map((v) => normalizeHeader(v));
  const dataRows = rows.slice(1);

  return dataRows
    .map((row) => {
      const rowData: Record<string, string> = {};
      headers.forEach((header, idx) => {
        rowData[header] = String(row[idx] ?? "").trim();
      });

      return {
        phrase_text: rowData.phrase_text ?? "",
        status: (rowData.status || "DRAFT") as ProductRow["status"],
        origin: (rowData.origin || "MANUAL") as ProductRow["origin"],
        category: rowData.category ?? "",
        priority: clampPriority(Number(rowData.priority || 0)),
        preferred_color: rowData.preferred_color ?? "",
        color_mode: (rowData.color_mode || "DEFAULT") as ProductRow["color_mode"],
        extra_colors: rowData.extra_colors ?? "",
        force_colors: (rowData.force_colors || "FALSE") as ProductRow["force_colors"],
        design_override: rowData.design_override ?? "",
        notes: rowData.notes ?? ""
      } satisfies ProductRow;
    })
    .filter((row) => row.phrase_text);
}

export function deriveProducts(rows: ProductRow[]): Product[] {
  return rows.map((row, index) => {
    const phraseHash = stableHash(row.phrase_text, 6);
    const slugBase = slugify(row.phrase_text, { lower: true, strict: true, trim: true });
    const slug = `${slugBase}-${phraseHash}`;

    const colors = resolveColors(row);
    const variants = colors.flatMap((color) =>
      SIZES.map((size) => ({
        sku: buildSku({ color, size, phraseHash, template: row.design_override || "STD" }),
        color,
        size
      }))
    );

    return {
      id: phraseHash,
      title: row.phrase_text,
      slug,
      status: row.status,
      origin: row.origin,
      category: row.category,
      priority: row.priority,
      blank_model: BLANK_MODEL,
      colors,
      sizes: SIZES,
      variants,
      notes: row.notes,
      rowIndex: index
    };
  });
}

export function orderProducts(products: Product[]): Product[] {
  return [...products].sort((a, b) => {
    if (b.priority !== a.priority) {
      return b.priority - a.priority;
    }
    return b.rowIndex - a.rowIndex;
  });
}

function resolveColors(row: ProductRow): string[] {
  const extras = parseColors(row.extra_colors);
  let colors: string[] = [];

  switch (row.color_mode) {
    case "CUSTOM":
      colors = extras.length > 0 ? extras : CLASSIC_COLORS;
      break;
    case "DEFAULT_PLUS":
      colors = [...CLASSIC_COLORS, ...DEFAULT_PLUS_COLORS, ...extras];
      break;
    case "DEFAULT":
    default:
      colors = [...CLASSIC_COLORS, ...extras];
      break;
  }

  if (row.force_colors === "TRUE" && extras.length > 0) {
    colors = extras;
  }

  colors = dedupe(colors);

  if (row.preferred_color) {
    colors = [row.preferred_color, ...colors.filter((c) => c.toLowerCase() !== row.preferred_color.toLowerCase())];
  }

  return colors;
}

function parseColors(value: string): string[] {
  return value
    .split(",")
    .map((color) => color.trim())
    .filter(Boolean);
}

function normalizeHeader(value: string): string {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");
}

function clampPriority(value: number): number {
  if (Number.isNaN(value)) {
    return 0;
  }
  return Math.min(10, Math.max(0, Math.round(value)));
}

function stableHash(value: string, length: number): string {
  return crypto.createHash("sha1").update(value).digest("hex").slice(0, length);
}

function dedupe(values: string[]): string[] {
  const seen = new Set<string>();
  return values.filter((v) => {
    const key = v.toLowerCase();
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function colorCode(color: string): string {
  const normalized = color.trim().toLowerCase();
  if (baseColorCodes[normalized]) {
    return baseColorCodes[normalized];
  }

  const letters = color
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.slice(0, 2))
    .join("");

  return (letters || "CLR").slice(0, 5);
}

function buildSku({
  color,
  size,
  phraseHash,
  template
}: {
  color: string;
  size: string;
  phraseHash: string;
  template: string;
}): string {
  const cleanTemplate = template.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10) || "STD";
  return `GT-GILDAN5000-${colorCode(color)}-${size}-CC-${cleanTemplate}-${phraseHash.toUpperCase()}`;
}
