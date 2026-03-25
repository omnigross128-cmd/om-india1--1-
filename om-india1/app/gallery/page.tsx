"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { galleryItems, galleryCategories } from "@/lib/data";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeCategory === "all" ? galleryItems : galleryItems.filter((g) => g.category === activeCategory);

  const openLightbox = (id: number) => setLightbox(id);
  const closeLightbox = () => setLightbox(null);

  const navigate = (dir: "prev" | "next") => {
    if (lightbox === null) return;
    const idx = filtered.findIndex((g) => g.id === lightbox);
    if (dir === "prev" && idx > 0) setLightbox(filtered[idx - 1].id);
    if (dir === "next" && idx < filtered.length - 1) setLightbox(filtered[idx + 1].id);
  };

  const currentItem = lightbox !== null ? galleryItems.find((g) => g.id === lightbox) : null;
  const currentIdx = lightbox !== null ? filtered.findIndex((g) => g.id === lightbox) : -1;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-[#0D1B2E] overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-white/40 text-sm font-dm mb-6">
            <Link href="/" className="hover:text-[#29ABE2] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Gallery</span>
          </div>
          <div className="max-w-2xl">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Visual Tour</span>
            <h1 className="font-syne font-extrabold text-white text-4xl sm:text-5xl leading-tight mb-4">
              Our Work in <span className="text-gradient-sky">Pictures</span>
            </h1>
            <p className="text-white/65 font-dm text-base leading-relaxed">
              A visual showcase of OM India's factory, products, and packaging processes — from wooden crate fabrication to ODC cargo lashing.
            </p>
          </div>
        </div>
      </section>

      {/* Filter + Gallery */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category tabs */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-10">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-dm text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#29ABE2] text-white shadow-md"
                    : "bg-white text-[#6B7A8D] border border-[#E8EDF3] hover:border-[#29ABE2]/40 hover:text-[#29ABE2]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* CSS Masonry grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer border border-[#E8EDF3] hover:border-[#29ABE2]/40 transition-all shadow-sm hover:shadow-lg"
                onClick={() => openLightbox(item.id)}
              >
                <div className="relative" style={{ paddingBottom: `${(item.height / item.width) * 100}%` }}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-[#0D1B2E]/0 group-hover:bg-[#0D1B2E]/40 transition-colors flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={28} />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#0D1B2E]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-xs font-dm">{item.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && currentItem && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X size={20} />
          </button>
          {currentIdx > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate("prev"); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft size={22} />
            </button>
          )}
          <div className="max-w-4xl max-h-[85vh] relative w-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={currentItem.src}
              alt={currentItem.alt}
              width={currentItem.width}
              height={currentItem.height}
              className="object-contain max-h-[80vh] w-auto mx-auto rounded-lg"
              priority
            />
            <p className="text-white/60 text-sm font-dm text-center mt-3">{currentItem.alt}</p>
            <p className="text-white/30 text-xs font-dm text-center mt-1">
              {currentIdx + 1} / {filtered.length}
            </p>
          </div>
          {currentIdx < filtered.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate("next"); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      )}

      {/* CTA */}
      <section className="py-14 bg-[#0D1B2E]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-syne font-bold text-white text-2xl mb-3">See Our Work First-Hand</h2>
          <p className="text-white/60 font-dm text-sm mb-6">
            Visit our facility at MIDC Chakan, Pune or schedule an on-site assessment for your packaging needs.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-7 py-3 rounded-lg font-dm font-semibold text-sm text-white">
            Schedule a Visit <ChevronRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
