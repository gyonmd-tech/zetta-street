import React, { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  CreditCard,
  Heart,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
} from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { CATALOG_PRODUCTS, MOCK_ORDERS, formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

const shippingThreshold = 750000;

export function CartPage() {
  const commerce = useCommerce();
  const [promo, setPromo] = useState(commerce.appliedPromo || "");
  const [promoMessage, setPromoMessage] = useState("");
  const discount = commerce.appliedPromo ? commerce.subtotal * 0.2 : 0;
  const shipping =
    commerce.subtotal >= shippingThreshold || commerce.items.length === 0
      ? 0
      : 25000;
  const total = commerce.subtotal - discount + shipping;
  const suggested = CATALOG_PRODUCTS.filter(
    (product) => !commerce.items.some((item) => item.product.id === product.id),
  ).slice(0, 4);
  return (
    <main>
      <header className="border-b border-white/10 px-6 py-14 md:px-16">
        <div className="mx-auto flex max-w-[1536px] items-end justify-between">
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-[.25em] text-[#ffde00]">
              Personal vault
            </p>
            <h1 className="mt-3 font-syne text-5xl font-black uppercase md:text-7xl">
              Your selected rotation
            </h1>
          </div>
          <span className="font-mono-code text-xs uppercase text-white/40">
            {commerce.cartCount} pieces
          </span>
        </div>
      </header>
      <section className="mx-auto grid max-w-[1536px] gap-10 px-6 py-14 md:px-16 lg:grid-cols-[1fr_390px]">
        <div className="space-y-4">
          {commerce.items.length === 0 ? (
            <div className="rounded-[30px] border border-dashed border-white/15 py-24 text-center">
              <ShoppingBag className="mx-auto h-10 w-10 text-[#ffde00]" />
              <h2 className="mt-5 font-syne text-3xl font-black uppercase">
                Nothing archived yet
              </h2>
              <Link
                to="/shop"
                className="mt-6 inline-flex rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-xs font-bold uppercase text-black"
              >
                Explore collection
              </Link>
            </div>
          ) : (
            commerce.items.map((item) => (
              <article
                key={`${item.product.id}-${item.size}`}
                className="grid grid-cols-[92px_1fr] gap-5 rounded-[24px] border border-white/10 bg-[#101010] p-4 sm:grid-cols-[120px_1fr]"
              >
                <Link
                  to={`/products/${item.product.slug || item.product.id}`}
                  className="aspect-[4/5] overflow-hidden rounded-2xl"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="flex min-w-0 flex-col justify-between py-1">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link
                        to={`/products/${item.product.slug || item.product.id}`}
                        className="font-syne text-lg font-black uppercase hover:text-[#ffde00]"
                      >
                        {item.product.name}
                      </Link>
                      <p className="mt-1 font-mono-code text-[10px] uppercase tracking-widest text-white/40">
                        Size {item.size} · {item.product.color}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        commerce.removeItem(item.product.id, item.size)
                      }
                      className="self-start font-mono-code text-[9px] uppercase text-white/35 underline hover:text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div className="flex items-center rounded-full border border-white/10">
                      <button
                        onClick={() =>
                          commerce.updateQuantity(
                            item.product.id,
                            item.size,
                            -1,
                          )
                        }
                        aria-label="Decrease quantity"
                        className="p-2.5"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-7 text-center font-mono-code text-xs">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          commerce.updateQuantity(item.product.id, item.size, 1)
                        }
                        aria-label="Increase quantity"
                        className="p-2.5"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="font-syne text-lg font-black text-[#ffde00]">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
        <aside className="h-fit rounded-[28px] border border-white/10 bg-[#101010] p-6 lg:sticky lg:top-28">
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
            What you are securing
          </p>
          <div className="mt-6 space-y-3 font-mono-code text-xs">
            <SummaryLine
              label="Subtotal"
              value={formatPrice(commerce.subtotal)}
            />
            <SummaryLine
              label="Shipping"
              value={shipping ? formatPrice(shipping) : "FREE"}
            />
            {commerce.appliedPromo && (
              <SummaryLine
                label="Archive pass · 20%"
                value={`-${formatPrice(discount)}`}
                accent
              />
            )}
          </div>
          <div className="mt-6 border-t border-white/10 pt-5">
            <label className="font-mono-code text-[9px] font-bold uppercase tracking-widest text-white/40">
              Promo code
            </label>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const valid = commerce.applyPromo(promo);
                setPromoMessage(
                  valid ? "Archive pass applied." : "Code not recognized.",
                );
              }}
              className="mt-2 flex gap-2"
            >
              <input
                value={promo}
                onChange={(event) => setPromo(event.target.value)}
                placeholder="ENTER CODE"
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-3 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
              />
              <button className="rounded-xl bg-white/10 px-4 font-mono-code text-[10px] font-bold uppercase hover:bg-[#ffde00] hover:text-black">
                Apply
              </button>
            </form>
            {promoMessage && (
              <p className="mt-2 text-xs text-white/45">{promoMessage}</p>
            )}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="font-syne text-lg font-black uppercase">
              Total
            </span>
            <span className="font-syne text-2xl font-black text-[#ffde00]">
              {formatPrice(total)}
            </span>
          </div>
          <Link
            to={commerce.items.length ? "/checkout" : "/shop"}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffde00] py-4 font-syne text-sm font-black uppercase text-black"
          >
            {commerce.items.length ? "Continue securely" : "Find your piece"}{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-center font-mono-code text-[9px] uppercase tracking-widest text-white/25">
            Device-local preview · no payment is charged
          </p>
        </aside>
      </section>
      {suggested.length > 0 && (
        <section className="mx-auto max-w-[1536px] border-t border-white/10 px-6 py-20 md:px-16">
          <h2 className="mb-8 font-syne text-3xl font-black uppercase md:text-5xl">
            Add another layer
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {suggested.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function SummaryLine({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex justify-between ${accent ? "font-bold text-[#ffde00]" : "text-white/55"}`}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

export function CheckoutPage() {
  const commerce = useCommerce();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState("regular");
  const [paymentMethod, setPaymentMethod] = useState("qris");
  const [processing, setProcessing] = useState(false);
  const discount = commerce.appliedPromo ? commerce.subtotal * 0.2 : 0;
  const shipping =
    shippingMethod === "express"
      ? 45000
      : commerce.subtotal >= shippingThreshold
        ? 0
        : 25000;
  const total = commerce.subtotal - discount + shipping;
  if (!commerce.items.length)
    return (
      <main className="grid min-h-[70vh] place-items-center px-6 text-center">
        <div>
          <ShoppingBag className="mx-auto h-10 w-10 text-[#ffde00]" />
          <h1 className="mt-5 font-syne text-4xl font-black uppercase">
            Your rotation is still open
          </h1>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-xs font-bold uppercase text-black"
          >
            Return to shop
          </Link>
        </div>
      </main>
    );
  const next = () =>
    step < 3
      ? setStep(step + 1)
      : (() => {
          setProcessing(true);
          window.setTimeout(
            () =>
              navigate("/order/success", {
                state: {
                  total,
                  items: commerce.cartCount,
                  orderId: "ZT-260826-1051",
                },
              }),
            900,
          );
        })();
  return (
    <main>
      <header className="border-b border-white/10 px-6 py-10 md:px-16">
        <div className="mx-auto max-w-[1536px]">
          <Link
            to="/cart"
            className="font-mono-code text-[10px] uppercase text-white/40 hover:text-[#ffde00]"
          >
            ← Return to bag
          </Link>
          <div className="mt-6 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono-code text-[10px] uppercase tracking-[.25em] text-[#ffde00]">
                Secure checkout
              </p>
              <h1 className="mt-2 font-syne text-4xl font-black uppercase md:text-6xl">
                Complete the archive
              </h1>
            </div>
            <div className="flex gap-2">
              {["Details", "Delivery", "Payment"].map((label, index) => (
                <div
                  key={label}
                  className={`rounded-full border px-4 py-2 font-mono-code text-[9px] font-bold uppercase ${step === index + 1 ? "border-[#ffde00] bg-[#ffde00] text-black" : step > index + 1 ? "border-emerald-400 text-emerald-400" : "border-white/10 text-white/30"}`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>
      <section className="mx-auto grid max-w-[1536px] gap-10 px-6 py-12 md:px-16 lg:grid-cols-[1fr_380px]">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            next();
          }}
          className="rounded-[30px] border border-white/10 bg-[#101010] p-6 md:p-9"
        >
          {step === 1 && (
            <div>
              <StepHeading
                icon={UserRound}
                title="Contact & delivery details"
                copy="Where your confirmation, delivery updates, and fit support will reach you."
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <CheckoutField
                  label="Email"
                  type="email"
                  placeholder="YOU@EMAIL.COM"
                />
                <CheckoutField label="Phone" placeholder="+62 812 0000 0000" />
                <CheckoutField
                  label="Full name"
                  placeholder="RECIPIENT NAME"
                  full
                />
                <CheckoutField
                  label="Street address"
                  placeholder="STREET, NUMBER, BUILDING"
                  full
                />
                <CheckoutField label="City" placeholder="JAKARTA" />
                <CheckoutField label="Postal code" placeholder="12345" />
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <StepHeading
                icon={Truck}
                title="Select delivery"
                copy="Rates are illustrative until a logistics provider is connected."
              />
              <div className="mt-8 space-y-3">
                <Choice
                  active={shippingMethod === "regular"}
                  onClick={() => setShippingMethod("regular")}
                  title="Regular insured"
                  detail="2–4 business days"
                  value={
                    commerce.subtotal >= shippingThreshold
                      ? "FREE"
                      : formatPrice(25000)
                  }
                />
                <Choice
                  active={shippingMethod === "express"}
                  onClick={() => setShippingMethod("express")}
                  title="Express priority"
                  detail="Next business day in supported cities"
                  value={formatPrice(45000)}
                />
              </div>
              <div className="mt-8 rounded-2xl border border-[#ffde00]/25 bg-[#ffde00]/[0.06] p-5">
                <p className="font-mono-code text-[10px] font-bold uppercase text-[#ffde00]">
                  Delivery note
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  Tracking and live rates will appear here after the production
                  logistics adapter is connected.
                </p>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <StepHeading
                icon={CreditCard}
                title="Choose payment method"
                copy="Choose how you want to complete the order. Payment credentials are handled by the selected provider."
              />
              <div className="mt-8 space-y-3">
                <Choice
                  active={paymentMethod === "qris"}
                  onClick={() => setPaymentMethod("qris")}
                  title="QRIS"
                  detail="Scan through a supported wallet or banking app"
                  value="Recommended"
                />
                <Choice
                  active={paymentMethod === "va"}
                  onClick={() => setPaymentMethod("va")}
                  title="Virtual account"
                  detail="BCA, BNI, BRI, Mandiri, Permata"
                  value="Instant"
                />
                <Choice
                  active={paymentMethod === "card"}
                  onClick={() => setPaymentMethod("card")}
                  title="Credit / debit card"
                  detail="Protected by the connected payment provider"
                  value="3DS"
                />
              </div>
              <label className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-white/50">
                <input
                  type="checkbox"
                  required
                  className="mt-1 accent-[#ffde00]"
                />
                <span>
                  I have reviewed the documented condition, selected size, and
                  delivery information for this order.
                </span>
              </label>
            </div>
          )}
          <div className="mt-10 flex justify-between border-t border-white/10 pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="rounded-full border border-white/10 px-6 py-3 font-mono-code text-xs font-bold uppercase"
              >
                Back
              </button>
            ) : (
              <span />
            )}
            <button
              type="submit"
              disabled={processing}
              className="flex items-center gap-2 rounded-full bg-[#ffde00] px-7 py-4 font-syne text-sm font-black uppercase text-black disabled:opacity-60"
            >
              {processing
                ? "Securing your order…"
                : step === 3
                  ? "Place order"
                  : "Continue securely"}{" "}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </form>
        <aside className="h-fit rounded-[28px] border border-white/10 bg-[#101010] p-6 lg:sticky lg:top-28">
          <h2 className="font-syne text-xl font-black uppercase">
            Order summary
          </h2>
          <div className="mt-5 max-h-64 space-y-3 overflow-y-auto">
            {commerce.items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex gap-3"
              >
                <img
                  src={item.product.image}
                  alt=""
                  className="h-16 w-14 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-syne text-xs font-bold uppercase">
                    {item.product.name}
                  </p>
                  <p className="font-mono-code text-[9px] uppercase text-white/35">
                    Size {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-mono-code text-[10px] text-[#ffde00]">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 border-t border-white/10 pt-5 font-mono-code text-xs">
            <SummaryLine
              label="Subtotal"
              value={formatPrice(commerce.subtotal)}
            />
            {discount > 0 && (
              <SummaryLine
                label="Discount"
                value={`-${formatPrice(discount)}`}
                accent
              />
            )}
            <SummaryLine
              label="Delivery"
              value={shipping ? formatPrice(shipping) : "FREE"}
            />
            <div className="flex justify-between border-t border-white/10 pt-4 font-syne text-lg font-black uppercase">
              <span>Total</span>
              <span className="text-[#ffde00]">{formatPrice(total)}</span>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

function StepHeading({
  icon: Icon,
  title,
  copy,
}: {
  icon: React.ElementType;
  title: string;
  copy: string;
}) {
  return (
    <div>
      <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#ffde00]/25 bg-[#ffde00]/10 text-[#ffde00]">
        <Icon className="h-5 w-5" />
      </div>
      <h2 className="mt-5 font-syne text-3xl font-black uppercase">{title}</h2>
      <p className="mt-2 text-sm text-white/45">{copy}</p>
    </div>
  );
}
function CheckoutField({
  label,
  placeholder,
  type = "text",
  full = false,
}: {
  label: string;
  placeholder: string;
  type?: string;
  full?: boolean;
}) {
  return (
    <label className={full ? "sm:col-span-2" : ""}>
      <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase tracking-widest text-white/40">
        {label}
      </span>
      <input
        required
        type={type}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-black/25 p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
      />
    </label>
  );
}
function Choice({
  active,
  onClick,
  title,
  detail,
  value,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  detail: string;
  value: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left ${active ? "border-[#ffde00] bg-[#ffde00]/[0.06]" : "border-white/10 bg-black/20"}`}
    >
      <span
        className={`grid h-5 w-5 place-items-center rounded-full border ${active ? "border-[#ffde00]" : "border-white/20"}`}
      >
        {active && <span className="h-2.5 w-2.5 rounded-full bg-[#ffde00]" />}
      </span>
      <div className="flex-1">
        <p className="font-syne text-sm font-black uppercase">{title}</p>
        <p className="mt-1 text-xs text-white/40">{detail}</p>
      </div>
      <span className="font-mono-code text-[10px] font-bold uppercase text-[#ffde00]">
        {value}
      </span>
    </button>
  );
}

export function OrderSuccessPage() {
  const location = useLocation();
  const commerce = useCommerce();
  const state = location.state as {
    total?: number;
    items?: number;
    orderId?: string;
  } | null;
  useEffect(() => {
    if (state?.orderId) commerce.clearCart();
  }, []);
  if (!state?.orderId) return <Navigate to="/cart" replace />;
  return (
    <main className="grid min-h-[78vh] place-items-center px-6 py-20">
      <div className="w-full max-w-2xl rounded-[36px] border border-white/10 bg-[#101010] p-8 text-center md:p-14">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ffde00] text-black">
          <Check className="h-7 w-7" />
        </div>
        <p className="mt-6 font-mono-code text-[10px] uppercase tracking-[.25em] text-[#ffde00]">
          Order received
        </p>
        <h1 className="mt-3 font-syne text-4xl font-black uppercase md:text-6xl">
          Archive secured.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/50">
          Your pieces are now held under the reference below. In this local
          preview no real payment was processed, but the complete post-purchase
          path is ready to explore.
        </p>
        <div className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-black/25 p-5 text-left sm:grid-cols-3">
          <div>
            <p className="font-mono-code text-[9px] uppercase text-white/35">
              Reference
            </p>
            <p className="mt-1 font-mono-code text-xs font-bold">
              {state?.orderId || "ZT-260826-1051"}
            </p>
          </div>
          <div>
            <p className="font-mono-code text-[9px] uppercase text-white/35">
              Pieces
            </p>
            <p className="mt-1 font-mono-code text-xs font-bold">
              {state?.items || 1}
            </p>
          </div>
          <div>
            <p className="font-mono-code text-[9px] uppercase text-white/35">
              Total
            </p>
            <p className="mt-1 font-mono-code text-xs font-bold text-[#ffde00]">
              {formatPrice(state?.total || 0)}
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/track-order"
            className="rounded-full bg-[#ffde00] px-6 py-4 font-mono-code text-xs font-bold uppercase text-black"
          >
            Track this order
          </Link>
          <Link
            to="/account/orders"
            className="rounded-full border border-white/10 px-6 py-4 font-mono-code text-xs font-bold uppercase"
          >
            View order history
          </Link>
        </div>
      </div>
    </main>
  );
}

export function TrackOrderPage() {
  const [reference, setReference] = useState("ZT-260826-1048");
  const [searched, setSearched] = useState(true);
  const timeline = [
    {
      label: "Order confirmed",
      copy: "Payment reference verified",
      done: true,
    },
    {
      label: "Archive preparation",
      copy: "Condition re-check and protective packing",
      done: true,
    },
    {
      label: "Courier handoff",
      copy: "Tracking will activate after the first scan",
      done: false,
    },
    { label: "Delivered", copy: "Recipient confirmation pending", done: false },
  ];
  return (
    <main>
      <header className="border-b border-white/10 px-6 py-16 text-center md:px-16">
        <p className="font-mono-code text-[10px] uppercase tracking-[.25em] text-[#ffde00]">
          Delivery signal
        </p>
        <h1 className="mt-3 font-syne text-5xl font-black uppercase md:text-7xl">
          Track order
        </h1>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSearched(Boolean(reference));
          }}
          className="mx-auto mt-8 flex max-w-xl gap-2"
        >
          <input
            value={reference}
            onChange={(event) => setReference(event.target.value)}
            placeholder="ORDER REFERENCE"
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.03] px-5 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
          />
          <button className="rounded-full bg-[#ffde00] px-6 py-4 font-mono-code text-xs font-bold uppercase text-black">
            Track
          </button>
        </form>
      </header>
      {searched && (
        <section className="mx-auto max-w-3xl px-6 py-16">
          <div className="rounded-[30px] border border-white/10 bg-[#101010] p-7 md:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row">
              <div>
                <p className="font-mono-code text-[9px] uppercase text-white/35">
                  Order
                </p>
                <p className="mt-1 font-syne text-xl font-black uppercase">
                  {reference}
                </p>
              </div>
              <span className="self-start rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 font-mono-code text-[9px] font-bold uppercase text-amber-300">
                Processing · updated today
              </span>
            </div>
            <div className="mt-8 space-y-0">
              {timeline.map((item, index) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[28px_1fr] gap-4"
                >
                  <div className="flex flex-col items-center">
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full border ${item.done ? "border-[#ffde00] bg-[#ffde00] text-black" : "border-white/15 text-white/25"}`}
                    >
                      {item.done ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Clock3 className="h-3.5 w-3.5" />
                      )}
                    </span>
                    {index < timeline.length - 1 && (
                      <span
                        className={`h-16 w-px ${item.done ? "bg-[#ffde00]" : "bg-white/10"}`}
                      />
                    )}
                  </div>
                  <div>
                    <p
                      className={`font-syne text-sm font-black uppercase ${item.done ? "text-white" : "text-white/35"}`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs text-white/35">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo =
    typeof location.state?.from === "string" ? location.state.from : "/account";
  const creating = mode === "register";
  return (
    <main className="grid min-h-[76vh] place-items-center px-6 py-16">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-[36px] border border-white/10 bg-[#101010] lg:grid-cols-2">
        <div className="relative hidden min-h-[620px] lg:block">
          <img
            src={CATALOG_PRODUCTS[1].image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute bottom-10 left-10 right-10">
            <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
              Los Zetas membership
            </p>
            <h2 className="mt-3 font-syne text-5xl font-black uppercase leading-[.9]">
              Access the archive first.
            </h2>
          </div>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            localStorage.setItem("zetta-demo-session", "customer");
            navigate(returnTo, { replace: true });
          }}
          className="flex flex-col justify-center p-7 md:p-12"
        >
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
            {creating ? "Create membership" : "Member access"}
          </p>
          <h1 className="mt-3 font-syne text-4xl font-black uppercase">
            {creating ? "Join the vault" : "Welcome back"}
          </h1>
          <p className="mt-3 text-sm text-white/45">
            {creating
              ? "Save pieces, compare decisions, follow orders, and hear about the right restock—not every notification."
              : "Return to your saved pieces, order progress, and personal archive settings."}
          </p>
          <div className="mt-8 space-y-4">
            {creating && <CheckoutField label="Name" placeholder="YOUR NAME" />}
            <CheckoutField
              label="Email"
              type="email"
              placeholder="YOU@EMAIL.COM"
            />
            <CheckoutField
              label="Password"
              type="password"
              placeholder="••••••••"
            />
          </div>
          <button className="mt-7 rounded-2xl bg-[#ffde00] py-4 font-syne text-sm font-black uppercase text-black">
            {creating ? "Create member account" : "Enter member account"}
          </button>
          <p className="mt-5 text-center text-xs text-white/35">
            {creating ? "Already a member?" : "New to the archive?"}{" "}
            <Link
              to={creating ? "/login" : "/register"}
              className="text-[#ffde00] underline"
            >
              {creating ? "Sign in" : "Create account"}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export function AccountPage({
  section = "overview",
}: {
  section?: "overview" | "orders";
}) {
  return (
    <main>
      <header className="border-b border-white/10 px-6 py-14 md:px-16">
        <div className="mx-auto flex max-w-[1536px] flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-[.25em] text-[#ffde00]">
              Black Vault Archivist
            </p>
            <h1 className="mt-3 font-syne text-5xl font-black uppercase md:text-7xl">
              Hi, Bagas.
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/account"
              className={`rounded-full px-5 py-3 font-mono-code text-[10px] font-bold uppercase ${section === "overview" ? "bg-[#ffde00] text-black" : "border border-white/10"}`}
            >
              Overview
            </Link>
            <Link
              to="/account/orders"
              className={`rounded-full px-5 py-3 font-mono-code text-[10px] font-bold uppercase ${section === "orders" ? "bg-[#ffde00] text-black" : "border border-white/10"}`}
            >
              Orders
            </Link>
            <Link
              to="/wishlist"
              className="rounded-full border border-white/10 px-5 py-3 font-mono-code text-[10px] font-bold uppercase"
            >
              Wishlist
            </Link>
            <Link
              to="/account/addresses"
              className="rounded-full border border-white/10 px-5 py-3 font-mono-code text-[10px] font-bold uppercase"
            >
              Addresses
            </Link>
            <Link
              to="/account/settings"
              className="rounded-full border border-white/10 px-5 py-3 font-mono-code text-[10px] font-bold uppercase"
            >
              Settings
            </Link>
          </div>
        </div>
      </header>
      {section === "overview" ? <AccountOverview /> : <OrderHistory />}
    </main>
  );
}

function AccountOverview() {
  return (
    <section className="mx-auto grid max-w-[1536px] gap-6 px-6 py-14 md:grid-cols-3 md:px-16">
      <AccountCard
        icon={PackageCheck}
        label="Active order"
        value="01"
        copy="Preparing for courier handoff"
        link="/account/orders"
      />
      <AccountCard
        icon={Heart}
        label="Saved pieces"
        value="04"
        copy="Wishlist stored on this device"
        link="/wishlist"
      />
      <AccountCard
        icon={ShieldCheck}
        label="Member benefit"
        value="20%"
        copy="Member archive access active"
        link="/shop"
      />
      <div className="rounded-[30px] border border-white/10 bg-[#101010] p-7 md:col-span-2">
        <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
          Profile & delivery
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="font-mono-code text-[9px] uppercase text-white/35">
              Email
            </p>
            <p className="mt-1 text-sm">bagas@zettastreet.id</p>
          </div>
          <div>
            <p className="font-mono-code text-[9px] uppercase text-white/35">
              Phone
            </p>
            <p className="mt-1 text-sm">+62 812 0000 2026</p>
          </div>
          <div className="sm:col-span-2">
            <p className="font-mono-code text-[9px] uppercase text-white/35">
              Default address
            </p>
            <p className="mt-1 text-sm leading-relaxed">
              Kemang, South Jakarta · Primary delivery profile
            </p>
          </div>
        </div>
        <button className="mt-7 rounded-full border border-white/10 px-5 py-3 font-mono-code text-[10px] font-bold uppercase hover:border-[#ffde00]">
          Edit profile UI
        </button>
      </div>
      <div className="rounded-[30px] border border-[#ffde00]/30 bg-[#ffde00] p-7 text-black">
        <p className="font-mono-code text-[10px] font-bold uppercase tracking-widest">
          VIP archive pass
        </p>
        <h2 className="mt-4 font-syne text-3xl font-black uppercase">
          URBANVIBES
        </h2>
        <p className="mt-3 text-sm text-black/60">
          Membership rewards thoughtful participation: completed orders, care,
          and long-term engagement—not endless spending.
        </p>
      </div>
    </section>
  );
}
function AccountCard({
  icon: Icon,
  label,
  value,
  copy,
  link,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  copy: string;
  link: string;
}) {
  return (
    <Link
      to={link}
      className="rounded-[26px] border border-white/10 bg-[#101010] p-6 hover:border-[#ffde00]/40"
    >
      <Icon className="h-5 w-5 text-[#ffde00]" />
      <p className="mt-6 font-mono-code text-[9px] uppercase tracking-widest text-white/35">
        {label}
      </p>
      <p className="mt-2 font-syne text-4xl font-black uppercase">{value}</p>
      <p className="mt-2 text-xs text-white/40">{copy}</p>
    </Link>
  );
}
function OrderHistory() {
  return (
    <section className="mx-auto max-w-[1536px] px-6 py-14 md:px-16">
      <div className="overflow-hidden rounded-[28px] border border-white/10">
        {MOCK_ORDERS.slice(0, 3).map((order) => (
          <Link
            to={`/account/orders/${order.id}`}
            key={order.id}
            className="grid gap-4 border-b border-white/10 bg-[#101010] p-5 last:border-0 hover:bg-white/[0.04] sm:grid-cols-[1fr_140px_130px_40px] sm:items-center"
          >
            <div>
              <p className="font-syne text-sm font-black uppercase">
                {order.id}
              </p>
              <p className="mt-1 font-mono-code text-[9px] uppercase text-white/35">
                {order.date} · {order.items} pieces
              </p>
            </div>
            <span className="font-mono-code text-[10px] uppercase text-[#ffde00]">
              {order.status}
            </span>
            <span className="font-mono-code text-xs">
              {formatPrice(order.total)}
            </span>
            <ChevronRight className="h-4 w-4 text-white/30" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function WishlistPage() {
  const commerce = useCommerce();
  const products = CATALOG_PRODUCTS.filter((product) =>
    commerce.wishlistIds.includes(product.id),
  );
  return (
    <main>
      <header className="border-b border-white/10 px-6 py-16 md:px-16">
        <div className="mx-auto max-w-[1536px]">
          <p className="font-mono-code text-[10px] uppercase tracking-[.25em] text-[#ffde00]">
            Personal edit
          </p>
          <h1 className="mt-3 font-syne text-5xl font-black uppercase md:text-7xl">
            Wishlist
          </h1>
        </div>
      </header>
      <section className="mx-auto max-w-[1536px] px-6 py-16 md:px-16">
        {products.length ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-[30px] border border-dashed border-white/15 py-24 text-center">
            <Heart className="mx-auto h-10 w-10 text-[#ffde00]" />
            <h2 className="mt-5 font-syne text-3xl font-black uppercase">
              No saved pieces
            </h2>
            <Link
              to="/shop"
              className="mt-6 inline-flex rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-xs font-bold uppercase text-black"
            >
              Find your next layer
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
