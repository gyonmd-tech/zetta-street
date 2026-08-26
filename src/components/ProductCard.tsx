import React from "react";
import { ArrowUpRight, Heart, Plus, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Product } from "../types";
import { formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
  key?: React.Key;
}) {
  const { addToCart, toggleWishlist, wishlistIds, compareIds, toggleCompare } =
    useCommerce();
  const saved = wishlistIds.includes(product.id);
  const compared = compareIds.includes(product.id);
  const compareLimitReached = compareIds.length >= 3 && !compared;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.2) }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] border border-white/10 bg-[#111]">
        <Link
          to={`/products/${product.slug || product.id}`}
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover md:grayscale md:group-hover:grayscale-0 transition-[filter,transform] duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
        </Link>
        <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#ffde00] backdrop-blur-md">
          {product.tag}
        </div>
        <div className="absolute right-4 top-4 flex gap-2">
          <button
            onClick={() => toggleCompare(product.id)}
            disabled={compareLimitReached}
            aria-label={
              compared
                ? `Remove ${product.name} from comparison`
                : `Compare ${product.name}`
            }
            title={compareLimitReached ? "Compare up to 3 pieces" : "Compare"}
            className={`grid h-10 w-10 place-items-center rounded-full border backdrop-blur-md transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${compared ? "border-[#ffde00] bg-[#ffde00] text-black" : "border-white/15 bg-black/70 text-white hover:text-[#ffde00]"}`}
          >
            <Scale className="h-4 w-4" />
          </button>
          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            className={`grid h-10 w-10 place-items-center rounded-full border backdrop-blur-md transition-colors ${saved ? "border-[#ffde00] bg-[#ffde00] text-black" : "border-white/15 bg-black/70 text-white hover:text-[#ffde00]"}`}
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
          </button>
          <button
            onClick={() => addToCart(product)}
            aria-label={`Quick add ${product.name}`}
            className="grid h-10 w-10 place-items-center rounded-full bg-[#ffde00] text-black transition-transform hover:scale-105"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <span className="font-mono-code text-[10px] uppercase tracking-widest text-white/60">
            {product.collection}
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#ffde00]" />
        </div>
      </div>
      <Link
        to={`/products/${product.slug || product.id}`}
        className="mt-4 flex items-start justify-between gap-4"
      >
        <div>
          <h3 className="font-syne text-lg font-extrabold uppercase text-white group-hover:text-[#ffde00]">
            {product.name}
          </h3>
          <p className="mt-1 font-mono-code text-[10px] uppercase tracking-widest text-white/45">
            {product.subtitle} · {product.color}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono-code text-xs font-bold text-[#ffde00]">
            {formatPrice(product.price)}
          </p>
          {product.originalPrice && (
            <p className="mt-1 font-mono-code text-[10px] text-white/35 line-through">
              {formatPrice(product.originalPrice)}
            </p>
          )}
        </div>
      </Link>
    </motion.article>
  );
}
