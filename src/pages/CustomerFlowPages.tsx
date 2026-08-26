import React, { useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  Edit3,
  Home,
  MapPin,
  PackageCheck,
  Plus,
  RefreshCcw,
  ShieldCheck,
  Trash2,
  Truck,
  Upload,
  XCircle,
} from "lucide-react";
import { CATALOG_PRODUCTS, formatPrice } from "../data/site";
import {
  MOCK_ADDRESSES,
  MOCK_ORDER_DETAILS,
  MOCK_RETURNS,
} from "../data/flows";

export function OrderDetailPage() {
  const { orderId } = useParams();
  const order = MOCK_ORDER_DETAILS.find((item) => item.id === orderId);
  if (!order) return <MissingRecord label="Order" back="/account/orders" />;
  return (
    <main>
      <header className="border-b border-white/10 px-6 py-12 md:px-16">
        <div className="mx-auto max-w-[1536px]">
          <Link
            to="/account/orders"
            className="inline-flex items-center gap-2 font-mono-code text-[10px] uppercase text-white/40 hover:text-[#ffde00]"
          >
            <ArrowLeft className="h-4 w-4" />
            Order history
          </Link>
          <div className="mt-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono-code text-[10px] uppercase tracking-[.24em] text-[#ffde00]">
                {order.date} · {order.items} pieces
              </p>
              <h1 className="mt-2 font-syne text-4xl font-black uppercase md:text-6xl">
                {order.id}
              </h1>
            </div>
            <StatusPill value={order.status} />
          </div>
        </div>
      </header>
      <section className="mx-auto grid max-w-[1536px] gap-6 px-6 py-12 md:px-16 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Panel title="Items in this order" eyebrow="Archive contents">
            <div className="space-y-4">
              {order.items.map((item) => (
                <article
                  key={item.product.id}
                  className="grid grid-cols-[84px_1fr] gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-24 w-20 rounded-xl object-cover"
                  />
                  <div className="flex flex-col justify-between py-1 sm:flex-row sm:items-center">
                    <div>
                      <Link
                        to={`/products/${item.product.slug || item.product.id}`}
                        className="font-syne text-base font-black uppercase hover:text-[#ffde00]"
                      >
                        {item.product.name}
                      </Link>
                      <p className="mt-1 font-mono-code text-[9px] uppercase text-white/35">
                        Size {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="mt-3 font-mono-code text-xs font-bold text-[#ffde00] sm:mt-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Panel>
          <Panel title="Order timeline" eyebrow="Latest movement">
            <div className="mt-2">
              {order.timeline.map((item, index) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[30px_1fr] gap-4"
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
                    {index < order.timeline.length - 1 && (
                      <span
                        className={`h-20 w-px ${item.done ? "bg-[#ffde00]" : "bg-white/10"}`}
                      />
                    )}
                  </div>
                  <div>
                    <div className="flex justify-between gap-4">
                      <p
                        className={`font-syne text-sm font-black uppercase ${item.done ? "text-white" : "text-white/35"}`}
                      >
                        {item.label}
                      </p>
                      <span className="font-mono-code text-[9px] uppercase text-white/30">
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/40">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
        <aside className="space-y-6">
          <Panel title="Delivery" eyebrow="Destination">
            <InfoRow icon={MapPin} label="Ship to" value={order.address} />
            <InfoRow icon={Truck} label="Courier" value={order.courier} />
          </Panel>
          <Panel title="Payment" eyebrow="Transaction reference">
            <InfoRow
              icon={CreditCard}
              label="Method"
              value={order.paymentMethod}
            />
            <div className="mt-5 flex justify-between border-t border-white/10 pt-5 font-syne text-lg font-black uppercase">
              <span>Total</span>
              <span className="text-[#ffde00]">{formatPrice(order.total)}</span>
            </div>
          </Panel>
          {order.status === "Pending Payment" ? (
            <Link
              to="/payment/pending"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffde00] py-4 font-syne text-sm font-black uppercase text-black"
            >
              Continue payment <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            order.status !== "Cancelled" && (
              <Link
                to={`/account/orders/${order.id}/return`}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 py-4 font-mono-code text-[10px] font-bold uppercase hover:border-[#ffde00]"
              >
                Request a return
              </Link>
            )
          )}
        </aside>
      </section>
    </main>
  );
}

export function PaymentStatePage({
  status,
}: {
  status: "pending" | "failed" | "expired";
}) {
  const config = {
    pending: {
      icon: Clock3,
      eyebrow: "Awaiting confirmation",
      title: "Payment pending",
      copy: "Your pieces are reserved while the payment provider confirms the transaction.",
      tone: "text-amber-300",
      action: "Check payment again",
    },
    failed: {
      icon: XCircle,
      eyebrow: "Payment interrupted",
      title: "Payment failed",
      copy: "No charge was completed. Choose another payment method or return to checkout and try again.",
      tone: "text-red-300",
      action: "Retry payment",
    },
    expired: {
      icon: AlertTriangle,
      eyebrow: "Reservation released",
      title: "Payment expired",
      copy: "The payment window has ended, so the reserved pieces have been released back to the vault.",
      tone: "text-orange-300",
      action: "Create new checkout",
    },
  }[status];
  const Icon = config.icon;
  return (
    <main className="grid min-h-[78vh] place-items-center px-6 py-20">
      <section className="w-full max-w-2xl rounded-[36px] border border-white/10 bg-[#101010] p-8 text-center md:p-14">
        <div
          className={`mx-auto grid h-16 w-16 place-items-center rounded-full border border-current bg-white/[0.03] ${config.tone}`}
        >
          <Icon className="h-7 w-7" />
        </div>
        <p
          className={`mt-6 font-mono-code text-[10px] font-bold uppercase tracking-[.24em] ${config.tone}`}
        >
          {config.eyebrow}
        </p>
        <h1 className="mt-3 font-syne text-4xl font-black uppercase md:text-6xl">
          {config.title}
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/50">
          {config.copy}
        </p>
        <div className="mt-8 rounded-2xl border border-white/10 bg-black/25 p-5">
          <div className="flex justify-between font-mono-code text-[10px] uppercase">
            <span className="text-white/35">Order reference</span>
            <span>ZT-260826-1051</span>
          </div>
          <div className="mt-3 flex justify-between font-mono-code text-[10px] uppercase">
            <span className="text-white/35">Provider state</span>
            <span className={config.tone}>{status}</span>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/checkout"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffde00] px-6 py-4 font-mono-code text-xs font-bold uppercase text-black"
          >
            <RefreshCcw className="h-4 w-4" />
            {config.action}
          </Link>
          <Link
            to="/account/orders"
            className="rounded-full border border-white/10 px-6 py-4 font-mono-code text-xs font-bold uppercase"
          >
            View orders
          </Link>
        </div>
        <p className="mt-6 font-mono-code text-[8px] uppercase tracking-widest text-white/20">
          Payment-state preview · no provider request is sent
        </p>
      </section>
    </main>
  );
}

export function ReturnRequestPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = MOCK_ORDER_DETAILS.find((item) => item.id === orderId);
  const [selectedItem, setSelectedItem] = useState(
    order?.items[0]?.product.id || "",
  );
  const [reason, setReason] = useState("Fit was not as expected");
  const [agreed, setAgreed] = useState(false);
  if (!order) return <MissingRecord label="Order" back="/account/orders" />;
  return (
    <main>
      <header className="border-b border-white/10 px-6 py-14 md:px-16">
        <div className="mx-auto max-w-5xl">
          <Link
            to={`/account/orders/${order.id}`}
            className="inline-flex items-center gap-2 font-mono-code text-[10px] uppercase text-white/40"
          >
            <ArrowLeft className="h-4 w-4" />
            Order detail
          </Link>
          <p className="mt-8 font-mono-code text-[10px] uppercase tracking-[.24em] text-[#ffde00]">
            Resolution flow · {order.id}
          </p>
          <h1 className="mt-3 font-syne text-5xl font-black uppercase md:text-7xl">
            Request a return
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/50">
            Select the affected piece and document the reason. Production
            implementation can later attach uploaded evidence to the return
            record.
          </p>
        </div>
      </header>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (agreed) navigate("/return/RET-260826-001");
        }}
        className="mx-auto max-w-5xl space-y-8 px-6 py-12 md:px-16"
      >
        <Panel title="Select piece" eyebrow="Step 01">
          <div className="space-y-3">
            {order.items.map((item) => (
              <button
                type="button"
                key={item.product.id}
                onClick={() => setSelectedItem(item.product.id)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-3 text-left ${selectedItem === item.product.id ? "border-[#ffde00] bg-[#ffde00]/[0.05]" : "border-white/10"}`}
              >
                <img
                  src={item.product.image}
                  alt=""
                  className="h-20 w-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="font-syne text-sm font-black uppercase">
                    {item.product.name}
                  </p>
                  <p className="mt-1 font-mono-code text-[9px] uppercase text-white/35">
                    Size {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full border ${selectedItem === item.product.id ? "border-[#ffde00]" : "border-white/20"}`}
                >
                  {selectedItem === item.product.id && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffde00]" />
                  )}
                </span>
              </button>
            ))}
          </div>
        </Panel>
        <Panel title="Reason & evidence" eyebrow="Step 02">
          <label>
            <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase tracking-widest text-white/35">
              Reason
            </span>
            <select
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#0d0d0d] p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
            >
              <option>Fit was not as expected</option>
              <option>Item differs from description</option>
              <option>Transit damage</option>
              <option>Wrong item received</option>
            </select>
          </label>
          <label className="mt-5 block">
            <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase tracking-widest text-white/35">
              Additional notes
            </span>
            <textarea
              rows={5}
              placeholder="DESCRIBE THE ISSUE AND CONDITION"
              className="w-full rounded-2xl border border-white/10 bg-black/25 p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
            />
          </label>
          <button
            type="button"
            className="mt-5 grid w-full place-items-center rounded-2xl border border-dashed border-white/15 py-10 text-white/35 hover:border-[#ffde00] hover:text-[#ffde00]"
          >
            <Upload className="h-5 w-5" />
            <span className="mt-2 font-mono-code text-[9px] font-bold uppercase tracking-widest">
              Attach condition photos
            </span>
          </button>
        </Panel>
        <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-xs leading-relaxed text-white/50">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
            className="mt-1 accent-[#ffde00]"
          />
          <span>
            I confirm the piece remains unworn after delivery and understand
            that approval follows archive inspection.
          </span>
        </label>
        <button
          disabled={!agreed}
          className="w-full rounded-2xl bg-[#ffde00] py-4 font-syne text-sm font-black uppercase text-black disabled:cursor-not-allowed disabled:opacity-35"
        >
          Submit return request
        </button>
      </form>
    </main>
  );
}

export function ReturnStatusPage() {
  const { returnId } = useParams();
  const record =
    MOCK_RETURNS.find((item) => item.id === returnId) ||
    (returnId === "RET-260826-001"
      ? {
          id: returnId,
          orderId: "ZT-260826-1051",
          status: "Requested",
          reason: "Fit was not as expected",
          createdAt: "Today",
          refund: 365000,
        }
      : null);
  if (!record) return <MissingRecord label="Return" back="/account/orders" />;
  const steps = [
    "Requested",
    "Courier drop-off",
    "Archive inspection",
    "Decision",
    "Refund",
  ];
  const active = record.status === "Inspection" ? 2 : 0;
  return (
    <main className="grid min-h-[75vh] place-items-center px-6 py-16">
      <section className="w-full max-w-3xl rounded-[34px] border border-white/10 bg-[#101010] p-7 md:p-12">
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
              Return tracking
            </p>
            <h1 className="mt-2 font-syne text-4xl font-black uppercase">
              {record.id}
            </h1>
          </div>
          <StatusPill value={record.status} />
        </div>
        <div className="mt-9 space-y-0">
          {steps.map((step, index) => (
            <div key={step} className="grid grid-cols-[30px_1fr] gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full border ${index <= active ? "border-[#ffde00] bg-[#ffde00] text-black" : "border-white/15 text-white/25"}`}
                >
                  {index <= active ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Clock3 className="h-3.5 w-3.5" />
                  )}
                </span>
                {index < steps.length - 1 && (
                  <span
                    className={`h-14 w-px ${index < active ? "bg-[#ffde00]" : "bg-white/10"}`}
                  />
                )}
              </div>
              <div>
                <p
                  className={`font-syne text-sm font-black uppercase ${index <= active ? "text-white" : "text-white/30"}`}
                >
                  {step}
                </p>
                {index === active && (
                  <p className="mt-1 text-xs text-white/40">
                    Current step · updates will appear in the customer account.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-5 sm:grid-cols-3">
          <DetailCell label="Original order" value={record.orderId} />
          <DetailCell label="Reason" value={record.reason} />
          <DetailCell
            label="Expected refund"
            value={formatPrice(record.refund)}
          />
        </div>
        <Link
          to="/account/orders"
          className="mt-7 flex w-full items-center justify-center rounded-2xl border border-white/10 py-4 font-mono-code text-[10px] font-bold uppercase hover:border-[#ffde00]"
        >
          Back to order history
        </Link>
      </section>
    </main>
  );
}

export function AddressesPage() {
  const [addresses, setAddresses] = useState(MOCK_ADDRESSES);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const makePrimary = (id: string) =>
    setAddresses((current) =>
      current.map((address) => ({ ...address, primary: address.id === id })),
    );
  return (
    <main>
      <AccountHeader eyebrow="Delivery profiles" title="Addresses" />
      <section className="mx-auto max-w-[1536px] px-6 py-12 md:px-16">
        <div className="grid gap-5 md:grid-cols-2">
          {addresses.map((address) => (
            <article
              key={address.id}
              className={`rounded-[26px] border p-6 ${address.primary ? "border-[#ffde00]/40 bg-[#ffde00]/[0.04]" : "border-white/10 bg-[#101010]"}`}
            >
              <div className="flex items-start justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.05] text-[#ffde00]">
                  <Home className="h-5 w-5" />
                </div>
                {address.primary && (
                  <span className="rounded-full bg-[#ffde00] px-3 py-1.5 font-mono-code text-[8px] font-bold uppercase text-black">
                    Primary
                  </span>
                )}
              </div>
              <h2 className="mt-5 font-syne text-xl font-black uppercase">
                {address.label}
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/55">
                {address.name}
                <br />
                {address.phone}
                <br />
                {address.street}
                <br />
                {address.city} · {address.postalCode}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono-code text-[9px] font-bold uppercase"
                >
                  <Edit3 className="h-3 w-3" />
                  Edit
                </button>
                {!address.primary && (
                  <>
                    <button
                      onClick={() => makePrimary(address.id)}
                      className="rounded-full border border-white/10 px-4 py-2 font-mono-code text-[9px] font-bold uppercase hover:border-[#ffde00]"
                    >
                      Make primary
                    </button>
                    <button
                      onClick={() =>
                        setAddresses((current) =>
                          current.filter((item) => item.id !== address.id),
                        )
                      }
                      aria-label="Delete address"
                      className="rounded-full border border-white/10 p-2 text-white/35 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </div>
            </article>
          ))}
          <button
            onClick={() => setEditing(true)}
            className="grid min-h-64 place-items-center rounded-[26px] border border-dashed border-white/15 text-white/35 hover:border-[#ffde00] hover:text-[#ffde00]"
          >
            <div>
              <Plus className="mx-auto h-6 w-6" />
              <p className="mt-3 font-mono-code text-[10px] font-bold uppercase tracking-widest">
                Add address
              </p>
            </div>
          </button>
        </div>
      </section>
      {editing && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md"
          onMouseDown={() => setEditing(false)}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setEditing(false);
              setSaved(true);
              window.setTimeout(() => setSaved(false), 1500);
            }}
            onMouseDown={(event) => event.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#0d0d0d] p-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="font-mono-code text-[9px] uppercase tracking-widest text-[#ffde00]">
                  Address editor
                </p>
                <h2 className="mt-1 font-syne text-2xl font-black uppercase">
                  Delivery profile
                </h2>
              </div>
              <button type="button" onClick={() => setEditing(false)}>
                <XCircle className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto py-6">
              <FormField label="Label" placeholder="HOME / STUDIO" />
              <FormField label="Recipient" placeholder="FULL NAME" />
              <FormField label="Phone" placeholder="+62..." />
              <FormField
                label="Street address"
                placeholder="STREET, NUMBER, BUILDING"
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField label="City" placeholder="JAKARTA" />
                <FormField label="Postal code" placeholder="12345" />
              </div>
            </div>
            <button className="rounded-2xl bg-[#ffde00] py-4 font-syne text-sm font-black uppercase text-black">
              Save local address
            </button>
          </form>
        </div>
      )}
      {saved && (
        <div className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-emerald-400 px-5 py-3 font-mono-code text-[9px] font-bold uppercase text-black">
          Address saved on this device
        </div>
      )}
    </main>
  );
}

export function CustomerSettingsPage() {
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState({
    drops: true,
    order: true,
    editorial: false,
    personalization: true,
  });
  const [saved, setSaved] = useState(false);
  const toggle = (key: keyof typeof preferences) =>
    setPreferences((current) => ({ ...current, [key]: !current[key] }));
  const logout = () => {
    localStorage.removeItem("zetta-demo-session");
    navigate("/login");
  };
  const notificationRows = [
    ["drops", "Early drop access", "Release alerts and waitlist availability"],
    ["order", "Order updates", "Payment, fulfillment, and delivery state"],
    [
      "editorial",
      "Editorial digest",
      "Lookbooks, field notes, and care guides",
    ],
    [
      "personalization",
      "Style recommendations",
      "Product suggestions based on saved pieces",
    ],
  ] as const;
  return (
    <main>
      <AccountHeader eyebrow="Account control" title="Settings" />
      <section className="mx-auto grid max-w-[1536px] gap-6 px-6 py-12 md:px-16 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Panel title="Profile" eyebrow="Identity">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Display name" placeholder="BAGAS A." />
              <FormField label="Email" placeholder="BAGAS@EMAIL.COM" />
              <FormField label="Phone" placeholder="+62 812 0000 2026" />
              <FormField label="Preferred fit" placeholder="OVERSIZED" />
            </div>
            <button
              onClick={() => {
                setSaved(true);
                window.setTimeout(() => setSaved(false), 1400);
              }}
              className="mt-6 rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-[10px] font-bold uppercase text-black"
            >
              {saved ? "Saved locally" : "Save profile"}
            </button>
          </Panel>
          <Panel title="Notifications" eyebrow="Communication">
            {notificationRows.map(([key, title, copy]) => (
              <button
                key={key}
                onClick={() => toggle(key)}
                className="flex w-full items-center justify-between border-b border-white/10 py-4 text-left last:border-0"
              >
                <div>
                  <p className="font-syne text-sm font-black uppercase">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-white/35">{copy}</p>
                </div>
                <span
                  className={`relative h-7 w-12 rounded-full transition-colors ${preferences[key] ? "bg-[#ffde00]" : "bg-white/10"}`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-black transition-transform ${preferences[key] ? "translate-x-6" : "translate-x-1"}`}
                  />
                </span>
              </button>
            ))}
          </Panel>
          <Panel title="Password" eyebrow="Security">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Current password"
                placeholder="••••••••"
                type="password"
              />
              <FormField
                label="New password"
                placeholder="••••••••"
                type="password"
              />
            </div>
            <button className="mt-6 rounded-full border border-white/10 px-6 py-3 font-mono-code text-[10px] font-bold uppercase hover:border-[#ffde00]">
              Update password
            </button>
          </Panel>
        </div>
        <aside className="space-y-6">
          <Panel title="Address book" eyebrow="Delivery">
            <p className="text-sm leading-relaxed text-white/45">
              Manage reusable recipient and delivery information.
            </p>
            <Link
              to="/account/addresses"
              className="mt-5 flex items-center justify-between font-mono-code text-[10px] font-bold uppercase text-[#ffde00]"
            >
              Manage addresses <ArrowRight className="h-4 w-4" />
            </Link>
          </Panel>
          <div className="rounded-[26px] border border-red-400/20 bg-red-400/[0.04] p-6">
            <p className="font-mono-code text-[9px] uppercase tracking-widest text-red-300">
              Session control
            </p>
            <button
              onClick={logout}
              className="mt-4 w-full rounded-full border border-red-400/25 py-3 font-mono-code text-[10px] font-bold uppercase text-red-300"
            >
              Sign out
            </button>
          </div>
        </aside>
      </section>
    </main>
  );
}

function AccountHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="border-b border-white/10 px-6 py-14 md:px-16">
      <div className="mx-auto max-w-[1536px]">
        <Link
          to="/account"
          className="font-mono-code text-[10px] uppercase text-white/35"
        >
          ← Account overview
        </Link>
        <p className="mt-7 font-mono-code text-[10px] uppercase tracking-[.24em] text-[#ffde00]">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-syne text-5xl font-black uppercase md:text-7xl">
          {title}
        </h1>
      </div>
    </header>
  );
}
function Panel({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-[#101010] p-6 md:p-8">
      <p className="font-mono-code text-[9px] font-bold uppercase tracking-widest text-[#ffde00]">
        {eyebrow}
      </p>
      <h2 className="mt-2 mb-6 font-syne text-2xl font-black uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}
function StatusPill({ value }: { value: string }) {
  const tone =
    value.includes("Delivered") || value === "Approved"
      ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
      : value.includes("Cancelled") || value.includes("Failed")
        ? "border-red-400/25 bg-red-400/10 text-red-300"
        : "border-amber-400/25 bg-amber-400/10 text-amber-300";
  return (
    <span
      className={`self-start rounded-full border px-4 py-2 font-mono-code text-[9px] font-bold uppercase ${tone}`}
    >
      {value}
    </span>
  );
}
function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3 border-b border-white/10 py-4 last:border-0">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#ffde00]" />
      <div>
        <p className="font-mono-code text-[8px] uppercase tracking-widest text-white/30">
          {label}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-white/60">{value}</p>
      </div>
    </div>
  );
}
function DetailCell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono-code text-[8px] uppercase text-white/30">
        {label}
      </p>
      <p className="mt-1 text-xs text-white/70">{value}</p>
    </div>
  );
}
function FormField({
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
      <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase tracking-widest text-white/35">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-black/25 p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
      />
    </label>
  );
}
function MissingRecord({ label, back }: { label: string; back: string }) {
  return (
    <main className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <AlertTriangle className="mx-auto h-10 w-10 text-[#ffde00]" />
        <h1 className="mt-5 font-syne text-4xl font-black uppercase">
          {label} not found
        </h1>
        <Link
          to={back}
          className="mt-6 inline-flex rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-xs font-bold uppercase text-black"
        >
          Return
        </Link>
      </div>
    </main>
  );
}
