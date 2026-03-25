import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/types";
import {
  getProductSlug,
  productCategoryColors,
  productCategoryLabels,
} from "@/lib/products";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const productLink = `/product/${getProductSlug(product.name)}`;

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-[#E8EDF3] card-lift group">
      <Link
        href={productLink}
        className="block relative h-52 overflow-hidden bg-[#0D1B2E]"
        aria-label={`View details for ${product.name}`}
      >
        <Image
          src={product.image || `https://placehold.co/400x300/0D1B2E/29ABE2?text=${encodeURIComponent(product.name)}`}
          alt={`${product.name} - Industrial Packaging by OM India`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/60 to-transparent" />
      </Link>
      <div className="p-5">
        <span className={`inline-block text-xs font-dm font-semibold px-2.5 py-1 rounded-full mb-3 ${productCategoryColors[product.category] || "bg-[#E8EDF3] text-[#6B7A8D]"}`}>
          {productCategoryLabels[product.category] || product.category}
        </span>
        <Link href={productLink} className="block">
          <h3 className="font-syne font-bold text-[#0D1B2E] text-base mb-2 leading-tight group-hover:text-[#29ABE2] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-[#6B7A8D] text-sm font-dm leading-relaxed mb-4">
          {product.description}
        </p>
        <div className="flex items-center justify-between gap-3">
          <Link
            href={productLink}
            className="inline-flex items-center gap-1.5 text-[#29ABE2] hover:text-[#1A8EC0] font-dm font-semibold text-sm transition-colors"
          >
            View Details <ArrowRight size={14} />
          </Link>
          <Link
            href="/contact"
            className="text-[#0D1B2E] hover:text-[#29ABE2] font-dm font-semibold text-sm transition-colors"
          >
            Send Enquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
