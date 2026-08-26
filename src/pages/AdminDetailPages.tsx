import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  ClipboardList,
  Eye,
  FileText,
  ImagePlus,
  LockKeyhole,
  Package,
  Plus,
  Save,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Truck,
  Upload,
  UserRound,
  X,
} from "lucide-react";
import {
  CATALOG_PRODUCTS,
  LOOKBOOKS,
  MOCK_ORDERS,
  formatPrice,
} from "../data/site";
import { ADMIN_ACTIVITY, MOCK_ORDER_DETAILS } from "../data/flows";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo =
    typeof location.state?.from === "string" ? location.state.from : "/admin";
  return (
    <main className="grid min-h-screen place-items-center bg-[#080808] px-6 py-16 text-white">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-[36px] border border-white/10 bg-[#101010] lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative hidden min-h-[620px] lg:block">
          <img
            src={CATALOG_PRODUCTS[0].image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/10" />
          <div className="absolute bottom-10 left-10 right-10">
            <p className="font-mono-code text-[10px] uppercase tracking-[.24em] text-[#ffde00]">
              Zetta operations
            </p>
            <h1 className="mt-3 font-syne text-5xl font-black uppercase leading-[.88]">
              Control the archive.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              One protected workspace for catalog, fulfillment, customers,
              editorial publishing, and store intelligence.
            </p>
          </div>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            localStorage.setItem("zetta-demo-admin-session", "admin");
            navigate(returnTo, { replace: true });
          }}
          className="flex flex-col justify-center p-7 md:p-12"
        >
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#ffde00]/30 bg-[#ffde00]/10 text-[#ffde00]">
            <LockKeyhole className="h-5 w-5" />
          </div>
          <p className="mt-7 font-mono-code text-[10px] uppercase tracking-widest text-[#ffde00]">
            Operator authentication
          </p>
          <h2 className="mt-2 font-syne text-4xl font-black uppercase">
            Operator access
          </h2>
          <p className="mt-3 text-sm text-white/45">
            Presentation mode accepts any values and keeps them on this device.
            No credential is transmitted.
          </p>
          <div className="mt-8 space-y-4">
            <Field label="Email" placeholder="OWNER@ZETTASTREET.ID" />
            <Field label="Password" placeholder="••••••••" type="password" />
          </div>
          <button className="mt-7 flex items-center justify-center gap-2 rounded-2xl bg-[#ffde00] py-4 font-syne text-sm font-black uppercase text-black">
            Enter Zetta Ops <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            to="/"
            className="mt-5 text-center font-mono-code text-[9px] uppercase tracking-widest text-white/30 hover:text-[#ffde00]"
          >
            Return to storefront
          </Link>
        </form>
      </section>
    </main>
  );
}

