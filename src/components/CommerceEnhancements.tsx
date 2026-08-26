import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Scale,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { CATALOG_PRODUCTS } from "../data/site";
import { useCommerce } from "../store/CommerceContext";
import { ProductCard } from "./ProductCard";

export function CompareTray() {
  const { compareIds, toggleCompare } = useCommerce();
  const products = CATALOG_PRODUCTS.filter((product) =>
    compareIds.includes(product.id),
  );

  return (
    <AnimatePresence>
      {products.length > 0 && (
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          aria-label={`${products.length} pieces selected for comparison`}
          className="fixed bottom-4 left-4 right-4 z-[55] mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-white/15 bg-[#111]/95 p-3 shadow-2xl backdrop-blur-xl sm:left-1/2 sm:right-auto sm:w-[min(92vw,680px)] sm:-translate-x-1/2"
        >
          <div className="hidden h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ffde00] text-black sm:grid">
            <Scale className="h-4 w-4" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative h-11 w-10 shrink-0 overflow-hidden rounded-lg border border-white/10"
              >
                <img
                  src={product.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => toggleCompare(product.id)}
                  aria-label={`Remove ${product.name} from comparison`}
                  className="absolute inset-0 grid place-items-center bg-black/75 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <p className="truncate font-mono-code text-[9px] font-bold uppercase tracking-wider text-white/45">
              {products.length}/3 pieces selected
            </p>
          </div>
          <Link
            to="/compare"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-[#ffde00] px-4 py-3 font-mono-code text-[9px] font-bold uppercase text-black"
          >
            Compare now <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export function RecentlyViewedSection({ excludeId }: { excludeId?: string }) {
  const { recentlyViewedIds } = useCommerce();
  const products = useMemo(
    () =>
      recentlyViewedIds
        .filter((id) => id !== excludeId)
        .map((id) => CATALOG_PRODUCTS.find((product) => product.id === id))
        .filter(Boolean)
        .slice(0, 4),
    [excludeId, recentlyViewedIds],
  );

  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1536px] border-t border-white/10 px-6 py-20 md:px-16">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-code text-[10px] uppercase tracking-[.22em] text-[#ffde00]">
            Your trail through the vault
          </p>
          <h2 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
            Still on your radar
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/45">
          Pieces you opened recently, kept on this device so you can return
          without retracing every step.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard key={product!.id} product={product!} index={index} />
        ))}
      </div>
    </section>
  );
}

const demoSteps = [
  {
    path: "/shop",
    label: "Discover",
    title: "Find the right frequency",
    copy: "Search, sort, and narrow the vault by category, fit, or collection.",
    action: "Open the catalog",
  },
  {
    path: "/products/jaket-invo",
    label: "Decide",
    title: "Inspect before you commit",
    copy: "Review condition, actual measurements, remaining stock, and compare alternatives.",
    action: "Inspect a piece",
  },
  {
    path: "/cart",
    label: "Convert",
    title: "Move from intent to order",
    copy: "See the complete cart, promo, delivery, and checkout decision flow.",
    action: "Review the bag",
  },
  {
    path: "/account/orders",
    label: "Retain",
    title: "Stay after the transaction",
    copy: "Follow fulfillment, open order detail, and begin a return without support friction.",
    action: "Enter member account",
  },
  {
    path: "/admin",
    label: "Operate",
    title: "Run the entire archive",
    copy: "Continue into the protected admin concept for catalog, orders, customers, and content.",
    action: "Open Zetta Ops",
  },
];

export function DemoGuide() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (localStorage.getItem("zetta-demo-guide-seen")) return;
    const timer = window.setTimeout(() => setOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const current = demoSteps[step];
  const close = () => {
    setOpen(false);
    localStorage.setItem("zetta-demo-guide-seen", "true");
  };
  const visit = () => {
    navigate(current.path);
    if (step < demoSteps.length - 1) setStep((value) => value + 1);
    else close();
  };

  return (
    <div className="fixed bottom-5 right-5 z-[54]">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.aside
            key="guide-panel"
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            role="dialog"
            aria-label="Guided website demo"
            className="w-[min(calc(100vw-2.5rem),380px)] rounded-[26px] border border-[#ffde00]/25 bg-[#111]/95 p-5 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#ffde00]" />
                <p className="font-mono-code text-[9px] font-bold uppercase tracking-[.2em] text-[#ffde00]">
                  Guided walkthrough
                </p>
              </div>
              <button
                onClick={close}
                aria-label="Close guided walkthrough"
                className="rounded-full p-1 text-white/40 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-6 font-mono-code text-[9px] uppercase tracking-widest text-white/35">
              {String(step + 1).padStart(2, "0")} / {demoSteps.length} ·{" "}
              {current.label}
            </p>
            <h2 className="mt-2 font-syne text-2xl font-black uppercase leading-tight">
              {current.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              {current.copy}
            </p>
            <div className="mt-6 flex items-center gap-2">
              <button
                onClick={() => setStep((value) => Math.max(0, value - 1))}
                disabled={step === 0}
                aria-label="Previous demo step"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={visit}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#ffde00] px-4 py-3 font-mono-code text-[9px] font-bold uppercase text-black"
              >
                {current.action} <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>
        ) : (
          <motion.button
            key="guide-button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-full border border-[#ffde00]/30 bg-[#111]/95 px-4 py-3 font-mono-code text-[9px] font-bold uppercase tracking-wider text-[#ffde00] shadow-xl backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4" /> Demo tour
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DemoCompletionNote() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-4 text-emerald-200">
      <Check className="mt-0.5 h-4 w-4 shrink-0" />
      <p className="text-xs leading-relaxed">
        This interaction is fully simulated on your device. It is ready to be
        connected to production services without changing the customer journey.
      </p>
    </div>
  );
}
