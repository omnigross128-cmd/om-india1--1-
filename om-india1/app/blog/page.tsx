import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Tag, Search, BookOpen, Download, Share2 } from "lucide-react";
import { blogPosts } from "@/lib/data";
import BlogCard from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Industrial Packaging Blog | Expert Insights & Updates — OM India Pune",
  description:
    "OM India's blog covers industrial packaging trends, export compliance, ISPM-15 guidelines, wooden crate manufacturing, and packaging best practices for Indian manufacturers.",
  alternates: { canonical: "https://www.omindia.co.in/blog" },
};

const categories = [
  "All Topics", "Industry Insights", "Packaging Solutions", "Products",
  "Export Compliance", "Case Studies", "How-To Guides",
];

const resources = [
  { title: "ISPM-15 Compliance Checklist", type: "PDF", desc: "Essential checklist for export packaging compliance with ISPM-15 phytosanitary standards." },
  { title: "ODC Cargo Packaging Guide", type: "PDF", desc: "Step-by-step guide to packaging over-dimensional industrial cargo for road and sea transport." },
  { title: "Container Lashing Standards", type: "PDF", desc: "International container lashing requirements and best practices for safe cargo securing." },
];

const topicTags = [
  "Export Packaging", "ISPM-15", "Wooden Crates", "Container Lashing", "ODC Cargo",
  "Seaworthy Packaging", "EPE Foam", "VCI Packaging", "Industrial Packaging Pune",
  "Stretch Wrap", "Vacuum Packaging", "Packaging Compliance", "Export India",
  "MIDC Chakan", "Automotive Packaging", "Heavy Machinery Packing",
  "Timber Packaging", "Packaging Engineers", "Cargo Protection",
];

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-[#0D1B2E] overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-white/40 text-sm font-dm mb-6">
            <Link href="/" className="hover:text-[#29ABE2] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Blog</span>
          </div>
          <div className="max-w-3xl">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Knowledge Hub</span>
            <h1 className="font-syne font-extrabold text-white text-4xl sm:text-5xl leading-tight mb-4">
              Insights & Resources for<br /><span className="text-gradient-sky">Industrial Packagers</span>
            </h1>
            <p className="text-white/65 font-dm text-base leading-relaxed mb-6">
              Expert articles on export packaging compliance, industrial packaging best practices, and product guides — written by OM India's packaging engineers.
            </p>
            {/* Search */}
            <div className="relative max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type="search"
                placeholder="Search articles…"
                className="w-full bg-white/5 border border-white/15 rounded-lg pl-11 pr-4 py-3 text-white placeholder-white/30 font-dm text-sm focus:outline-none focus:border-[#29ABE2] transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category filter bar */}
      <section className="bg-white border-b border-[#E8EDF3] sticky top-[72px] sm:top-20 z-30">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3">
          <div className="flex flex-wrap justify-center sm:justify-start sm:flex-nowrap gap-2 sm:overflow-x-auto sm:overscroll-x-contain sm:snap-x sm:snap-mandatory sm:scrollbar-hide sm:[-webkit-overflow-scrolling:touch]">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`whitespace-nowrap sm:shrink-0 sm:snap-start px-3 sm:px-4 py-1.5 rounded-full font-dm text-xs font-medium transition-colors ${
                  cat === "All Topics"
                    ? "bg-[#29ABE2] text-white"
                    : "text-[#6B7A8D] hover:text-[#29ABE2] border border-transparent hover:border-[#29ABE2]/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Featured Article */}
              <div className="mb-8">
                <h2 className="font-syne font-bold text-[#0D1B2E] text-xl mb-5">Featured Article</h2>
                <div className="bg-white rounded-2xl overflow-hidden border border-[#E8EDF3] shadow-sm group card-lift">
                  <div className="relative h-64">
                    <Image
                      src={featured.image}
                      alt={`${featured.title} — OM India Blog`}
                      fill className="object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="eager" sizes="(max-width: 1024px) 100vw, 66vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/80 to-transparent" />
                    <span className="absolute top-4 left-4 bg-[#29ABE2] text-white text-xs font-dm font-bold px-3 py-1 rounded-full">
                      Featured
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-[#6B7A8D] font-dm mb-3">
                      <span className="flex items-center gap-1"><Calendar size={11} /> {featured.date}</span>
                      <span className="flex items-center gap-1"><Clock size={11} /> {featured.readTime}</span>
                      <span className="flex items-center gap-1"><Tag size={11} /> {featured.category}</span>
                    </div>
                    <h3 className="font-syne font-bold text-[#0D1B2E] text-xl leading-tight mb-3 group-hover:text-[#29ABE2] transition-colors">
                      {featured.title}
                    </h3>
                    <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed mb-4">{featured.excerpt}</p>
                    <Link href={`/blog/${featured.slug}`}
                      className="btn-primary inline-flex items-center gap-2 px-5 py-2 rounded-lg font-dm font-semibold text-sm text-white">
                      Read Full Article <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Latest Articles */}
              <div>
                <h2 className="font-syne font-bold text-[#0D1B2E] text-xl mb-5">Latest Articles</h2>
                <div className="space-y-4">
                  {rest.map((post) => (
                    <div key={post.id} className="bg-white rounded-xl overflow-hidden border border-[#E8EDF3] card-lift group">
                      <div className="flex">
                        <div className="relative w-32 sm:w-48 shrink-0">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill className="object-cover"
                            loading="lazy" sizes="192px"
                          />
                        </div>
                        <div className="p-5 flex-1">
                          <div className="flex items-center gap-3 text-xs text-[#6B7A8D] font-dm mb-2">
                            <span className="bg-[#29ABE2]/10 text-[#29ABE2] px-2 py-0.5 rounded font-semibold">{post.category}</span>
                            <span className="flex items-center gap-1"><Calendar size={10} /> {post.date}</span>
                          </div>
                          <h3 className="font-syne font-bold text-[#0D1B2E] text-base leading-tight mb-2 group-hover:text-[#29ABE2] transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-[#6B7A8D] font-dm text-xs leading-relaxed mb-3 hidden sm:block line-clamp-2">
                            {post.excerpt}
                          </p>
                          <Link href={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1 text-[#29ABE2] font-dm font-semibold text-xs hover:gap-2 transition-all">
                            Read More <ArrowRight size={12} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Most Popular */}
              <div className="mt-8">
                <h2 className="font-syne font-bold text-[#0D1B2E] text-xl mb-5">Most Popular This Month</h2>
                <div className="space-y-3">
                  {blogPosts.map((post, i) => (
                    <div key={post.id} className="flex items-center gap-4 bg-white rounded-lg p-4 border border-[#E8EDF3] hover:border-[#29ABE2]/30 transition-colors">
                      <span className="font-syne font-extrabold text-[#29ABE2]/30 text-2xl w-8 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-dm font-semibold text-[#0D1B2E] text-sm leading-tight line-clamp-1">{post.title}</h4>
                        <span className="text-[#6B7A8D] text-xs font-dm">{post.readTime} · {post.date}</span>
                      </div>
                      <Link href={`/blog/${post.slug}`} className="text-[#29ABE2] shrink-0">
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Newsletter */}
              <div className="bg-[#0D1B2E] rounded-2xl p-6">
                <h3 className="font-syne font-bold text-white text-lg mb-2">Stay Ahead in Packaging</h3>
                <p className="text-white/60 font-dm text-sm mb-4">
                  Get weekly insights on export packaging, compliance updates, and industry news delivered to your inbox.
                </p>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 font-dm text-sm focus:outline-none focus:border-[#29ABE2] mb-3 transition-colors"
                />
                <button className="w-full btn-primary py-2.5 rounded-lg font-dm font-semibold text-sm text-white">
                  Subscribe
                </button>
                <p className="text-white/30 text-xs font-dm text-center mt-2">No spam, ever. Unsubscribe anytime.</p>
              </div>

              {/* Free Resources */}
              <div className="bg-white rounded-2xl p-6 border border-[#E8EDF3]">
                <h3 className="font-syne font-bold text-[#0D1B2E] text-base mb-4 flex items-center gap-2">
                  <BookOpen size={16} className="text-[#29ABE2]" /> Free Resources
                </h3>
                <div className="space-y-3">
                  {resources.map((res) => (
                    <div key={res.title} className="border border-[#E8EDF3] rounded-lg p-4 hover:border-[#29ABE2]/30 transition-colors">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-[#29ABE2]/10 text-[#29ABE2] text-xs font-dm font-bold px-2 py-0.5 rounded">{res.type}</span>
                        <span className="font-dm font-semibold text-[#0D1B2E] text-xs">{res.title}</span>
                      </div>
                      <p className="text-[#6B7A8D] font-dm text-xs mb-2">{res.desc}</p>
                      <button className="flex items-center gap-1 text-[#29ABE2] font-dm text-xs font-semibold hover:gap-2 transition-all">
                        <Download size={11} /> Download Free
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tag cloud */}
              <div className="bg-[#F4F7FA] rounded-2xl p-6 border border-[#E8EDF3]">
                <h3 className="font-syne font-bold text-[#0D1B2E] text-base mb-4">Browse by Topic</h3>
                <div className="flex flex-wrap gap-2">
                  {topicTags.map((tag) => (
                    <button
                      key={tag}
                      className="bg-white border border-[#E8EDF3] hover:border-[#29ABE2]/40 hover:text-[#29ABE2] text-[#6B7A8D] font-dm text-xs px-3 py-1 rounded-full transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick contact */}
              <div className="bg-gradient-to-br from-[#29ABE2] to-[#1A8EC0] rounded-2xl p-6 text-white">
                <h3 className="font-syne font-bold text-white text-base mb-2">Need Packaging Advice?</h3>
                <p className="text-white/80 font-dm text-sm mb-4">
                  Talk directly to our packaging engineers. Free consultation for your requirements.
                </p>
                <Link href="/contact" className="bg-white text-[#1A8EC0] hover:bg-[#F4F7FA] transition-colors px-4 py-2 rounded-lg font-dm font-semibold text-sm flex items-center gap-2 justify-center">
                  Talk to an Expert <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Success Stories</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl">Real Results for Real Clients</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                client: "Automotive Components Manufacturer",
                challenge: "500+ CKD engine components needing export packaging to Germany with ISPM-15 compliance within 72 hours.",
                result: "Delivered fully compliant seaworthy packaging with zero defects. Consignment cleared Hamburg customs on first attempt.",
              },
              {
                client: "Power Infrastructure Company",
                challenge: "40-tonne transformer requiring ODC packaging for road transport from Pune to Mundra Port, then sea freight to Southeast Asia.",
                result: "Custom steel cradle and wooden casing designed, fabricated, and delivered within 5 days. Zero transit damage reported.",
              },
            ].map((cs) => (
              <div key={cs.client} className="bg-[#F4F7FA] rounded-xl p-6 border border-[#E8EDF3]">
                <div className="font-syne font-bold text-[#29ABE2] text-sm mb-3 uppercase tracking-wider">Case Study</div>
                <h3 className="font-syne font-bold text-[#0D1B2E] text-lg mb-3">{cs.client}</h3>
                <div className="mb-3">
                  <span className="text-xs font-dm font-semibold text-[#6B7A8D] uppercase tracking-wider">Challenge:</span>
                  <p className="text-[#2C4A6E] font-dm text-sm mt-1">{cs.challenge}</p>
                </div>
                <div>
                  <span className="text-xs font-dm font-semibold text-[#29ABE2] uppercase tracking-wider">Result:</span>
                  <p className="text-[#2C4A6E] font-dm text-sm mt-1">{cs.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-gradient-to-r from-[#29ABE2] to-[#1A8EC0]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-syne font-extrabold text-white text-3xl mb-3">
            Ready to Protect Your Next Shipment?
          </h2>
          <p className="text-white/80 font-dm mb-6">
            Put OM India's packaging expertise to work for your export or domestic consignment.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="bg-white text-[#1A8EC0] hover:bg-[#F4F7FA] transition-colors px-8 py-3.5 rounded-lg font-syne font-bold text-sm flex items-center gap-2 shadow-lg">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
            <Link href="/services" className="border-2 border-white/60 hover:border-white text-white px-8 py-3.5 rounded-lg font-syne font-bold text-sm flex items-center gap-2 transition-colors hover:bg-white/10">
              Explore Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
