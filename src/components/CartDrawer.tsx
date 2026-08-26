import React, { useState } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Zap,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
  onCheckoutSuccess: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckoutSuccess,
}) => {
  const [promoInput, setPromoInput] = useState("URBANVIBES");
  const [appliedPromo, setAppliedPromo] = useState<string | null>("URBANVIBES");
  const [discountPercent, setDiscountPercent] = useState<number>(20);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );
  const discountAmount = appliedPromo
    ? Math.round((subtotal * discountPercent) / 100)
    : 0;
  const freeShippingThreshold = 150000;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingFee = items.length > 0 ? (isFreeShipping ? 0 : 25000) : 0;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "URBANVIBES" || code === "ZETTA20" || code === "LOSZETAS") {
      setAppliedPromo(code);
      setDiscountPercent(20);
    } else {
      alert('Invalid promo code. Try "URBANVIBES" for 20% off!');
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      onCheckoutSuccess();
      onClearCart();
      onClose();
    }, 1200);
  };

  const formatPrice = (p: number) => `Rp ${p.toLocaleString("id-ID")}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="w-screen max-w-lg bg-[#0e0e0e] border-l border-white/10 text-white flex flex-col justify-between shadow-2xl z-10"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/[0.08] flex items-center justify-between bg-[#121212]">
                <div className="flex items-center gap-3">
                  <span className="font-syne text-xl font-extrabold uppercase tracking-tight text-white">
                    Archival Vault Bag
                  </span>
                  <span className="bg-[#ffde00] text-black font-mono-code text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                    {items.reduce((sum, item) => sum + item.quantity, 0)} ITEMS
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/60 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress */}
              <div className="bg-[#141414] px-6 py-3.5 border-b border-white/[0.06]">
                <div className="flex justify-between items-center text-xs font-mono-code mb-2">
                  <span className="text-white/80 font-medium">
                    {isFreeShipping ? (
                      <span className="text-[#ffde00] flex items-center gap-1.5 font-bold">
                        <Sparkles className="w-3.5 h-3.5" /> FREE NATIONWIDE
                        EXPRESS UNLOCKED
                      </span>
                    ) : (
                      `Add ${formatPrice(freeShippingThreshold - subtotal)} more for Free Shipping`
                    )}
                  </span>
                  <span className="text-[#ffde00] font-bold">
                    {Math.min(
                      100,
                      Math.round((subtotal / freeShippingThreshold) * 100),
                    )}
                    %
                  </span>
                </div>
                <div className="w-full h-1.5 bg-black rounded-full overflow-hidden border border-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#ffde00] to-[#fff275] rounded-full"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Item List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 hide-scrollbar">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-white/50 py-16">
                    <div className="w-16 h-16 rounded-3xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-4">
                      <Zap className="w-8 h-8 text-[#ffde00]" />
                    </div>
                    <p className="font-syne text-xl font-bold text-white uppercase tracking-tight">
                      Your Bag is Empty
                    </p>
                    <p className="font-hanken text-xs text-white/60 mt-1 max-w-xs leading-relaxed">
                      Explore curated vintage archives and street staples to
                      fill your personal vault.
                    </p>
                  </div>
                ) : (
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}`}
                        initial={{ opacity: 0, height: 0, y: 15 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4 bg-[#141414] p-4 rounded-2xl border border-white/[0.08] group hover:border-[#ffde00]/40 transition-all shadow-md overflow-hidden"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-24 object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all border border-white/10"
                        />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="font-syne font-bold text-sm text-white group-hover:text-[#ffde00] transition-colors">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() =>
                                  onRemoveItem(item.product.id, item.size)
                                }
                                className="text-white/40 hover:text-red-400 p-1 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="font-mono-code text-[11px] text-white/50 uppercase mt-0.5">
                              Size:{" "}
                              <span className="text-white font-bold">
                                {item.size}
                              </span>{" "}
                              •{" "}
                              <span className="text-[#ffde00]">
                                {item.product.tag}
                              </span>
                            </p>
                          </div>

                          <div className="flex justify-between items-center mt-3">
                            <span className="font-mono-code text-xs text-[#ffde00] font-bold">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                            <div className="flex items-center border border-white/15 rounded-xl bg-black/60">
                              <button
                                onClick={() =>
                                  onUpdateQty(item.product.id, item.size, -1)
                                }
                                className="p-1.5 text-white/60 hover:text-white cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-mono-code text-xs px-2.5 font-bold text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  onUpdateQty(item.product.id, item.size, 1)
                                }
                                className="p-1.5 text-white/60 hover:text-white cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {/* Footer Checkout Summary */}
              {items.length > 0 && (
                <div className="p-6 border-t border-white/[0.08] bg-[#121212]">
                  {/* Promo code form */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2 mb-4">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="PROMO CODE"
                      className="flex-1 bg-black/60 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-mono-code uppercase text-white focus:outline-none focus:border-[#ffde00] transition-colors"
                    />
                    <button
                      type="submit"
                      className="bg-white/10 hover:bg-[#ffde00] hover:text-black text-white font-mono-code text-xs px-4 py-2.5 rounded-xl font-bold uppercase transition-all cursor-pointer active:scale-95"
                    >
                      Apply
                    </button>
                  </form>

                  <div className="space-y-2 text-xs font-mono-code mb-5">
                    <div className="flex justify-between text-white/60">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    {appliedPromo && (
                      <div className="flex justify-between text-[#ffde00] font-bold">
                        <span>
                          Discount ({appliedPromo} - {discountPercent}%)
                        </span>
                        <span>-{formatPrice(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-white/60">
                      <span>Express Shipping</span>
                      <span>
                        {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-extrabold text-white pt-2.5 border-t border-white/10">
                      <span className="font-syne uppercase">Total</span>
                      <span className="text-[#ffde00] font-syne text-lg">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  <button
                    id="checkout-proceed-button"
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="w-full bg-[#ffde00] hover:bg-[#ffe24a] text-black font-syne font-extrabold uppercase py-4 rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 shadow-xl text-sm tracking-wider"
                  >
                    {isCheckingOut ? (
                      <span>Securing Order on Vault...</span>
                    ) : (
                      <>
                        <span>Proceed to Checkout</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
