"use client";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatItem({ label, value, suffix, animate }: { label: string; value: string; suffix?: string; animate: boolean }) {
  const num = parseInt(value.replace(/\D/g, ""), 10);
  const count = useCountUp(num, 1800, animate);
  return (
    <div className="text-center px-6 py-8 border-r border-white/10 last:border-0">
      <div className="font-syne font-bold text-4xl text-white mb-1">
        {animate ? count : num}{suffix}
      </div>
      <div className="text-white/70 text-sm font-dm uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="bg-gradient-to-r from-[#29ABE2] to-[#1A8EC0]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} animate={visible} />
          ))}
        </div>
      </div>
    </div>
  );
}
