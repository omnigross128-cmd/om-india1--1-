"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { products as staticProducts, productCategories } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/types";

export default function ProductsPage() {
  const [active, setActive] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [dynamicProducts, setDynamicProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data: Product[]) => setDynamicProducts(Array.isArray(data) ? data : []))
      .catch(() => setDynamicProducts([]));
  }, []);

  const allProducts = [...staticProducts, ...dynamicProducts];

  const productsPerPage = 12;
  const filtered =
    active === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === active);

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / productsPerPage);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-[#0D1B2E] overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
            alt="Industrial packaging products and materials"
            fill className="object-cover opacity-10"
            priority sizes="100vw"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-white/40 text-sm font-dm mb-6">
            <Link href="/" className="hover:text-[#29ABE2] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Products</span>
          </div>
          <div className="max-w-2xl">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Product Range</span>
            <h1 className="font-syne font-extrabold text-white text-4xl sm:text-5xl leading-tight mb-4">
              Industrial Packaging<br /><span className="text-gradient-sky">Products & Solutions</span>
            </h1>
            <p className="text-white/65 font-dm text-base leading-relaxed">
              From ISPM-15 wooden crates to EPE foam, VCI films to stretch wrap — OM India supplies the complete range of industrial packaging products tailored to your export and domestic needs.
            </p>
          </div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter tabs */}
          <div className="flex items-center gap-2 flex-wrap mb-10">
            <SlidersHorizontal size={16} className="text-[#6B7A8D] mr-1" />
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActive(cat.id);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-full font-dm text-sm font-medium transition-all ${
                  active === cat.id
                    ? "bg-[#29ABE2] text-white shadow-md"
                    : "bg-white text-[#6B7A8D] border border-[#E8EDF3] hover:border-[#29ABE2]/40 hover:text-[#29ABE2]"
                }`}
              >
                {cat.label}
              </button>
            ))}
            <span className="ml-auto text-[#6B7A8D] font-dm text-sm">
              {filtered.length} products
            </span>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[#6B7A8D] font-dm">No products found in this category.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`w-12 h-12 rounded-lg flex items-center justify-center transition ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-[#E8EDF3] text-[#0D1B2E] hover:bg-[#29ABE2] hover:text-white"
              }`}
            >
              ◀
            </button>
            <div className="px-6 py-3 rounded-lg bg-white shadow-sm border border-[#E8EDF3] font-dm text-[#0D1B2E]">
              Page {currentPage} out of {totalPages}
            </div>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`w-12 h-12 rounded-lg flex items-center justify-center transition ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-[#0D1B2E] text-white hover:bg-[#29ABE2]"
              }`}
            >
              ▶
            </button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#29ABE2] to-[#1A8EC0]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-syne font-extrabold text-white text-3xl mb-3">
            Need a Custom Packaging Solution?
          </h2>
          <p className="text-white/80 font-dm mb-6">
            Don't see exactly what you need? We engineer bespoke packaging for any cargo type, size, or destination.
          </p>
          <Link href="/contact" className="bg-white text-[#1A8EC0] hover:bg-[#F4F7FA] transition-colors px-8 py-3.5 rounded-lg font-syne font-bold text-sm inline-flex items-center gap-2 shadow-lg">
            Request Custom Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
