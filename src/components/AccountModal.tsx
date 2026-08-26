import React, { useState } from "react";
import { X, Zap, Shield, Gift, Check, Copy, Crown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const copyVipCode = () => {
    navigator.clipboard?.writeText("URBANVIBES");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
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
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative bg-[#101010] border border-white/15 rounded-[32px] max-w-lg w-full p-6 md:p-8 shadow-2xl text-white z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-4 right-4 text-white/60 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Member Card Simulation */}
            <div className="bg-gradient-to-br from-[#1a1a1a] via-[#101010] to-[#080808] p-6 rounded-[24px] border border-[#ffde00]/40 mb-6 shadow-2xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-[#ffde00]/15 rounded-full blur-2xl" />
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-[#ffde00]" />
                  <span className="font-syne text-xl font-extrabold uppercase tracking-tight text-[#ffde00]">
                    LOS ZETAS VIP
                  </span>
                </div>
                <Shield className="w-5 h-5 text-[#ffde00]" />
              </div>
              <div className="space-y-1 mb-6">
                <p className="font-mono-code text-[10px] text-white/50 uppercase tracking-widest font-bold">
                  MEMBER TIER
                </p>
                <p className="font-syne text-lg font-black text-white tracking-wide">
                  BLACK VAULT ARCHIVIST
                </p>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-mono-code text-[9px] text-white/40 uppercase tracking-widest">
                    MEMBER ID
                  </p>
                  <p className="font-mono-code text-xs text-white/80 font-bold">
                    ZT-8939-2026
                  </p>
                </div>
                <span className="bg-[#ffde00] text-black font-mono-code text-[10px] font-black px-2.5 py-1 rounded-full shadow-md">
                  20% VIP ACTIVE
                </span>
              </div>
            </div>

            {/* Coupon Claim Block */}
            <div className="bg-[#161616] p-4 rounded-2xl border border-white/10 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-code text-xs text-white/60 uppercase flex items-center gap-1.5 font-bold">
                  <Gift className="w-4 h-4 text-[#ffde00]" /> YOUR EXCLUSIVE
                  PASS
                </span>
                <span className="font-mono-code text-[10px] text-[#ffde00] font-black">
                  20% OFF
                </span>
              </div>
              <div className="flex items-center justify-between bg-black/80 p-3 rounded-xl border border-white/15">
                <span className="font-mono-code text-sm font-black text-[#ffde00] tracking-wider">
                  URBANVIBES
                </span>
                <button
                  onClick={copyVipCode}
                  className="bg-white/10 hover:bg-[#ffde00] hover:text-black text-white font-mono-code text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors font-bold cursor-pointer active:scale-95"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Member Perks */}
            <div className="space-y-2.5 text-xs font-mono-code text-white/70 mb-6">
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#ffde00]" />
                <span>Early 24h drop access for Vault releases</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#ffde00]" />
                <span>Complimentary custom archival sticker pack</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#ffde00]" />
                <span>Free express shipping across Indonesia on Rp150k+</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="w-full bg-[#ffde00] text-black font-syne font-extrabold uppercase py-3.5 rounded-2xl hover:bg-[#ffe24a] transition-colors cursor-pointer shadow-lg text-xs tracking-wider"
            >
              Continue Shopping
            </motion.button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
