import React from "react";
import { Zap, Sparkles } from "lucide-react";

export const DiscountTicker: React.FC = () => {
  const items = [
    "VIP CODE: URBANVIBES (20% OFF)",
    "LIMITED PIECES · NO PROMISED RERUN",
    "ACTUAL MEASUREMENTS ON EVERY PIECE",
    "TRACKED DELIVERY ACROSS INDONESIA",
    "CONDITION DOCUMENTED BEFORE RELEASE",
  ];

  return (
    <div className="bg-[#080808] py-6 overflow-hidden border-y border-white/[0.08] relative z-10 select-none">
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 md:gap-16">
          {[...items, ...items, ...items].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span className="font-syne text-3xl md:text-5xl text-white/90 uppercase font-black tracking-tight hover:text-[#ffde00] transition-colors">
                {item}
              </span>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#ffde00]/60 flex items-center justify-center relative animate-spin-slow text-[#ffde00] bg-black/60 shadow-[0_0_15px_rgba(255,222,0,0.2)]">
                <Zap className="w-5 h-5 fill-[#ffde00]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
