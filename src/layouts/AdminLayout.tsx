import * as React from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  UserCog,
  LogOut,
  Shield,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { useAdminAuthStore } from "@/features/admin/store";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: <LayoutDashboard size={18} /> },
  { label: "User Directory", href: "/admin/users", icon: <Users size={18} /> },
  { label: "Roles", href: "/admin/roles", icon: <ShieldCheck size={18} /> },
  { label: "Admin Users", href: "/admin/admins", icon: <UserCog size={18} /> },
];

const AdminSidebar = ({ onClose }: { onClose?: () => void }) => {
  const navigate = useNavigate();
  const admin = useAdminAuthStore((state) => state.admin);
  const logout = useAdminAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    if (onClose) onClose();
    navigate("/admin/login");
  };

  return (
    <aside className="flex flex-col h-full bg-[#0a0a0c] border-r border-white/8 w-64 shrink-0">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-black font-black shadow-lg shadow-yellow-500/20">
            <Shield size={16} strokeWidth={2.5} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-white font-bold text-base tracking-tight">Aletheia</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                ADMIN
              </span>
            </div>
            <p className="text-[11px] text-zinc-500 leading-tight">Control Center</p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden text-zinc-400 hover:text-white p-1 rounded-lg"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Nav list */}
      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <p className="px-3 pb-2 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
          Management
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/admin"}
            onClick={onClose}
            className={({ isActive }) =>
              [
                "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20 shadow-sm"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60 border border-transparent",
              ].join(" ")
            }
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <span>{item.label}</span>
            </div>
          </NavLink>
        ))}

        <div className="pt-6">
          <p className="px-3 pb-2 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
            Quick Links
          </p>
          <a
            href="/home"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-800/40 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <ExternalLink size={14} />
              Open Main App
            </span>
            <span className="text-[10px] text-zinc-600">↗</span>
          </a>
        </div>
      </nav>

      {/* Admin Profile & Logout */}
      <div className="p-3 border-t border-white/8 space-y-2 bg-zinc-950/40">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-zinc-900/60 border border-white/5">
          <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-white/10 flex items-center justify-center text-sm font-bold text-yellow-400 shrink-0">
            {admin?.name?.charAt(0).toUpperCase() || admin?.email?.charAt(0).toUpperCase() || "A"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">{admin?.name || "Administrator"}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-yellow-500/15 text-yellow-400 border border-yellow-500/20">
                {admin?.role?.name || "ADMIN"}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          type="button"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/20 transition-all duration-200"
        >
          <LogOut size={14} />
          Sign Out of Admin
        </button>
      </div>
    </aside>
  );
};

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    if (location.pathname === "/admin") return "Dashboard";
    if (location.pathname.startsWith("/admin/users")) return "User Management";
    if (location.pathname.startsWith("/admin/roles")) return "Role Management";
    if (location.pathname.startsWith("/admin/admins")) return "Admin Users";
    return "Admin Portal";
  };

  return (
    <div className="flex h-screen bg-[#070709] text-zinc-100 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex h-full">
        <AdminSidebar />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full">
            <AdminSidebar onClose={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-16 px-6 border-b border-white/8 bg-[#0a0a0c]/80 backdrop-blur-md flex items-center justify-between shrink-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden text-zinc-400 hover:text-white p-1.5 rounded-lg border border-white/8"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-base font-bold text-white tracking-tight">{getPageTitle()}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              System Online
            </div>
          </div>
        </header>

        {/* Scrollable Main View */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
