"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight, Send } from "lucide-react";
import { navLinks } from "@/lib/data";
import { Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import { FaWhatsapp, FaGoogle } from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  };

  const productLinks = [
    { label: "Export Seaworthy Packaging", href: "/products" },
    { label: "Container Lashing", href: "/products" },
    { label: "ODC Packaging", href: "/products" },
    { label: "EPE Foam Products", href: "/products" },
    { label: "Wooden Crates & Skids", href: "/products" },
  ];

  return (
    <footer className="bg-[#0A1520] text-white">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-12 h-12 rounded overflow-hidden border border-[#29ABE2]/30">
                <Image src="/images/om-india-logo.jpg" alt="OM India Logo" fill className="object-cover" />
              </div>
              <div>
                <div className="font-syne font-bold text-white text-lg">OM INDIA</div>
                <div className="text-[#29ABE2] text-[10px] tracking-widest uppercase">Packaging Solutions</div>
              </div>
            </div>
            <p className="text-white/60 text-sm font-dm leading-relaxed mb-5">
              Pune's trusted industrial packaging solutions provider since 2009. Specializing in seaworthy export packaging, ODC cargo, and custom industrial packaging across India.
            </p>
  <div className="flex gap-3">

  {/* WhatsApp */}
  <a
    href="https://wa.me/919823681393"
    target="_blank"
    rel="noopener noreferrer"
    className="group w-10 h-10 rounded-full bg-[#29ABE2]/10 border border-[#29ABE2]/20 flex items-center justify-center hover:bg-[#29ABE2] transition-all duration-300"
  >
    <FaWhatsapp size={17} className="text-[#29ABE2] group-hover:text-white" />
  </a>

  {/* Instagram */}
  <a
    href="#"
    className="group w-10 h-10 rounded-full bg-[#29ABE2]/10 border border-[#29ABE2]/20 flex items-center justify-center hover:bg-[#29ABE2] transition-all duration-300"
  >
    <Instagram size={17} className="text-[#29ABE2] group-hover:text-white" />
  </a>

  {/* Facebook */}
  <a
    href="#"
    className="group w-10 h-10 rounded-full bg-[#29ABE2]/10 border border-[#29ABE2]/20 flex items-center justify-center hover:bg-[#29ABE2] transition-all duration-300"
  >
    <Facebook size={17} className="text-[#29ABE2] group-hover:text-white" />
  </a>

  {/* LinkedIn */}
  <a
    href="#"
    className="group w-10 h-10 rounded-full bg-[#29ABE2]/10 border border-[#29ABE2]/20 flex items-center justify-center hover:bg-[#29ABE2] transition-all duration-300"
  >
    <Linkedin size={17} className="text-[#29ABE2] group-hover:text-white" />
  </a>

  {/* YouTube */}
  <a
    href="#"
    className="group w-10 h-10 rounded-full bg-[#29ABE2]/10 border border-[#29ABE2]/20 flex items-center justify-center hover:bg-[#29ABE2] transition-all duration-300"
  >
    <Youtube size={17} className="text-[#29ABE2] group-hover:text-white" />
  </a>

  {/* Google */}
  <a
    href="#"
    className="group w-10 h-10 rounded-full bg-[#29ABE2]/10 border border-[#29ABE2]/20 flex items-center justify-center hover:bg-[#29ABE2] transition-all duration-300"
  >
    <FaGoogle size={15} className="text-[#29ABE2] group-hover:text-white" />
  </a>

</div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-syne font-bold text-white text-sm uppercase tracking-wider mb-5">Quick Links</h3>
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className="flex items-center gap-2 text-white/60 hover:text-[#29ABE2] transition-colors text-sm font-dm group">
                  <ArrowRight size={12} className="text-[#29ABE2]/50 group-hover:text-[#29ABE2] transition-colors" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Products */}
          <div>
            <h3 className="font-syne font-bold text-white text-sm uppercase tracking-wider mb-5">Product Categories</h3>
            <div className="space-y-2">
              {productLinks.map((link) => (
                <Link key={link.label} href={link.href}
                  className="flex items-center gap-2 text-white/60 hover:text-[#29ABE2] transition-colors text-sm font-dm group">
                  <ArrowRight size={12} className="text-[#29ABE2]/50 group-hover:text-[#29ABE2] transition-colors" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-syne font-bold text-white text-sm uppercase tracking-wider mb-5">Contact Us</h3>
            <div className="space-y-4 mb-6">
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                className="flex gap-3 text-white/60 hover:text-white transition-colors text-sm font-dm group">
                <MapPin size={15} className="text-[#29ABE2] mt-0.5 shrink-0" />
                <span>Gat No. 33, MIDC Mahalunge, Talegaon Chakan Link Road, MIDC Chakan, Pune 410501</span>
              </a>
              <a href="tel:08048059319" className="flex items-center gap-3 text-white/60 hover:text-[#29ABE2] transition-colors text-sm font-dm">
                <Phone size={14} className="text-[#29ABE2] shrink-0" />
                080 4805 9319 / +91 98236 81393
              </a>
              <a href="mailto:omindiaatoz@gmail.com" className="flex items-center gap-3 text-white/60 hover:text-[#29ABE2] transition-colors text-sm font-dm">
                <Mail size={14} className="text-[#29ABE2] shrink-0" />
                omindiaatoz@gmail.com
              </a>
            </div>

            {/* Newsletter */}
            <h4 className="font-syne text-white text-xs uppercase tracking-wider mb-3">Stay Updated</h4>
            {subscribed ? (
              <div className="text-[#29ABE2] text-sm font-dm py-2">✓ Thank you for subscribing!</div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-xs font-dm text-white placeholder-white/30 focus:outline-none focus:border-[#29ABE2] transition-colors"
                />
                <button type="submit"
                  className="bg-[#29ABE2] hover:bg-[#1A8EC0] transition-colors px-3 py-2 rounded">
                  <Send size={13} className="text-white" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs font-dm">
            © 2026 OM India. All Rights Reserved. | MIDC Chakan, Pune 410501
          </p>
          <div className="flex items-center gap-4 text-xs text-white/40 font-dm">
            <Link href="/contact" className="hover:text-[#29ABE2] transition-colors">Report Abuse</Link>
            <span>|</span>
            <Link href="/sitemap.xml" className="hover:text-[#29ABE2] transition-colors">Sitemap</Link>
            {/* <span>|</span>
            <span>Made in India 🇮🇳</span> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
