import { CATALOG_PRODUCTS, MOCK_ORDERS } from "./site";

export const MOCK_ORDER_DETAILS = MOCK_ORDERS.map((order, index) => ({
  ...order,
  email: [
    "nadia@example.com",
    "raka@example.com",
    "alvin@example.com",
    "maya@example.com",
    "dimas@example.com",
  ][index],
  phone: "+62 812 0000 2026",
  address: "Jl. Kemang Raya No. 26, Jakarta Selatan 12730",
  paymentMethod:
    index === 3
      ? "Virtual Account · Pending"
      : index === 4
        ? "QRIS · Expired"
        : "QRIS · Settled",
  courier: index > 0 && index < 4 ? "JNE YES · JP1234567890" : "Not assigned",
  items: [
    {
      product: CATALOG_PRODUCTS[index % CATALOG_PRODUCTS.length],
      size: CATALOG_PRODUCTS[index % CATALOG_PRODUCTS.length].sizes[0],
      quantity: 1,
    },
    ...(order.items > 1
      ? [
          {
            product: CATALOG_PRODUCTS[(index + 2) % CATALOG_PRODUCTS.length],
            size: CATALOG_PRODUCTS[(index + 2) % CATALOG_PRODUCTS.length]
              .sizes[0],
            quantity: order.items - 1,
          },
        ]
      : []),
  ],
  timeline: [
    {
      label: "Order created",
      date: order.date,
      note: "Checkout record created from website.",
      done: true,
    },
    {
      label: "Payment verified",
      date: order.status === "Pending Payment" ? "Waiting" : order.date,
      note:
        order.status === "Pending Payment"
          ? "Awaiting customer payment."
          : "Payment reference accepted.",
      done: order.status !== "Pending Payment" && order.status !== "Cancelled",
    },
    {
      label: "Fulfillment",
      date: ["Shipped", "Delivered"].includes(order.status)
        ? order.date
        : "Queued",
      note: "Condition re-check and protective packaging.",
      done: ["Shipped", "Delivered"].includes(order.status),
    },
    {
      label: "Delivered",
      date: order.status === "Delivered" ? order.date : "Pending",
      note: "Courier delivery confirmation.",
      done: order.status === "Delivered",
    },
  ],
}));

export const MOCK_ADDRESSES = [
  {
    id: "addr-home",
    label: "Home",
    name: "Bagas A.",
    phone: "+62 812 0000 2026",
    street: "Jl. Kemang Raya No. 26",
    city: "Jakarta Selatan",
    postalCode: "12730",
    primary: true,
  },
  {
    id: "addr-studio",
    label: "Studio",
    name: "Bagas A.",
    phone: "+62 812 0000 2026",
    street: "Jl. Cikini Archive No. 4",
    city: "Jakarta Pusat",
    postalCode: "10330",
    primary: false,
  },
];

export const MOCK_RETURNS = [
  {
    id: "RET-ZT-1022",
    orderId: "ZT-240826-1022",
    status: "Inspection",
    reason: "Fit was not as expected",
    createdAt: "26 Aug 2026",
    refund: 365000,
  },
];

export const ADMIN_ACTIVITY = [
  {
    id: "ACT-011",
    user: "Bagas A.",
    action: "Updated inventory",
    target: "Jaket Invo · L",
    detail: "Stock changed from 3 to 4",
    time: "10 minutes ago",
    type: "Inventory",
  },
  {
    id: "ACT-010",
    user: "Bagas A.",
    action: "Published content",
    target: "Concrete After Dark",
    detail: "Lookbook status changed to Published",
    time: "42 minutes ago",
    type: "Content",
  },
  {
    id: "ACT-009",
    user: "System Demo",
    action: "Order moved",
    target: "ZT-260826-1048",
    detail: "Pending Payment → Processing",
    time: "1 hour ago",
    type: "Order",
  },
  {
    id: "ACT-008",
    user: "Bagas A.",
    action: "Created promotion",
    target: "URBANVIBES",
    detail: "20% campaign with 300 use limit",
    time: "Yesterday",
    type: "Promotion",
  },
  {
    id: "ACT-007",
    user: "System Demo",
    action: "Low stock detected",
    target: "Concrete Runner · 39",
    detail: "Available stock reached 1 unit",
    time: "Yesterday",
    type: "Inventory",
  },
];
