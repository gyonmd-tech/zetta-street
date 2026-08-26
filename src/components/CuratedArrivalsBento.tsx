import React from "react";
import { ArrowUpRight, Plus, Eye } from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";
import { FEATURED_PRODUCTS } from "../data/products";

interface CuratedArrivalsBentoProps {
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, e: React.MouseEvent) => void;
}

export const CuratedArrivalsBento: React.FC<CuratedArrivalsBentoProps> = ({
  onSelectProduct,
  onQuickAdd,
}) => {
  const p1 = FEATURED_PRODUCTS[0]; // Jaket Invo
  const p2 = FEATURED_PRODUCTS[1]; // Blekmetal Style
  const p3 = FEATURED_PRODUCTS[2]; // Cewe Mamba
  const p4 = FEATURED_PRODUCTS[3]; // Cogan Ireng

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  return (
    <section
      id="curated"
      className="py-20 md:py-28 px-6 md:px-16 bg-[#080808] max-w-[1536px] mx-auto w-full"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex justify-between items-end mb-10 md:mb-12 border-b border-white/[0.06] pb-6"
      >
        <div>
          <h2 className="font-syne text-3xl md:text-5xl text-white uppercase font-black tracking-tight">
            Curated Arrivals
          </h2>
        </div>
        <button
          onClick={() => {
            const el = document.getElementById("editorial-feature");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="font-mono-code text-xs text-white/70 hover:text-[#ffde00] uppercase flex items-center gap-1.5 group font-bold tracking-wider transition-colors pb-1 cursor-pointer"
        >
          <span>Explore Vault</span>
          <ArrowUpRight className="w-4 h-4 text-[#ffde00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-[310px]">
        {/* Card 1: Jaket Invo (Left Column, Tall: 5 cols, 2 rows) */}
        <motion.div
          id="bento-card-jaket-invo"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4 }}
          onClick={() => onSelectProduct(p1)}
          className="col-span-1 md:col-span-5 md:row-span-2 group relative overflow-hidden bg-[#111111] rounded-3xl border border-white/[0.08] cursor-pointer hover:border-[#ffde00]/60 transition-all duration-500 shadow-2xl"
        >
          <div
            className="absolute inset-0 bg-cover bg-center w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-75"
            style={{ backgroundImage: `url('${p1.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent" />

          {/* Quick Actions */}
          <div className="absolute top-5 right-5 flex justify-end items-center z-20">
            <div className="flex items-center gap-2 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-all transform sm:translate-y-2 group-hover:translate-y-0 duration-300">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => onQuickAdd(p1, e)}
                className="w-10 h-10 rounded-full bg-[#ffde00] text-black flex items-center justify-center shadow-xl font-bold cursor-pointer"
                title="Add to Bag"
              >
                <Plus className="w-5 h-5 stroke-[2.5]" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-black/80 backdrop-blur-md text-white flex items-center justify-center border border-white/20 cursor-pointer"
                title="Quick View"
              >
                <Eye className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Bottom Card Info */}
          <div className="absolute bottom-6 left-6 right-6 z-10">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-block bg-white text-black font-mono-code text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                {p1.tag}
              </span>
              <span className="font-mono-code text-xs text-[#ffde00] font-black bg-black/80 px-3 py-1.5 rounded-lg backdrop-blur-md border border-white/10 tracking-wide">
                {formatPrice(p1.price)}
              </span>
            </div>
            <h3 className="font-syne text-2xl md:text-3xl text-white font-bold tracking-tight group-hover:text-[#ffde00] transition-colors">
              {p1.name}
            </h3>
            <p className="font-mono-code text-xs text-white/60 mt-1 uppercase tracking-wider">
              {p1.subtitle}
            </p>
          </div>
        </motion.div>

        {/* Card 2: Blekmetal Style (Top Right, Wide: 7 cols, 1 row with Electric Yellow background) */}
        <motion.div
          id="bento-card-blekmetal"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4 }}
          onClick={() => onSelectProduct(p2)}
          className="col-span-1 md:col-span-7 md:row-span-1 group relative overflow-hidden bg-[#FFDE00] rounded-3xl border border-black/20 cursor-pointer hover:shadow-[0_0_35px_rgba(255,222,0,0.35)] transition-all duration-500 shadow-2xl"
        >
          <div
            className="absolute inset-0 bg-cover bg-center w-full h-full mix-blend-multiply opacity-60 group-hover:scale-105 transition-transform duration-700"
            style={{ backgroundImage: `url('${p2.image}')` }}
          />

          {/* Quick Actions */}
          <div className="absolute top-5 right-5 flex justify-end items-center z-20">
            <div className="flex items-center gap-2 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-all transform sm:translate-y-2 group-hover:translate-y-0 duration-300">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => onQuickAdd(p2, e)}
                className="w-10 h-10 rounded-full bg-black text-[#ffde00] flex items-center justify-center shadow-xl cursor-pointer"
                title="Add to Bag"
              >
                <Plus className="w-5 h-5 stroke-[2.5]" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-black/80 backdrop-blur-md text-white flex items-center justify-center border border-white/20 cursor-pointer"
                title="Quick View"
              >
                <Eye className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 z-10 flex justify-between items-end">
            <div>
              <span className="inline-block bg-black text-[#FFDE00] font-mono-code text-[10px] font-black px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
                {p2.tag}
              </span>
              <h3 className="font-syne text-2xl md:text-3xl text-black font-black tracking-tight">
                {p2.name}
              </h3>
              <p className="font-mono-code text-xs text-black/80 mt-1 uppercase tracking-wider font-bold">
                {p2.subtitle}
              </p>
            </div>
            <span className="font-mono-code text-xs text-black font-black bg-black/10 px-3.5 py-1.5 rounded-full border border-black/20 backdrop-blur-sm">
              {formatPrice(p2.price)}
            </span>
          </div>
        </motion.div>

        {/* Card 3: Cewe Mamba (Bottom Left of Right: 4 cols, 1 row) */}
        <motion.div
          id="bento-card-cewe-mamba"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4 }}
          onClick={() => onSelectProduct(p3)}
          className="col-span-1 md:col-span-4 md:row-span-1 group relative overflow-hidden bg-[#111111] rounded-3xl border border-white/[0.08] cursor-pointer hover:border-[#ffde00]/60 transition-all duration-500 shadow-2xl"
        >
          <div
            className="absolute inset-0 bg-cover bg-center w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-75"
            style={{ backgroundImage: `url('${p3.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity z-20">
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => onQuickAdd(p3, e)}
              className="w-9 h-9 rounded-full bg-[#ffde00] text-black flex items-center justify-center shadow-lg cursor-pointer"
              title="Add to Bag"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </motion.button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-block bg-white text-black font-mono-code text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                {p3.tag}
              </span>
              <span className="font-mono-code text-xs text-[#ffde00] font-black bg-black/80 px-2.5 py-1 rounded border border-white/10">
                {formatPrice(p3.price)}
              </span>
            </div>
            <h3 className="font-syne text-xl md:text-2xl text-white font-bold group-hover:text-[#ffde00] transition-colors">
              {p3.name}
            </h3>
            <p className="font-mono-code text-[11px] text-white/60 mt-1 uppercase tracking-wider">
              {p3.subtitle}
            </p>
          </div>
        </motion.div>

        {/* Card 4: Cogan Ireng (Bottom Right of Right: 3 cols, 1 row) */}
        <motion.div
          id="bento-card-cogan-ireng"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4 }}
          onClick={() => onSelectProduct(p4)}
          className="col-span-1 md:col-span-3 md:row-span-1 group relative overflow-hidden bg-[#111111] rounded-3xl border border-white/[0.08] cursor-pointer hover:border-[#ffde00]/60 transition-all duration-500 shadow-2xl"
        >
          <div
            className="absolute inset-0 bg-cover bg-center w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-75"
            style={{ backgroundImage: `url('${p4.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity z-20">
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => onQuickAdd(p4, e)}
              className="w-9 h-9 rounded-full bg-[#ffde00] text-black flex items-center justify-center shadow-lg cursor-pointer"
              title="Add to Bag"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </motion.button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-block bg-white text-black font-mono-code text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                {p4.tag}
              </span>
              <span className="font-mono-code text-xs text-[#ffde00] font-black bg-black/80 px-2.5 py-1 rounded border border-white/10">
                {formatPrice(p4.price)}
              </span>
            </div>
            <h3 className="font-syne text-xl md:text-2xl text-white font-bold truncate group-hover:text-[#ffde00] transition-colors">
              {p4.name}
            </h3>
            <p className="font-mono-code text-[11px] text-white/60 mt-1 uppercase tracking-wider">
              {p4.subtitle}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
