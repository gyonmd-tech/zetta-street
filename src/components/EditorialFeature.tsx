import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";
import { FEATURED_PRODUCTS } from "../data/products";

interface EditorialFeatureProps {
  onSelectProduct: (product: Product) => void;
}

export const EditorialFeature: React.FC<EditorialFeatureProps> = ({
  onSelectProduct,
}) => {
  const cards = [
    {
      product: FEATURED_PRODUCTS[0],
      indexStr: "01",
      marginClass: "md:mt-0",
      badgeBg: "bg-black/60 backdrop-blur-md text-white border-white/20",
      arrowBg:
        "bg-black/60 backdrop-blur-md border-white/20 text-white group-hover:bg-[#ffde00] group-hover:text-black group-hover:border-[#ffde00]",
    },
    {
      product: FEATURED_PRODUCTS[1],
      indexStr: "02",
      marginClass: "md:mt-8",
      badgeBg:
        "bg-black/80 backdrop-blur-md text-[#FFDE00] border-[#FFDE00]/40",
      arrowBg:
        "bg-[#FFDE00] backdrop-blur-md border-transparent text-black group-hover:bg-[#ffe53b]",
    },
    {
      product: FEATURED_PRODUCTS[2],
      indexStr: "03",
      marginClass: "md:mt-16",
      badgeBg: "bg-black/60 backdrop-blur-md text-white border-white/20",
      arrowBg:
        "bg-black/60 backdrop-blur-md border-white/20 text-white group-hover:bg-[#ffde00] group-hover:text-black group-hover:border-[#ffde00]",
    },
    {
      product: FEATURED_PRODUCTS[3],
      indexStr: "04",
      marginClass: "md:mt-6",
      badgeBg: "bg-black/60 backdrop-blur-md text-white border-white/20",
      arrowBg:
        "bg-black/60 backdrop-blur-md border-white/20 text-white group-hover:bg-[#ffde00] group-hover:text-black group-hover:border-[#ffde00]",
    },
  ];

  return (
    <section
      id="editorial-feature"
      className="py-24 px-6 md:px-16 bg-[#080808] max-w-[1536px] mx-auto w-full border-t border-white/[0.06]"
    >
      {/* Top Editorial Row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16"
      >
        <div>
          <h2 className="font-syne text-5xl sm:text-7xl lg:text-8xl text-white leading-[0.88] uppercase font-black tracking-tight">
            Chosen slowly,
            <br />
            <span className="text-white/60">worn without permission.</span>
          </h2>
        </div>

        <div className="flex items-start gap-4 max-w-md md:pt-4">
          <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 mt-1">
            <ArrowDownRight className="w-5 h-5 text-[#ffde00]" />
          </div>
          <p className="font-hanken text-base sm:text-lg text-white/70 leading-relaxed font-normal">
            Every piece must carry a point of view, survive repeat wear, and
            reveal enough detail for you to decide without guesswork.
          </p>
        </div>
      </motion.div>

      {/* 4 Staggered Editorial Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {cards.map(({ product, marginClass, badgeBg, arrowBg }, index) => (
          <motion.div
            key={product.id}
            id={`editorial-card-${index + 1}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: index * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -6 }}
            onClick={() => onSelectProduct(product)}
            className={`relative aspect-[3/4] rounded-[32px] overflow-hidden group cursor-pointer border border-white/[0.08] hover:border-[#ffde00]/60 transition-all duration-500 shadow-2xl ${marginClass} luxury-card-hover bg-[#111]`}
          >
            {/* Background Image */}
            <img
              src={product.image}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/30 pointer-events-none" />

            {/* Top Action Arrow */}
            <div className="absolute top-5 right-5 flex justify-end items-center z-10">
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center shadow-xl border transition-all duration-300 group-hover:scale-110 ${arrowBg}`}
              >
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            {/* Bottom Tag & Name */}
            <div className="absolute bottom-6 left-6 right-6 pointer-events-none z-10">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`inline-block font-mono-code text-[10px] px-3 py-1 rounded-full uppercase border font-black tracking-wider shadow-md ${badgeBg}`}
                >
                  {product.tag}
                </span>
                <span className="font-mono-code text-[11px] text-[#ffde00] font-bold bg-black/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                  Rp {product.price.toLocaleString("id-ID")}
                </span>
              </div>

              <h3 className="font-syne text-2xl text-white font-bold tracking-tight group-hover:text-[#ffde00] transition-colors">
                {product.name}
              </h3>
              <p className="font-mono-code text-xs text-white/60 mt-1 uppercase tracking-wider">
                {product.subtitle}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
