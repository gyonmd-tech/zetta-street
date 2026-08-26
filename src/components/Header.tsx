import React, { useState } from "react";
import {
  ShoppingBag,
  Search,
  User,
  Menu,
  X,
  Check,
  Copy,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenLookbook: () => void;
  onOpenAccount: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenLookbook,
  onOpenAccount,
  activeSection,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Smooth scroll progress bar with Framer Motion spring physics
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const handleCopyCode = () => {
    navigator.clipboard?.writeText("URBANVIBES");
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  const navLinks = [
    { label: "Shop", id: "shop" },
    { label: "Archive Selects", id: "curated" },
    { label: "New Drop", id: "new-drop", highlighted: true },
    { label: "Lookbook", id: "lookbook", isAction: true },
  ];

  return (
    <>
      {/* 0. Luxury Top Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#ffde00] via-[#ffe53b] to-[#ffde00] origin-left z-50 shadow-[0_0_12px_rgba(255,222,0,0.8)]"
        style={{ scaleX }}
      />

      {/* 1. Top Announcement Bar */}
      <div
        id="announcement-bar"
        onClick={handleCopyCode}
        className="bg-[#ffde00] text-black py-2 px-4 text-center w-full cursor-pointer hover:bg-[#ffe53b] transition-all select-none group border-b border-black/10 shadow-sm relative z-40"
      >
        <div className="max-w-[1536px] mx-auto flex items-center justify-center">
          <p className="font-mono-code text-[11px] md:text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2">
            <span>
              FREE TRACKED SHIPPING OVER RP 750K · MEMBER CODE:{" "}
              <span className="bg-black text-[#ffde00] px-2 py-0.5 rounded tracking-widest font-mono-code group-hover:scale-105 transition-transform inline-block">
                URBANVIBES
              </span>{" "}
              FOR 20% OFF
            </span>
            {copiedCode ? (
              <span className="bg-black text-white text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 font-bold shadow-md">
                <Check className="w-3 h-3 text-[#ffde00]" /> Code copied
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center text-[10px] text-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                <Copy className="w-3 h-3 ml-1" />
              </span>
            )}
          </p>
        </div>
      </div>

      {/* 2. TopNavBar */}
      <nav
        id="main-navbar"
        className="w-full px-6 md:px-16 py-4 sticky top-0 z-40 bg-[#080808]/90 backdrop-blur-xl border-b border-white/[0.07] transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
      >
        <div className="max-w-[1536px] mx-auto flex justify-between items-center w-full">
        {/* Menu Icon (Mobile) */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden text-white hover:text-[#ffde00] transition-colors p-1 rounded-lg focus:outline-none"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Brand Logo */}
        <a
          id="brand-logo"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("new-drop");
          }}
          className="group flex items-center gap-2 text-white hover:text-[#ffde00] transition-colors duration-300"
        >
          <span className="font-syne text-2xl md:text-3xl font-black uppercase tracking-tighter">
            Zetta Street
          </span>
          <span className="hidden sm:inline-block font-mono-code text-[9px] text-[#ffde00] border border-[#ffde00]/40 px-1.5 py-0.5 rounded tracking-widest uppercase font-bold group-hover:border-[#ffde00] group-hover:shadow-[0_0_10px_rgba(255,222,0,0.3)] transition-all">
            ARCHIVE
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center flex-1 justify-center">
          {navLinks.map((link) => (
            <button
              key={link.id}
              id={`nav-link-${link.id}`}
              onClick={() => {
                if (link.isAction) {
                  onOpenLookbook();
                } else {
                  onNavigate(link.id);
                }
              }}
              className={`font-mono-code text-xs uppercase tracking-[0.15em] transition-all duration-300 relative py-1 cursor-pointer group ${
                link.highlighted
                  ? "text-[#ffde00] font-extrabold"
                  : activeSection === link.id
                    ? "text-white font-bold"
                    : "text-white/70 font-medium hover:text-[#ffde00]"
              }`}
            >
              <span>{link.label}</span>
              {activeSection === link.id && !link.isAction && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ffde00] shadow-[0_0_10px_#ffde00]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Trailing Icons */}
        <div className="flex items-center gap-3 md:gap-4 justify-end">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            id="search-button"
            onClick={onOpenSearch}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors border border-transparent hover:border-white/10 cursor-pointer"
            aria-label="Search collection"
            title="Search Archive"
          >
            <Search className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            id="cart-button"
            onClick={onOpenCart}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-[#ffde00] hover:bg-white/10 transition-colors relative border border-transparent hover:border-white/10 cursor-pointer group"
            aria-label="Shopping Bag"
            title="View Bag"
          >
            <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <AnimatePresence mode="wait">
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  id="cart-badge-count"
                  className="absolute -top-0.5 -right-0.5 bg-[#ffde00] text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-lg font-mono-code"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            id="account-button"
            onClick={onOpenAccount}
            className="hidden sm:flex items-center gap-2 pl-3 pr-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white transition-colors text-xs font-mono-code uppercase font-bold tracking-wider hover:border-[#ffde00]/40 group cursor-pointer"
            aria-label="Open member account"
          >
            <User className="w-3.5 h-3.5 text-[#ffde00] group-hover:scale-110 transition-transform" />
            <span className="text-[11px]">MEMBER</span>
          </motion.button>
        </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-8 md:hidden"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-6">
              <div className="flex items-center gap-2">
                <span className="font-syne text-2xl font-black uppercase text-[#ffde00] tracking-tight">
                  ZETTA STREET
                </span>
                <span className="font-mono-code text-[9px] bg-[#ffde00]/20 text-[#ffde00] px-2 py-0.5 rounded border border-[#ffde00]/30 font-bold">
                  VOL.04
                </span>
              </div>
              <button
                id="close-mobile-menu"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-white p-2 rounded-full bg-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-6 my-auto">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (link.isAction) {
                      onOpenLookbook();
                    } else {
                      onNavigate(link.id);
                    }
                  }}
                  className={`font-syne text-3xl sm:text-4xl font-black uppercase text-left tracking-tight flex items-center justify-between ${
                    link.highlighted
                      ? "text-[#ffde00]"
                      : "text-white hover:text-[#ffde00]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono-code text-xs text-white/40 tracking-widest">
                    ↗
                  </span>
                </motion.button>
              ))}
            </div>

            <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="w-full py-3 px-4 rounded-xl bg-white/[0.08] border border-[#ffde00]/40 flex items-center justify-between text-white font-mono-code text-xs uppercase font-bold"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#ffde00]" /> Zetta member
                  access
                </span>
                <span className="text-[#ffde00]">20% OFF</span>
              </button>
              <p className="font-mono-code text-[11px] text-white/40 text-center tracking-wider">
                ⚡ USE CODE:{" "}
                <span className="text-[#ffde00] font-bold">URBANVIBES</span> FOR
                20% OFF YOUR FIRST ROTATION
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
