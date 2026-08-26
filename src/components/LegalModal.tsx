import React from "react";
import { X, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LegalModalProps {
  type: string | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  return (
    <AnimatePresence>
      {type && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative bg-[#131313] border border-[#262626] rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl text-white z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-[#262626] pb-4 mb-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#ffde00]" />
                <h3 className="font-syne text-xl font-bold uppercase text-white">
                  {type}
                </h3>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="text-white/60 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="space-y-4 text-xs font-hanken text-white/70 leading-relaxed max-h-[60vh] overflow-y-auto hide-scrollbar">
              {type === "Terms & Condition" && (
                <>
                  <p>
                    <strong>1. Curated Vault Authenticity:</strong> All items
                    listed under Zetta Street and Los Zetas are 100% verified
                    authentic curated vintage and deadstock garments inspected
                    by our archivist team.
                  </p>
                  <p>
                    <strong>2. Shipping & Handling:</strong> Orders are prepared
                    within 24 hours in our Jakarta vault and dispatched with
                    insured express tracking.
                  </p>
                  <p>
                    <strong>3. Return & Exchange Policy:</strong> Due to the
                    exclusive rarity of curated archive releases, all sales are
                    final unless an item deviates significantly from
                    description.
                  </p>
                </>
              )}

              {type === "Privacy Policy" && (
                <>
                  <p>
                    <strong>1. Information We Collect:</strong> We collect
                    contact and shipping details solely to fulfill drops and
                    deliver orders seamlessly.
                  </p>
                  <p>
                    <strong>2. Zero Data Selling:</strong> We will never sell,
                    rent, or share your personal data with third-party
                    advertising networks.
                  </p>
                </>
              )}

              {(type === "About" ||
                type === "Mission" ||
                type === "Career") && (
                <>
                  <p>
                    <strong>Los Zetas & Zetta Street:</strong> An uncompromising
                    hybrid of luxury archival curation and underground brutalist
                    streetwear.
                  </p>
                  <p>
                    <strong>Our Philosophy:</strong> Fashion is about dressing
                    according to what's fashionable. Style is more about being
                    yourself.
                  </p>
                </>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="mt-6 w-full bg-[#ffde00] text-black font-syne font-bold uppercase py-3 rounded-xl hover:bg-[#ffe24a] transition-colors cursor-pointer"
            >
              Got It
            </motion.button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
