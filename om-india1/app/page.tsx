import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone, Shield, Award, Clock, MapPin, ChevronRight, Ship} from "lucide-react";
import { products, testimonials, blogPosts, whyChooseUs } from "@/lib/data";
import StatsBar from "@/components/StatsBar";
import ClientLogoStrip from "@/components/ClientLogoStrip";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import BlogCard from "@/components/BlogCard";
import { Droplets, ShieldCheck, Globe } from "lucide-react";
import Counter from "@/components/counter";
import { Package, Truck, Anchor, Factory } from "lucide-react";

export const metadata: Metadata = {
  title: "OM INDIA | Best Industrial Packaging Solutions in Pune",
  description:
    "OM INDIA — Pune's leading industrial packaging company since 2009. Export seaworthy packaging, container lashing, ODC cargo packaging & EPE foam solutions. Get a free quote today.",
  alternates: { canonical: "https://www.omindia.co.in" },
};

const industries = [
  { icon: Factory, label: "Automotive", desc: "CKD/SKD parts, assemblies, engine components" },
  { icon: Package, label: "Engineering", desc: "Heavy machinery, presses, machine tools" },
  { icon: Ship, label: "Energy & Power", desc: "Transformers, turbines, generators" },
  { icon: Anchor, label: "Defence", desc: "Sensitive equipment, armoured vehicles" },
  { icon: Truck, label: "Pharma", desc: "Pharmaceutical machinery, clean-room equipment" },
  { icon: Shield, label: "Steel & Metal", desc: "Coils, sheets, structural components" },
];

