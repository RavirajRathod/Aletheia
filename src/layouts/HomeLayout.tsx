import { Outlet, NavLink, useNavigate } from "react-router-dom";
import * as React from "react";
import {
  LayoutDashboard,
  Package,
  Search,
  User,
  LogOut,
  Pencil,
  Menu,
} from "lucide-react";

// ─── Nav items ──────────────────────────────────────────────────────────────

const navItems = [
  { label: "Dashboard", href: "/home",          icon: <LayoutDashboard size={18} /> },
  { label: "Archive",   href: "/archive",  icon: <Package size={18} /> },
  { label: "Explore",   href: "/explore",  icon: <Search size={18} /> },
  { label: "Profile",   href: "/profile",  icon: <User size={18} /> },
];

// ─── Sidebar ────────────────────────────────────────────────────────────────

const Sidebar = ({ onClose }: { onClose?: () => void }) => {
  const navigate = useNavigate();

  return (
    <aside className="flex flex-col h-full bg-card border-r border-border w-64 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-border">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <Pencil size={13} color="#000" strokeWidth={2.5} />
        </div>
        <span className="text-white font-bold text-lg tracking-tight">Aletheia</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/home"}
            onClick={onClose}
            className={({ isActive }) =>
              [
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/15 text-primary"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60",
              ].join(" ")
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Sign out */}
      <div className="px-3 pb-5 border-t border-border pt-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 w-full"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

// ─── Layout ─────────────────────────────────────────────────────────────────

const HomeLayout = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar — desktop */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          {/* Drawer */}
          <div className="absolute left-0 top-0 h-full z-50 shadow-2xl">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Mobile topbar */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 border-b border-border bg-card shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Pencil size={11} color="#000" strokeWidth={2.5} />
            </div>
            <span className="text-white font-bold text-base tracking-tight">Aletheia</span>
          </div>
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-zinc-400 hover:text-white transition-colors p-1"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default HomeLayout;
