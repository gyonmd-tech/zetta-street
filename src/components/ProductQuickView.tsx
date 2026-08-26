import React, { useEffect, useState } from "react";
import {
  X,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Truck,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>(
    product?.sizes[0] || "M",
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[0] || "One Size");
    setQuantity(1);
    setAdded(false);
  }, [product?.id]);

  const handleAdd = () => {
    if (!product) return;
    onAddToCart(product, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 800);
  };

  const formatPrice = (p: number) => `Rp ${p.toLocaleString("id-ID")}`;

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative bg-[#101010] border border-white/15 rounded-[32px] max-w-4xl w-full overflow-hidden shadow-2xl text-white grid grid-cols-1 md:grid-cols-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-4 right-4 z-20 bg-black/70 hover:bg-[#ffde00] text-white hover:text-black p-2.5 rounded-full border border-white/20 transition-colors shadow-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Product Image Column */}
            <div className="relative h-72 md:h-full min-h-[380px] bg-black">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-5 left-5">
                <span className="bg-[#ffde00] text-black font-mono-code text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  {product.tag}
                </span>
              </div>
              {product.condition && (
                <div className="absolute bottom-5 left-5 bg-black/80 backdrop-blur-md border border-white/20 text-white font-mono-code text-[10px] px-3 py-1 rounded-full flex items-center gap-1.5 font-bold shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 text-[#ffde00]" />
                  <span>{product.condition}</span>
                </div>
              )}
            </div>

            {/* Product Details Column */}
            <div className="p-6 md:p-8 flex flex-col justify-between bg-[#121212]">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono-code text-white/50 uppercase mb-2 font-bold">
                  <span className="text-[#ffde00]">{product.category}</span>
                  <span>•</span>
                  <span>AUTHENTIC ARCHIVE</span>
                </div>

                <h3 className="font-syne text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white mb-1">
                  {product.name}
                </h3>

                <p className="font-mono-code text-xs text-white/60 uppercase tracking-wider mb-4">
                  {product.subtitle}
                </p>

                {/* Price Row */}
                <div className="flex items-baseline gap-3 mb-6 bg-white/[0.04] p-3.5 rounded-2xl border border-white/[0.08]">
                  <span className="font-syne text-2xl font-black text-[#ffde00]">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="font-mono-code text-xs text-white/40 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="font-hanken text-xs sm:text-sm text-white/80 leading-relaxed mb-6 border-l-2 border-[#ffde00] pl-3 font-normal">
                  {product.description}
                </p>

                {/* Size Selector */}
                <div className="mb-6">
                  <div className="flex justify-between items-center text-xs font-mono-code mb-2">
                    <span className="text-white/60 uppercase font-bold">
                      Select Size
                    </span>
                    <span className="text-white/40">Boxy Vintage Cut</span>
                  </div>
                  <div className="flex gap-2">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`w-11 h-11 rounded-2xl font-mono-code text-xs font-bold transition-all uppercase flex items-center justify-center cursor-pointer ${
                          selectedSize === sz
                            ? "bg-[#ffde00] text-black shadow-lg font-extrabold scale-105"
                            : "bg-white/[0.05] text-white/70 hover:text-white hover:bg-white/[0.1] border border-white/10"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-mono-code text-xs text-white/60 uppercase font-bold">
                    Quantity
                  </span>
                  <div className="flex items-center border border-white/15 rounded-2xl bg-white/[0.04]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-white/60 hover:text-white cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono-code text-xs px-3.5 font-bold text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 text-white/60 hover:text-white cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons & Guarantees */}
              <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  id="add-to-bag-button"
                  onClick={handleAdd}
                  className={`w-full font-syne font-extrabold uppercase py-4 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl text-sm tracking-wider ${
                    added
                      ? "bg-emerald-400 text-black"
                      : "bg-[#ffde00] hover:bg-[#ffe24a] text-black"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added To Bag!</span>
                    </>
                  ) : (
                    <span>
                      Add to Bag • {formatPrice(product.price * quantity)}
                    </span>
                  )}
                </motion.button>

                <div className="flex justify-between items-center text-[10px] font-mono-code text-white/50 uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#ffde00]" /> 100%
                    Curated Authentic
                  </span>
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#ffde00]" /> Fast
                    Worldwide Courier
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
