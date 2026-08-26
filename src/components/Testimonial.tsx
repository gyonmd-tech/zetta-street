import React from "react";
import { Quote } from "lucide-react";
import { motion } from "motion/react";
import { FOUNDER_IMAGE } from "../data/products";

export const Testimonial: React.FC = () => {
  return (
    <section className="py-20 md:py-28 px-6 md:px-16 bg-[#080808] max-w-[1536px] mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 md:grid-cols-12 gap-0 border border-white/[0.08] rounded-[36px] overflow-hidden shadow-2xl bg-[#101010]"
      >
        {/* Left Portrait (5 cols) */}
        <div className="col-span-1 md:col-span-5 relative h-[450px] md:h-[620px] bg-[#0c0c0c] overflow-hidden group">
          <img
            src={FOUNDER_IMAGE}
            alt="Panglima Bagas, Founder & Creative Director of Los Zetas"
            className="absolute inset-0 w-full h-full object-cover grayscale object-top opacity-90 group-hover:scale-105 transition-transform duration-700 contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent" />
        </div>

        {/* Right Quote Block (7 cols) */}
        <div className="col-span-1 md:col-span-7 bg-[#121212] p-8 sm:p-12 lg:p-20 flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/[0.08] relative">
          <div className="flex items-center justify-between mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-14 h-14 rounded-2xl bg-[#ffde00]/10 border border-[#ffde00]/20 flex items-center justify-center text-[#ffde00]"
            >
              <Quote className="w-7 h-7 fill-[#ffde00]" />
            </motion.div>
          </div>

          <blockquote className="font-syne text-2xl sm:text-3xl lg:text-4xl text-white leading-snug mb-10 md:mb-12 font-extrabold tracking-tight">
            “A strong wardrobe is not the one with the most pieces. It is the
            one where{" "}
            <span className="text-[#ffde00]">
              every piece has earned its place.
            </span>
            ”
          </blockquote>

          <div className="border-t border-white/[0.08] pt-6 flex justify-between items-center">
            <div>
              <p className="font-syne text-lg md:text-xl text-white font-extrabold tracking-tight">
                Panglima Bagas
              </p>
              <p className="font-mono-code text-xs text-white/50 uppercase tracking-widest mt-1">
                Founder & Creative Director
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
