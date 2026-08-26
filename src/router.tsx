import React, { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { StoreLayout } from "./layouts/StoreLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { CommerceProvider } from "./store/CommerceContext";
import { PageLoading } from "./components/AppStates";
import { CATALOG_PRODUCTS, LOOKBOOKS } from "./data/site";

function lazyPage(
  loader: () => Promise<Record<string, unknown>>,
  exportName: string,
) {
  return lazy(async () => {
    const module = await loader();
    return { default: module[exportName] as React.ComponentType<any> };
  });
}

const storePages = () => import("./pages/StorePages");
const customerPages = () => import("./pages/CustomerPages");
const customerFlowPages = () => import("./pages/CustomerFlowPages");
const adminPages = () => import("./pages/AdminPages");
const adminDetailPages = () => import("./pages/AdminDetailPages");

const HomePage = lazyPage(storePages, "HomePage");
const ShopPage = lazyPage(storePages, "ShopPage");
const ProductPage = lazyPage(storePages, "ProductPage");
const LookbookPage = lazyPage(storePages, "LookbookPage");
const LookbookDetailPage = lazyPage(storePages, "LookbookDetailPage");
const JournalPage = lazyPage(storePages, "JournalPage");
const JournalDetailPage = lazyPage(storePages, "JournalDetailPage");
const AboutPage = lazyPage(storePages, "AboutPage");
const InfoPage = lazyPage(storePages, "InfoPage");
const ContactPage = lazyPage(storePages, "ContactPage");
const NotFoundPage = lazyPage(storePages, "NotFoundPage");
const CartPage = lazyPage(customerPages, "CartPage");
const CheckoutPage = lazyPage(customerPages, "CheckoutPage");
const OrderSuccessPage = lazyPage(customerPages, "OrderSuccessPage");
const TrackOrderPage = lazyPage(customerPages, "TrackOrderPage");
const AuthPage = lazyPage(customerPages, "AuthPage");
const AccountPage = lazyPage(customerPages, "AccountPage");
const WishlistPage = lazyPage(customerPages, "WishlistPage");
const AddressesPage = lazyPage(customerFlowPages, "AddressesPage");
const CustomerSettingsPage = lazyPage(
  customerFlowPages,
  "CustomerSettingsPage",
);
const OrderDetailPage = lazyPage(customerFlowPages, "OrderDetailPage");
const PaymentStatePage = lazyPage(customerFlowPages, "PaymentStatePage");
const ReturnRequestPage = lazyPage(customerFlowPages, "ReturnRequestPage");
const ReturnStatusPage = lazyPage(customerFlowPages, "ReturnStatusPage");
const AdminAnalyticsPage = lazyPage(adminPages, "AdminAnalyticsPage");
const AdminDashboardPage = lazyPage(adminPages, "AdminDashboardPage");
const AdminResourcePage = lazyPage(adminPages, "AdminResourcePage");
const AdminSettingsPage = lazyPage(adminPages, "AdminSettingsPage");
const AdminActivityPage = lazyPage(adminDetailPages, "AdminActivityPage");
const AdminContentEditorPage = lazyPage(
  adminDetailPages,
  "AdminContentEditorPage",
);
const AdminCustomerDetailPage = lazyPage(
  adminDetailPages,
  "AdminCustomerDetailPage",
);
const AdminLoginPage = lazyPage(adminDetailPages, "AdminLoginPage");
const AdminOrderDetailPage = lazyPage(adminDetailPages, "AdminOrderDetailPage");
const AdminProductEditorPage = lazyPage(
  adminDetailPages,
  "AdminProductEditorPage",
);
const AdminVariantPage = lazyPage(adminDetailPages, "AdminVariantPage");
const ComparePage = lazyPage(
  () => import("./pages/DiscoveryPages"),
  "ComparePage",
);

const metaByPrefix: [string, string, string][] = [
  [
    "/admin",
    "Zetta Ops — Commerce Control",
    "Catalog, fulfillment, customer, content, and store intelligence for Zetta Street.",
  ],
  [
    "/shop",
    "Shop the Vault — Zetta Street",
    "Browse curated streetwear, technical layers, and limited archival pieces.",
  ],
  [
    "/collections",
    "Collections — Zetta Street",
    "Explore the current Zetta Street archive by collection.",
  ],
  [
    "/products",
    "Archive Piece — Zetta Street",
    "View condition, sizing, imagery, and availability for this archival piece.",
  ],
  [
    "/lookbook",
    "Lookbook — Zetta Street",
    "Editorial stories connected to the current Zetta Street collection.",
  ],
  [
    "/journal",
    "Journal — Zetta Street",
    "Field notes, care systems, and archive stories.",
  ],
  [
    "/cart",
    "Your Bag — Zetta Street",
    "Review the pieces saved in your personal vault.",
  ],
  [
    "/checkout",
    "Secure Checkout — Zetta Street",
    "Complete delivery and payment decisions for your selected archive pieces.",
  ],
  [
    "/account",
    "Member Account — Zetta Street",
    "Saved pieces, order progress, addresses, returns, and member preferences.",
  ],
  [
    "/wishlist",
    "Wishlist — Zetta Street",
    "Saved archival pieces on this device.",
  ],
  [
    "/compare",
    "Compare Pieces — Zetta Street",
    "Compare condition, fit, price, sizing, and availability across archival pieces.",
  ],
  [
    "/payment",
    "Payment Status — Zetta Street",
    "Review the current payment state and the clearest next step for your order.",
  ],
  [
    "/return",
    "Return Progress — Zetta Street",
    "Follow every step of an archive return from request to resolution.",
  ],
];

function RouteMeta() {
  const location = useLocation();
  useEffect(() => {
    const match = metaByPrefix.find(([prefix]) =>
      location.pathname.startsWith(prefix),
    );
    let title = match?.[1] || "Zetta Street — Wear the Signal";
    let copy =
      match?.[2] ||
      "Limited streetwear and recovered archive pieces, documented for clearer decisions.";
    let image = CATALOG_PRODUCTS[0].images?.[1] || CATALOG_PRODUCTS[0].image;

    if (location.pathname.startsWith("/products/")) {
      const slug = location.pathname.split("/")[2];
      const product = CATALOG_PRODUCTS.find(
        (item) => (item.slug || item.id) === slug,
      );
      if (product) {
        title = `${product.name} — Zetta Street`;
        copy = product.description;
        image = product.image;
      }
    } else if (location.pathname.startsWith("/lookbook/")) {
      const slug = location.pathname.split("/")[2];
      const lookbook = LOOKBOOKS.find((item) => item.slug === slug);
      if (lookbook) {
        title = `${lookbook.title} — Zetta Street Lookbook`;
        copy = lookbook.description;
        image = lookbook.image;
      }
    }

    document.title = title;
    setMeta("name", "description", copy);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", copy);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", copy);
    setMeta("property", "og:image", image);
    setMeta("name", "twitter:image", image);
  }, [location.pathname]);
  return null;
}

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function CustomerGuard() {
  const location = useLocation();
  const hasSession =
    window.localStorage.getItem("zetta-demo-session") === "customer";

  return hasSession ? (
    <Outlet />
  ) : (
    <Navigate
      to="/login"
      replace
      state={{ from: `${location.pathname}${location.search}` }}
    />
  );
}

