"use client";
import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#0D1B2E] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="font-syne font-extrabold text-[#29ABE2]/20 text-8xl leading-none mb-6">
          Oops
        </div>
        <h2 className="font-syne font-bold text-white text-2xl mb-3">Something went wrong</h2>
        <p className="text-white/60 font-dm text-sm mb-8">
          An unexpected error occurred. Please try again or return to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={reset}
            className="btn-primary flex items-center gap-2 px-6 py-3 rounded-lg font-dm font-semibold text-sm text-white"
          >
            <RefreshCw size={16} /> Try Again
          </button>
          <Link href="/" className="border border-[#29ABE2]/40 hover:border-[#29ABE2] text-[#29ABE2] flex items-center gap-2 px-6 py-3 rounded-lg font-dm font-semibold text-sm transition-colors">
            <Home size={16} /> Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
