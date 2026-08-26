import React, { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BarChart3,
  Boxes,
  FileText,
  History,
  LayoutDashboard,
  Menu,
  Package,
  Percent,
  Settings,
  ShoppingBag,
  Users,
  X,
  ArrowLeft,
  LogOut,
} from "lucide-react";

const links = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/inventory", label: "Inventory", icon: Boxes },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/promotions", label: "Promotions", icon: Percent },
  { to: "/admin/content", label: "Content", icon: FileText },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/activity", label: "Activity", icon: History },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#090909] text-white lg:grid lg:grid-cols-[260px_1fr]">
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-white/10 bg-[#0c0c0c] p-5 transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-auto ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="font-syne text-xl font-black uppercase text-[#ffde00]">
              Zetta Ops
            </p>
            <p className="font-mono-code text-[9px] uppercase tracking-[0.2em] text-white/35">
              Commerce control
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-6 flex-1 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 font-mono-code text-[11px] font-bold uppercase tracking-wider transition-colors ${isActive ? "bg-[#ffde00] text-black" : "text-white/55 hover:bg-white/[0.05] hover:text-white"}`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-4 border-t border-white/10 pt-5">
          <NavLink
            to="/"
            className="flex items-center gap-2 font-mono-code text-[10px] uppercase tracking-widest text-white/45 hover:text-[#ffde00]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to storefront
          </NavLink>
          <button
            onClick={() => {
              localStorage.removeItem("zetta-demo-admin-session");
              navigate("/admin/login");
            }}
            className="flex items-center gap-2 font-mono-code text-[10px] uppercase tracking-widest text-white/35 hover:text-red-300"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>
      <main className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#090909]/90 px-5 py-4 backdrop-blur-xl lg:px-8">
          <button
            onClick={() => setOpen(true)}
            className="rounded-xl border border-white/10 p-2 lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="font-mono-code text-[10px] font-bold uppercase">
                Bagas A.
              </p>
              <p className="font-mono-code text-[9px] uppercase text-white/35">
                Store owner · Active
              </p>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#ffde00] font-syne font-black text-black">
              BA
            </div>
          </div>
        </header>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
