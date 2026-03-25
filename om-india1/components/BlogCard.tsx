import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface Props {
  post: BlogPost;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: Props) {
  if (featured) {
    return (
      <div className="group bg-white rounded-xl overflow-hidden border border-[#E8EDF3] card-lift">
        <div className="relative h-56 overflow-hidden bg-[#0D1B2E]">
          <Image
            src={post.image}
            alt={`${post.title} - OM India Blog`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/70 to-transparent" />
          <span className="absolute top-4 left-4 bg-[#29ABE2] text-white text-xs font-dm font-semibold px-3 py-1 rounded-full">
            {post.category}
          </span>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 text-xs text-[#6B7A8D] font-dm mb-3">
            <span className="flex items-center gap-1"><Calendar size={11} /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
          </div>
          <h3 className="font-syne font-bold text-[#0D1B2E] text-lg leading-tight mb-3 group-hover:text-[#29ABE2] transition-colors">
            {post.title}
          </h3>
          <p className="text-[#6B7A8D] text-sm font-dm leading-relaxed mb-4">{post.excerpt}</p>
          <Link href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-[#29ABE2] font-dm font-semibold text-sm hover:gap-3 transition-all">
            Read Article <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex gap-4 p-4 bg-white rounded-xl border border-[#E8EDF3] hover:border-[#29ABE2]/30 transition-colors card-lift">
      <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-[#0D1B2E]">
        <Image src={post.image} alt={post.title} fill className="object-cover" loading="lazy" sizes="80px" />
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-[#29ABE2] text-xs font-dm font-semibold">{post.category}</span>
        <h4 className="font-syne font-bold text-[#0D1B2E] text-sm leading-tight mt-1 mb-1 group-hover:text-[#29ABE2] transition-colors line-clamp-2">
          {post.title}
        </h4>
        <span className="text-[#6B7A8D] text-xs font-dm">{post.date}</span>
      </div>
    </div>
  );
}
