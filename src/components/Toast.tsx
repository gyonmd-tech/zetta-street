import React from "react";
import { Zap, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9, x: "-50%" }}
          animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
          exit={{ opacity: 0, y: 20, scale: 0.9, x: "-50%" }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          onClick={onClose}
          className="fixed bottom-6 left-1/2 z-50 bg-[#ffde00] text-black px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-3 border border-black/20 cursor-pointer"
        >
          <Zap className="w-5 h-5 fill-black" />
          <span className="font-mono-code text-xs font-extrabold uppercase tracking-wide">
            {message}
          </span>
          <CheckCircle2 className="w-4 h-4" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
