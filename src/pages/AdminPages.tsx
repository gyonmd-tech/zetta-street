import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  Download,
  Eye,
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  CATALOG_PRODUCTS,
  COLLECTIONS,
  LOOKBOOKS,
  MOCK_ORDERS,
  formatPrice,
} from "../data/site";

const revenueBars = [42, 58, 46, 72, 63, 88, 74, 96, 68, 82, 78, 100];
const customers = [
  {
    id: "CUS-2048",
    name: "Nadia Prameswari",
    email: "nadia@example.com",
    orders: 4,
    spent: 2760000,
    tier: "VIP",
  },
  {
    id: "CUS-2017",
    name: "Raka Mahendra",
    email: "raka@example.com",
    orders: 2,
    spent: 1090000,
    tier: "Member",
  },
  {
    id: "CUS-1984",
    name: "Alvin Surya",
    email: "alvin@example.com",
    orders: 7,
    spent: 4825000,
    tier: "VIP",
  },
  {
    id: "CUS-1941",
    name: "Maya Kinasih",
    email: "maya@example.com",
    orders: 1,
    spent: 365000,
    tier: "New",
  },
];
const promos = [
  {
    id: "PRO-01",
    name: "URBANVIBES",
    value: "20%",
    usage: "146 / 300",
    status: "Active",
  },
  {
    id: "PRO-02",
    name: "FREESHIP750",
    value: "Shipping",
    usage: "87 / 200",
    status: "Active",
  },
  {
    id: "PRO-03",
    name: "VAULT10",
    value: "10%",
    usage: "200 / 200",
    status: "Expired",
  },
];