function AdminGuard() {
  const location = useLocation();
  const hasSession =
    window.localStorage.getItem("zetta-demo-admin-session") === "admin";
  return hasSession ? (
    <AdminLayout />
  ) : (
    <Navigate
      to="/admin/login"
      replace
      state={{ from: `${location.pathname}${location.search}` }}
    />
  );
}

export function RouterApp() {
  return (
    <CommerceProvider>
      <BrowserRouter>
        <RouteMeta />
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route element={<StoreLayout />}>
              <Route index element={<HomePage />} />
              <Route path="shop" element={<ShopPage />} />
              <Route path="collections/:slug" element={<ShopPage />} />
              <Route path="products/:slug" element={<ProductPage />} />
              <Route path="lookbook" element={<LookbookPage />} />
              <Route path="lookbook/:slug" element={<LookbookDetailPage />} />
              <Route path="journal" element={<JournalPage />} />
              <Route path="journal/:slug" element={<JournalDetailPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route
                path="size-guide"
                element={<InfoPage type="size-guide" />}
              />
              <Route
                path="authenticity"
                element={<InfoPage type="authenticity" />}
              />
              <Route
                path="shipping-returns"
                element={<InfoPage type="shipping-returns" />}
              />
              <Route path="faq" element={<InfoPage type="faq" />} />
              <Route path="terms" element={<InfoPage type="terms" />} />
              <Route path="privacy" element={<InfoPage type="privacy" />} />
              <Route path="returns" element={<InfoPage type="returns" />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="order/success" element={<OrderSuccessPage />} />
              <Route
                path="payment/pending"
                element={<PaymentStatePage status="pending" />}
              />
              <Route
                path="payment/failed"
                element={<PaymentStatePage status="failed" />}
              />
              <Route
                path="payment/expired"
                element={<PaymentStatePage status="expired" />}
              />
              <Route path="track-order" element={<TrackOrderPage />} />
              <Route path="login" element={<AuthPage mode="login" />} />
              <Route path="register" element={<AuthPage mode="register" />} />
              <Route element={<CustomerGuard />}>
                <Route path="account" element={<AccountPage />} />
                <Route
                  path="account/orders"
                  element={<AccountPage section="orders" />}
                />
                <Route
                  path="account/orders/:orderId"
                  element={<OrderDetailPage />}
                />
                <Route
                  path="account/orders/:orderId/return"
                  element={<ReturnRequestPage />}
                />
                <Route path="return/:returnId" element={<ReturnStatusPage />} />
                <Route path="account/addresses" element={<AddressesPage />} />
                <Route
                  path="account/settings"
                  element={<CustomerSettingsPage />}
                />
              </Route>
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="compare" element={<ComparePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
            <Route path="admin/login" element={<AdminLoginPage />} />
            <Route path="admin" element={<AdminGuard />}>
              <Route index element={<AdminDashboardPage />} />
              <Route
                path="products"
                element={<AdminResourcePage type="products" />}
              />
              <Route
                path="products/new"
                element={<AdminProductEditorPage mode="new" />}
              />
              <Route
                path="products/:productId"
                element={<AdminProductEditorPage mode="edit" />}
              />
              <Route
                path="products/:productId/variants"
                element={<AdminVariantPage />}
              />
              <Route
                path="inventory"
                element={<AdminResourcePage type="inventory" />}
              />
              <Route
                path="orders"
                element={<AdminResourcePage type="orders" />}
              />
              <Route
                path="orders/:orderId"
                element={<AdminOrderDetailPage />}
              />
              <Route
                path="customers"
                element={<AdminResourcePage type="customers" />}
              />
              <Route
                path="customers/:customerId"
                element={<AdminCustomerDetailPage />}
              />
              <Route
                path="promotions"
                element={<AdminResourcePage type="promotions" />}
              />
              <Route
                path="content"
                element={<AdminResourcePage type="content" />}
              />
              <Route
                path="content/new"
                element={<AdminContentEditorPage mode="new" />}
              />
              <Route
                path="content/:contentId"
                element={<AdminContentEditorPage mode="edit" />}
              />
              <Route path="analytics" element={<AdminAnalyticsPage />} />
              <Route path="activity" element={<AdminActivityPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </CommerceProvider>
  );
}
