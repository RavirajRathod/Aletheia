import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import {
  Users,
  ShieldCheck,
  UserCog,
  CheckCircle2,
  Ban,
  Trash2,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Clock,
} from "lucide-react";
import { adminService } from "@/features/admin/services/admin.service";
import { useAdminAuthStore } from "@/features/admin/store";

export default function AdminDashboard() {
  const admin = useAdminAuthStore((state) => state.admin);

  const {
    data: stats,
    isLoading: isStatsLoading,
    refetch: refetchStats,
    isFetching,
  } = useQuery({
    queryKey: ["adminStats"],
    queryFn: () => adminService.getStats(),
  });

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-zinc-900/90 via-zinc-900/60 to-zinc-950 border border-white/8 p-6 md:p-8 overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-xs font-semibold text-yellow-400">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              Administrative Overview
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Welcome back, {admin?.name || "Administrator"}
            </h1>
            <p className="text-sm text-zinc-400 max-w-xl">
              Monitor community accounts, supervise security policies, and manage administrative privileges.
            </p>
          </div>

          <button
            onClick={() => refetchStats()}
            disabled={isFetching}
            className="self-start md:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-800 border border-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-all cursor-pointer"
          >
            <RefreshCw size={14} className={isFetching ? "animate-spin" : ""} />
            Refresh Data
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="bg-zinc-900/50 border border-white/8 rounded-2xl p-5 hover:border-white/15 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Total Users
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Users size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-white tracking-tight">
              {isStatsLoading ? "..." : stats?.totalUsers ?? 0}
            </span>
            <span className="text-xs text-zinc-500">Registered</span>
          </div>
        </div>

        {/* Active Users */}
        <div className="bg-zinc-900/50 border border-white/8 rounded-2xl p-5 hover:border-white/15 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Active Accounts
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-400 tracking-tight">
              {isStatsLoading ? "..." : stats?.activeUsers ?? 0}
            </span>
            <span className="text-xs text-zinc-500">In good standing</span>
          </div>
        </div>

        {/* Blocked Users */}
        <div className="bg-zinc-900/50 border border-white/8 rounded-2xl p-5 hover:border-white/15 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Blocked Accounts
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Ban size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-400 tracking-tight">
              {isStatsLoading ? "..." : stats?.blockedUsers ?? 0}
            </span>
            <span className="text-xs text-zinc-500">Suspended</span>
          </div>
        </div>

        {/* Deleted Users */}
        <div className="bg-zinc-900/50 border border-white/8 rounded-2xl p-5 hover:border-white/15 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Deleted / Archived
            </span>
            <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
              <Trash2 size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-red-400 tracking-tight">
              {isStatsLoading ? "..." : stats?.deletedUsers ?? 0}
            </span>
            <span className="text-xs text-zinc-500">Deactivated</span>
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* User Directory */}
        <Link
          to="/admin/users"
          className="group relative rounded-3xl bg-zinc-900/40 border border-white/8 p-6 hover:border-yellow-500/30 hover:bg-zinc-900/70 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 mb-4 group-hover:scale-105 transition-transform">
              <Users size={22} />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors">
              User Directory
            </h3>
            <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
              Explore all registered members, view detailed profiles, and toggle account statuses between Active, Blocked, and Deleted.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-yellow-400 group-hover:gap-2.5 transition-all">
            <span>Manage Users</span>
            <ArrowRight size={14} />
          </div>
        </Link>

        {/* Role Management */}
        <Link
          to="/admin/roles"
          className="group relative rounded-3xl bg-zinc-900/40 border border-white/8 p-6 hover:border-yellow-500/30 hover:bg-zinc-900/70 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-105 transition-transform">
              <ShieldCheck size={22} />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors">
              Role Management
            </h3>
            <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
              Define administrative hierarchy, create custom privilege tiers, edit definitions, and control system roles.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-yellow-400 group-hover:gap-2.5 transition-all">
            <span>Configure Roles</span>
            <ArrowRight size={14} />
          </div>
        </Link>

        {/* Admin Users */}
        <Link
          to="/admin/admins"
          className="group relative rounded-3xl bg-zinc-900/40 border border-white/8 p-6 hover:border-yellow-500/30 hover:bg-zinc-900/70 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-105 transition-transform">
              <UserCog size={22} />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors">
              Admin Users
            </h3>
            <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
              Provision new administrative accounts with encrypted credentials, assign roles, and audit login timestamps.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-yellow-400 group-hover:gap-2.5 transition-all">
            <span>Manage Admins</span>
            <ArrowRight size={14} />
          </div>
        </Link>
      </div>

      {/* System Status Footnote */}
      <div className="rounded-2xl border border-white/5 bg-zinc-950/40 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-zinc-400" />
          <span>Last active session: {admin?.lastLoginAt ? new Date(admin.lastLoginAt).toLocaleString() : "Current session"}</span>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className="text-emerald-400" />
          <span>Server running: PostgreSQL + Prisma ORM + Express API</span>
        </div>
      </div>
    </div>
  );
}