export function AdminDashboardPage() {
  return (
    <div className="p-5 md:p-8">
      <AdminTitle
        eyebrow="Wednesday · 26 August 2026"
        title="Operational overview"
        action="Export report"
      />
      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric
          label="Gross revenue"
          value="Rp 48,2M"
          change="+18.4%"
          positive
        />
        <Metric label="Orders" value="128" change="+12.2%" positive />
        <Metric label="Conversion" value="3.82%" change="-0.3%" />
        <Metric label="Low stock variants" value="09" change="Needs review" />
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_.55fr]">
        <div className="rounded-[26px] border border-white/10 bg-[#101010] p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono-code text-[9px] uppercase tracking-widest text-white/35">
                Revenue pulse
              </p>
              <h2 className="mt-2 font-syne text-2xl font-black uppercase">
                Last 12 weeks
              </h2>
            </div>
            <span className="rounded-full bg-emerald-400/10 px-3 py-2 font-mono-code text-[9px] font-bold uppercase text-emerald-300">
              Live snapshot
            </span>
          </div>
          <div className="mt-10 flex h-64 items-end gap-2">
            {revenueBars.map((height, index) => (
              <div key={index} className="group relative flex-1">
                <div
                  style={{ height: `${height}%` }}
                  className="rounded-t-md bg-white/10 transition-colors group-hover:bg-[#ffde00]"
                />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono-code text-[7px] text-white/25">
                  {index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[26px] border border-white/10 bg-[#ffde00] p-6 text-black">
          <p className="font-mono-code text-[9px] font-bold uppercase tracking-widest">
            Sell-through
          </p>
          <div className="mt-7 grid place-items-center">
            <div className="grid h-40 w-40 place-items-center rounded-full border-[14px] border-black/15 border-t-black">
              <div className="text-center">
                <p className="font-syne text-4xl font-black">72%</p>
                <p className="font-mono-code text-[8px] uppercase">30 days</p>
              </div>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-black/15 pt-5">
            <div>
              <p className="font-mono-code text-[8px] uppercase text-black/50">
                Units sold
              </p>
              <p className="font-syne text-xl font-black">184</p>
            </div>
            <div>
              <p className="font-mono-code text-[8px] uppercase text-black/50">
                Available
              </p>
              <p className="font-syne text-xl font-black">72</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-6 rounded-[26px] border border-white/10 bg-[#101010]">
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div>
            <p className="font-mono-code text-[9px] uppercase tracking-widest text-[#ffde00]">
              Queue
            </p>
            <h2 className="mt-1 font-syne text-xl font-black uppercase">
              Recent orders
            </h2>
          </div>
          <a
            href="/admin/orders"
            className="font-mono-code text-[9px] font-bold uppercase text-white/45 hover:text-[#ffde00]"
          >
            View all
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="font-mono-code text-[9px] uppercase tracking-widest text-white/30">
                <th className="p-4 pl-6">Order</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Status</th>
                <th className="p-4">Channel</th>
                <th className="p-4">Total</th>
                <th className="p-4" />
              </tr>
            </thead>
            <tbody>
              {MOCK_ORDERS.map((order) => (
                <tr
                  key={order.id}
                  className="border-t border-white/[0.06] text-sm hover:bg-white/[0.025]"
                >
                  <td className="p-4 pl-6 font-mono-code text-xs font-bold">
                    {order.id}
                    <p className="mt-1 text-[9px] font-normal text-white/30">
                      {order.date}
                    </p>
                  </td>
                  <td className="p-4">{order.customer}</td>
                  <td className="p-4">
                    <StatusBadge value={order.status} />
                  </td>
                  <td className="p-4 text-white/45">{order.channel}</td>
                  <td className="p-4 font-mono-code text-xs text-[#ffde00]">
                    {formatPrice(order.total)}
                  </td>
                  <td className="p-4">
                    <ChevronRight className="h-4 w-4 text-white/25" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function AdminTitle({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: string;
}) {
  return (
    <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="font-mono-code text-[9px] font-bold uppercase tracking-[.22em] text-[#ffde00]">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-syne text-3xl font-black uppercase md:text-5xl">
          {title}
        </h1>
      </div>
      {action && (
        <button className="flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 font-mono-code text-[10px] font-bold uppercase hover:border-[#ffde00]">
          <Download className="h-4 w-4" />
          {action}
        </button>
      )}
    </header>
  );
}
function Metric({
  label,
  value,
  change,
  positive = false,
}: {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
}) {
  return (
    <article className="rounded-[22px] border border-white/10 bg-[#101010] p-5">
      <div className="flex justify-between">
        <p className="font-mono-code text-[9px] uppercase tracking-widest text-white/35">
          {label}
        </p>
        {positive ? (
          <ArrowUpRight className="h-4 w-4 text-emerald-400" />
        ) : (
          <ArrowDownRight className="h-4 w-4 text-amber-400" />
        )}
      </div>
      <p className="mt-5 font-syne text-3xl font-black uppercase">{value}</p>
      <p
        className={`mt-2 font-mono-code text-[9px] uppercase ${positive ? "text-emerald-300" : "text-white/35"}`}
      >
        {change} vs previous
      </p>
    </article>
  );
}
function StatusBadge({ value }: { value: string }) {
  const style =
    value.includes("Delivered") || value === "Active" || value === "Published"
      ? "bg-emerald-400/10 text-emerald-300 border-emerald-400/20"
      : value.includes("Cancelled") || value === "Expired"
        ? "bg-red-400/10 text-red-300 border-red-400/20"
        : value.includes("Pending") || value === "Draft"
          ? "bg-amber-400/10 text-amber-300 border-amber-400/20"
          : "bg-sky-400/10 text-sky-300 border-sky-400/20";
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1.5 font-mono-code text-[8px] font-bold uppercase ${style}`}
    >
      {value}
    </span>
  );
}

type ResourceType =
  "products" | "inventory" | "orders" | "customers" | "promotions" | "content";

export function AdminResourcePage({ type }: { type: ResourceType }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const config = resourceConfig[type];
  const rows = useMemo(
    () =>
      getRows(type).filter((row) =>
        Object.values(row)
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [type, query],
  );
  return (
    <div className="p-5 md:p-8">
      <AdminTitle eyebrow={config.eyebrow} title={config.title} />
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-full border border-white/10 bg-[#101010] px-5 py-3">
          <Search className="h-4 w-4 text-[#ffde00]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`SEARCH ${type.toUpperCase()}`}
            className="w-full bg-transparent font-mono-code text-[10px] uppercase outline-none placeholder:text-white/25"
          />
        </div>
        <button className="flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 font-mono-code text-[10px] font-bold uppercase">
          <SlidersHorizontal className="h-4 w-4" />
          Filter
        </button>
        <button
          onClick={() => {
            if (type === "products") navigate("/admin/products/new");
            else if (type === "content") navigate("/admin/content/new");
            else setPanelOpen(true);
          }}
          className="flex items-center justify-center gap-2 rounded-full bg-[#ffde00] px-5 py-3 font-mono-code text-[10px] font-bold uppercase text-black"
        >
          <Plus className="h-4 w-4" />
          {config.action}
        </button>
      </div>
      <div className="mt-6 overflow-hidden rounded-[24px] border border-white/10 bg-[#101010]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] text-left">
            <thead>
              <tr>
                {config.columns.map((column) => (
                  <th
                    key={column}
                    className="p-4 font-mono-code text-[9px] font-bold uppercase tracking-widest text-white/30 first:pl-6"
                  >
                    {column}
                  </th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={String(row.id || index)}
                  className="border-t border-white/[0.06] hover:bg-white/[0.025]"
                >
                  {config.columns.map((column, columnIndex) => {
                    const value = row[config.keys[columnIndex]];
                    return (
                      <td key={column} className="p-4 text-sm first:pl-6">
                        {columnIndex === 0 ? (
                          <div className="flex items-center gap-3">
                            {row.image && (
                              <img
                                src={String(row.image)}
                                alt=""
                                className="h-11 w-10 rounded-lg object-cover"
                              />
                            )}
                            <div>
                              <p className="font-syne text-xs font-black uppercase">
                                {String(value)}
                              </p>
                              <p className="mt-1 font-mono-code text-[8px] uppercase text-white/30">
                                {String(row.id)}
                              </p>
                            </div>
                          </div>
                        ) : column.toLowerCase().includes("status") ||
                          column === "Tier" ? (
                          <StatusBadge value={String(value)} />
                        ) : column.toLowerCase().includes("total") ||
                          column.toLowerCase().includes("spent") ||
                          column === "Price" ? (
                          <span className="font-mono-code text-xs text-[#ffde00]">
                            {typeof value === "number"
                              ? formatPrice(value)
                              : String(value)}
                          </span>
                        ) : (
                          <span className="text-white/55">{String(value)}</span>
                        )}
                      </td>
                    );
                  })}
                  <td className="p-4">
                    <button
                      onClick={() => {
                        const id = String(row.id);
                        if (type === "products")
                          navigate(`/admin/products/${id}`);
                        else if (type === "orders")
                          navigate(`/admin/orders/${id}`);
                        else if (type === "customers")
                          navigate(`/admin/customers/${id}`);
                        else if (type === "content")
                          navigate(`/admin/content/${id}`);
                        else setPanelOpen(true);
                      }}
                      aria-label="Open row actions"
                      className="rounded-full p-2 hover:bg-white/10"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <p className="py-20 text-center font-mono-code text-[10px] uppercase text-white/35">
            No matching records
          </p>
        )}
      </div>
      {panelOpen && (
        <EditPanel type={type} onClose={() => setPanelOpen(false)} />
      )}
    </div>
  );
}

const resourceConfig: Record<
  ResourceType,
  {
    eyebrow: string;
    title: string;
    action: string;
    columns: string[];
    keys: string[];
  }
> = {
  products: {
    eyebrow: "Catalog system",
    title: "Products",
    action: "New product",
    columns: ["Product", "Collection", "Price", "Stock", "Status"],
    keys: ["name", "collection", "price", "stock", "status"],
  },
  inventory: {
    eyebrow: "Variant control",
    title: "Inventory",
    action: "Adjust stock",
    columns: ["Variant", "SKU", "Available", "Reserved", "Status"],
    keys: ["name", "sku", "available", "reserved", "status"],
  },
  orders: {
    eyebrow: "Fulfillment queue",
    title: "Orders",
    action: "Manual order",
    columns: ["Order", "Customer", "Status", "Channel", "Total"],
    keys: ["name", "customer", "status", "channel", "total"],
  },
  customers: {
    eyebrow: "Member records",
    title: "Customers",
    action: "Invite member",
    columns: ["Customer", "Email", "Orders", "Spent", "Tier"],
    keys: ["name", "email", "orders", "spent", "tier"],
  },
  promotions: {
    eyebrow: "Conversion tools",
    title: "Promotions",
    action: "New campaign",
    columns: ["Code", "Value", "Usage", "Status", "ID"],
    keys: ["name", "value", "usage", "status", "id"],
  },
  content: {
    eyebrow: "Editorial publishing",
    title: "Content",
    action: "New story",
    columns: ["Entry", "Type", "Season", "Products", "Status"],
    keys: ["name", "type", "season", "products", "status"],
  },
};

function getRows(type: ResourceType): Record<string, unknown>[] {
  if (type === "products")
    return CATALOG_PRODUCTS.map((product) => ({
      id: product.id,
      image: product.image,
      name: product.name,
      collection: product.collection,
      price: product.price,
      stock: Object.values(product.stock || {}).reduce((a, b) => a + b, 0),
      status: product.inStock ? "Published" : "Draft",
    }));
  if (type === "inventory")
    return CATALOG_PRODUCTS.flatMap((product) =>
      product.sizes.slice(0, 2).map((size) => ({
        id: `${product.id}-${size}`,
        image: product.image,
        name: `${product.name} · ${size}`,
        sku: `ZT-${product.id.slice(0, 4).toUpperCase()}-${size}`,
        available: product.stock?.[size] || 0,
        reserved: Math.min(1, product.stock?.[size] || 0),
        status: (product.stock?.[size] || 0) <= 1 ? "Low Stock" : "In Stock",
      })),
    );
  if (type === "orders")
    return MOCK_ORDERS.map((order) => ({ ...order, name: order.id }));
  if (type === "customers")
    return customers.map((customer) => ({ ...customer }));
  if (type === "promotions") return promos.map((promo) => ({ ...promo }));
  return LOOKBOOKS.map((look, index) => ({
    id: look.slug,
    image: look.image,
    name: look.title,
    type: index === 0 ? "Lookbook" : "Editorial",
    season: look.season,
    products: look.productIds.length,
    status: index === 2 ? "Draft" : "Published",
  }));
}

function EditPanel({
  type,
  onClose,
}: {
  type: ResourceType;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
      onMouseDown={onClose}
    >
      <aside
        onMouseDown={(event) => event.stopPropagation()}
        className="ml-auto flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#0d0d0d] p-6"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="font-mono-code text-[9px] uppercase tracking-widest text-[#ffde00]">
              Quick action
            </p>
            <h2 className="mt-1 font-syne text-2xl font-black uppercase">
              {resourceConfig[type].action}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close editor"
            className="rounded-full bg-white/[0.06] p-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto py-6">
          <AdminField label="Title or reference" placeholder="ENTER VALUE" />
          <AdminField label="Status" placeholder="PUBLISHED / ACTIVE" />
          <AdminField label="Category or type" placeholder="SELECT GROUP" />
          <label>
            <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase text-white/35">
              Notes
            </span>
            <textarea
              rows={6}
              placeholder="INTERNAL NOTES"
              className="w-full rounded-2xl border border-white/10 bg-black/25 p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
            />
          </label>
          <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center">
            <p className="font-mono-code text-[9px] uppercase tracking-widest text-white/35">
              Media / attachment dropzone
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 pt-5">
          <button
            onClick={onClose}
            className="w-full rounded-2xl bg-[#ffde00] py-4 font-syne text-sm font-black uppercase text-black"
          >
            Save working draft
          </button>
          <p className="mt-3 text-center font-mono-code text-[8px] uppercase tracking-widest text-white/25">
            No backend write is performed
          </p>
        </div>
      </aside>
    </div>
  );
}
function AdminField({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <label>
      <span className="mb-2 block font-mono-code text-[9px] font-bold uppercase text-white/35">
        {label}
      </span>
      <input
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-black/25 p-4 font-mono-code text-xs uppercase outline-none focus:border-[#ffde00]"
      />
    </label>
  );
}

export function AdminAnalyticsPage() {
  return (
    <div className="p-5 md:p-8">
      <AdminTitle
        eyebrow="Performance intelligence"
        title="Analytics"
        action="Download CSV"
      />
      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <Metric label="Sessions" value="12.8K" change="+24.1%" positive />
        <Metric
          label="Add-to-cart rate"
          value="8.42%"
          change="+1.8%"
          positive
        />
        <Metric label="Checkout completion" value="45.6%" change="-2.4%" />
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard
          title="Conversion funnel"
          rows={[
            ["Product views", "8,240", 100],
            ["Add to bag", "694", 68],
            ["Checkout", "312", 45],
            ["Purchase", "142", 24],
          ]}
        />
        <ChartCard
          title="Top collections"
          rows={[
            ["Tech Division", "Rp 18,4M", 92],
            ["New Drop", "Rp 14,8M", 78],
            ["Cyber Gothic", "Rp 9,1M", 55],
            ["90s Vault", "Rp 5,9M", 38],
          ]}
        />
      </section>
    </div>
  );
}
function ChartCard({
  title,
  rows,
}: {
  title: string;
  rows: [string, string, number][];
}) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#101010] p-6">
      <h2 className="font-syne text-xl font-black uppercase">{title}</h2>
      <div className="mt-7 space-y-5">
        {rows.map(([label, value, width]) => (
          <div key={label}>
            <div className="mb-2 flex justify-between font-mono-code text-[9px] uppercase">
              <span className="text-white/50">{label}</span>
              <span className="text-[#ffde00]">{value}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                style={{ width: `${width}%` }}
                className="h-full rounded-full bg-[#ffde00]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="p-5 md:p-8">
      <AdminTitle eyebrow="Store configuration" title="Settings" />
      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_340px]">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
            window.setTimeout(() => setSaved(false), 1600);
          }}
          className="space-y-6 rounded-[26px] border border-white/10 bg-[#101010] p-6"
        >
          <section>
            <h2 className="font-syne text-xl font-black uppercase">
              Store identity
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <AdminField label="Store name" placeholder="ZETTA STREET" />
              <AdminField
                label="Public email"
                placeholder="HELLO@ZETTASTREET.ID"
              />
              <AdminField label="Currency" placeholder="IDR" />
              <AdminField label="Timezone" placeholder="ASIA/JAKARTA" />
            </div>
          </section>
          <section className="border-t border-white/10 pt-6">
            <h2 className="font-syne text-xl font-black uppercase">
              Commerce defaults
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <AdminField
                label="Free shipping threshold"
                placeholder="750000"
              />
              <AdminField label="Low stock alert" placeholder="2" />
            </div>
          </section>
          <button className="rounded-full bg-[#ffde00] px-7 py-4 font-syne text-sm font-black uppercase text-black">
            {saved ? "Settings saved" : "Save store settings"}
          </button>
        </form>
        <aside className="rounded-[26px] border border-[#ffde00]/30 bg-[#ffde00] p-6 text-black">
          <p className="font-mono-code text-[9px] font-bold uppercase tracking-widest">
            Environment
          </p>
          <h2 className="mt-3 font-syne text-3xl font-black uppercase">
            Local presentation environment
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-black/60">
            Settings are visual and device-local. Production secrets, payment
            keys, and service credentials never belong in this interface.
          </p>
          <div className="mt-8 space-y-3 border-t border-black/15 pt-5 font-mono-code text-[9px] uppercase">
            <p>Database · Not connected</p>
            <p>Payment · Sandbox design only</p>
            <p>Storage · Curated presentation assets</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
