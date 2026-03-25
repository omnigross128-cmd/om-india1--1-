import type { Testimonial } from "@/lib/types";
import { Quote } from "lucide-react";

interface Props {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: Props) {
  return (
    <div className="bg-white rounded-xl p-6 border border-[#E8EDF3] card-lift relative">
      <Quote className="absolute top-5 right-5 text-[#29ABE2]/15" size={36} />
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} className="text-[#29ABE2] text-sm">★</span>
        ))}
      </div>
      <p className="text-[#2C4A6E] font-dm text-sm leading-relaxed mb-5 italic">
        "{testimonial.quote}"
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-[#E8EDF3]">
        <div className="w-10 h-10 rounded-full bg-[#29ABE2] flex items-center justify-center">
          <span className="text-white font-syne font-bold text-sm">
            {testimonial.name.charAt(0)}
          </span>
        </div>
        <div>
          <div className="font-syne font-bold text-[#0D1B2E] text-sm">{testimonial.name}</div>
          <div className="text-[#6B7A8D] text-xs font-dm">{testimonial.role}, {testimonial.company}</div>
        </div>
      </div>
    </div>
  );
}
