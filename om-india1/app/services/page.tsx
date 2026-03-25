import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, Ship, Anchor, Package, Factory } from "lucide-react";
import { services, serviceLocations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Industrial Packaging Services | Export, ODC, Container Lashing — OM India Pune",
  description:
    "OM India's industrial packaging services include Export Seaworthy Packaging, Container Lashing, ODC Packaging & Industrial Export Packaging across Pune, Mumbai and India.",
  alternates: { canonical: "https://www.omindia.co.in/services" },
};

const iconMap: Record<string, React.ElementType> = {
  Ship, Anchor, Package, Factory,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-[#0D1B2E] overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1588421357574-87938a86fa28?w=1600&q=80"
            alt="Industrial packaging and shipping services"
            fill className="object-cover opacity-10"
            priority sizes="100vw"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-white/40 text-sm font-dm mb-6">
            <Link href="/" className="hover:text-[#29ABE2] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Services</span>
          </div>
          <div className="max-w-2xl">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">What We Do</span>
            <h1 className="font-syne font-extrabold text-white text-4xl sm:text-5xl leading-tight mb-4">
              Industrial Packaging<br /><span className="text-gradient-sky">Services for Every Need</span>
            </h1>
            <p className="text-white/65 font-dm text-base leading-relaxed mb-6">
              Four core service areas. One trusted partner. OM India delivers end-to-end industrial packaging solutions across Pune, Mumbai, and pan-India for export, domestic, and ODC cargo.
            </p>
            {/* Service location pills */}
            <div className="flex flex-wrap gap-2">
              {serviceLocations.slice(0, 6).map((loc) => (
                <span key={loc} className="bg-[#29ABE2]/10 border border-[#29ABE2]/20 text-[#5AC3EC] text-xs font-dm px-3 py-1 rounded-full">
                  {loc}
                </span>
              ))}
              <span className="text-white/40 text-xs font-dm px-2 py-1">+more</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((service, i) => {
        const Icon = iconMap[service.icon] || Package;
        const isEven = i % 2 === 0;
        return (
          <section key={service.id} id={service.slug} className={`py-20 ${isEven ? "bg-white" : "bg-[#F4F7FA]"}`}>
            <div className="max-w-7xl mx-auto px-6">
              {/* Service Header */}
              <div className="flex items-start gap-4 mb-10">
                <div className="w-14 h-14 rounded-xl bg-[#29ABE2] flex items-center justify-center shrink-0">
                  <Icon size={26} className="text-white" />
                </div>
                <div>
                  <div className="text-[#29ABE2] font-dm text-xs font-semibold uppercase tracking-widest mb-1">
                    Service 0{service.id}
                  </div>
                  <h2 className="font-syne font-bold text-[#0D1B2E] text-2xl sm:text-3xl">{service.title}</h2>
                </div>
              </div>

              {/* 2-column layout */}
              <div className="grid lg:grid-cols-2 gap-10 mb-10">
                {/* Description */}
                <div>
                  <p className="text-[#6B7A8D] font-dm leading-relaxed text-base mb-6">{service.description}</p>

                  {/* Applications */}
                  <div>
                    <h3 className="font-syne font-bold text-[#0D1B2E] text-base mb-3">Common Applications</h3>
                    <div className="flex flex-wrap gap-2">
                      {service.applications.map((app) => (
                        <span key={app} className="bg-[#0D1B2E]/5 text-[#2C4A6E] font-dm text-xs px-3 py-1.5 rounded-full border border-[#E8EDF3]">
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Features checklist */}
                <div className="bg-white rounded-xl p-6 border border-[#E8EDF3] shadow-sm">
                  <h3 className="font-syne font-bold text-[#0D1B2E] text-base mb-4">Key Features & Capabilities</h3>
                  <div className="space-y-3">
                    {service.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-3">
                        <CheckCircle size={15} className="text-[#29ABE2] shrink-0 mt-0.5" />
                        <span className="text-[#2C4A6E] font-dm text-sm">{feat}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" className="btn-primary mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-dm font-semibold text-sm text-white w-full justify-center">
                    Enquire About This Service <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Service locations */}
              <div className="pt-6 border-t border-[#E8EDF3]">
                <p className="text-[#6B7A8D] font-dm text-xs uppercase tracking-widest font-medium mb-3">
                  Available in:
                </p>
                <div className="flex flex-wrap gap-2">
                  {serviceLocations.map((loc) => (
                    <span key={loc} className="bg-[#29ABE2]/8 border border-[#29ABE2]/15 text-[#1A8EC0] font-dm text-xs px-3 py-1 rounded-full font-medium">
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Why choose section */}
      <section className="py-16 bg-[#0D1B2E] diagonal-stripes">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Our Advantage</span>
              <h2 className="font-syne font-bold text-white text-3xl sm:text-4xl leading-tight mb-4">
                The Challenge in Industrial Packaging — Solved
              </h2>
              <p className="text-white/65 font-dm leading-relaxed mb-4">
                Most manufacturers treat packaging as a commodity. OM India treats it as engineering. The difference shows in zero transit failures, port-ready compliance, and cargo that arrives exactly as it left.
              </p>
              <p className="text-white/65 font-dm leading-relaxed mb-6">
                Our approach begins with understanding your cargo — its weight, fragility, value, destination, and compliance needs — before a single nail is driven or a single metre of foam cut.
              </p>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-dm font-semibold text-sm text-white">
                Discuss Your Requirements <ArrowRight size={14} />
              </Link>
            </div>
            <div className="space-y-4">
              {[
                { title: "Assess", desc: "We evaluate your cargo, route, and compliance needs before proposing any solution." },
                { title: "Design", desc: "Our engineers create a packaging specification drawing before fabrication begins." },
                { title: "Execute", desc: "Skilled technicians fabricate and pack with precision — at our facility or yours." },
                { title: "Certify", desc: "All required documentation, markings, and certifications provided for customs clearance." },
              ].map((step, i) => (
                <div key={step.title} className="flex gap-4 bg-[#162640] rounded-xl p-4 border border-[#29ABE2]/10">
                  <div className="w-8 h-8 rounded-full bg-[#29ABE2] flex items-center justify-center font-syne font-bold text-white text-xs shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-white text-sm">{step.title}</h3>
                    <p className="text-white/50 font-dm text-xs">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#29ABE2] to-[#1A8EC0]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-syne font-extrabold text-white text-3xl mb-3">
            Ready to Work With OM India?
          </h2>
          <p className="text-white/80 font-dm mb-6">
            Engineering-grade industrial packaging tailored to your cargo, your destination, and your timeline.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="bg-white text-[#1A8EC0] hover:bg-[#F4F7FA] transition-colors px-8 py-3.5 rounded-lg font-syne font-bold text-sm flex items-center gap-2 shadow-lg">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
            <Link href="/products" className="border-2 border-white/60 hover:border-white text-white px-8 py-3.5 rounded-lg font-syne font-bold text-sm flex items-center gap-2 transition-colors hover:bg-white/10">
              View Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
