import React, { useEffect, useMemo, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, ShoppingBag, X, Minus, Plus, ArrowRight } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { CATALOG_PRODUCTS, formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";
import { CompareTray, DemoGuide } from "../components/CommerceEnhancements";

export function StoreLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const commerce = useCommerce();
  const reduceMotion = useReducedMotion();
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() =>
        document
          .querySelector(location.hash)
          ?.scrollIntoView({ behavior: "smooth" }),
      );
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = cartOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, searchOpen]);

  useEffect(() => {
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [location.pathname]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return CATALOG_PRODUCTS.slice(0, 6);
    return CATALOG_PRODUCTS.filter((product) =>
      [
        product.name,
        product.subtitle,
        product.category,
        product.collection,
        product.tag,
      ]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(normalized)),
    );
  }, [query]);

  const navigateFromHeader = (section: string) => {
    if (section === "new-drop") navigate("/");
    else if (section === "curated") navigate("/collections/curated");
    else navigate("/shop");
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-[#ffde00] px-5 py-3 font-mono-code text-[10px] font-bold uppercase text-black transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header
        cartCount={commerce.cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenLookbook={() => navigate("/lookbook")}
        onOpenAccount={() => navigate("/account")}
        activeSection={
          location.pathname === "/"
            ? "new-drop"
            : location.pathname.includes("collections")
              ? "curated"
              : "shop"
        }
        onNavigate={navigateFromHeader}
      />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          id="main-content"
          key={location.pathname}
          tabIndex={-1}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
          className="outline-none"
        >
          <Outlet context={{ openCart: () => setCartOpen(true) }} />
        </motion.div>
      </AnimatePresence>
      <Footer
        onCategoryClick={(category) =>
          navigate(`/shop?category=${encodeURIComponent(category)}`)
        }
        onLegalClick={(type) => {
          const routes: Record<string, string> = {
            About: "/about",
            Mission: "/about#mission",
            Career: "/contact",
            "Terms & Condition": "/terms",
            "Privacy Policy": "/privacy",
          };
          navigate(routes[type] || "/about");
        }}
      />
      <CompareTray />
      <DemoGuide />

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="fixed inset-0 z-[70] grid items-start bg-black/90 p-4 pt-20 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={() => setSearchOpen(false)}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-label="Search the archive"
              onMouseDown={(event) => event.stopPropagation()}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="mx-auto w-full max-w-4xl rounded-[30px] border border-white/10 bg-[#101010] p-5 shadow-2xl md:p-8"
            >
              <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                <Search className="h-5 w-5 text-[#ffde00]" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="SEARCH PRODUCT, CATEGORY, OR COLLECTION"
                  aria-label="Search products"
                  className="w-full bg-transparent font-mono-code text-sm uppercase tracking-wider text-white outline-none placeholder:text-white/30"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-5 max-h-[60vh] space-y-2 overflow-y-auto">
                {results.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      navigate(`/products/${product.slug || product.id}`);
                      setSearchOpen(false);
                      setQuery("");
                    }}
                    className="group flex w-full items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3 text-left hover:border-[#ffde00]/40 hover:bg-white/[0.06]"
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-16 w-14 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-syne font-extrabold uppercase group-hover:text-[#ffde00]">
                        {product.name}
                      </p>
                      <p className="font-mono-code text-[10px] uppercase tracking-widest text-white/45">
                        {product.collection} · {product.category}
                      </p>
                    </div>
                    <span className="font-mono-code text-xs font-bold text-[#ffde00]">
                      {formatPrice(product.price)}
                    </span>
                  </button>
                ))}
                {results.length === 0 && (
                  <p className="py-16 text-center font-mono-code text-xs uppercase tracking-widest text-white/40">
                    No piece matches that signal. Try a broader name,
                    collection, or category.
                  </p>
                )}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <motion.div
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={() => setCartOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Shopping bag"
              onMouseDown={(event) => event.stopPropagation()}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
              className="ml-auto flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#0d0d0d]"
            >
              <div className="flex items-center justify-between border-b border-white/10 p-6">
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
                    Personal vault
                  </p>
                  <h2 className="font-syne text-2xl font-black uppercase">
                    Your bag ({commerce.cartCount})
                  </h2>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  aria-label="Close bag"
                  className="rounded-full bg-white/[0.06] p-2"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto p-6">
                {commerce.items.length === 0 ? (
                  <div className="grid h-full place-items-center text-center">
                    <div>
                      <ShoppingBag className="mx-auto h-10 w-10 text-[#ffde00]" />
                      <h3 className="mt-4 font-syne text-xl font-black uppercase">
                        Your rotation starts here
                      </h3>
                      <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-white/40">
                        Add a piece to hold your selection on this device while
                        you keep exploring.
                      </p>
                      <button
                        onClick={() => {
                          navigate("/shop");
                          setCartOpen(false);
                        }}
                        className="mt-5 rounded-full bg-[#ffde00] px-5 py-3 font-mono-code text-xs font-bold uppercase text-black"
                      >
                        Find your first piece
                      </button>
                    </div>
                  </div>
                ) : (
                  commerce.items.map((item) => (
                    <article
                      key={`${item.product.id}-${item.size}`}
                      className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-24 w-20 rounded-xl object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <p className="truncate font-syne text-sm font-extrabold uppercase">
                            {item.product.name}
                          </p>
                          <p className="font-mono-code text-[10px] uppercase text-white/45">
                            Size {item.size}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-code text-xs font-bold text-[#ffde00]">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                          <div className="flex items-center rounded-full border border-white/10">
                            <button
                              aria-label="Decrease quantity"
                              onClick={() =>
                                commerce.updateQuantity(
                                  item.product.id,
                                  item.size,
                                  -1,
                                )
                              }
                              className="p-2"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center font-mono-code text-xs">
                              {item.quantity}
                            </span>
                            <button
                              aria-label="Increase quantity"
                              onClick={() =>
                                commerce.updateQuantity(
                                  item.product.id,
                                  item.size,
                                  1,
                                )
                              }
                              className="p-2"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
              {commerce.items.length > 0 && (
                <div className="border-t border-white/10 p-6">
                  <div className="mb-4 flex justify-between font-syne text-lg font-black uppercase">
                    <span>Subtotal</span>
                    <span className="text-[#ffde00]">
                      {formatPrice(commerce.subtotal)}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      navigate("/checkout");
                      setCartOpen(false);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffde00] py-4 font-syne text-sm font-black uppercase text-black"
                  >
                    Secure these pieces <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      navigate("/cart");
                      setCartOpen(false);
                    }}
                    className="mt-3 w-full py-2 font-mono-code text-[10px] uppercase tracking-widest text-white/50 hover:text-white"
                  >
                    View full bag
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
