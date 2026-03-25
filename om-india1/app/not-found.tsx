import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D1B2E] flex items-center justify-center px-6">
      <div className="absolute inset-0 diagonal-stripes opacity-20" />
      <div className="relative text-center max-w-lg">
        <div className="font-syne font-extrabold text-[#29ABE2]/20 text-[180px] leading-none select-none">
          404
        </div>
        <div className="-mt-10 mb-4">
          <h1 className="font-syne font-bold text-white text-3xl mb-3">Page Not Found</h1>
          <p className="text-white/60 font-dm text-base leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link
            href="/"
            className="btn-primary flex items-center gap-2 px-6 py-3 rounded-lg font-dm font-semibold text-sm text-white"
          >
            <Home size={16} /> Back to Home
          </Link>
          <Link
            href="/contact"
            className="border border-[#29ABE2]/40 hover:border-[#29ABE2] text-[#29ABE2] flex items-center gap-2 px-6 py-3 rounded-lg font-dm font-semibold text-sm transition-colors"
          >
            <ArrowLeft size={16} /> Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
