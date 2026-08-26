import React, { useState } from "react";
import { Search, X, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { FEATURED_PRODUCTS } from "../data/products";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState("");

  const filtered = FEATURED_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      p.tag.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()),
  );

  const formatPrice = (p: number) => `Rp ${p.toLocaleString("id-ID")}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center p-4 pt-20">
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
            initial={{ opacity: 0, scale: 0.94, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -20 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative bg-[#0e0e0e] border border-white/15 rounded-[32px] max-w-3xl w-full p-6 md:p-8 shadow-2xl text-white z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Search Input */}
            <div className="flex items-center gap-3 border-b border-white/[0.1] pb-4 mb-6">
              <Search className="w-6 h-6 text-[#ffde00]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH BY DROP, STYLE, OR ARCHIVE TAG..."
                autoFocus
                className="w-full bg-transparent text-base md:text-lg font-mono-code uppercase text-white placeholder-white/40 focus:outline-none tracking-wide"
              />
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Filter Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                "Outerwear",
                "Grunge",
                "Techwear",
                "90s Thrift",
                "Y2K",
                "Vault Exclusive",
              ].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag === "Vault Exclusive" ? "" : tag)}
                  className="font-mono-code text-xs px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-[#ffde00] hover:text-black text-white/70 transition-all uppercase border border-white/10 cursor-pointer font-bold active:scale-95"
                >
                  #{tag}
                </button>
              ))}
            </div>

            {/* Search Results */}
            <div className="space-y-3 max-h-[50vh] overflow-y-auto hide-scrollbar">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-white/50">
                  <Sparkles className="w-8 h-8 text-[#ffde00]/40 mx-auto mb-3" />
                  <p className="text-sm font-mono-code uppercase font-bold text-white/80">
                    No matching archival items found
                  </p>
                  <p className="font-hanken text-xs text-white/50 mt-1">
                    Try searching "Grunge", "Outerwear", or "Techwear"
                  </p>
                </div>
              ) : (
                filtered.map((item) => (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      onSelectProduct(item);
                      onClose();
                    }}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-[#ffde00]/40 cursor-pointer transition-colors group shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all border border-white/10"
                      />
                      <div>
                        <h4 className="font-syne font-bold text-white text-base group-hover:text-[#ffde00] transition-colors">
                          {item.name}
                        </h4>
                        <p className="font-mono-code text-xs text-white/50 uppercase mt-0.5">
                          {item.subtitle} •{" "}
                          <span className="text-[#ffde00] font-bold">
                            {item.tag}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono-code text-sm font-bold text-[#ffde00]">
                        {formatPrice(item.price)}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/[0.05] group-hover:bg-[#ffde00] group-hover:text-black flex items-center justify-center transition-all">
                        <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-black" />
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
