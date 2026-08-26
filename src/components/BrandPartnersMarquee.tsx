import React from "react";
import { Sparkles } from "lucide-react";

export const BrandPartnersMarquee: React.FC = () => {
  const brands = [
    "VINTAGE VAULT",
    "CARHARTT ARCHIVE",
    "STÜSSY ARCHIVE",
    "DICKIES 1922",
    "NIKE VINTAGE 90s",
    "NEIGHBORHOOD TOKYO",
    "UNDERCOVERISM",
    "RAF SIMONS ARCHIVE",
  ];

  return (
    <section className="py-8 md:py-10 bg-[#080808] border-y border-white/[0.07] overflow-hidden select-none">
      <div className="flex overflow-hidden relative">
        <div className="animate-marquee flex items-center gap-12 md:gap-16 opacity-75 hover:opacity-100 transition-opacity duration-300">
          {[...brands, ...brands, ...brands].map((brand, idx) => (
            <div
              key={idx}
              className="flex items-center gap-12 md:gap-16 shrink-0"
            >
              <h4 className="font-syne text-xl md:text-2xl uppercase font-black text-white/90 whitespace-nowrap tracking-[0.15em] hover:text-[#ffde00] transition-colors cursor-default">
                {brand}
              </h4>
              <Sparkles className="w-3.5 h-3.5 text-[#ffde00] shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
