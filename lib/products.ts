import fs from "node:fs";
import path from "node:path";
import { Product } from "./types";

const PRODUCTS_DIR = path.join(process.cwd(), "data", "products");

export function getAllProducts(): Product[] {
  const files = fs.readdirSync(PRODUCTS_DIR).filter((f) => f.endsWith(".json"));
  const products = files.map((f) => {
    const raw = fs.readFileSync(path.join(PRODUCTS_DIR, f), "utf-8");
    return JSON.parse(raw) as Product;
  });
  // stable sort: featured first, then name
  return products.sort((a, b) => {
    const fa = a.isFeatured ? 1 : 0;
    const fb = b.isFeatured ? 1 : 0;
    if (fa !== fb) return fb - fa;
    return a.name.localeCompare(b.name, "ko");
  });
}

export function getProductBySlug(slug: string): Product | null {
  const file = path.join(PRODUCTS_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf-8")) as Product;
}
