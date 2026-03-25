import { Phone } from "lucide-react";

export default function CallButton() {
  return (
    <a
      href="tel:+919823681393"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Call Now"
    >
      {/* Pulse Ring */}
      <span className="absolute inset-0 rounded-full bg-[#29ABE2] opacity-40 animate-ping" />

      {/* Button */}
      <div className="relative w-14 h-14 bg-[#29ABE2] hover:bg-[#1A8EC0] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(41,171,226,0.4)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">

        {/* Icon */}
        <Phone size={26} className="text-white" />

        {/* Glow */}
        <div className="absolute inset-0 rounded-full bg-[#29ABE2] blur-xl opacity-40 group-hover:opacity-70 transition" />
      </div>

      {/* Tooltip */}
      {/* <div className="absolute bottom-full right-0 mb-3 bg-[#0D1B2E] text-white text-xs font-dm px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition pointer-events-none shadow-lg">
        Call Now
        <div className="absolute top-full right-5 w-2 h-2 bg-[#0D1B2E] rotate-45 -mt-1" />
      </div> */}
    </a>
  );
}