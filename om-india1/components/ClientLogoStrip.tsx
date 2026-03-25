import { clients } from "@/lib/data";

export default function ClientLogoStrip() {
  const doubled = [...clients, ...clients];
  return (
    <div className="overflow-hidden py-2">
      <div className="flex gap-6 animate-scroll-left" style={{ width: "max-content" }}>
        {doubled.map((client, i) => (
          <div
            key={i}
            className="shrink-0 px-6 py-3 bg-white border border-[#E8EDF3] rounded-lg hover:border-[#29ABE2]/40 transition-colors flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-full bg-[#29ABE2]/10 flex items-center justify-center text-[#29ABE2] font-syne font-bold text-sm group-hover:bg-[#29ABE2]/20 transition-colors">
              {client.name.charAt(0)}
            </div>
            <span className="font-syne font-bold text-[#0D1B2E] text-sm whitespace-nowrap">
              {client.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
