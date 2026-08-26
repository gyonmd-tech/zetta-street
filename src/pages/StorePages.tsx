import React, { useEffect, useMemo, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  Filter,
  Heart,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { Hero } from "../components/Hero";
import { CuratedArrivalsBento } from "../components/CuratedArrivalsBento";
import { EditorialFeature } from "../components/EditorialFeature";
import { BrandPartnersMarquee } from "../components/BrandPartnersMarquee";
import { Testimonial } from "../components/Testimonial";
import { DiscountTicker } from "../components/DiscountTicker";
import { ImmersiveCta } from "../components/ImmersiveCta";
import { ProductQuickView } from "../components/ProductQuickView";
import { ProductCard } from "../components/ProductCard";
import {
  CATALOG_PRODUCTS,
  COLLECTIONS,
  LOOKBOOKS,
  formatPrice,
} from "../data/site";
import { CTA_IMAGE, FOUNDER_IMAGE, HERO_IMAGE } from "../data/products";
import { Product } from "../types";
import { useCommerce } from "../store/CommerceContext";
import { RecentlyViewedSection } from "../components/CommerceEnhancements";

function PageIntro({
  eyebrow,
  title,
  copy,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  compact?: boolean;
}) {
  return (
    <header
      className={`border-b border-white/[0.08] px-6 md:px-16 ${compact ? "pb-12 pt-16" : "pb-16 pt-20 md:pb-20 md:pt-28"}`}
    >
      <div className="mx-auto max-w-[1536px]">
        <p className="font-mono-code text-[10px] font-bold uppercase tracking-[0.24em] text-[#ffde00]">
          {eyebrow}
        </p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_420px] lg:items-end">
          <h1 className="font-syne text-5xl font-black uppercase leading-[0.88] tracking-tight sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="max-w-xl border-l-2 border-[#ffde00] pl-4 text-sm leading-relaxed text-white/60 md:text-base">
            {copy}
          </p>
        </div>
      </div>
    </header>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const commerce = useCommerce();
  const [selected, setSelected] = useState<Product | null>(null);
  return (
    <main>
      <Hero
        onShopClick={() => navigate("/shop")}
        onDiscountBadgeClick={() => navigate("/register")}
      />
      <CuratedArrivalsBento
        onSelectProduct={setSelected}
        onQuickAdd={(product, event) => {
          event.stopPropagation();
          commerce.addToCart(product);
        }}
      />
      <EditorialFeature onSelectProduct={setSelected} />
      <section className="mx-auto max-w-[1536px] px-6 pb-24 md:px-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
              More ways into the archive
            </p>
            <h2 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
              Built for the next rotation
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden items-center gap-2 font-mono-code text-xs font-bold uppercase text-[#ffde00] sm:flex"
          >
            Enter the full vault <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATALOG_PRODUCTS.slice(4, 8).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
      <RecentlyViewedSection />
      <BrandPartnersMarquee />
      <Testimonial />
      <DiscountTicker />
      <ImmersiveCta
        onShopClick={() => navigate("/shop")}
        onGetStartedClick={() => navigate("/register")}
      />
      <ProductQuickView
        product={selected}
        onClose={() => setSelected(null)}
        onAddToCart={commerce.addToCart}
      />
    </main>
  );
}

export function ShopPage() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const query = params.get("q") || "";
  const category = params.get("category") || "";
  const genderParam = params.get("gender") || "";
  const gender = genderParam === "Woman" ? "Women" : genderParam;
  const sort = params.get("sort") || "featured";
  const collection = slug
    ? COLLECTIONS.find((item) => item.slug === slug)
    : null;

  const categories = [
    ...new Set(CATALOG_PRODUCTS.map((product) => product.category)),
  ];
  const filtered = useMemo(() => {
    let products = CATALOG_PRODUCTS.filter((product) => {
      const matchesQuery =
        !query ||
        [product.name, product.subtitle, product.tag].some((value) =>
          value.toLowerCase().includes(query.toLowerCase()),
        );
      const matchesCategory = !category || product.category === category;
      const matchesGender = !gender || product.gender === gender;
      const matchesCollection =
        !collection ||
        collection.slug === "curated" ||
        product.collection === collection.name;
      return (
        matchesQuery && matchesCategory && matchesGender && matchesCollection
      );
    });
    if (sort === "price-low")
      products = [...products].sort((a, b) => a.price - b.price);
    if (sort === "price-high")
      products = [...products].sort((a, b) => b.price - a.price);
    if (sort === "name")
      products = [...products].sort((a, b) => a.name.localeCompare(b.name));
    return products;
  }, [query, category, gender, sort, collection?.slug]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next);
  };

  return (
    <main>
      <PageIntro
        eyebrow={collection?.eyebrow || "All archival inventory"}
        title={collection?.name || "Shop the vault"}
        copy={
          collection?.description ||
          "Every piece in one place, with enough evidence to choose well. Search by name, narrow by fit or category, then compare what deserves a place in your rotation."
        }
      />
      <section className="mx-auto max-w-[1536px] px-6 py-12 md:px-16 md:py-16">
        <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3">
            <Sparkles className="h-4 w-4 text-[#ffde00]" />
            <input
              value={query}
              onChange={(event) => updateParam("q", event.target.value)}
              placeholder="SEARCH THE VAULT"
              className="w-full bg-transparent font-mono-code text-xs uppercase outline-none placeholder:text-white/30"
            />
          </div>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center justify-between gap-2 rounded-full border border-white/10 px-5 py-3 font-mono-code text-xs font-bold uppercase lg:hidden"
          >
            <Filter className="h-4 w-4" /> Filters{" "}
            <ChevronDown className="h-4 w-4" />
          </button>
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(event) => updateParam("sort", event.target.value)}
            className="rounded-full border border-white/10 bg-[#101010] px-5 py-3 font-mono-code text-xs font-bold uppercase outline-none"
          >
            <option value="featured">Curated order</option>
            <option value="price-low">Price low—high</option>
            <option value="price-high">Price high—low</option>
            <option value="name">Alphabetical</option>
          </select>
        </div>
        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside
            className={`${filtersOpen ? "block" : "hidden"} space-y-8 lg:block`}
          >
            <FilterGroup
              title="Category"
              values={categories}
              active={category}
              onChange={(value) => updateParam("category", value)}
            />
            <FilterGroup
              title="Wearer"
              values={["Men", "Women", "Unisex"]}
              active={gender}
              onChange={(value) => updateParam("gender", value)}
            />
            {(category || gender || query) && (
              <button
                onClick={() => setParams(sort !== "featured" ? { sort } : {})}
                className="flex items-center gap-2 font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#ffde00]"
              >
                <X className="h-3 w-3" />
                Clear filters
              </button>
            )}
          </aside>
          <div>
            <div className="mb-6 flex justify-between font-mono-code text-[10px] uppercase tracking-widest text-white/40">
              <span>{filtered.length} pieces</span>
              <span>Condition checked · quantities documented</span>
            </div>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[30px] border border-dashed border-white/15 py-24 text-center">
                <h2 className="font-syne text-2xl font-black uppercase">
                  No pieces in this signal
                </h2>
                <p className="mt-2 text-sm text-white/45">
                  Change the filters or clear the search to reconnect with the
                  full archive.
                </p>
                <button
                  onClick={() => setParams({})}
                  className="mt-6 rounded-full bg-[#ffde00] px-5 py-3 font-mono-code text-[10px] font-bold uppercase text-black"
                >
                  Clear every filter
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function FilterGroup({
  title,
  values,
  active,
  onChange,
}: {
  title: string;
  values: string[];
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <h3 className="mb-3 font-mono-code text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
        {title}
      </h3>
      <div className="space-y-1">
        {values.map((value) => (
          <button
            key={value}
            onClick={() => onChange(active === value ? "" : value)}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left font-mono-code text-xs uppercase ${active === value ? "bg-[#ffde00] font-bold text-black" : "text-white/60 hover:bg-white/[0.05] hover:text-white"}`}
          >
            <span>{value}</span>
            <span>
              {
                CATALOG_PRODUCTS.filter(
                  (product) =>
                    product.category === value || product.gender === value,
                ).length
              }
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const commerce = useCommerce();
  const product = CATALOG_PRODUCTS.find(
    (item) => (item.slug || item.id) === slug,
  );
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(
    product?.images?.[0] || product?.image || "",
  );
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!product) return;
    commerce.recordProductView(product.id);
    setSelectedSize(product.sizes[0] || "");
    setActiveImage(product.images?.[0] || product.image);
    setQuantity(1);
  }, [product?.id]);
  if (!product) return <NotFoundPage />;
  const related = CATALOG_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      (item.collection === product.collection ||
        item.category === product.category),
  ).slice(0, 4);
  const saved = commerce.wishlistIds.includes(product.id);
  const compared = commerce.compareIds.includes(product.id);
  const stockCount = product.stock?.[selectedSize] || 0;
  const alertKey = `${product.id}:${selectedSize}`;
  const alertActive = commerce.stockAlertIds.includes(alertKey);
  const add = () => {
    if (stockCount < 1) return;
    commerce.addToCart(product, selectedSize, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };
  return (
    <main>
      <section className="mx-auto grid max-w-[1536px] gap-10 px-6 py-12 md:px-16 md:py-20 lg:grid-cols-[1.08fr_.92fr]">
        <div className="grid gap-4 sm:grid-cols-[80px_1fr]">
          <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col">
            {(product.images || [product.image]).map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(image)}
                className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl border ${activeImage === image ? "border-[#ffde00]" : "border-white/10"}`}
              >
                <img
                  src={image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
          <motion.div
            key={activeImage}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            className="order-1 aspect-[4/5] overflow-hidden rounded-[34px] border border-white/10 bg-[#111] sm:order-2"
          >
            <img
              src={activeImage}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono-code text-[10px] font-bold uppercase tracking-[0.22em] text-[#ffde00]">
            {product.collection} · {product.condition}
          </p>
          <h1 className="mt-4 font-syne text-5xl font-black uppercase leading-[.9] md:text-6xl">
            {product.name}
          </h1>
          <p className="mt-3 font-mono-code text-xs uppercase tracking-widest text-white/40">
            {product.subtitle} · {product.color}
          </p>
          <div className="mt-7 flex items-end gap-3">
            <span className="font-syne text-3xl font-black text-[#ffde00]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="pb-1 font-mono-code text-xs text-white/35 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <p className="mt-7 border-l-2 border-[#ffde00] pl-4 text-sm leading-relaxed text-white/65">
            {product.description}
          </p>
          <div className="mt-8">
            <div className="mb-3 flex justify-between">
              <span className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-white/50">
                Select size
              </span>
              <Link
                to="/size-guide"
                className="font-mono-code text-[10px] uppercase text-[#ffde00] underline"
              >
                Size guide
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-12 rounded-xl border px-4 py-3 font-mono-code text-xs font-bold ${selectedSize === size ? "border-[#ffde00] bg-[#ffde00] text-black" : "border-white/10 bg-white/[0.03]"}`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="mt-3 font-mono-code text-[9px] uppercase tracking-widest text-white/35">
              {product.stock?.[selectedSize] || 0} left in this size
            </p>
            {stockCount === 0 && (
              <button
                onClick={() =>
                  commerce.toggleStockAlert(product.id, selectedSize)
                }
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-4 font-mono-code text-[10px] font-bold uppercase ${alertActive ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" : "border-[#ffde00]/30 bg-[#ffde00]/[0.05] text-[#ffde00]"}`}
              >
                {alertActive ? (
                  <>
                    <Check className="h-4 w-4" /> Restock alert saved on this
                    device
                  </>
                ) : (
                  <>
                    <Bell className="h-4 w-4" /> Tell me when size{" "}
                    {selectedSize}
                    returns
                  </>
                )}
              </button>
            )}
          </div>
          <div className="mt-8 flex gap-3">
            <div className="flex items-center rounded-2xl border border-white/10">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
                className="p-4"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-mono-code text-xs">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity(Math.min(Math.max(stockCount, 1), quantity + 1))
                }
                disabled={stockCount === 0 || quantity >= stockCount}
                aria-label="Increase quantity"
                className="p-4 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={add}
              disabled={stockCount === 0}
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl py-4 font-syne text-sm font-black uppercase text-black disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/35 ${added ? "bg-emerald-400" : "bg-[#ffde00]"}`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" /> Added to bag
                </>
              ) : stockCount === 0 ? (
                `Size ${selectedSize} unavailable`
              ) : (
                `Secure piece · ${formatPrice(product.price * quantity)}`
              )}
            </button>
            <button
              onClick={() => commerce.toggleCompare(product.id)}
              aria-label={
                compared ? "Remove from comparison" : "Add to comparison"
              }
              className={`rounded-2xl border p-4 ${compared ? "border-[#ffde00] bg-[#ffde00] text-black" : "border-white/10"}`}
            >
              <Scale className="h-5 w-5" />
            </button>
            <button
              onClick={() => commerce.toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`rounded-2xl border p-4 ${saved ? "border-[#ffde00] bg-[#ffde00] text-black" : "border-white/10"}`}
            >
              <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
            </button>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <TrustPill
              icon={ShieldCheck}
              title="Condition verified"
              copy="Every mark is documented"
            />
            <TrustPill
              icon={Truck}
              title="Tracked to your door"
              copy="Insured across Indonesia"
            />
          </div>
          <details className="mt-8 border-t border-white/10 py-5" open>
            <summary className="cursor-pointer font-mono-code text-xs font-bold uppercase">
              Measurements & fit
            </summary>
            <ul className="mt-4 space-y-2 text-sm text-white/55">
              {(
                product.measurements || [
                  "Relaxed archive fit",
                  "See size guide for details",
                ]
              ).map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </details>
          <details className="border-t border-white/10 py-5">
            <summary className="cursor-pointer font-mono-code text-xs font-bold uppercase">
              Material & care
            </summary>
            <ul className="mt-4 space-y-2 text-sm text-white/55">
              {(product.care || product.specs || []).map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </details>
        </div>
      </section>
      <section className="mx-auto max-w-[1536px] border-t border-white/10 px-6 py-20 md:px-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-syne text-3xl font-black uppercase md:text-5xl">
            Same energy, different direction
          </h2>
          <button
            onClick={() => navigate("/shop")}
            className="font-mono-code text-xs uppercase text-[#ffde00]"
          >
            Explore all
          </button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item, index) => (
            <ProductCard key={item.id} product={item} index={index} />
          ))}
        </div>
      </section>
      <RecentlyViewedSection excludeId={product.id} />
    </main>
  );
}

function TrustPill({
  icon: Icon,
  title,
  copy,
}: {
  icon: React.ElementType;
  title: string;
  copy: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <Icon className="h-4 w-4 text-[#ffde00]" />
      <p className="mt-3 font-mono-code text-[10px] font-bold uppercase">
        {title}
      </p>
      <p className="mt-1 text-xs text-white/40">{copy}</p>
    </div>
  );
}

export function LookbookPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Editorial archive"
        title="Lookbook"
        copy="See the archive in motion, proportion, and context. Every story leads directly to the pieces used to build it."
      />
      <section className="mx-auto max-w-[1536px] space-y-8 px-6 py-16 md:px-16">
        {LOOKBOOKS.map((look, index) => (
          <Link
            key={look.slug}
            to={`/lookbook/${look.slug}`}
            className="group grid overflow-hidden rounded-[34px] border border-white/10 bg-[#101010] md:grid-cols-2"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={look.image}
                alt={look.title}
                className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
            <div className="flex flex-col justify-between p-7 md:p-12">
              <div>
                <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
                  {look.volume} · {look.season}
                </p>
                <h2 className="mt-4 font-syne text-4xl font-black uppercase md:text-5xl">
                  {look.title}
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/55">
                  {look.description}
                </p>
              </div>
              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5 font-mono-code text-[10px] uppercase tracking-widest">
                <span>{look.productIds.length} tagged pieces</span>
                <ArrowRight className="h-5 w-5 text-[#ffde00] transition-transform group-hover:translate-x-2" />
              </div>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}

export function LookbookDetailPage() {
  const { slug } = useParams();
  const look = LOOKBOOKS.find((item) => item.slug === slug);
  if (!look) return <NotFoundPage />;
  const products = CATALOG_PRODUCTS.filter((product) =>
    look.productIds.includes(product.id),
  );
  return (
    <main>
      <section className="relative min-h-[78vh] overflow-hidden">
        <img
          src={look.image}
          alt={look.title}
          className="absolute inset-0 h-full w-full object-cover opacity-55 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/30 to-black/20" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-[1536px] flex-col justify-end px-6 pb-16 md:px-16 md:pb-24">
          <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-[#ffde00]">
            {look.volume} · {look.season}
          </p>
          <h1 className="mt-4 max-w-5xl font-syne text-6xl font-black uppercase leading-[.85] md:text-8xl lg:text-9xl">
            {look.title}
          </h1>
          <p className="mt-6 max-w-xl border-l-2 border-[#ffde00] pl-4 text-white/65">
            {look.description}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-[1536px] px-6 py-20 md:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}

export function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Independent since 2023"
        title="Built from noise"
        copy="Zetta Street treats streetwear as living evidence: part archive, part editorial, and always a personal uniform."
      />
      <section className="mx-auto grid max-w-[1536px] gap-8 px-6 py-20 md:px-16 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[34px]">
          <img
            src={FOUNDER_IMAGE}
            alt="Zetta Street creative direction"
            className="h-full min-h-[520px] w-full object-cover grayscale"
          />
        </div>
        <div className="flex flex-col justify-center rounded-[34px] border border-white/10 bg-[#101010] p-8 md:p-14">
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
            Manifesto 001
          </p>
          <h2 className="mt-4 font-syne text-4xl font-black uppercase md:text-6xl">
            Style before algorithm.
          </h2>
          <div className="mt-8 space-y-5 text-sm leading-relaxed text-white/60">
            <p>
              We document pieces with the same attention normally reserved for
              art objects. Condition, measurements, material, and provenance
              belong beside the image.
            </p>
            <p id="mission">
              Our mission is to make independent fashion feel deliberate,
              accessible, and honest—without sanding away the subculture that
              made it matter.
            </p>
            <p>
              We choose slowly, document honestly, and release in quantities
              that respect the character of each piece. Nothing enters the vault
              just to fill a grid.
            </p>
          </div>
          <Link
            to="/shop"
            className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-xs font-bold uppercase text-black"
          >
            Enter the vault <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

const journalPosts = [
  {
    slug: "how-we-grade-an-archive",
    title: "How we grade an archive",
    category: "Authenticity",
    date: "18 Aug 2026",
    image: CTA_IMAGE,
    excerpt:
      "A transparent condition system for pieces that have already lived a life.",
  },
  {
    slug: "the-uniform-after-midnight",
    title: "The uniform after midnight",
    category: "Field Notes",
    date: "02 Aug 2026",
    image: HERO_IMAGE,
    excerpt:
      "Why modular layers, quiet hardware, and oversized volume survive the city.",
  },
  {
    slug: "care-for-heavy-cotton",
    title: "Care for heavy cotton",
    category: "Care Guide",
    date: "21 Jul 2026",
    image: FOUNDER_IMAGE,
    excerpt:
      "Keep print, shape, and wash character intact without over-cleaning.",
  },
];

export function JournalPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Field notes and care systems"
        title="Journal"
        copy="The knowledge behind the clothes: provenance, construction, care, independent design, and the people who turn pieces into uniforms."
      />
      <section className="mx-auto grid max-w-[1536px] gap-6 px-6 py-16 md:grid-cols-3 md:px-16">
        {journalPosts.map((post) => (
          <Link key={post.slug} to={`/journal/${post.slug}`} className="group">
            <div className="aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10">
              <img
                src={post.image}
                alt=""
                className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
            <p className="mt-5 font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
              {post.category} · {post.date}
            </p>
            <h2 className="mt-2 font-syne text-2xl font-black uppercase group-hover:text-[#ffde00]">
              {post.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </section>
    </main>
  );
}

export function JournalDetailPage() {
  const { slug } = useParams();
  const post = journalPosts.find((item) => item.slug === slug);
  if (!post) return <NotFoundPage />;
  return (
    <main>
      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#ffde00]">
          {post.category} · {post.date}
        </p>
        <h1 className="mt-5 font-syne text-5xl font-black uppercase leading-[.9] md:text-7xl">
          {post.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/55">
          {post.excerpt}
        </p>
        <img
          src={post.image}
          alt=""
          className="mt-12 aspect-[16/9] w-full rounded-[32px] object-cover grayscale"
        />
        <article className="mx-auto mt-12 max-w-2xl space-y-6 text-base leading-8 text-white/65">
          <p>
            Every archival piece carries evidence of how it was made, worn,
            stored, and recovered. Our visual condition system turns that
            evidence into useful information rather than hiding it behind a
            generic product label.
          </p>
          <h2 className="font-syne text-2xl font-black uppercase text-white">
            Document before you sell
          </h2>
          <p>
            Measurements, close-up imagery, repair history, and material notes
            establish trust. They also help a buyer decide whether a piece
            belongs in their own rotation.
          </p>
          <blockquote className="border-l-2 border-[#ffde00] py-2 pl-6 font-syne text-2xl font-bold text-white">
            Archive commerce should feel slower, clearer, and more considered.
          </blockquote>
          <p>
            The result is a slower kind of commerce: fewer surprises after
            delivery, better care over time, and more confidence in what you
            choose to keep.
          </p>
        </article>
      </section>
    </main>
  );
}

const infoContent: Record<
  string,
  {
    eyebrow: string;
    title: string;
    copy: string;
    sections: { title: string; body: string }[];
  }
> = {
  "size-guide": {
    eyebrow: "Fit system",
    title: "Size guide",
    copy: "Measure the garment you already love, then compare it to the archive—not only to a letter size.",
    sections: [
      {
        title: "How to measure",
        body: "Chest is measured pit-to-pit and doubled. Length runs from the highest shoulder point. Sleeve follows the upper shoulder seam to the cuff.",
      },
      {
        title: "Archive variation",
        body: "Vintage sizing is inconsistent by nature. Product pages therefore show actual garment measurements for each documented piece.",
      },
      {
        title: "Need a second opinion?",
        body: "Send your height, preferred fit, and a garment you already own through the contact page.",
      },
    ],
  },
  authenticity: {
    eyebrow: "Archive standard",
    title: "Authenticity",
    copy: "A visual-first verification record for every recovered garment.",
    sections: [
      {
        title: "Material and construction",
        body: "We inspect fabric, stitching, hardware, labels, print method, and known production details.",
      },
      {
        title: "Condition record",
        body: "Wear, alteration, repair, and missing components are photographed and described before listing.",
      },
      {
        title: "Traceable listing",
        body: "Each listing keeps its inspection notes and provenance record so the evidence remains attached to the piece—not buried in support messages.",
      },
    ],
  },
  "shipping-returns": {
    eyebrow: "Delivery protocol",
    title: "Shipping & returns",
    copy: "Clear expectations before payment, from dispatch to the rare case where a piece must come back.",
    sections: [
      {
        title: "Dispatch",
        body: "Orders are prepared within one business day. Delivery rates and estimates are shown from the destination entered at checkout.",
      },
      {
        title: "Returns",
        body: "Eligible pieces may be returned within the stated window, unworn and with the original packaging. Wear disclosed on the product page is part of the recorded condition.",
      },
      {
        title: "International",
        body: "Taxes, duties, prohibited materials, and delivery estimates must be presented before payment.",
      },
    ],
  },
  faq: {
    eyebrow: "Customer support",
    title: "Frequently asked",
    copy: "The shortest route from uncertainty to confidence.",
    sections: [
      {
        title: "Is every listed piece available?",
        body: "A piece remains available until checkout confirms the order. Low quantities are shown by size so you can decide without manufactured urgency.",
      },
      {
        title: "Can I reserve an item?",
        body: "Inventory is held while an active payment window is open. If payment expires, the piece returns to the vault automatically.",
      },
      {
        title: "Does the cart persist?",
        body: "Yes. Your bag, wishlist, comparisons, and recently viewed pieces remain available on the current device.",
      },
    ],
  },
  terms: {
    eyebrow: "Purchase agreement",
    title: "Terms",
    copy: "The practical agreement behind every order, written to make responsibilities clear before payment.",
    sections: [
      {
        title: "Orders",
        body: "An order is accepted only after inventory and payment are confirmed. A confirmation reference is then attached to the customer account.",
      },
      {
        title: "Product condition",
        body: "Archive wear must be disclosed through text and imagery. Minor variations do not automatically constitute a defect.",
      },
      {
        title: "Use of site",
        body: "Users may browse the catalog and submit accurate information during checkout.",
      },
    ],
  },
  privacy: {
    eyebrow: "Data practice",
    title: "Privacy",
    copy: "A plain-language view of what information is needed, why it is used, and the control that remains with you.",
    sections: [
      {
        title: "Data collected",
        body: "Account, contact, address, payment reference, order, and device information may be required to provide service.",
      },
      {
        title: "Payment data",
        body: "Card or wallet credentials are handled by the payment provider. Zetta Street keeps only the payment reference required to support an order.",
      },
      {
        title: "Control",
        body: "Customers should be able to request access, correction, or deletion where applicable.",
      },
    ],
  },
  returns: {
    eyebrow: "Resolution flow",
    title: "Return policy",
    copy: "A dedicated return experience that respects both buyers and one-of-one inventory.",
    sections: [
      {
        title: "Eligibility",
        body: "Eligibility depends on the return window, the piece remaining unworn after delivery, and any supporting evidence requested during review.",
      },
      {
        title: "Request process",
        body: "Customers initiate a return from order history, choose a reason, and upload supporting images.",
      },
      {
        title: "Refund state",
        body: "The admin module tracks inspection, approval, refund, rejection, and restock status.",
      },
    ],
  },
};

export function InfoPage({ type }: { type: string }) {
  const content = infoContent[type] || infoContent.faq;
  return (
    <main>
      <PageIntro
        eyebrow={content.eyebrow}
        title={content.title}
        copy={content.copy}
      />
      <section className="mx-auto max-w-6xl px-6 py-16 md:px-16">
        {content.sections.map((section, index) => (
          <article
            key={section.title}
            className="grid gap-4 border-b border-white/10 py-8 md:grid-cols-[80px_1fr]"
          >
            <span className="font-mono-code text-xs text-[#ffde00]">
              0{index + 1}
            </span>
            <div>
              <h2 className="font-syne text-2xl font-black uppercase">
                {section.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55">
                {section.body}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <main>
      <PageIntro
        eyebrow="Human support"
        title="Contact"
        copy="Fit question, condition check, order concern, or creative proposal—send it to the people closest to the archive."
      />
      <section className="mx-auto grid max-w-[1536px] gap-8 px-6 py-16 md:px-16 lg:grid-cols-[.8fr_1.2fr]">
        <div className="rounded-[30px] border border-white/10 bg-[#101010] p-8">
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
            Jakarta studio
          </p>
          <h2 className="mt-3 font-syne text-3xl font-black uppercase">
            Get a human answer.
          </h2>
          <div className="mt-10 space-y-5 text-sm text-white/55">
            <p>hello@zettastreet.id</p>
            <p>+62 812 0000 2026</p>
            <p>Monday—Friday · 10:00—18:00 WIB</p>
          </div>
          <p className="mt-12 font-mono-code text-[9px] uppercase tracking-widest text-white/25">
            Typical reply · within one business day
          </p>
        </div>
        <form
          className="space-y-5 rounded-[30px] border border-white/10 bg-[#101010] p-8"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
            window.setTimeout(() => setSent(false), 2200);
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" placeholder="YOUR NAME" />
            <Field label="Email" placeholder="YOU@EMAIL.COM" type="email" />
          </div>
          <Field label="Topic" placeholder="FIT, ORDER, COLLABORATION..." />
          <label className="block">
            <span className="mb-2 block font-mono-code text-[10px] font-bold uppercase tracking-widest text-white/45">
              Message
            </span>
            <textarea
              required
              rows={7}
              placeholder="TELL US WHAT YOU NEED"
              className="w-full rounded-2xl border border-white/10 bg-black/30 p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
            />
          </label>
          <button className="rounded-full bg-[#ffde00] px-7 py-4 font-syne text-sm font-black uppercase text-black">
            {sent ? "Message captured on this device" : "Send to the studio"}
          </button>
        </form>
      </section>
    </main>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono-code text-[10px] font-bold uppercase tracking-widest text-white/45">
        {label}
      </span>
      <input
        required
        type={type}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-black/30 p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
      />
    </label>
  );
}

export function NotFoundPage() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <p className="font-mono-code text-xs uppercase tracking-[.3em] text-[#ffde00]">
          Error 404 · Signal lost
        </p>
        <h1 className="mt-5 font-syne text-6xl font-black uppercase md:text-8xl">
          Not in the vault.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm text-white/50">
          This signal has moved or never entered the archive. The homepage will
          reconnect you with everything currently available.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ffde00] px-6 py-4 font-mono-code text-xs font-bold uppercase text-black"
        >
          Return home <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
