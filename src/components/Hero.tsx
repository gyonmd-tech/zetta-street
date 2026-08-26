import React, { useRef } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { HERO_IMAGE } from "../data/products";

interface HeroProps {
  onShopClick: () => void;
  onDiscountBadgeClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onShopClick,
  onDiscountBadgeClick,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax transformations
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const textX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [0.12, 0.02]);

  return (
    <section
      ref={containerRef}
      id="hero-section"
      className="relative w-full min-h-[90vh] flex flex-col justify-end overflow-hidden pt-12 pb-16 md:pb-24"
    >
      {/* Background Image with Streetwear Editorial Tone & Parallax */}
      <motion.div
        className="absolute inset-0 z-0 select-none pointer-events-none"
        style={{ y: imageY, scale: imageScale }}
      >
        <img
          src={HERO_IMAGE}
          alt="Zetta Street Models in oversized streetwear posing in a concrete brutalist urban setting"
          className="w-full h-full object-cover object-top opacity-55 mix-blend-luminosity grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        {/* Luxury Vignette & Contrast Layers */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808]/30" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#080808]/40 to-[#080808]/80" />
      </motion.div>

      {/* Main Content Area */}
      <div className="relative z-10 px-6 md:px-16 max-w-[1536px] mx-auto w-full flex flex-col lg:flex-row justify-between items-end gap-10">
        <div className="flex-1 max-w-4xl">
          {/* Hero Headline with Staggered Motion */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-syne text-5xl sm:text-7xl lg:text-[96px] text-white leading-[0.88] uppercase font-black mb-6 tracking-tight drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)]">
              Wear the signal.
              <br />
              <span className="text-white">Own the street.</span>
            </h1>
          </motion.div>

          {/* Hero Editorial Subtitle */}
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-hanken text-base sm:text-lg text-white/80 max-w-xl mb-8 border-l-2 border-[#ffde00] pl-4 leading-relaxed tracking-normal font-normal"
          >
            Limited streetwear and recovered archive pieces, documented with
            real measurements, honest condition notes, and no empty hype.
          </motion.p>

          {/* Actions Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 35px rgba(255,222,0,0.5)",
              }}
              whileTap={{ scale: 0.96 }}
              id="hero-shop-drop-button"
              onClick={onShopClick}
              className="bg-[#ffde00] text-black font-mono-code text-xs uppercase px-8 py-4 rounded-full font-bold tracking-wider hover:bg-[#ffe53b] transition-colors flex items-center gap-3 group cursor-pointer shadow-xl"
            >
              <span>Enter the new drop</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </motion.div>
        </div>

        {/* Circular Rotating Luxury Badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -45 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.5,
            type: "spring",
            stiffness: 180,
          }}
          className="hidden lg:flex flex-col gap-4 items-end self-end mb-4"
        >
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            id="hero-discount-stamp"
            onClick={onDiscountBadgeClick}
            className="w-36 h-36 rounded-full border-2 border-[#ffde00]/70 flex items-center justify-center relative cursor-pointer group hover:border-[#ffde00] transition-colors bg-black/60 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.8)]"
            title="Click to unlock 20% discount code"
          >
            <svg
              className="w-full h-full text-[#ffde00] animate-spin-slow p-2"
              viewBox="0 0 100 100"
            >
              <path
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="transparent"
                id="hero-curve"
              />
              <text className="font-mono-code text-[9px] uppercase tracking-[0.24em] fill-current font-extrabold">
                <textPath href="#hero-curve" startOffset="0">
                  • JOIN THE VAULT • EARLY ACCESS • JOIN THE VAULT
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <Zap className="w-6 h-6 text-[#ffde00] fill-[#ffde00] group-hover:scale-125 transition-transform" />
              <span className="font-mono-code text-[8px] font-black uppercase text-white/70 tracking-widest mt-1">
                LOS ZETAS
              </span>
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Giant Absolute Background Typography with Parallax */}
      <motion.div
        className="absolute bottom-[-2%] left-0 w-full overflow-hidden z-0 pointer-events-none mix-blend-overlay select-none"
        style={{ x: textX, opacity: textOpacity }}
      >
        <h2 className="font-syne text-[20vw] leading-none whitespace-nowrap text-[#ffde00] uppercase font-black tracking-tighter">
          LOS ZETAS
        </h2>
      </motion.div>
    </section>
  );
};
