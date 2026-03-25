import { products } from "./data";
import type { Product } from "./types";

export const productCategoryLabels: Record<string, string> = {
  customized: "Customized & Special",
  epe: "EPE Foam",
  flexible: "Flexible Packaging",
  foam: "Packaging Foam",
  wooden: "Wooden Crates",
  ispm: "ISPM-15 Compliance",
};

export const productCategoryColors: Record<string, string> = {
  customized: "bg-[#29ABE2]/15 text-[#29ABE2]",
  epe: "bg-[#1E8FBF]/15 text-[#5AC3EC]",
  flexible: "bg-[#1A8EC0]/15 text-[#29ABE2]",
  foam: "bg-[#162640]/80 text-[#5AC3EC]",
  wooden: "bg-[#1E3A5F]/80 text-[#29ABE2]",
  ispm: "bg-[#0D1B2E]/10 text-[#0D1B2E]",
};

export function getProductSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((item) => getProductSlug(item.name) === slug);
}
