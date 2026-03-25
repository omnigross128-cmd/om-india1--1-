import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, Award, Shield, Clock, MapPin, Users, Target, Eye, Heart } from "lucide-react";
import { whyChooseUs, teamMembers } from "@/lib/data";
import ClientLogoStrip from "@/components/ClientLogoStrip";

export const metadata: Metadata = {
  title: "About OM India | Industrial Packaging Company Since 2009 — Pune",
  description:
    "Learn about OM India — Pune's industrial packaging solutions provider since 2009. ISPM-15 compliant export packaging specialists serving major corporates across India from MIDC Chakan.",
  alternates: { canonical: "https://www.omindia.co.in/about" },
};

const milestones = [
  { year: "2009", title: "Founded in Chakan", desc: "OM India established at MIDC Chakan, Pune — serving the growing industrial belt." },
  { year: "2011", title: "First Export Client", desc: "Secured first export packaging contract with a Pune-based automotive components manufacturer." },
  { year: "2013", title: "ODC Capabilities", desc: "Expanded to Over Dimensional Cargo packaging with custom steel fabrication." },
  { year: "2015", title: "ISPM-15 Certification", desc: "Achieved ISPM-15 phytosanitary compliance, enabling international timber packaging." },
  { year: "2017", title: "Corporate Clients", desc: "Onboarded Atlas Copco, Bajaj, and Thermax as key packaging partners." },
  { year: "2019", title: "Pan-India Reach", desc: "Expanded service delivery to Mumbai, Nashik, Aurangabad and other industrial hubs." },
  { year: "2021", title: "500+ Projects", desc: "Crossed 500 successfully delivered industrial packaging projects." },
  { year: "2024", title: "15 Years of Excellence", desc: "Celebrating 15 years of trusted industrial packaging service to Indian industry." },
];