const processSteps = [
  { step: "01", title: "Requirement Assessment", desc: "Our engineers evaluate your cargo specifications, destination, transport mode, and compliance requirements." },
  { step: "02", title: "Custom Design", desc: "We engineer a bespoke packaging solution using the right materials, dimensions, and protection layers." },
  { step: "03", title: "Material Procurement", desc: "We source ISPM-15 certified timber, EPE foam, VCI films, and hardware from trusted suppliers." },
  { step: "04", title: "Fabrication & Packing", desc: "Skilled craftsmen fabricate and pack your cargo with precision at our facility or on-site at yours." },
  { step: "05", title: "Quality & Dispatch", desc: "Final quality inspection, marking, documentation, and coordination with your freight forwarder." },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════════════════════════════ HERO SECTION ═══════════════════════════════ */}
      <section className="relative min-h-screen flex items-center bg-[#0D1B2E] overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute inset-0 diagonal-stripes" />
        {/* Sky glow */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-[#29ABE2]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-[#29ABE2]/5 blur-3xl pointer-events-none" />

        {/* Hero background image with overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&q=80"
            alt="Industrial packaging warehouse with cargo and wooden crates"
            fill
            className="object-cover opacity-15"
            priority
            fetchPriority="high"
            sizes="100vw"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#29ABE2]/10 border border-[#29ABE2]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#29ABE2] animate-pulse" />
              <span className="text-[#29ABE2] text-xs font-dm font-semibold uppercase tracking-widest">
                Trusted Since 2009 · MIDC Chakan, Pune
              </span>
            </div>

            {/* H1 with primary keyword */}
            <h1 className="font-syne font-extrabold text-white leading-[1.1] mb-5">
              <span className="block text-5xl sm:text-6xl lg:text-7xl">Industrial Packaging</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-gradient-sky">Solutions</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-white/90">You Can Trust</span>
            </h1>

            {/* H2 value statement */}
            <p className="text-[#5AC3EC] font-syne font-semibold text-lg sm:text-xl mb-4">
              Protecting cargo across India — Seaworthy, Export & Custom Packaging
            </p>
            <p className="text-white/65 font-dm text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
              OM India delivers ISPM-15 compliant export packaging, container lashing, ODC cargo solutions, and custom industrial packaging from our Chakan facility — serving Pune, Mumbai, and clients pan-India since 2009.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/contact"
                className="btn-primary flex items-center gap-2 px-7 py-3.5 rounded-lg font-syne font-bold text-white text-sm">
                Get Free Quote <ArrowRight size={16} />
              </Link>
              <Link href="/products"
                className="btn-outline flex items-center gap-2 px-7 py-3.5 rounded-lg font-syne font-bold text-sm">
                View Products <Package size={16} />
              </Link>
            </div>

            {/* Floating stat chips */}
            <div className="flex flex-wrap gap-3">
              {[
                { label: "15+ Years", sub: "Experience" },
                { label: "500+ Projects", sub: "Delivered" },
                { label: "7 Major Clients", sub: "Including TATA & Bajaj" },
                { label: "Pan-India", sub: "Service Coverage" },
              ].map((chip) => (
                <div key={chip.label}
                  className="bg-white/5 border border-[#29ABE2]/20 rounded-lg px-4 py-2 backdrop-blur-sm">
                  <div className="font-syne font-bold text-white text-sm">{chip.label}</div>
                  <div className="text-white/50 text-xs font-dm">{chip.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-white/40 text-xs font-dm">Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#29ABE2] to-transparent" />
        </div>
      </section>

      {/* ═══════════════════════════════ STATS BAR ═══════════════════════════════ */}
      <StatsBar />

      {/* ═══════════════════════════════ PAIN POINTS ═══════════════════════════════ */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">The Challenge</span>
              <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl leading-tight mb-4">
                Poor Packaging Costs You More Than You Think
              </h2>
              <p className="text-[#6B7A8D] font-dm leading-relaxed mb-6">
                Industrial cargo damaged in transit means delayed projects, insurance battles, unhappy customers, and regulatory penalties. Most manufacturers underestimate packaging until something goes wrong.
              </p>
              <div className="space-y-3">
                {[
                  "Cargo damage during sea or road transport",
                  "Non-compliant timber rejected at port customs",
                  "Moisture and corrosion destroying precision machinery",
                  "ODC loads shifting and causing transit accidents",
                  "Delayed shipments due to inadequate documentation",
                ].map((pain) => (
                  <div key={pain} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs shrink-0 mt-0.5">✗</span>
                    <span className="text-[#2C4A6E] font-dm text-sm">{pain}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="bg-white rounded-2xl p-8 border border-[#E8EDF3] shadow-sm">
                <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">The OM India Difference</span>
                <h3 className="font-syne font-bold text-[#0D1B2E] text-2xl mb-4">
                  Engineering-Grade Protection for Every Consignment
                </h3>
                <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed mb-5">
                  OM India's packaging engineers design solutions specifically for your cargo, route, and compliance requirements — eliminating guesswork and protecting your investment.
                </p>
                {[
                  "ISPM-15 certified timber — globally accepted",
                  "Custom-engineered crates, skids & saddles",
                  "Multi-layer moisture & corrosion protection",
                  "On-site packing at your facility",
                  "Full documentation and marking support",
                ].map((sol) => (
                  <div key={sol} className="flex items-start gap-3 mb-2">
                    <CheckCircle size={15} className="text-[#29ABE2] shrink-0 mt-0.5" />
                    <span className="text-[#2C4A6E] font-dm text-sm">{sol}</span>
                  </div>
                ))}
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2 mt-5 px-6 py-2.5 rounded-lg font-dm font-semibold text-sm text-white">
                  Solve My Packaging Challenge <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

  <section className="py-20 bg-[#0D1B2E] diagonal-stripes">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">
      <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">
        What We Offer
      </span>
      <h2 className="font-syne font-bold text-white text-3xl sm:text-4xl">
        Our Core Services
      </h2>
      <div className="sky-line mx-auto mt-3" />
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

  {[
    {
      title: "Export Packaging",
      desc: "Seaworthy, ISPM-15 compliant packaging for global exports.",
      icon: Package,
    },
    {
      title: "ODC Packaging",
      desc: "Heavy & over-dimensional cargo packaging solutions.",
      icon: Truck,
    },
    {
      title: "Container Lashing",
      desc: "Secure cargo fastening for safe transport.",
      icon: Anchor,
    },
    {
      title: "On-Site Packing",
      desc: "Professional packing at your facility.",
      icon: Factory,
    },
  ].map((service) => {
    const Icon = service.icon;

    return (
      <div
        key={service.title}
        className="group bg-[#162640] rounded-xl p-6 border border-[#29ABE2]/20 hover:border-[#29ABE2]/50 transition-all card-lift"
      >
        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center mb-4">
          <Icon size={22} className="text-[#29ABE2] group-hover:scale-110 transition" />
        </div>

        {/* Title */}
        <h3 className="font-syne font-bold text-white text-base mb-2 group-hover:text-[#29ABE2] transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-white/60 font-dm text-sm">
          {service.desc}
        </p>
      </div>
    );
  })}

</div>
  </div>
</section>

      {/* ═══════════════════════════════ FEATURED PRODUCTS ═══════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-2">Our Solutions</span>
              <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">Most Popular Solutions</h2>
              <div className="sky-line mt-3" />
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 text-[#29ABE2] font-dm font-semibold text-sm hover:gap-3 transition-all shrink-0">
              Explore All Products <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ CLIENTS LOGO STRIP ═══════════════════════════════ */}
      <section className="py-12 bg-[#F4F7FA] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-6">
          <p className="text-center text-[#6B7A8D] font-dm text-sm uppercase tracking-widest font-medium">
            Trusted by Industry Leaders
          </p>
        </div>
        <ClientLogoStrip />
      </section>

      {/* ═══════════════════════════════ ABOUT TEASER ═══════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden h-[420px]">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                  alt="OM India industrial packaging facility in Chakan, Pune"
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0D1B2E]/40 to-transparent" />
              </div>
              {/* Stat overlay card */}
              <div className="absolute -bottom-5 -right-5 bg-[#29ABE2] text-white rounded-xl px-6 py-4 shadow-xl">
                <div className="font-syne font-extrabold text-3xl">2009</div>
                <div className="font-dm text-xs text-white/80 uppercase tracking-wider">Founded in Pune</div>
              </div>
              {/* ISO badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
                <div className="font-syne font-bold text-[#0D1B2E] text-xs">ISPM-15</div>
                <div className="text-[#29ABE2] text-[10px] font-dm">Compliant</div>
              </div>
            </div>

            {/* Text */}
            <div>
              <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Who We Are</span>
              <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl leading-tight mb-4">
                Packaging Experts Since 2009 — Built on Trust, Precision & Industry Knowledge
              </h2>
              <p className="text-[#6B7A8D] font-dm leading-relaxed mb-4">
                OM India was established in 2009 at MIDC Chakan, Pune — India's premier automotive and industrial manufacturing hub. We identified a critical gap: manufacturers needed a reliable, engineering-savvy packaging partner who understood export regulations, international standards, and the unique demands of industrial cargo.
              </p>
              <p className="text-[#6B7A8D] font-dm leading-relaxed mb-6">
                Today, we serve 7+ major corporations including Atlas Copco, Bajaj, TATA, and Thermax — delivering seaworthy packaging, ODC solutions, container lashing, and custom packaging across Pune, Mumbai, and pan-India.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-7">
                {[
                  { icon: Award, text: "15+ Years Experience" },
                  { icon: Shield, text: "ISPM-15 Certified" },
                  { icon: Clock, text: "On-Time Delivery" },
                  { icon: MapPin, text: "Pan-India Service" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2">
                    <Icon size={16} className="text-[#29ABE2] shrink-0" />
                    <span className="text-[#2C4A6E] font-dm text-sm font-medium">{text}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-dm font-semibold text-sm text-white">
                Our Story <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ HOW IT WORKS ═══════════════════════════════ */}
      <section className="py-20 bg-[#0D1B2E] diagonal-stripes">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Our Process</span>
            <h2 className="font-syne font-bold text-white text-3xl sm:text-4xl">How OM India Works</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((step, i) => (
              <div key={step.step} className="relative">
                <div className="bg-[#162640] border border-[#29ABE2]/15 rounded-xl p-5 h-full hover:border-[#29ABE2]/40 transition-colors">
                  <div className="font-syne font-extrabold text-[#29ABE2]/30 text-3xl mb-3">{step.step}</div>
                  <h3 className="font-syne font-bold text-white text-sm mb-2">{step.title}</h3>
                  <p className="text-white/50 font-dm text-xs leading-relaxed">{step.desc}</p>
                </div>
                {i < processSteps.length - 1 && (
                  <ChevronRight className="hidden lg:block absolute top-1/2 -right-2 -translate-y-1/2 text-[#29ABE2]/30 z-10" size={16} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-7 py-3 rounded-lg font-syne font-bold text-white text-sm">
              Start Your Packaging Project <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ WHY CHOOSE US ═══════════════════════════════ */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Why OM India</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">Six Reasons to Choose Us</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 border border-[#E8EDF3] card-lift">
                <div className="w-11 h-11 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center mb-4">
                  <CheckCircle size={20} className="text-[#29ABE2]" />
                </div>
                <h3 className="font-syne font-bold text-[#0D1B2E] text-base mb-2">{item.title}</h3>
                <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">
      <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">
        Safety First
      </span>
      <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">
        Protection. Compliance. Confidence.
      </h2>
      <div className="sky-line mx-auto mt-3" />
      <p className="text-[#6B7A8D] font-dm text-sm mt-4 max-w-2xl mx-auto">
        Every packaging solution is engineered to protect your cargo against environmental risks, corrosion, and global compliance challenges.
      </p>
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-6">

      {/* Moisture Protection */}
      <div className="group bg-[#F4F7FA] rounded-2xl p-6 border border-[#E8EDF3] hover:border-[#29ABE2]/40 transition-all card-lift relative overflow-hidden">

        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center mb-4 group-hover:bg-[#29ABE2]/20 transition-colors">
          <Droplets className="text-[#29ABE2]" size={22} />
        </div>

        <h3 className="font-syne font-bold text-[#0D1B2E] text-lg mb-2">
          Moisture Protection
        </h3>

        <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">
          Multi-layer packaging using VCI films, vacuum sealing, and desiccants ensures complete protection against humidity and water exposure during transit.
        </p>

        {/* Bottom highlight */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#29ABE2] to-[#5AC3EC] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
      </div>

      {/* Corrosion Prevention */}
      <div className="group bg-[#F4F7FA] rounded-2xl p-6 border border-[#E8EDF3] hover:border-[#29ABE2]/40 transition-all card-lift relative overflow-hidden">

        <div className="w-12 h-12 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center mb-4 group-hover:bg-[#29ABE2]/20 transition-colors">
          <ShieldCheck className="text-[#29ABE2]" size={22} />
        </div>

        <h3 className="font-syne font-bold text-[#0D1B2E] text-lg mb-2">
          Corrosion Prevention
        </h3>

        <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">
          Advanced anti-corrosion techniques including VCI coatings and sealed environments prevent rust formation on sensitive machinery and metal components.
        </p>

        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#29ABE2] to-[#5AC3EC] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
      </div>

      {/* Export Compliance */}
      <div className="group bg-[#F4F7FA] rounded-2xl p-6 border border-[#E8EDF3] hover:border-[#29ABE2]/40 transition-all card-lift relative overflow-hidden">

        <div className="w-12 h-12 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center mb-4 group-hover:bg-[#29ABE2]/20 transition-colors">
          <Globe className="text-[#29ABE2]" size={22} />
        </div>

        <h3 className="font-syne font-bold text-[#0D1B2E] text-lg mb-2">
          Export Compliance
        </h3>

        <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">
          ISPM-15 certified materials, proper markings, and complete documentation ensure smooth customs clearance in over 180+ countries worldwide.
        </p>

        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#29ABE2] to-[#5AC3EC] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
      </div>

    </div>

  </div>
</section>



<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

    {/* LEFT IMAGE */}
    <div className="relative">
      <div className="relative h-[420px] rounded-2xl overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
          alt="Industrial packaging work"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0D1B2E]/40 to-transparent" />
      </div>

      {/* Floating Badge */}
      <div className="absolute -bottom-5 -left-5 bg-[#29ABE2] text-white px-6 py-4 rounded-xl shadow-lg">
        <div className="font-syne text-2xl font-extrabold">500+</div>
        <div className="text-xs font-dm uppercase">Projects Completed</div>
      </div>
    </div>

    {/* RIGHT CONTENT */}
    <div>

      <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">
        Trust & Reliability
      </span>

      <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl mb-6">
        Why Industries Trust OM India
      </h2>

      <p className="text-[#6B7A8D] font-dm mb-8">
        From precision engineering to global compliance, OM India delivers packaging solutions
        that ensure safety, reliability, and efficiency across every shipment.
      </p>

      {/* POINTS */}
      <div className="grid sm:grid-cols-2 gap-4">

        {[
          "Zero Damage Delivery",
          "Fast Turnaround",
          "Expert Engineers",
          "Global Compliance"
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-3 bg-[#F4F7FA] p-4 rounded-lg border border-[#E8EDF3] hover:border-[#29ABE2]/40 transition"
          >
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#29ABE2]/10 text-[#29ABE2] text-sm">
              ✓
            </div>
            <h3 className="font-dm font-semibold text-[#0D1B2E] text-sm">
              {item}
            </h3>
          </div>
        ))}

      </div>

    </div>

  </div>
</section>

      <section className="py-20 bg-[#0D1B2E] diagonal-stripes">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">
      <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">
        Success Stories
      </span>
      <h2 className="font-syne font-bold text-white text-3xl sm:text-4xl">
        Real Case Studies. Real Results.
      </h2>
      <div className="sky-line mx-auto mt-3" />
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-2 gap-8">

      {/* Case 1 */}
      <div className="group bg-[#162640] border border-[#29ABE2]/20 rounded-2xl p-7 hover:border-[#29ABE2]/50 transition-all card-lift">

        {/* Tag */}
        <div className="inline-block bg-[#29ABE2]/10 text-[#29ABE2] text-xs font-dm font-semibold px-3 py-1 rounded-full mb-4">
          Automotive Industry
        </div>

        {/* Title */}
        <h3 className="font-syne font-bold text-white text-xl mb-3">
          Export Packaging for Germany
        </h3>

        {/* Challenge */}
        <p className="text-white/60 font-dm text-sm mb-4">
          <span className="text-white font-semibold">Challenge:</span> 500+ engine components needed safe export packaging with strict ISPM-15 compliance.
        </p>

        {/* Result */}
        <p className="text-white/60 font-dm text-sm mb-6">
          <span className="text-[#29ABE2] font-semibold">Result:</span> Delivered zero-damage shipment with first-time customs clearance.
        </p>

        {/* Highlight stat */}
        <div className="text-3xl font-syne font-extrabold text-[#29ABE2] mb-2">
          0% Damage
        </div>
        <div className="text-white/40 text-xs font-dm uppercase tracking-wider">
          Successful Export Delivery
        </div>
      </div>

      {/* Case 2 */}
      <div className="group bg-[#162640] border border-[#29ABE2]/20 rounded-2xl p-7 hover:border-[#29ABE2]/50 transition-all card-lift">

        {/* Tag */}
        <div className="inline-block bg-[#29ABE2]/10 text-[#29ABE2] text-xs font-dm font-semibold px-3 py-1 rounded-full mb-4">
          Power Sector
        </div>

        {/* Title */}
        <h3 className="font-syne font-bold text-white text-xl mb-3">
          40-Ton Transformer Packaging
        </h3>

        {/* Challenge */}
        <p className="text-white/60 font-dm text-sm mb-4">
          <span className="text-white font-semibold">Challenge:</span> Heavy ODC cargo required safe transport from Pune to port without movement damage.
        </p>

        {/* Result */}
        <p className="text-white/60 font-dm text-sm mb-6">
          <span className="text-[#29ABE2] font-semibold">Result:</span> Custom steel + wooden structure ensured zero transit issues.
        </p>

        {/* Highlight stat */}
        <div className="text-3xl font-syne font-extrabold text-[#29ABE2] mb-2">
          40 Ton
        </div>
        <div className="text-white/40 text-xs font-dm uppercase tracking-wider">
          Heavy Cargo Secured
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="text-center mt-12">
      <p className="text-white/60 font-dm mb-4">
        Want similar results for your shipment?
      </p>
      <a
        href="/contact"
        className="inline-flex items-center gap-2 bg-[#29ABE2] hover:bg-[#1A8EC0] text-white px-6 py-3 rounded-lg font-syne font-bold text-sm transition-all"
      >
        Get Free Consultation →
      </a>
    </div>

  </div>
</section>

      {/* ═══════════════════════════════ INDUSTRIES ═══════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Industries We Serve</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">Built for Your Industry</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="text-center p-5 rounded-xl border border-[#E8EDF3] hover:border-[#29ABE2]/40 hover:bg-[#F4F7FA] transition-all group">
                <div className="w-12 h-12 rounded-full bg-[#29ABE2]/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-[#29ABE2]/20 transition-colors">
                  <Icon size={22} className="text-[#29ABE2]" />
                </div>
                <h3 className="font-syne font-bold text-[#0D1B2E] text-sm mb-1">{label}</h3>
                <p className="text-[#6B7A8D] font-dm text-xs leading-snug">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/services" className="inline-flex items-center gap-2 text-[#29ABE2] font-dm font-semibold text-sm hover:gap-3 transition-all border border-[#29ABE2]/30 px-5 py-2.5 rounded-lg hover:bg-[#29ABE2]/5">
              Find Your Solution <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ TESTIMONIALS ═══════════════════════════════ */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Client Reviews</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">What Our Clients Say</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => <TestimonialCard key={t.id} testimonial={t} />)}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ BLOG POSTS ═══════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-2">From Our Blog</span>
              <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">Latest Insights</h2>
              <div className="sky-line mt-3" />
            </div>
            <Link href="/blog" className="inline-flex items-center gap-2 text-[#29ABE2] font-dm font-semibold text-sm hover:gap-3 transition-all shrink-0">
              View All Articles <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((p) => <BlogCard key={p.id} post={p} featured />)}
          </div>
        </div>
      </section>

   

<section className="py-20 bg-[#F4F7FA]">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">
      <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">
        Transformation
      </span>
      <h2 className="font-syne font-bold text-3xl sm:text-4xl text-[#0D1B2E]">
        Before vs After OM India
      </h2>
      <div className="sky-line mx-auto mt-3" />
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-2 gap-8 items-center">

      {/* BEFORE */}
      <div className="relative group rounded-2xl overflow-hidden border border-[#E8EDF3] card-lift">

        <div className="relative h-[320px]">
          <Image
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80"
            alt="Damaged cargo"
            fill
            className="object-cover group-hover:scale-105 transition duration-500"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Label */}
          <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            BEFORE
          </div>

          {/* Content */}
          <div className="absolute bottom-0 p-6">
            <h3 className="text-white font-syne text-xl font-bold mb-2">
              Unprotected Packaging
            </h3>
            <p className="text-white/80 text-sm font-dm">
              Cargo damage, moisture exposure, delays & compliance issues.
            </p>
          </div>
        </div>

      </div>

      {/* AFTER */}
      <div className="relative group rounded-2xl overflow-hidden border border-[#E8EDF3] card-lift">

        <div className="relative h-[320px]">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
            alt="Safe packaged cargo"
            fill
            className="object-cover group-hover:scale-105 transition duration-500"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-[#0D1B2E]/50" />

          {/* Label */}
          <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            AFTER
          </div>

          {/* Content */}
          <div className="absolute bottom-0 p-6">
            <h3 className="text-white font-syne text-xl font-bold mb-2">
              OM India Protection
            </h3>
            <p className="text-white/80 text-sm font-dm">
              Safe delivery, zero damage, full compliance & smooth export.
            </p>
          </div>
        </div>

      </div>

    </div>

    {/* Bottom Highlight */}
    <div className="text-center mt-12">
      <p className="text-[#6B7A8D] font-dm">
        The difference is not packaging — it's engineering.
      </p>
    </div>

  </div>
</section>

      {/* ═══════════════════════════════ IMPACT NUMBERS ═══════════════════════════════ */}
      <section className="py-16 bg-[#0D1B2E] diagonal-stripes">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-10">
      <h2 className="font-syne font-bold text-white text-3xl">
        By the Numbers
      </h2>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">

      {[
        { value: "15+", label: "Years Active" },
        { value: "500+", label: "Projects" },
        { value: "7+", label: "Key Clients" },
        { value: "12+", label: "Service Cities" },
        { value: "100%", label: "ISPM-15" },
        { value: "24hr", label: "Quote Turnaround" },
      ].map((item) => (
        <div key={item.label} className="group">

          {/* Counter */}
          <div className="font-syne font-extrabold text-[#29ABE2] text-3xl sm:text-4xl group-hover:scale-110 transition">
            <Counter value={item.value} />
          </div>

          {/* Label */}
          <div className="text-white/50 font-dm text-xs mt-1 uppercase tracking-wider">
            {item.label}
          </div>

        </div>
      ))}

    </div>
  </div>
</section>

      <section className="py-20 bg-[#F4F7FA]">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">
      <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">
        Our Strength
      </span>
      <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">
        Equipment & Infrastructure
      </h2>
      <div className="sky-line mx-auto mt-3" />
      <p className="text-[#6B7A8D] font-dm text-sm mt-4 max-w-2xl mx-auto">
        Advanced facilities, modern machinery, and skilled manpower ensure precision, safety, and efficiency in every packaging project.
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* Workshop */}
      <div className="group bg-white rounded-2xl overflow-hidden border border-[#E8EDF3] card-lift">
        <div className="relative h-56">
          <img
            src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800"
            alt="Industrial workshop"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/70 to-transparent" />
        </div>
        <div className="p-6">
          <h3 className="font-syne font-bold text-[#0D1B2E] text-lg mb-2">
            Workshop Facility
          </h3>
          <p className="text-[#6B7A8D] font-dm text-sm">
            Fully equipped fabrication unit at MIDC Chakan for wooden crates, pallets, and custom packaging solutions.
          </p>
        </div>
      </div>

      {/* Machinery */}
      <div className="group bg-white rounded-2xl overflow-hidden border border-[#E8EDF3] card-lift">
        <div className="relative h-56">
          <img
            src="https://images.unsplash.com/photo-1581091870622-6caa3c1b6f1a?w=800"
            alt="Industrial machinery"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/70 to-transparent" />
        </div>
        <div className="p-6">
          <h3 className="font-syne font-bold text-[#0D1B2E] text-lg mb-2">
            Advanced Machinery
          </h3>
          <p className="text-[#6B7A8D] font-dm text-sm">
            Modern cutting, drilling, and fabrication equipment ensures precision and durability for heavy-duty packaging.
          </p>
        </div>
      </div>

      {/* Team */}
      <div className="group bg-white rounded-2xl overflow-hidden border border-[#E8EDF3] card-lift">
        <div className="relative h-56">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800"
            alt="Skilled team"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/70 to-transparent" />
        </div>
        <div className="p-6">
          <h3 className="font-syne font-bold text-[#0D1B2E] text-lg mb-2">
            Skilled Team
          </h3>
          <p className="text-[#6B7A8D] font-dm text-sm">
            Experienced engineers and technicians ensure every packaging solution meets industry standards and safety requirements.
          </p>
        </div>
      </div>

    </div>

  </div>
</section>

      {/* ═══════════════════════════════ FINAL CTA BANNER ═══════════════════════════════ */}
      <section className="py-20 bg-gradient-to-r from-[#29ABE2] to-[#1A8EC0] relative overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-syne font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl mb-4">
            Have Custom Packaging Requirements?
          </h2>
          <p className="text-white/80 font-dm text-lg mb-2">
            Ready to transform how your industrial cargo travels — safely, compliantly, and on time?
          </p>
          <p className="text-white/70 font-dm text-sm mb-8">
            Talk to our packaging engineers today. We'll design a solution that protects your cargo and your business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact"
              className="bg-white text-[#1A8EC0] hover:bg-[#F4F7FA] transition-colors px-8 py-3.5 rounded-lg font-syne font-bold text-sm flex items-center gap-2 shadow-lg">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
            <a href="tel:+919823681393"
              className="border-2 border-white/50 hover:border-white text-white px-8 py-3.5 rounded-lg font-syne font-bold text-sm flex items-center gap-2 transition-colors hover:bg-white/10">
              <Phone size={16} /> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