export function AdminProductEditorPage({
  mode = "edit",
}: {
  mode?: "new" | "edit";
}) {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product =
    mode === "new"
      ? CATALOG_PRODUCTS[0]
      : CATALOG_PRODUCTS.find((item) => item.id === productId);
  const [tab, setTab] = useState<"content" | "commerce" | "seo">("content");
  const [saved, setSaved] = useState(false);
  if (!product) return <AdminMissing label="Product" />;
  const save = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1400);
  };
  return (
    <div className="p-5 md:p-8">
      <AdminBack to="/admin/products" label="Products" />
      <header className="mt-6 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono-code text-[9px] uppercase tracking-[.22em] text-[#ffde00]">
            {mode === "new"
              ? "Create catalog record"
              : `Editing · ${product.id}`}
          </p>
          <h1 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
            {mode === "new" ? "New product" : product.name}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/products/${product.slug || product.id}`}
            className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 font-mono-code text-[9px] font-bold uppercase"
          >
            <Eye className="h-4 w-4" />
            Preview
          </Link>
          {mode === "edit" && (
            <Link
              to={`/admin/products/${product.id}/variants`}
              className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 font-mono-code text-[9px] font-bold uppercase"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Variants
            </Link>
          )}
          <button
            onClick={save}
            className="flex items-center gap-2 rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-[9px] font-bold uppercase text-black"
          >
            <Save className="h-4 w-4" />
            {saved ? "Saved locally" : "Save draft"}
          </button>
        </div>
      </header>
      <nav className="mt-8 flex gap-2 overflow-x-auto border-b border-white/10 pb-4">
        {(["content", "commerce", "seo"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`rounded-full px-5 py-3 font-mono-code text-[9px] font-bold uppercase ${tab === item ? "bg-[#ffde00] text-black" : "border border-white/10 text-white/50"}`}
          >
            {item}
          </button>
        ))}
      </nav>
      {tab === "content" && (
        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <EditorPanel title="Product identity" eyebrow="Content">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Product name"
                  placeholder={
                    mode === "new" ? "NEW ARCHIVE PIECE" : product.name
                  }
                />
                <Field label="Slug" placeholder={product.slug || product.id} />
                <Field label="Subtitle" placeholder={product.subtitle} />
                <Field label="Archive tag" placeholder={product.tag} />
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase text-white/35">
                  Description
                </span>
                <textarea
                  defaultValue={mode === "new" ? "" : product.description}
                  rows={7}
                  className="w-full rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-relaxed text-white/65 outline-none focus:border-[#ffde00]"
                />
              </label>
            </EditorPanel>
            <EditorPanel title="Media gallery" eyebrow="Visual archive">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(product.images || [product.image]).map((image, index) => (
                  <div
                    key={index}
                    className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10"
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <button className="absolute right-2 top-2 rounded-full bg-black/70 p-2 opacity-0 group-hover:opacity-100">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                <button className="grid aspect-[4/5] place-items-center rounded-2xl border border-dashed border-white/15 text-white/30 hover:border-[#ffde00] hover:text-[#ffde00]">
                  <div>
                    <ImagePlus className="mx-auto h-5 w-5" />
                    <p className="mt-2 font-mono-code text-[8px] uppercase">
                      Add media
                    </p>
                  </div>
                </button>
              </div>
            </EditorPanel>
          </div>
          <aside>
            <EditorPanel title="Publishing" eyebrow="Visibility">
              <SelectField
                label="Status"
                values={["Draft", "Published", "Archived"]}
              />
              <SelectField
                label="Collection"
                values={[
                  "New Drop",
                  "Tech Division",
                  "90s Vault",
                  "Cyber Gothic",
                ]}
              />
              <SelectField
                label="Category"
                values={[
                  "Outerwear",
                  "Tops",
                  "Bottoms",
                  "Knitwear",
                  "Accessories",
                  "Footwear",
                ]}
              />
              <label className="mt-5 flex items-center gap-3 text-xs text-white/50">
                <input
                  type="checkbox"
                  defaultChecked={product.featured}
                  className="accent-[#ffde00]"
                />
                Feature on storefront
              </label>
            </EditorPanel>
          </aside>
        </section>
      )}
      {tab === "commerce" && (
        <section className="mt-6 grid gap-6 xl:grid-cols-2">
          <EditorPanel title="Pricing" eyebrow="Commerce">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Price · IDR" placeholder={String(product.price)} />
              <Field
                label="Compare-at price"
                placeholder={String(product.originalPrice || "")}
              />
              <Field label="Tax class" placeholder="APPAREL" />
              <Field label="Cost per item" placeholder="OPTIONAL" />
            </div>
          </EditorPanel>
          <EditorPanel title="Inventory summary" eyebrow="Variants">
            <div className="space-y-3">
              {Object.entries(product.stock || {}).map(([size, stock]) => (
                <div
                  key={size}
                  className="flex items-center justify-between rounded-xl border border-white/10 p-4"
                >
                  <div>
                    <p className="font-syne text-sm font-black uppercase">
                      Size {size}
                    </p>
                    <p className="font-mono-code text-[8px] uppercase text-white/30">
                      ZT-{product.id.slice(0, 4).toUpperCase()}-{size}
                    </p>
                  </div>
                  <span
                    className={`font-mono-code text-xs ${stock <= 1 ? "text-amber-300" : "text-[#ffde00]"}`}
                  >
                    {stock} available
                  </span>
                </div>
              ))}
            </div>
            <Link
              to={`/admin/products/${product.id}/variants`}
              className="mt-5 flex items-center justify-between font-mono-code text-[9px] font-bold uppercase text-[#ffde00]"
            >
              Open variant editor <ChevronRight className="h-4 w-4" />
            </Link>
          </EditorPanel>
        </section>
      )}
      {tab === "seo" && (
        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
          <EditorPanel title="Search appearance" eyebrow="Metadata">
            <Field
              label="Page title"
              placeholder={`${product.name} — Zetta Street`}
            />
            <div className="mt-4">
              <Field
                label="Meta description"
                placeholder={product.description.slice(0, 120)}
              />
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-5">
              <p className="font-mono-code text-xs text-sky-300">{`zetta.street/products/${product.slug || product.id}`}</p>
              <p className="mt-2 text-lg text-white">
                {product.name} — Zetta Street
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/40">
                {product.description.slice(0, 150)}…
              </p>
            </div>
          </EditorPanel>
          <EditorPanel title="Social preview" eyebrow="Open Graph">
            <img
              src={product.image}
              alt=""
              className="aspect-[1.91/1] w-full rounded-xl object-cover"
            />
            <p className="mt-4 text-xs leading-relaxed text-white/40">
              Uses the primary product image and record-specific title when this
              route is shared.
            </p>
          </EditorPanel>
        </section>
      )}
    </div>
  );
}

export function AdminVariantPage() {
  const { productId } = useParams();
  const product = CATALOG_PRODUCTS.find((item) => item.id === productId);
  const [stocks, setStocks] = useState(product?.stock || {});
  const [saved, setSaved] = useState(false);
  if (!product) return <AdminMissing label="Product" />;
  return (
    <div className="p-5 md:p-8">
      <AdminBack to={`/admin/products/${product.id}`} label={product.name} />
      <header className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-code text-[9px] uppercase tracking-widest text-[#ffde00]">
            Variant control
          </p>
          <h1 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
            Sizes & inventory
          </h1>
        </div>
        <button
          onClick={() => {
            setSaved(true);
            window.setTimeout(() => setSaved(false), 1400);
          }}
          className="rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-[9px] font-bold uppercase text-black"
        >
          {saved ? "Saved locally" : "Save inventory"}
        </button>
      </header>
      <section className="mt-8 overflow-hidden rounded-[26px] border border-white/10 bg-[#101010]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="font-mono-code text-[9px] uppercase tracking-widest text-white/30">
                <th className="p-4 pl-6">Variant</th>
                <th className="p-4">SKU</th>
                <th className="p-4">Available</th>
                <th className="p-4">Reserved</th>
                <th className="p-4">Alert at</th>
                <th className="p-4">State</th>
              </tr>
            </thead>
            <tbody>
              {product.sizes.map((size) => (
                <tr key={size} className="border-t border-white/[0.06]">
                  <td className="p-4 pl-6 font-syne text-sm font-black uppercase">
                    {product.name} · {size}
                  </td>
                  <td className="p-4 font-mono-code text-[10px] text-white/45">
                    ZT-{product.id.slice(0, 4).toUpperCase()}-{size}
                  </td>
                  <td className="p-4">
                    <input
                      type="number"
                      value={stocks[size] || 0}
                      onChange={(event) =>
                        setStocks((current) => ({
                          ...current,
                          [size]: Number(event.target.value),
                        }))
                      }
                      className="w-24 rounded-xl border border-white/10 bg-black/25 p-3 font-mono-code text-xs outline-none focus:border-[#ffde00]"
                    />
                  </td>
                  <td className="p-4 font-mono-code text-xs text-white/40">
                    {Math.min(1, stocks[size] || 0)}
                  </td>
                  <td className="p-4 font-mono-code text-xs text-white/40">
                    2
                  </td>
                  <td className="p-4">
                    <StateBadge
                      value={
                        (stocks[size] || 0) <= 1 ? "Low Stock" : "In Stock"
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <button className="mt-5 flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 font-mono-code text-[9px] font-bold uppercase">
        <Plus className="h-4 w-4" />
        Add custom variant
      </button>
    </div>
  );
}

export function AdminOrderDetailPage() {
  const { orderId } = useParams();
  const order = MOCK_ORDER_DETAILS.find((item) => item.id === orderId);
  const [status, setStatus] = useState(order?.status || "Processing");
  const [saved, setSaved] = useState(false);
  if (!order) return <AdminMissing label="Order" />;
  return (
    <div className="p-5 md:p-8">
      <AdminBack to="/admin/orders" label="Orders" />
      <header className="mt-6 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono-code text-[9px] uppercase tracking-widest text-[#ffde00]">
            {order.date} · {order.channel}
          </p>
          <h1 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
            {order.id}
          </h1>
        </div>
        <div className="flex gap-2">
          <StateBadge value={status} />
          <button
            onClick={() => {
              setSaved(true);
              window.setTimeout(() => setSaved(false), 1400);
            }}
            className="rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-[9px] font-bold uppercase text-black"
          >
            {saved ? "Updated locally" : "Update order"}
          </button>
        </div>
      </header>
      <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <EditorPanel title="Order items" eyebrow="Fulfillment">
            {order.items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 border-b border-white/10 py-4 first:pt-0 last:border-0 last:pb-0"
              >
                <img
                  src={item.product.image}
                  alt=""
                  className="h-20 w-16 rounded-xl object-cover"
                />
                <div className="flex flex-1 items-center justify-between">
                  <div>
                    <p className="font-syne text-sm font-black uppercase">
                      {item.product.name}
                    </p>
                    <p className="mt-1 font-mono-code text-[9px] uppercase text-white/35">
                      Size {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="font-mono-code text-xs text-[#ffde00]">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </EditorPanel>
          <EditorPanel title="Operational timeline" eyebrow="Audit">
            {order.timeline.map((item, index) => (
              <div
                key={item.label}
                className="grid grid-cols-[22px_1fr] gap-3 pb-5 last:pb-0"
              >
                <span
                  className={`mt-0.5 h-3 w-3 rounded-full ${item.done ? "bg-[#ffde00]" : "border border-white/20"}`}
                />
                <div>
                  <div className="flex justify-between">
                    <p className="font-syne text-xs font-black uppercase">
                      {item.label}
                    </p>
                    <span className="font-mono-code text-[8px] text-white/30">
                      {item.date}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/35">{item.note}</p>
                </div>
              </div>
            ))}
          </EditorPanel>
        </div>
        <aside className="space-y-6">
          <EditorPanel title="Order state" eyebrow="Workflow">
            <SelectField
              label="Status"
              values={[
                "Pending Payment",
                "Processing",
                "Shipped",
                "Delivered",
                "Cancelled",
              ]}
              value={status}
              onChange={setStatus}
            />
            <div className="mt-4">
              <Field label="Tracking reference" placeholder={order.courier} />
            </div>
          </EditorPanel>
          <EditorPanel title="Customer" eyebrow="Contact">
            <Info label="Name" value={order.customer} />
            <Info label="Email" value={order.email} />
            <Info label="Phone" value={order.phone} />
            <Info label="Ship to" value={order.address} />
          </EditorPanel>
          <EditorPanel title="Payment" eyebrow="Financial">
            <Info label="Method" value={order.paymentMethod} />
            <div className="mt-5 flex justify-between border-t border-white/10 pt-5 font-syne text-lg font-black uppercase">
              <span>Total</span>
              <span className="text-[#ffde00]">{formatPrice(order.total)}</span>
            </div>
          </EditorPanel>
        </aside>
      </section>
    </div>
  );
}

export function AdminCustomerDetailPage() {
  const { customerId } = useParams();
  const order =
    MOCK_ORDER_DETAILS.find(
      (item, index) => `CUS-${2048 - index * 31}` === customerId,
    ) || MOCK_ORDER_DETAILS[0];
  const relatedOrders = MOCK_ORDERS.filter(
    (item) => item.customer === order.customer,
  );
  return (
    <div className="p-5 md:p-8">
      <AdminBack to="/admin/customers" label="Customers" />
      <header className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-code text-[9px] uppercase tracking-widest text-[#ffde00]">
            {customerId} · Member profile
          </p>
          <h1 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
            {order.customer}
          </h1>
        </div>
        <button className="rounded-full border border-white/10 px-5 py-3 font-mono-code text-[9px] font-bold uppercase">
          Add internal note
        </button>
      </header>
      <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <EditorPanel title="Order history" eyebrow="Customer value">
            {relatedOrders.length ? (
              relatedOrders.map((item) => (
                <Link
                  key={item.id}
                  to={`/admin/orders/${item.id}`}
                  className="grid gap-3 border-b border-white/10 py-4 first:pt-0 last:border-0 sm:grid-cols-[1fr_140px_130px_24px] sm:items-center"
                >
                  <div>
                    <p className="font-syne text-sm font-black">{item.id}</p>
                    <p className="mt-1 font-mono-code text-[8px] uppercase text-white/30">
                      {item.date}
                    </p>
                  </div>
                  <StateBadge value={item.status} />
                  <span className="font-mono-code text-xs text-[#ffde00]">
                    {formatPrice(item.total)}
                  </span>
                  <ChevronRight className="h-4 w-4 text-white/25" />
                </Link>
              ))
            ) : (
              <p className="text-sm text-white/40">
                No matching order history.
              </p>
            )}
          </EditorPanel>
          <EditorPanel title="Internal notes" eyebrow="Operations">
            <textarea
              rows={7}
              placeholder="FIT PREFERENCE, SUPPORT CONTEXT, OR SERVICE NOTE"
              className="w-full rounded-2xl border border-white/10 bg-black/25 p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
            />
            <button className="mt-4 rounded-full bg-[#ffde00] px-5 py-3 font-mono-code text-[9px] font-bold uppercase text-black">
              Save note locally
            </button>
          </EditorPanel>
        </div>
        <aside>
          <EditorPanel title="Profile" eyebrow="Contact">
            <Info label="Email" value={order.email} />
            <Info label="Phone" value={order.phone} />
            <Info label="Default address" value={order.address} />
            <Info
              label="Lifetime value"
              value={formatPrice(
                relatedOrders.reduce((sum, item) => sum + item.total, 0),
              )}
            />
          </EditorPanel>
        </aside>
      </section>
    </div>
  );
}

export function AdminContentEditorPage({
  mode = "edit",
}: {
  mode?: "new" | "edit";
}) {
  const { contentId } = useParams();
  const navigate = useNavigate();
  const record =
    mode === "new"
      ? LOOKBOOKS[0]
      : LOOKBOOKS.find((item) => item.slug === contentId);
  const [selectedProducts, setSelectedProducts] = useState<string[]>(
    mode === "new" ? [] : record?.productIds || [],
  );
  const [saved, setSaved] = useState(false);
  if (!record) return <AdminMissing label="Content" />;
  const toggleProduct = (id: string) =>
    setSelectedProducts((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  return (
    <div className="p-5 md:p-8">
      <AdminBack to="/admin/content" label="Content" />
      <header className="mt-6 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono-code text-[9px] uppercase tracking-widest text-[#ffde00]">
            {mode === "new"
              ? "Create editorial record"
              : `Editing · ${record.slug}`}
          </p>
          <h1 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
            {mode === "new" ? "New story" : record.title}
          </h1>
        </div>
        <div className="flex gap-2">
          {mode === "edit" && (
            <Link
              to={`/lookbook/${record.slug}`}
              className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 font-mono-code text-[9px] font-bold uppercase"
            >
              <Eye className="h-4 w-4" />
              Preview
            </Link>
          )}
          <button
            onClick={() => {
              setSaved(true);
              window.setTimeout(() => setSaved(false), 1400);
            }}
            className="rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-[9px] font-bold uppercase text-black"
          >
            {saved ? "Saved locally" : "Save story"}
          </button>
        </div>
      </header>
      <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <EditorPanel title="Story content" eyebrow="Editorial">
            <Field label="Title" placeholder={record.title} />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Slug" placeholder={record.slug} />
              <Field label="Season" placeholder={record.season} />
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase text-white/35">
                Description
              </span>
              <textarea
                defaultValue={mode === "new" ? "" : record.description}
                rows={7}
                className="w-full rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-relaxed text-white/60 outline-none focus:border-[#ffde00]"
              />
            </label>
          </EditorPanel>
          <EditorPanel title="Tagged products" eyebrow="Shop the story">
            <div className="grid gap-3 sm:grid-cols-2">
              {CATALOG_PRODUCTS.slice(0, 8).map((product) => (
                <button
                  key={product.id}
                  onClick={() => toggleProduct(product.id)}
                  className={`flex items-center gap-3 rounded-2xl border p-3 text-left ${selectedProducts.includes(product.id) ? "border-[#ffde00] bg-[#ffde00]/[0.05]" : "border-white/10"}`}
                >
                  <img
                    src={product.image}
                    alt=""
                    className="h-14 w-12 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-syne text-xs font-black uppercase">
                      {product.name}
                    </p>
                    <p className="font-mono-code text-[8px] uppercase text-white/30">
                      {product.collection}
                    </p>
                  </div>
                  {selectedProducts.includes(product.id) && (
                    <Check className="h-4 w-4 text-[#ffde00]" />
                  )}
                </button>
              ))}
            </div>
          </EditorPanel>
        </div>
        <aside>
          <EditorPanel title="Cover & publishing" eyebrow="Visibility">
            <img
              src={record.image}
              alt=""
              className="aspect-[4/3] w-full rounded-2xl object-cover grayscale"
            />
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 font-mono-code text-[9px] font-bold uppercase">
              <Upload className="h-4 w-4" />
              Replace cover
            </button>
            <div className="mt-5">
              <SelectField
                label="Status"
                values={["Draft", "Published", "Scheduled"]}
              />
            </div>
            <div className="mt-4">
              <Field label="Publish date" placeholder="26 AUG 2026 · 20:00" />
            </div>
          </EditorPanel>
        </aside>
      </section>
    </div>
  );
}

export function AdminActivityPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      ADMIN_ACTIVITY.filter((item) =>
        Object.values(item)
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  );
  return (
    <div className="p-5 md:p-8">
      <header>
        <p className="font-mono-code text-[9px] uppercase tracking-[.22em] text-[#ffde00]">
          Operational history
        </p>
        <h1 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
          Activity log
        </h1>
      </header>
      <div className="mt-8 flex items-center gap-3 rounded-full border border-white/10 bg-[#101010] px-5 py-3">
        <Search className="h-4 w-4 text-[#ffde00]" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="SEARCH USER, ACTION, OR TARGET"
          className="w-full bg-transparent font-mono-code text-[10px] uppercase outline-none placeholder:text-white/25"
        />
      </div>
      <section className="mt-6 overflow-hidden rounded-[26px] border border-white/10 bg-[#101010]">
        {filtered.map((item, index) => (
          <article
            key={item.id}
            className="grid gap-4 border-b border-white/[0.06] p-5 last:border-0 sm:grid-cols-[130px_1fr_150px] sm:items-center"
          >
            <div>
              <StateBadge value={item.type} />
              <p className="mt-2 font-mono-code text-[8px] text-white/25">
                {item.id}
              </p>
            </div>
            <div>
              <p className="font-syne text-sm font-black uppercase">
                {item.action} ·{" "}
                <span className="text-[#ffde00]">{item.target}</span>
              </p>
              <p className="mt-1 text-xs text-white/40">{item.detail}</p>
            </div>
            <div className="sm:text-right">
              <p className="font-mono-code text-[9px] uppercase text-white/40">
                {item.user}
              </p>
              <p className="mt-1 font-mono-code text-[8px] uppercase text-white/25">
                {item.time}
              </p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function EditorPanel({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[26px] border border-white/10 bg-[#101010] p-6">
      <p className="font-mono-code text-[9px] font-bold uppercase tracking-widest text-[#ffde00]">
        {eyebrow}
      </p>
      <h2 className="mt-2 mb-6 font-syne text-xl font-black uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}
function AdminBack({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 font-mono-code text-[9px] font-bold uppercase text-white/35 hover:text-[#ffde00]"
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </Link>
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
      <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase text-white/35">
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
function SelectField({
  label,
  values,
  value,
  onChange,
}: {
  label: string;
  values: string[];
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase text-white/35">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-[#0d0d0d] p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
      >
        {values.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </label>
  );
}
function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-white/10 py-3 last:border-0">
      <p className="font-mono-code text-[8px] uppercase tracking-widest text-white/30">
        {label}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-white/60">{value}</p>
    </div>
  );
}
function StateBadge({ value }: { value: string }) {
  const tone =
    value.includes("Delivered") ||
    value.includes("Stock") ||
    value === "Content"
      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
      : value.includes("Cancelled") || value.includes("Low")
        ? "border-red-400/20 bg-red-400/10 text-red-300"
        : value.includes("Processing") || value.includes("Order")
          ? "border-sky-400/20 bg-sky-400/10 text-sky-300"
          : "border-amber-400/20 bg-amber-400/10 text-amber-300";
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1.5 font-mono-code text-[8px] font-bold uppercase ${tone}`}
    >
      {value}
    </span>
  );
}
function AdminMissing({ label }: { label: string }) {
  return (
    <div className="grid min-h-[70vh] place-items-center p-6 text-center">
      <div>
        <ShieldCheck className="mx-auto h-10 w-10 text-[#ffde00]" />
        <h1 className="mt-4 font-syne text-4xl font-black uppercase">
          {label} not found
        </h1>
        <Link
          to="/admin"
          className="mt-6 inline-flex rounded-full bg-[#ffde00] px-6 py-3 font-mono-code text-[9px] font-bold uppercase text-black"
        >
          Return to overview
        </Link>
      </div>
    </div>
  );
}