const values = [
  { icon: Shield, title: "Integrity", desc: "We commit to honest assessments of packaging requirements — never over-engineering or under-protecting your cargo." },
  { icon: Target, title: "Precision", desc: "Every crate, skid, and protection layer is engineered to exact specifications for your cargo's unique needs." },
  { icon: Clock, title: "Reliability", desc: "Export schedules are non-negotiable. We deliver on time, every time, with zero compromise on quality." },
  { icon: Heart, title: "Partnership", desc: "We treat each client's cargo as our own — taking personal responsibility for every consignment we pack." },
  { icon: Award, title: "Compliance", desc: "ISPM-15, VCI standards, export documentation — we stay current with all regulatory requirements so you don't have to." },
  { icon: Users, title: "Expertise", desc: "15+ years of hands-on experience with every type of industrial cargo from small precision parts to 100-tonne transformers." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-[#0D1B2E] overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1600&q=80"
            alt="OM India industrial packaging team and facility"
            fill className="object-cover opacity-10"
            priority sizes="100vw"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-white/40 text-sm font-dm mb-6">
            <Link href="/" className="hover:text-[#29ABE2] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">About Us</span>
          </div>
          <div className="max-w-3xl">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">About OM India</span>
            <h1 className="font-syne font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-4">
              Industrial Packaging<br />
              <span className="text-gradient-sky">Experts Since 2009</span>
            </h1>
            <p className="text-white/65 font-dm text-lg leading-relaxed">
              Protecting India's industrial exports with engineering-grade packaging solutions from the heart of Pune's manufacturing belt — MIDC Chakan.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Company Overview</span>
              <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl leading-tight mb-5">
                How OM India Began — A Story of Industrial Purpose
              </h2>
              <p className="text-[#6B7A8D] font-dm leading-relaxed mb-4">
                In 2009, our founders recognised a critical problem facing Pune's fast-growing industrial exporters: packaging was being treated as an afterthought. Machinery was being damaged in transit, consignments were being rejected at international ports due to non-compliant timber, and manufacturers were losing crores in claims and delays.
              </p>
              <p className="text-[#6B7A8D] font-dm leading-relaxed mb-4">
                OM India was established at MIDC Chakan, Pune, with a clear mission: to bring engineering discipline to industrial packaging. Located in the heart of Maharashtra's manufacturing belt, we were ideally positioned to serve the automotive, engineering, and energy sectors clustered across Chakan, Talegaon, Pimpri-Chinchwad, and Bhosari.
              </p>
              <p className="text-[#6B7A8D] font-dm leading-relaxed mb-6">
                Today, 15+ years later, we pack for India's most respected corporates — Atlas Copco, Bajaj, TATA, POSCO, Kirloskar, Ficosa, and Thermax — delivering ISPM-15 compliant seaworthy packaging, container lashing, ODC cargo solutions, and custom industrial packaging across India.
              </p>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-dm font-semibold text-sm text-white">
                Work With Us <ArrowRight size={14} />
              </Link>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden h-[460px] relative">
                <Image
                  src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80"
                  alt="Industrial warehouse with organized cargo packaging operations"
                  fill className="object-cover"
                  loading="lazy" sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/50 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[#0D1B2E] text-white rounded-xl p-5 shadow-xl border border-[#29ABE2]/20">
                <div className="font-syne font-extrabold text-[#29ABE2] text-3xl">500+</div>
                <div className="text-white/60 text-xs font-dm uppercase tracking-wider">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values cards */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-[#0D1B2E] text-white rounded-2xl p-8">
              <Target className="text-[#29ABE2] mb-4" size={32} />
              <h2 className="font-syne font-bold text-xl mb-3">Our Mission</h2>
              <p className="text-white/65 font-dm text-sm leading-relaxed">
                To deliver precision-engineered industrial packaging solutions that protect every consignment, ensure regulatory compliance, and give India's manufacturers the confidence to export to any market in the world.
              </p>
            </div>
            <div className="bg-[#29ABE2] text-white rounded-2xl p-8">
              <Eye className="text-white mb-4" size={32} />
              <h2 className="font-syne font-bold text-xl mb-3">Our Vision</h2>
              <p className="text-white/85 font-dm text-sm leading-relaxed">
                To be recognised as India's most trusted industrial packaging partner — known for technical excellence, zero transit failures, and enabling seamless global trade for Indian manufacturers.
              </p>
            </div>
            <div className="bg-[#1E3A5F] text-white rounded-2xl p-8">
              <Heart className="text-[#29ABE2] mb-4" size={32} />
              <h2 className="font-syne font-bold text-xl mb-3">Our Values</h2>
              <p className="text-white/65 font-dm text-sm leading-relaxed">
                Integrity, Precision, Reliability, Partnership, Compliance, and deep Industry Expertise — these are not slogans. They are the operating principles we demonstrate on every project we undertake.
              </p>
            </div>
          </div>

          {/* Core Values Grid */}
          <div className="text-center mb-10">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">What We Stand For</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">Our Core Values</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-[#E8EDF3] card-lift">
                <div className="w-10 h-10 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-[#29ABE2]" />
                </div>
                <h3 className="font-syne font-bold text-[#0D1B2E] text-base mb-2">{title}</h3>
                <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Why Choose OM India</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">Six Pillars of Our Expertise</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="flex gap-4 p-5 rounded-xl border border-[#E8EDF3] hover:border-[#29ABE2]/30 transition-colors bg-[#F4F7FA]">
                <CheckCircle size={18} className="text-[#29ABE2] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-syne font-bold text-[#0D1B2E] text-sm mb-1">{item.title}</h3>
                  <p className="text-[#6B7A8D] font-dm text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-20 bg-[#0D1B2E] diagonal-stripes">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Our Journey</span>
            <h2 className="font-syne font-bold text-white text-3xl sm:text-4xl">15 Years of Milestones</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-5 left-0 right-0 h-0.5 bg-[#29ABE2]/20" />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {milestones.map((m, i) => (
                <div key={m.year} className="text-center relative">
                  <div className="w-10 h-10 rounded-full bg-[#29ABE2] flex items-center justify-center mx-auto mb-3 font-syne font-bold text-white text-xs shadow-lg">
                    {(i + 1).toString().padStart(2, "0")}
                  </div>
                  <div className="font-syne font-extrabold text-[#29ABE2] text-sm mb-1">{m.year}</div>
                  <h3 className="font-dm font-semibold text-white text-xs mb-1">{m.title}</h3>
                  <p className="text-white/40 font-dm text-xs leading-tight hidden lg:block">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Our People</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl sm:text-4xl">The Team Behind OM India</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center bg-[#F4F7FA] rounded-2xl p-8 border border-[#E8EDF3]">
                <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-3 border-[#29ABE2]/30">
                  <Image
                    src={`https://placehold.co/200x200/0D1B2E/29ABE2?text=${encodeURIComponent(member.role.charAt(0))}`}
                    alt={`${member.name} team photo`}
                    fill className="object-cover"
                    loading="lazy" sizes="80px"
                  />
                </div>
                <h3 className="font-syne font-bold text-[#0D1B2E] text-lg mb-1">{member.name}</h3>
                <p className="text-[#29ABE2] font-dm text-sm font-semibold mb-3">{member.role}</p>
                <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl">Impact by the Numbers</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { value: "2009", label: "Year Founded" },
              { value: "500+", label: "Projects Delivered" },
              { value: "7+", label: "Major Corporate Clients" },
              { value: "12+", label: "Cities Served" },
            ].map((s) => (
              <div key={s.label} className="text-center p-6 bg-white rounded-xl border border-[#E8EDF3]">
                <div className="font-syne font-extrabold text-[#29ABE2] text-3xl sm:text-4xl mb-1">{s.value}</div>
                <div className="text-[#6B7A8D] font-dm text-xs uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Clients */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-8">
          <div className="text-center">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Our Partners</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl">Trusted by Industry Leaders</h2>
            <p className="text-[#6B7A8D] font-dm text-sm mt-2">We serve India's most respected industrial corporations with precision and trust.</p>
            <div className="sky-line mx-auto mt-3" />
          </div>
        </div>
        <ClientLogoStrip />
      </section>

      {/* CSR */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Our Responsibility</span>
          <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl mb-4">Our Commitment to the Community</h2>
          <div className="sky-line mx-auto mb-6" />
          <p className="text-[#6B7A8D] font-dm leading-relaxed mb-4">
            OM India operates with a strong sense of environmental and social responsibility. We source timber only from certified, sustainably managed forests and comply fully with ISPM-15 phytosanitary regulations to prevent the spread of invasive species through international trade.
          </p>
          <p className="text-[#6B7A8D] font-dm leading-relaxed mb-4">
            We actively minimise packaging material wastage through precision-cut design and material reuse programmes at our Chakan facility. Our operations generate minimal industrial waste, and we continuously invest in cleaner fabrication processes.
          </p>
          <p className="text-[#6B7A8D] font-dm leading-relaxed">
            As a proud member of the MIDC Chakan industrial community, OM India employs local skilled labour and supports skills training for welders, carpenters, and packaging technicians — contributing to the livelihoods of families in Khed Taluka.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#29ABE2] to-[#1A8EC0]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-syne font-extrabold text-white text-3xl sm:text-4xl mb-3">
            Ready to Work With OM India?
          </h2>
          <p className="text-white/80 font-dm mb-6">
            Backed by 15+ years of expertise and trust from India's leading manufacturers. Let us protect your next shipment.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="bg-white text-[#1A8EC0] hover:bg-[#F4F7FA] transition-colors px-8 py-3.5 rounded-lg font-syne font-bold text-sm flex items-center gap-2 shadow-lg">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
            <Link href="/services" className="border-2 border-white/60 hover:border-white text-white px-8 py-3.5 rounded-lg font-syne font-bold text-sm flex items-center gap-2 transition-colors hover:bg-white/10">
              Explore Our Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
