import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle, MessageCircleMore } from "lucide-react";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import { products, services } from "@/lib/data";
import {
  getProductBySlug,
  getProductSlug,
  productCategoryLabels,
} from "@/lib/products";
import type { Product } from "@/lib/types";
import { ShieldCheck, Truck, IndianRupee, Hammer, Globe, PackageCheck } from "lucide-react";

const icons = [ShieldCheck, Truck, IndianRupee, Hammer, Globe, PackageCheck];

import { ClipboardCheck, Package, Settings, Box } from "lucide-react";

const processIcons = [
  ClipboardCheck,
  Settings,
  Package,
  Box,
  Truck
];

import { Check } from "lucide-react";
import FAQSection from "@/components/FAQSection";

import {
  Factory,
  Boxes
} from "lucide-react";

const getIcon = (text: string) => {
  const t = text.toLowerCase();

  if (t.includes("machine") || t.includes("industrial")) return Factory;
  if (t.includes("transport") || t.includes("logistics")) return Truck;
  if (t.includes("export") || t.includes("international")) return Globe;
  if (t.includes("fragile") || t.includes("product")) return Package;
  if (t.includes("heavy") || t.includes("equipment")) return Hammer;

  return Boxes; // default
};
import {
  TreePine,
 BadgeCheck,  
} from "lucide-react";
const getSpecIcon = (text: string) => {
  const t = text.toLowerCase();

  if (t.includes("material")) return TreePine;
  if (t.includes("protection")) return ShieldCheck;
  if (t.includes("standard")) return BadgeCheck;
  if (t.includes("usage")) return PackageCheck;

  return CheckCircle;
};



interface Props {
  params: { slug: string };
}

// ── read dynamic products from the JSON file (server-side) ──────────────────
function getDynamicProducts(): Product[] {
  try {
    const filePath = path.join(process.cwd(), "data", "dynamic-products.json");
    const content = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

function findProductBySlug(slug: string): Product | undefined {
  // check static products first
  const staticMatch = getProductBySlug(slug);
  if (staticMatch) return staticMatch;
  // then check dynamic products
  const dynamic = getDynamicProducts();
  return dynamic.find((p) => getProductSlug(p.name) === slug);
}

// ── default highlights / applications per category ───────────────────────────
const defaultHighlightsByCategory: Record<string, string[]> = {
  customized: [
    "Solution engineered to your cargo dimensions and route.",
    "Built for safe handling, loading, and transportation.",
    "Suitable for domestic and export dispatch requirements.",
    "Available with on-site packing support across key industrial zones.",
  ],
  epe: [
    "Lightweight cushioning to reduce transit impact.",
    "Consistent shock absorption for delicate components.",
    "Clean and moisture-resistant packaging layer.",
    "Custom thickness and cut sizes available.",
  ],
  flexible: [
    "Strong wrapping support for pallet and cargo unitization.",
    "Helps reduce movement and surface damage in transit.",
    "Compatible with industrial handling workflows.",
    "Cost-effective for high-volume operations.",
  ],
  foam: [
    "Custom-fit inserts to secure precision parts.",
    "Reduces vibration and impact risk during handling.",
    "Protects delicate edges, corners, and surface finishes.",
    "Supports repeatable packaging standards.",
  ],
  wooden: [
    "Heavy-duty structure for industrial transport.",
    "Strong load-bearing base for machinery and parts.",
    "Designed for safe stacking and handling.",
    "Built using export-ready timber processes.",
  ],
  ispm: [
    "ISPM-15 compliant treatment for export readiness.",
    "Supports customs acceptance for international shipments.",
    "Traceable process for documentation and audits.",
    "Suitable for wooden packaging used in global logistics.",
  ],
};

const defaultApplicationsByCategory: Record<string, string[]> = {
  customized: ["Heavy machinery", "Project cargo", "Industrial exports", "Factory dispatches"],
  epe: ["Electronics", "Auto parts", "Fragile assemblies", "Precision components"],
  flexible: ["Palletized loads", "Bulk dispatch", "Warehouse movement", "Domestic logistics"],
  foam: ["Sensitive instruments", "Spare parts kits", "Tooling protection", "Transit cushioning"],
  wooden: ["Machine exports", "Equipment movement", "Long-route transport", "Port handling"],
  ispm: ["Export crates", "Pallet shipments", "International dispatch", "Compliance-critical loads"],
};

function getAbsoluteImageUrl(image?: string): string {
  const fallback = "https://placehold.co/1200x630/0D1B2E/29ABE2?text=OM+India+Products";
  if (!image) return fallback;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `https://www.omindia.co.in${image}`;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: getProductSlug(product.name) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | OM India`,
    description: product.description,
    alternates: { canonical: `https://www.omindia.co.in/product/${params.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: getAbsoluteImageUrl(product.image) }],
    },
  };
}

