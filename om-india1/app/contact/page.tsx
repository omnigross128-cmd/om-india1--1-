import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Clock, Globe } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { serviceLocations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact OM India | Get a Free Packaging Quote — Pune",
  description:
    "Contact OM India for industrial packaging solutions in Pune. Request a free quote for export seaworthy packaging, ODC packaging, container lashing, or EPE foam products.",
  alternates: { canonical: "https://www.omindia.co.in/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 bg-[#0D1B2E] overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-white/40 text-sm font-dm mb-6">
            <Link href="/" className="hover:text-[#29ABE2] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Contact</span>
          </div>
          <div className="max-w-2xl">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">Get In Touch</span>
            <h1 className="font-syne font-extrabold text-white text-4xl sm:text-5xl leading-tight mb-4">
              Request a Free<br /><span className="text-gradient-sky">Packaging Quote</span>
            </h1>
            <p className="text-white/65 font-dm text-base leading-relaxed">
              Describe your packaging requirements and our engineers will respond with a customised solution within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-[#E8EDF3] shadow-sm">
              <h2 className="font-syne font-bold text-[#0D1B2E] text-2xl mb-1">Send Us an Enquiry</h2>
              <p className="text-[#6B7A8D] font-dm text-sm mb-6">
                Fill in the details below and our packaging team will contact you within 24 hours.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-5">
              {/* Address */}
              <div className="bg-white rounded-xl p-6 border border-[#E8EDF3] shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-[#29ABE2]" />
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-[#0D1B2E] text-sm mb-1">Our Address</h3>
                    <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">
                      Gat No. 33, MIDC Mahalunge,<br />
                      Talegaon Chakan Link Road,<br />
                      MIDC Chakan, Tal - Khed,<br />
                      Pune 410501, Maharashtra
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-white rounded-xl p-6 border border-[#E8EDF3] shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-[#29ABE2]" />
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-[#0D1B2E] text-sm mb-2">Call Us</h3>
                    <a href="tel:08048059319" className="block text-[#29ABE2] font-dm text-sm font-semibold hover:underline mb-1">
                      080 4805 9319
                    </a>
                    <a href="tel:+919823681393" className="block text-[#29ABE2] font-dm text-sm font-semibold hover:underline">
                      +91 98236 81393
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white rounded-xl p-6 border border-[#E8EDF3] shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#29ABE2]/10 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-[#29ABE2]" />
                  </div>
                  <div>
                    <h3 className="font-syne font-bold text-[#0D1B2E] text-sm mb-1">Email Us</h3>
                    <a href="mailto:omindiaatoz@gmail.com" className="text-[#29ABE2] font-dm text-sm font-semibold hover:underline break-all">
                      omindiaatoz@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919823681393?text=Hello%2C%20I%20need%20information%20about%20your%20industrial%20packaging%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1EBE5C] text-white rounded-xl p-5 transition-colors shadow-sm"
              >
                <MessageCircle size={22} />
                <div>
                  <div className="font-syne font-bold text-sm">Chat on WhatsApp</div>
                  <div className="text-white/80 font-dm text-xs">Quick responses · Mon–Sat</div>
                </div>
              </a>

              {/* Hours */}
              <div className="bg-white rounded-xl p-5 border border-[#E8EDF3]">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={15} className="text-[#29ABE2]" />
                  <h3 className="font-syne font-bold text-[#0D1B2E] text-sm">Business Hours</h3>
                </div>
                <div className="space-y-1 text-sm font-dm">
                  <div className="flex justify-between">
                    <span className="text-[#6B7A8D]">Monday – Saturday</span>
                    <span className="text-[#0D1B2E] font-medium">9:00 AM – 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7A8D]">Sunday</span>
                    <span className="text-[#6B7A8D]">Emergency only</span>
                  </div>
                </div>
              </div>

              {/* Service areas */}
              <div className="bg-[#0D1B2E] rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Globe size={15} className="text-[#29ABE2]" />
                  <h3 className="font-syne font-bold text-white text-sm">Service Areas</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {serviceLocations.map((loc) => (
                    <span key={loc} className="bg-[#29ABE2]/10 border border-[#29ABE2]/20 text-[#5AC3EC] font-dm text-xs px-2.5 py-1 rounded-full">
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps embed */}
      <section className="h-80 relative bg-[#0D1B2E]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3778.6329!2d73.8765!3d18.7590!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9a3a3a3a3a3%3A0x0!2sMIDC+Chakan%2C+Pune!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="OM India Location — MIDC Chakan, Pune"
          className="w-full h-full"
        />
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-[#29ABE2] font-dm font-semibold text-sm uppercase tracking-widest block mb-3">FAQ</span>
            <h2 className="font-syne font-bold text-[#0D1B2E] text-3xl">Frequently Asked Questions</h2>
            <div className="sky-line mx-auto mt-3" />
          </div>
          <div className="space-y-4">
            {[
              {
                q: "What is ISPM-15 compliant packaging?",
                a: "ISPM-15 (International Standards for Phytosanitary Measures No. 15) is an international standard that regulates wood packaging materials in international trade. OM India uses heat-treated and fumigated timber that meets this standard, ensuring your exports are accepted at customs worldwide.",
              },
              {
                q: "Do you provide on-site packaging at our facility?",
                a: "Yes. OM India provides on-site packaging services at client facilities across Pune, Pimpri-Chinchwad, Mumbai, Chakan, Talegaon, and other locations in Maharashtra. Our team brings all tools, materials, and equipment.",
              },
              {
                q: "What types of cargo can you package?",
                a: "We package all types of industrial cargo — from small precision instruments to 100+ tonne transformers and turbines. Our expertise covers machinery, automotive components, energy equipment, defence hardware, and pharmaceutical equipment.",
              },
              {
                q: "How quickly can you complete a packaging project?",
                a: "Turnaround depends on cargo size and complexity. Standard export crates are completed in 1–3 days. Custom ODC packaging for large machinery may require 3–7 days. We always work to your export timeline.",
              },
              {
                q: "Do you handle packaging documentation for customs?",
                a: "Yes. We provide all required export marking, ISPM-15 certification documentation, packing lists, and material specifications needed for customs clearance in India and internationally.",
              },
              {
                q: "What areas do you service beyond Pune?",
                a: "OM India provides industrial packaging services across Pune, Pimpri Chinchwad, Mumbai, Chakan, Talegaon, Tathawade, Moshi, Talwade, Bhosari, Rajgurunagar, Nashik, and Aurangabad. For large projects, we can mobilise pan-India.",
              },
            ].map((faq, i) => (
              <div key={i} className="bg-[#F4F7FA] rounded-xl p-5 border border-[#E8EDF3]">
                <h3 className="font-syne font-bold text-[#0D1B2E] text-sm mb-2">{faq.q}</h3>
                <p className="text-[#6B7A8D] font-dm text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
