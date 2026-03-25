"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0D1B2E]/95 backdrop-blur-md shadow-lg shadow-[#0D1B2E]/30"
          : "bg-transparent"
      }`}
    >
      {/* Top info bar */}
      <div className="hidden lg:block bg-[#29ABE2] text-white text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <span>📍 MIDC Chakan, Pune 410501 — Trusted Packaging Partner Since 2009</span>
          <div className="flex items-center gap-4">
            <a href="tel:+919823681393" className="hover:text-[#0D1B2E] transition-colors flex items-center gap-1">
              <Phone size={11} /> +91 98236 81393
            </a>
            <a href="mailto:omindiaatoz@gmail.com" className="hover:text-[#0D1B2E] transition-colors">
              omindiaatoz@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded overflow-hidden border-2 border-[#29ABE2]/30 group-hover:border-[#29ABE2] transition-colors">
              <Image
                src="/images/om-india-logo.jpg"
                alt="OM India Industrial Packaging Solutions Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <div className="font-syne font-bold text-white text-lg leading-tight tracking-wide">
                OM INDIA
              </div>
              <div className="text-[#29ABE2] text-[10px] font-dm leading-tight tracking-wider uppercase">
                Packaging Solutions
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 text-sm font-dm font-medium transition-colors rounded ${
                    isActive
                      ? "text-[#29ABE2]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#29ABE2] rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:08048059319"
              className="flex items-center gap-2 text-white/80 hover:text-[#29ABE2] transition-colors text-sm font-dm"
            >
              <Phone size={14} className="text-[#29ABE2]" />
              <span>080 4805 9319</span>
            </a>
            <Link
              href="/contact"
              className="btn-primary px-5 py-2 rounded font-dm font-semibold text-sm text-white"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 rounded border border-white/20 hover:border-[#29ABE2] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 bg-[#162640] rounded-xl border border-[#29ABE2]/20 p-4 animate-slide-down">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-dm text-sm font-medium mb-1 transition-colors ${
                    isActive
                      ? "bg-[#29ABE2]/15 text-[#29ABE2]"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-[#29ABE2]/20 flex gap-2">
              <a
                href="tel:+919823681393"
                className="flex-1 text-center py-2.5 border border-[#29ABE2]/50 text-[#29ABE2] rounded-lg text-sm font-dm font-medium hover:bg-[#29ABE2]/10 transition-colors"
              >
                Call Now
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center py-2.5 btn-primary rounded-lg text-sm font-dm font-semibold text-white"
              >
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
