import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem, Product } from "../types";

interface CommerceContextValue {
  items: CartItem[];
  wishlistIds: string[];
  compareIds: string[];
  recentlyViewedIds: string[];
  stockAlertIds: string[];
  cartCount: number;
  subtotal: number;
  appliedPromo: string | null;
  addToCart: (product: Product, size?: string, quantity?: number) => void;
  updateQuantity: (productId: string, size: string, delta: number) => void;
  removeItem: (productId: string, size: string) => void;
  clearCart: () => void;
  applyPromo: (code: string) => boolean;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  recordProductView: (productId: string) => void;
  toggleStockAlert: (productId: string, size: string) => void;
}

const CommerceContext = createContext<CommerceContextValue | null>(null);

const readStored = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() =>
    readStored("zetta-cart", []),
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStored("zetta-wishlist", []),
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStored("zetta-compare", []),
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    readStored("zetta-recently-viewed", []),
  );
  const [stockAlertIds, setStockAlertIds] = useState<string[]>(() =>
    readStored("zetta-stock-alerts", []),
  );
  const [appliedPromo, setAppliedPromo] = useState<string | null>(() =>
    readStored("zetta-promo", null),
  );

  useEffect(
    () => localStorage.setItem("zetta-cart", JSON.stringify(items)),
    [items],
  );
  useEffect(
    () => localStorage.setItem("zetta-wishlist", JSON.stringify(wishlistIds)),
    [wishlistIds],
  );
  useEffect(
    () => localStorage.setItem("zetta-promo", JSON.stringify(appliedPromo)),
    [appliedPromo],
  );
  useEffect(
    () => localStorage.setItem("zetta-compare", JSON.stringify(compareIds)),
    [compareIds],
  );
  useEffect(
    () =>
      localStorage.setItem(
        "zetta-recently-viewed",
        JSON.stringify(recentlyViewedIds),
      ),
    [recentlyViewedIds],
  );
  useEffect(
    () =>
      localStorage.setItem("zetta-stock-alerts", JSON.stringify(stockAlertIds)),
    [stockAlertIds],
  );

  const addToCart = (
    product: Product,
    size = product.sizes[0] || "One Size",
    quantity = 1,
  ) => {
    const availableSize = product.sizes.find(
      (candidate) => (product.stock?.[candidate] ?? 1) > 0,
    );
    const resolvedSize =
      (product.stock?.[size] ?? 1) > 0 ? size : availableSize || size;
    if ((product.stock?.[resolvedSize] ?? 1) < 1 || !product.inStock) return;
    setItems((current) => {
      const existing = current.find(
        (item) => item.product.id === product.id && item.size === resolvedSize,
      );
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id && item.size === resolvedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...current, { product, size: resolvedSize, quantity }];
    });
  };

  const updateQuantity = (productId: string, size: string, delta: number) => {
    setItems(
      (current) =>
        current
          .map((item) => {
            if (item.product.id !== productId || item.size !== size)
              return item;
            const quantity = item.quantity + delta;
            return quantity > 0 ? { ...item, quantity } : null;
          })
          .filter(Boolean) as CartItem[],
    );
  };

  const removeItem = (productId: string, size: string) => {
    setItems((current) =>
      current.filter(
        (item) => !(item.product.id === productId && item.size === size),
      ),
    );
  };

  const applyPromo = (code: string) => {
    const valid = ["URBANVIBES", "ZETTA20", "LOSZETAS"].includes(
      code.trim().toUpperCase(),
    );
    setAppliedPromo(valid ? code.trim().toUpperCase() : null);
    return valid;
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  };

  const toggleCompare = (productId: string) => {
    setCompareIds((current) => {
      if (current.includes(productId)) {
        return current.filter((id) => id !== productId);
      }
      return current.length >= 3 ? current : [...current, productId];
    });
  };

  const recordProductView = (productId: string) => {
    setRecentlyViewedIds((current) =>
      [productId, ...current.filter((id) => id !== productId)].slice(0, 6),
    );
  };

  const toggleStockAlert = (productId: string, size: string) => {
    const key = `${productId}:${size}`;
    setStockAlertIds((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key],
    );
  };

  const value = useMemo(
    () => ({
      items,
      wishlistIds,
      compareIds,
      recentlyViewedIds,
      stockAlertIds,
      appliedPromo,
      cartCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      ),
      addToCart,
      updateQuantity,
      removeItem,
      clearCart: () => setItems([]),
      applyPromo,
      toggleWishlist,
      toggleCompare,
      recordProductView,
      toggleStockAlert,
    }),
    [
      items,
      wishlistIds,
      compareIds,
      recentlyViewedIds,
      stockAlertIds,
      appliedPromo,
    ],
  );

  return (
    <CommerceContext.Provider value={value}>
      {children}
    </CommerceContext.Provider>
  );
}

export function useCommerce() {
  const value = useContext(CommerceContext);
  if (!value)
    throw new Error("useCommerce must be used within CommerceProvider");
  return value;
}
