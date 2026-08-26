import React from "react";
import { ArrowRight, Plus, Scale, X } from "lucide-react";
import { Link } from "react-router-dom";
import { CATALOG_PRODUCTS, formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

export function ComparePage() {
  const { compareIds, toggleCompare, addToCart } = useCommerce();
  const products = CATALOG_PRODUCTS.filter((product) =>
    compareIds.includes(product.id),
  );

  if (products.length === 0) {
    return (
      <main className="grid min-h-[72vh] place-items-center px-6 py-16 text-center">
        <div className="max-w-lg">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-[#ffde00]/25 bg-[#ffde00]/10 text-[#ffde00]">
            <Scale className="h-6 w-6" />
          </div>
          <p className="mt-7 font-mono-code text-[10px] font-bold uppercase tracking-[.22em] text-[#ffde00]">
            Side-by-side decision system
          </p>
          <h1 className="mt-3 font-syne text-5xl font-black uppercase leading-[.9]">
            Nothing to compare yet
          </h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/50">
            Add up to three pieces from the catalog. We will line up price,
            condition, fit, sizes, and availability without losing your place.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ffde00] px-6 py-4 font-mono-code text-xs font-bold uppercase text-black"
          >
            Choose pieces <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
    );
  }

  const rows = [
    ["Price", (id: string) => formatPrice(find(id).price)],
    ["Collection", (id: string) => find(id).collection || "Independent"],
    ["Category", (id: string) => find(id).category],
    ["Colour", (id: string) => find(id).color || "Documented on page"],
    ["Condition", (id: string) => find(id).condition || "Verified"],
    ["Sizes", (id: string) => find(id).sizes.join(" · ")],
    [
      "Availability",
      (id: string) =>
        `${Object.values(find(id).stock || {}).reduce((sum, value) => sum + value, 0)} units`,
    ],
  ] as const;

  return (
    <main>
      <header className="border-b border-white/10 px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-[1536px]">
          <p className="font-mono-code text-[10px] font-bold uppercase tracking-[.24em] text-[#ffde00]">
            Compare the evidence
          </p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_420px] lg:items-end">
            <h1 className="font-syne text-5xl font-black uppercase leading-[.88] sm:text-7xl">
              Choose with clarity
            </h1>
            <p className="border-l-2 border-[#ffde00] pl-4 text-sm leading-relaxed text-white/55">
              Every useful difference, placed in one view. Less tab switching,
              fewer assumptions, and a faster route to the piece that earns its
              place in your rotation.
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1536px] overflow-x-auto px-6 py-14 md:px-16">
        <div
          className="grid min-w-[760px] overflow-hidden rounded-[28px] border border-white/10 bg-[#101010]"
          style={{
            gridTemplateColumns: `180px repeat(${products.length}, minmax(190px, 1fr))`,
          }}
        >
          <div className="border-b border-r border-white/10 p-5">
            <p className="font-mono-code text-[9px] uppercase tracking-widest text-white/35">
              {products.length} of 3 selected
            </p>
            <Link
              to="/shop"
              className="mt-4 inline-flex items-center gap-2 font-mono-code text-[9px] font-bold uppercase text-[#ffde00]"
            >
              <Plus className="h-3.5 w-3.5" /> Add another
            </Link>
          </div>
          {products.map((product) => (
            <article
              key={product.id}
              className="relative border-b border-r border-white/10 p-4 last:border-r-0"
            >
              <button
                onClick={() => toggleCompare(product.id)}
                aria-label={`Remove ${product.name} from comparison`}
                className="absolute right-6 top-6 z-10 rounded-full bg-black/75 p-2 text-white/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <Link to={`/products/${product.slug || product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-[4/5] w-full rounded-2xl object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
                <p className="mt-4 font-syne text-lg font-black uppercase">
                  {product.name}
                </p>
                <p className="mt-1 font-mono-code text-[9px] uppercase tracking-widest text-white/35">
                  {product.subtitle}
                </p>
              </Link>
            </article>
          ))}

          {rows.map(([label, getValue]) => (
            <React.Fragment key={label}>
              <div className="border-b border-r border-white/10 p-5 font-mono-code text-[9px] font-bold uppercase tracking-widest text-white/35">
                {label}
              </div>
              {products.map((product) => (
                <div
                  key={`${label}-${product.id}`}
                  className="border-b border-r border-white/10 p-5 text-sm text-white/65 last:border-r-0"
                >
                  {getValue(product.id)}
                </div>
              ))}
            </React.Fragment>
          ))}

          <div className="border-r border-white/10 p-5 font-mono-code text-[9px] font-bold uppercase tracking-widest text-white/35">
            Next move
          </div>
          {products.map((product) => (
            <div
              key={`action-${product.id}`}
              className="border-r border-white/10 p-4 last:border-r-0"
            >
              <button
                onClick={() => addToCart(product)}
                className="w-full rounded-xl bg-[#ffde00] px-4 py-3 font-mono-code text-[9px] font-bold uppercase text-black"
              >
                Add default size
              </button>
              <Link
                to={`/products/${product.slug || product.id}`}
                className="mt-2 flex w-full items-center justify-center py-2 font-mono-code text-[9px] uppercase text-white/40 hover:text-white"
              >
                Inspect details
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function find(id: string) {
  return CATALOG_PRODUCTS.find((product) => product.id === id)!;
}
