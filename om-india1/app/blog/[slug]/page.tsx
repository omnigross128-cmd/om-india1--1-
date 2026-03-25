import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag, Share2, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { notFound } from "next/navigation";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `https://www.omindia.co.in/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

// Full blog content map
const blogContent: Record<string, string[]> = {
  "best-industrial-export-packaging-services-india": [
    "Industrial export packaging is far more than placing goods inside a box. It is an engineering discipline that determines whether your machinery, components, or equipment arrive at their destination in perfect condition — or damaged, delayed, and costly. OM India has been delivering best-in-class industrial export packaging services from Pune since 2009, serving manufacturers across Maharashtra and India.",
    "Export packaging must contend with the harshest physical stresses: vibration, compression, moisture ingress, fungal growth, corrosion, and shock loading during sea freight, road transport, and loading/unloading cycles. Standard domestic packaging simply cannot withstand these forces. Industrial export packaging requires ISPM-15 certified timber, multi-layer moisture barriers, VCI (Volatile Corrosion Inhibitor) protection, steel strapping, and precision-engineered load distribution.",
    "OM India's approach begins with a cargo assessment — understanding your product's weight, dimensions, fragility, material sensitivity, and export destination. We then engineer a packaging specification that addresses every risk in your supply chain. From wooden crate fabrication and EPE foam cushioning to vacuum sealing and container lashing, our packaging solutions are designed to meet international standards and survive real-world transport conditions.",
    "Our clients include Atlas Copco, Bajaj, TATA, POSCO, Kirloskar, Ficosa, and Thermax — companies that demand zero compromise on quality. When a 50-tonne machine tool leaves Pune for Germany, or a precision hydraulic system ships to South Korea, our packaging is the last line of defence between your investment and potential damage.",
    "Key differentiators of OM India's export packaging services include ISPM-15 compliance verification, on-site packing at client facilities, comprehensive export documentation, competitive pricing, and 15+ years of hands-on engineering expertise. We also provide container load planning, lashing surveys, and documentation support for customs clearance.",
    "If your business exports industrial machinery, automotive components, energy equipment, or capital goods, OM India is your trusted packaging partner. Contact us today for a free assessment and quotation.",
  ],
  "packaging-service-provider-pune-industrial-safety": [
    "Pune has emerged as one of India's most dynamic industrial and manufacturing hubs — home to automotive giants, precision engineering firms, energy companies, and pharmaceutical manufacturers. With this industrial density comes a critical need: reliable, professional packaging services that protect products through complex domestic and international supply chains.",
    "OM India operates from MIDC Chakan, strategically located at the heart of Pune's industrial belt, providing packaging services to manufacturers across Chakan, Talegaon, Pimpri-Chinchwad, Bhosari, Moshi, Talwade, and beyond. Our proximity to Pune's industrial clusters means faster response times, on-site support, and deep familiarity with the specific export and logistics requirements of Maharashtra's manufacturing sector.",
    "Industrial safety in packaging has multiple dimensions. Physical safety means protecting cargo from mechanical shock, vibration, and compression. Chemical safety means protecting against moisture, oxidation, and corrosion — particularly critical for precision machinery and electronic components. Regulatory safety means ensuring packaging meets ISPM-15 phytosanitary standards, CE marking requirements, and international customs regulations.",
    "OM India's structured approach to packaging safety begins with hazard identification: What can go wrong with this cargo in transit? What is the probability and consequence of each failure mode? This risk-based thinking drives our material selection, crating design, cushioning specification, and lashing plan.",
    "We provide packaging services for diverse industries including automotive (CKD/SKD components, assemblies), energy and power (transformers, turbines, generators), general engineering (machine tools, presses, lathes), pharmaceutical (processing equipment, filling lines), and defence (sensitive equipment requiring specialist handling).",
    "The result is structured industrial packaging that delivers measurable safety outcomes: reduced transit damage claims, improved customs clearance rates, lower insurance premiums, and the confidence that your goods will arrive as intended. Contact OM India for a consultation.",
  ],
  "wooden-box-manufacturer-pune-industrial-transport": [
    "Wooden crates and boxes remain the backbone of industrial export packaging — and for good reason. When properly engineered and constructed from ISPM-15 certified timber, wooden packaging offers unmatched strength-to-weight ratio, customisability, repairability, and cost-effectiveness for heavy industrial cargo.",
    "OM India is a specialist wooden box and crate manufacturer in Pune, producing ISPM-15 heat-treated timber packaging for industrial transport — both domestic and international. Our workshop at MIDC Chakan is equipped with industrial woodworking machinery, timber treatment facilities, and steel fabrication tools to produce crates and boxes to precise engineering specifications.",
    "The design of an industrial wooden crate is a structural engineering exercise. Load paths, panel thickness, joint design, base skid configuration, and internal bracing must all be calculated based on cargo weight, dimensions, and transport mode. A crate designed for air freight has different structural requirements to one designed for sea freight in rough seas. OM India's engineers perform these calculations for every bespoke crate project.",
    "ISPM-15 compliance is non-negotiable for international timber packaging. The International Standards for Phytosanitary Measures No. 15 requires that solid wood packaging materials be heat-treated (HT) or fumigated with methyl bromide (MB) to prevent the transport of invasive wood pests and diseases. Non-compliant packaging is rejected at customs, resulting in costly delays and potential cargo damage.",
    "OM India uses only ISPM-15 certified timber, sourced from approved suppliers and documented with proper heat treatment certificates. All our export crates carry the official IPPC mark (International Plant Protection Convention) confirming compliance — accepted at customs in over 180 countries.",
    "Beyond basic crates, OM India manufactures wooden skids, pallets, saddles, and custom-shaped bases for unusual machinery profiles. We also produce combination packaging — wooden frames with steel reinforcement, or timber crates with built-in shock mounts for highly sensitive equipment. Contact us for a quotation on your wooden packaging requirement.",
  ],
};

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const content = blogContent[post.slug] || [];
  const otherPosts = blogPosts.filter((p) => p.slug !== params.slug);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-0 bg-[#0D1B2E] overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 pb-0">
          <div className="flex items-center gap-2 text-white/40 text-sm font-dm mb-6">
            <Link href="/" className="hover:text-[#29ABE2] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#29ABE2] transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-white/70 truncate max-w-[200px]">{post.title.substring(0, 30)}…</span>
          </div>
          <span className="inline-block bg-[#29ABE2]/15 border border-[#29ABE2]/30 text-[#29ABE2] text-xs font-dm font-semibold px-3 py-1 rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="font-syne font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-5">
            {post.title}
          </h1>
          <div className="flex items-center gap-5 text-white/50 text-sm font-dm pb-8">
            <span className="flex items-center gap-1.5"><Calendar size={13} /> {post.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={13} /> {post.readTime}</span>
            <span className="flex items-center gap-1.5"><Tag size={13} /> {post.category}</span>
          </div>
        </div>
      </section>

      {/* Featured image */}
      <div className="relative h-64 sm:h-80 md:h-96 max-w-4xl mx-auto">
        <Image
          src={post.image}
          alt={`${post.title} — OM India Blog`}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 896px) 100vw, 896px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
      </div>

      {/* Article body */}
      <article className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Content */}
            <div className="lg:col-span-2">
              <p className="text-[#2C4A6E] font-dm text-lg leading-relaxed mb-5 font-medium">
                {post.excerpt}
              </p>
              <div className="space-y-5">
                {content.map((para, i) => (
                  <p key={i} className="text-[#6B7A8D] font-dm leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              {/* Share */}
              <div className="mt-10 pt-6 border-t border-[#E8EDF3] flex items-center gap-4">
                <span className="text-[#6B7A8D] font-dm text-sm">Share this article:</span>
                <div className="flex gap-2">
                  {["LinkedIn", "WhatsApp", "Email"].map((platform) => (
                    <button key={platform}
                      className="px-3 py-1.5 rounded-lg border border-[#E8EDF3] text-[#6B7A8D] hover:border-[#29ABE2]/40 hover:text-[#29ABE2] font-dm text-xs transition-colors flex items-center gap-1">
                      <Share2 size={11} /> {platform}
                    </button>
                  ))}
                </div>
              </div>

              {/* Back link */}
              <Link href="/blog"
                className="inline-flex items-center gap-2 mt-6 text-[#29ABE2] font-dm text-sm font-semibold hover:gap-3 transition-all">
                <ArrowLeft size={14} /> Back to All Articles
              </Link>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* CTA card */}
              <div className="bg-[#0D1B2E] rounded-xl p-5">
                <h3 className="font-syne font-bold text-white text-base mb-2">Need Packaging Help?</h3>
                <p className="text-white/60 font-dm text-xs mb-4 leading-relaxed">
                  Get a free assessment from OM India's packaging engineers for your next project.
                </p>
                <Link href="/contact"
                  className="btn-primary block text-center py-2.5 rounded-lg font-dm font-semibold text-sm text-white">
                  Get Free Quote
                </Link>
              </div>

              {/* Related */}
              <div>
                <h3 className="font-syne font-bold text-[#0D1B2E] text-sm mb-3 uppercase tracking-wider">More Articles</h3>
                <div className="space-y-3">
                  {otherPosts.map((p) => (
                    <Link key={p.id} href={`/blog/${p.slug}`}
                      className="flex gap-3 group p-3 rounded-lg border border-[#E8EDF3] hover:border-[#29ABE2]/30 transition-colors bg-[#F4F7FA]">
                      <div className="relative w-16 h-14 rounded-md overflow-hidden shrink-0">
                        <Image src={p.image} alt={p.title} fill className="object-cover" loading="lazy" sizes="64px" />
                      </div>
                      <div>
                        <p className="text-[#0D1B2E] font-dm text-xs font-semibold leading-tight group-hover:text-[#29ABE2] transition-colors line-clamp-2">
                          {p.title}
                        </p>
                        <span className="text-[#6B7A8D] text-xs font-dm">{p.date}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div className="bg-[#F4F7FA] rounded-xl p-5 border border-[#E8EDF3]">
                <h3 className="font-syne font-bold text-[#0D1B2E] text-sm mb-3">Our Services</h3>
                {["Export Seaworthy Packaging", "Container Lashing", "ODC Packaging", "Industrial Export Packaging"].map((s) => (
                  <Link key={s} href="/services"
                    className="flex items-center gap-2 text-[#6B7A8D] hover:text-[#29ABE2] text-xs font-dm py-1.5 transition-colors border-b border-[#E8EDF3] last:border-0">
                    <ArrowRight size={10} /> {s}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