export default function ProductPage({ params }: Props) {
  const product = findProductBySlug(params.slug);
  if (!product) notFound();

  const matchedService = services.find(
    (service) => getProductSlug(service.title) === params.slug
  );

  // prefer product's own features/applications, then matched service, then defaults
  const highlights =
    (product.features && product.features.length > 0 ? product.features : null) ||
    matchedService?.features ||
    defaultHighlightsByCategory[product.category] ||
    defaultHighlightsByCategory.customized;

  const applications =
    (product.applications && product.applications.length > 0 ? product.applications : null) ||
    matchedService?.applications ||
    defaultApplicationsByCategory[product.category] ||
    defaultApplicationsByCategory.customized;

  const detailDescription = matchedService?.description || product.description;

  // related products — check both static and dynamic
  const allProducts = [...products, ...getDynamicProducts()];
  const relatedProducts = allProducts
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 3);

  const productImage =
    product.image ||
    `https://placehold.co/1200x900/0D1B2E/29ABE2?text=${encodeURIComponent(product.name)}`;

  const isExternalImage =
    productImage.startsWith("http://") || productImage.startsWith("https://");

  return (
    <>
      <section className="relative pt-32 pb-16 bg-[#0D1B2E] overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-white/40 text-sm font-dm mb-6">
            <Link href="/" className="hover:text-[#29ABE2] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#29ABE2] transition-colors">
              Products
            </Link>
            <span>/</span>
            <span className="text-white/70 truncate max-w-[220px]">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block bg-[#29ABE2]/15 border border-[#29ABE2]/30 text-[#29ABE2] text-xs font-dm font-semibold px-3 py-1 rounded-full mb-4">
                {productCategoryLabels[product.category] || product.category}
              </span>
              <h1 className="font-syne font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4">
                {product.name}
              </h1>
              <p className="text-white/70 font-dm leading-relaxed mb-6">
                {product.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg font-dm font-semibold text-sm text-white"
                >
                  Get Product Quote <ArrowRight size={15} />
                </Link>
                <a
                  href="https://wa.me/919921442533"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#29ABE2]/50 text-[#5AC3EC] hover:text-white hover:bg-[#29ABE2]/20 transition-colors inline-flex items-center gap-2 px-6 py-3 rounded-lg font-dm font-semibold text-sm"
                >
                  WhatsApp Enquiry <MessageCircleMore size={15} />
                </a>
              </div>
            </div>

            <div className="relative h-[300px] sm:h-[360px] lg:h-[420px] rounded-2xl overflow-hidden border border-[#29ABE2]/30">
              <Image
                src={productImage}
                alt={`${product.name} by OM India`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized={isExternalImage}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

   <section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid lg:grid-cols-2 gap-12 items-start">

      {/* LEFT CONTENT */}
      <div>
        <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl mb-4">
          Detailed Overview
        </h2>

        <div className="sky-line mb-5" />

        <p className="text-[#6B7A8D] font-dm leading-relaxed mb-5 text-[15px]">
          {detailDescription}
        </p>

        <p className="text-[#6B7A8D] font-dm leading-relaxed text-[15px]">
          Our team aligns packaging design, material selection, and handling practices to reduce
          transit risk and improve shipment reliability for your operations.
        </p>
      </div>

      {/* RIGHT CARD */}
      <div className="bg-gradient-to-br from-[#F4F7FA] to-white rounded-2xl p-7 border border-[#E8EDF3] shadow-sm hover:shadow-md transition-all card-lift">

        <h3 className="font-syne font-bold text-[#0D1B2E] text-xl mb-5">
          Key Highlights
        </h3>

        <div className="space-y-4">
          {highlights.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 group"
            >
              {/* Icon */}
              <div className="w-6 h-6 rounded-full bg-[#29ABE2]/10 flex items-center justify-center mt-0.5 shrink-0">
                <CheckCircle
                  size={14}
                  className="text-[#29ABE2] group-hover:scale-110 transition"
                />
              </div>

              {/* Text */}
              <span className="text-[#2C4A6E] font-dm text-sm leading-relaxed group-hover:text-[#0D1B2E] transition">
                {item}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  </div>
</section>

      <section className="py-14 bg-[#F4F7FA]">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="mb-6">
      <h2 className="font-syne font-bold text-[#0D1B2E] text-2xl">
        Best Suited For
      </h2>
      <div className="sky-line mt-2" />
    </div>

    {/* Container */}
    <div className="bg-white border border-[#E8EDF3] rounded-2xl p-6 shadow-sm">

      <div className="flex flex-wrap gap-3">
        {applications.map((app, i) => {
          const Icon = getIcon(app);

          return (
            <div
              key={app}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4F7FA] border border-[#E8EDF3] text-[#2C4A6E] font-dm text-sm hover:border-[#29ABE2]/40 hover:text-[#29ABE2] transition-all group"
            >
              {/* Icon */}
              <Icon
                size={14}
                className="text-[#29ABE2] group-hover:scale-110 transition"
              />

              {/* Text */}
              {app}
            </div>
          );
        })}
      </div>

    </div>
  </div>
</section>
      
      {/* 4. BENEFITS */}
<section className="py-20 bg-gradient-to-br from-[#0D1B2E] via-[#162640] to-[#1E3A5F] relative overflow-hidden">

  <div className="absolute inset-0 grid-pattern opacity-20" />

  <div className="max-w-6xl mx-auto px-6 relative">
    
    {/* Heading */}
    <div className="text-center mb-14">
      <h2 className="font-syne font-bold text-3xl text-white">
        Key Benefits
      </h2>
      <div className="sky-line mx-auto mt-3" />
    </div>

    {/* Grid */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
     {matchedService?.benefits?.map((b, i) => {
        const Icon = icons[i % icons.length];

        return (
          <div
            key={i}
            className="group bg-[#162640] border border-[#1E3A5F] rounded-2xl p-6 hover:border-[#29ABE2]/40 hover:shadow-xl transition-all card-lift"
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-[#29ABE2]/10 flex items-center justify-center mb-4">
              <Icon className="w-6 h-6 text-[#29ABE2] group-hover:scale-110 transition" />
            </div>

            {/* Title */}
            <h3 className="text-white font-syne font-semibold text-sm mb-2">
              Benefit {i + 1}
            </h3>

            {/* Text */}
            <p className="text-white/70 font-dm text-sm leading-relaxed">
              {b}
            </p>
          </div>
        );
      })}
    </div>

    {/* CTA */}
    <div className="text-center mt-14">
      <a
        href="/contact"
        className="btn-primary px-6 py-3 rounded-lg font-dm font-semibold text-sm"
      >
        Get Free Consultation
      </a>
    </div>
  </div>
</section>

      {/* 5. PROCESS */}
<section className="py-20 bg-gradient-to-b from-[#F4F7FA] to-white">
  <div className="max-w-7xl mx-auto px-6">
    
    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="font-syne font-extrabold text-3xl text-[#0D1B2E] mb-3">
        Our Process
      </h2>
      <div className="sky-line mx-auto mb-4" />
      <p className="text-[#6B7A8D] max-w-2xl mx-auto font-dm text-sm">
        A structured and reliable process ensuring maximum protection and efficiency in every shipment.
      </p>
    </div>

    <div className="space-y-16">
      {matchedService?.process?.map((step, i) => {
        const Icon = processIcons[i % processIcons.length];

        return (
          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* IMAGE */}
            <div
              className={`relative group h-[260px] rounded-2xl overflow-hidden border border-[#E8EDF3] shadow-sm hover:shadow-xl transition-all card-lift ${
                i % 2 !== 0 ? "md:order-2" : "md:order-1"
              }`}
            >
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/80 via-[#0D1B2E]/30 to-transparent" />

              {/* Step Badge */}
              <div className="absolute top-4 left-4 bg-gradient-to-r from-[#29ABE2] to-[#1A8EC0] text-white px-4 py-1 rounded-full text-xs font-dm font-bold shadow-md">
                Step {i + 1}
              </div>
            </div>

            {/* CONTENT */}
            <div
              className={`flex items-start gap-5 ${
                i % 2 !== 0 ? "md:order-1" : "md:order-2"
              }`}
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#29ABE2]/10 border border-[#29ABE2]/20 shrink-0">
                <Icon className="text-[#29ABE2]" size={24} />
              </div>

              {/* Text */}
              <div>
                <h3 className="font-syne font-bold text-xl text-[#0D1B2E] mb-2">
                  {step.title}
                </h3>

                <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>

          </div>
        );
      })}
    </div>

  </div>
</section>

      {/* 6. SPECIFICATIONS */}
<section className="py-20 bg-[#0D1B2E] relative overflow-hidden">

  {/* Background Pattern */}
  <div className="absolute inset-0 diagonal-stripes opacity-20" />

  {/* Glow effect */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#29ABE2]/20 blur-[120px] opacity-40" />

  <div className="max-w-7xl mx-auto px-6 relative">

    {/* Heading */}
    <div className="mb-12 text-center">
      <h2 className="font-syne font-bold text-3xl text-white">
        Specifications
      </h2>
      <div className="sky-line mx-auto mt-2" />
    </div>

    {/* Grid */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {matchedService?.specifications?.map((s, i) => {
        const Icon = getSpecIcon(s);

        return (
          <div
            key={i}
            className="group flex items-start gap-4 p-6 rounded-2xl 
            bg-white/5 backdrop-blur-md border border-white/10
            hover:border-[#29ABE2]/40 
            hover:-translate-y-2 
            hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]
            transition-all duration-300
            animate-fade-in-up"
            style={{ animationDelay: `${i * 0.1}s` }}
          >

            {/* Icon */}
            <div className="relative w-12 h-12 rounded-xl bg-[#29ABE2]/10 flex items-center justify-center shrink-0 overflow-hidden">
              
              {/* glow */}
              <div className="absolute inset-0 bg-[#29ABE2]/30 opacity-0 group-hover:opacity-100 blur-md transition" />

              <Icon
                size={20}
                className="text-[#29ABE2] relative z-10 group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Text */}
            <div>
              <p className="text-white font-dm font-semibold text-sm mb-1 group-hover:text-[#29ABE2] transition">
                {s.split(":")[0]}
              </p>
              <p className="text-white/70 font-dm text-sm leading-relaxed">
                {s.split(":")[1]}
              </p>
            </div>

          </div>
        );
      })}
    </div>

  </div>
</section>
      {/* 7. FAQ */}
      <FAQSection faqs={matchedService?.faqs || []} />

      <section className="py-14 bg-[#0D1B2E] diagonal-stripes">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-syne font-extrabold text-white text-3xl mb-3">
            Need This Packaging Solution?
          </h2>
          <p className="text-white/70 font-dm mb-6">
            Share your cargo details and our engineers will recommend the right packaging approach.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-[#29ABE2] hover:bg-[#1A8EC0] text-white px-7 py-3 rounded-lg font-syne font-bold text-sm transition-colors"
            >
              Request a Quote
            </Link>
            <Link
              href="/products"
              className="border border-white/40 text-white hover:border-white px-7 py-3 rounded-lg font-syne font-bold text-sm transition-colors inline-flex items-center gap-2"
            >
              <ArrowLeft size={14} /> Back to Products
            </Link>
          </div>
        </div>
      </section>
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-syne font-bold text-[#0D1B2E] text-2xl mb-5">
              Related Products
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${getProductSlug(item.name)}`}
                  className="rounded-xl border border-[#E8EDF3] p-5 hover:border-[#29ABE2]/40 hover:bg-[#F4F7FA] transition-colors"
                >
                  <p className="text-[#29ABE2] text-xs font-dm font-semibold uppercase tracking-widest mb-2">
                    {productCategoryLabels[item.category] || item.category}
                  </p>
                  <h3 className="font-syne font-bold text-[#0D1B2E] mb-2 leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-[#6B7A8D] font-dm text-sm line-clamp-2 mb-3">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[#29ABE2] font-dm text-sm font-semibold">
                    View Details <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
