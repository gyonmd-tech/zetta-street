import React from "react";
import { X, Sparkles, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { HERO_IMAGE, CTA_IMAGE, FEATURED_PRODUCTS } from "../data/products";

interface LookbookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
}

export const LookbookModal: React.FC<LookbookModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const editorialLooks = [
    {
      title: "Look 01: Rebellious Concrete",
      image: HERO_IMAGE,
      featuredItem: "jaket-invo",
      description:
        "Layered oversized fleece hoodie, distressed denim with raw selvedge, and tactical chest rig.",
    },
    {
      title: "Look 02: Stealth Shadow Runner",
      image: FEATURED_PRODUCTS[1].image,
      featuredItem: "blekmetal-style",
      description:
        "Waterproof nylon storm parka paired with ergonomic articulated cargo trousers.",
    },
    {
      title: "Look 03: 90s Gothic Grunge",
      image: FEATURED_PRODUCTS[2].image,
      featuredItem: "cewe-mamba",
      description:
        "Heavy stonewashed vintage trucker jacket with sterling silver hardware accents.",
    },
    {
      title: "Look 04: Cyber-Goth Backprint",
      image: CTA_IMAGE,
      featuredItem: "cogan-ireng",
      description:
        "Gothic crimson typography print on 500gsm brushed cotton heavyweight silhouette.",
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 25 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative bg-[#0e0e0e] border border-white/15 rounded-[36px] max-w-6xl w-full p-6 md:p-10 shadow-2xl text-white max-h-[90vh] overflow-y-auto hide-scrollbar z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-start border-b border-white/[0.08] pb-6 mb-8">
              <div>
                <div className="flex items-center gap-2 text-[#ffde00] font-mono-code text-xs uppercase mb-1 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>EDITORIAL LOOKBOOK • VOL. 04 ARCHIVE</span>
                </div>
                <h2 className="font-syne text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
                  Los Zetas Season Archive
                </h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="bg-white/[0.06] hover:bg-[#ffde00] text-white hover:text-black p-2.5 rounded-full border border-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {editorialLooks.map((look, i) => (
                <div
                  key={i}
                  className="bg-[#141414] border border-white/[0.08] rounded-[28px] overflow-hidden group hover:border-[#ffde00]/50 transition-all shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={look.image}
                      alt={look.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3.5 py-1 rounded-full font-mono-code text-[11px] uppercase border border-white/15 font-bold text-white shadow-lg">
                      {look.title}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <p className="font-hanken text-sm text-white/70 mb-5 leading-relaxed font-normal">
                      {look.description}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onSelectProduct(look.featuredItem);
                        onClose();
                      }}
                      className="w-full bg-white/[0.06] hover:bg-[#ffde00] hover:text-black text-white font-mono-code text-xs uppercase py-3.5 rounded-2xl font-black transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md tracking-wider border border-white/10"
                    >
                      <span>View Featured Piece</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
