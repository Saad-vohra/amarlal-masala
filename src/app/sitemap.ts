import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "http://localhost:3000";
  const pages = ["", "/our-story", "/products", "/quality", "/recipes", "/partnerships", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...categories.map((c) => ({ url: `${base}/categories/${c.slug}` })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}` })),
  ];
}
