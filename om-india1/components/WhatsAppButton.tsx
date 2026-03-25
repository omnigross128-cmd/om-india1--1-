import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919823681393?text=Hello%2C%20I%20need%20information%20about%20your%20industrial%20packaging%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />

      {/* Button */}
      <div className="relative w-14 h-14 bg-[#25D366] hover:bg-[#1EBE5C] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-all duration-300 group-hover:scale-110">

        <FaWhatsapp size={28} className="text-white" />

        {/* Glow */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] blur-xl opacity-40 group-hover:opacity-70 transition" />
      </div>

      {/* Tooltip */}
      {/* <div className="absolute bottom-full left-0 mb-3 bg-[#0D1B2E] text-white text-xs font-dm px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition">
        Chat on WhatsApp
      </div> */}
    </a>
  );
}