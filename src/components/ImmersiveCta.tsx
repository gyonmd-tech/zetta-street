import React, { useRef } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { CTA_IMAGE } from "../data/products";

interface ImmersiveCtaProps {
  onShopClick: () => void;
  onGetStartedClick: () => void;
}

export const ImmersiveCta: React.FC<ImmersiveCtaProps> = ({
  onShopClick,
  onGetStartedClick,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      ref={containerRef}
      id="immersive-cta"
      className="relative w-full h-[85vh] min-h-[620px] flex items-center justify-center overflow-hidden z-0"
    >
      {/* Gritty Streetwear Background Photo with Parallax */}
      <div className="absolute inset-0 z-0 bg-[#080808] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center w-full h-full opacity-40 grayscale contrast-150"
          style={{
            backgroundImage: `url('${CTA_IMAGE}')`,
            scale: bgScale,
            y: bgY,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#080808]/40 to-[#080808]/90" />
      </div>

      <div className="relative z-10 w-full px-6 md:px-16 flex flex-col justify-between h-full py-12 md:py-16 max-w-[1536px] mx-auto">
        {/* Top Controls Row */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, borderColor: "#ffde00" }}
            whileTap={{ scale: 0.95 }}
            id="cta-get-started-button"
            onClick={onGetStartedClick}
            className="bg-white/[0.08] hover:bg-[#ffde00] hover:text-black border border-white/20 text-white font-mono-code text-xs px-7 py-3.5 rounded-full uppercase transition-colors duration-300 cursor-pointer shadow-xl tracking-widest font-bold flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join the vault</span>
          </motion.button>

          <p className="font-hanken text-xs sm:text-sm text-white/70 max-w-sm sm:text-right border-l-2 sm:border-l-0 sm:border-r-2 border-[#ffde00] pl-3 sm:pl-0 sm:pr-4 leading-relaxed font-normal">
            Get first access to limited releases, restock signals, and editorial
            notes built around the way you actually dress.
          </p>
        </motion.div>

        {/* Overlaid Typography Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex flex-col items-center justify-center my-auto py-8 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            id="massive-shop-now-button"
            onClick={onShopClick}
            className="group relative inline-flex flex-col items-center justify-center cursor-pointer select-none"
            title="Click to explore full catalog"
          >
            <span className="font-syne text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[105px] whitespace-nowrap leading-none text-[#ffde00] uppercase font-black tracking-tight drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] group-hover:text-white transition-colors duration-500">
              Find your piece
            </span>
            <div className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-[#ffde00]/40 text-[#ffde00] font-mono-code text-xs uppercase font-bold tracking-widest group-hover:bg-[#ffde00] group-hover:text-black transition-all duration-300 shadow-xl">
              <span>Explore the complete archive</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>
        </motion.div>

        {/* Bottom subtle detail */}
        <div className="flex justify-between items-center text-white/40 font-mono-code text-[11px] uppercase tracking-widest border-t border-white/[0.08] pt-4">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ffde00] animate-pulse" />
            EVERY CONDITION NOTE DOCUMENTED
          </span>
          <span>EST. 2023 • JAKARTA // WORLDWIDE</span>
        </div>
      </div>
    </section>
  );
};
