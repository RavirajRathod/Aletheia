import * as React from "react";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Users,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Ban,
  Trash2,
  Eye,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { adminService } from "@/features/admin/services/admin.service";
import type { UserStatus, AdminUserListingItem } from "@/features/admin/types";

export default function UsersList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<UserStatus | "ALL">("ALL");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

  // Debounced search
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Query users
  const {
    data,
    isLoading,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["adminUsers", page, statusFilter, searchQuery],
    queryFn: () =>
      adminService.getUsers({
        page,
        limit: 15,
        status: statusFilter,
        search: searchQuery,
      }),
  });

  // Mutation for updating status from table
  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: UserStatus }) =>
      adminService.updateUserStatus(id, status),
    onMutate: ({ id }) => {
      setUpdatingUserId(id);
    },
    onSuccess: (updated) => {
      setUpdatingUserId(null);
      toast.success(`User status updated to ${updated.status}`);
      queryClient.invalidateQueries({ queryKey: ["adminUsers"] });
      queryClient.invalidateQueries({ queryKey: ["adminStats"] });
    },
    onError: (err: any) => {
      setUpdatingUserId(null);
      toast.error(err.response?.data?.message || "Failed to update status");
    },
  });



  const getStatusBadge = (status: UserStatus) => {
    switch (status) {
      case "ACTIVE":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 size={12} />
            Active
          </span>
        );
      case "BLOCKED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Ban size={12} />
            Blocked
          </span>
        );
      case "DELETED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
            <Trash2 size={12} />
            Deleted
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Users className="text-yellow-400" size={22} />
            Registered Users Directory
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Browse, inspect, and manage authorization statuses of all platform members
          </p>
        </div>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 border border-white/8 text-xs font-semibold text-zinc-300 hover:text-white hover:border-white/15 transition-all cursor-pointer"
        >
          <RefreshCw size={13} className={isFetching ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900/40 p-3 rounded-2xl border border-white/8">
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {(["ALL", "ACTIVE", "BLOCKED", "DELETED"] as const).map((s) => (
            <button
              key={s}
              onClick={() => {
                setStatusFilter(s);
                setPage(1);
              }}
              className={[
                "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer",
                statusFilter === s
                  ? "bg-yellow-500 text-black shadow-sm font-bold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60",
              ].join(" ")}
            >
              {s === "ALL" ? "All Users" : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by name, email, @user..."
            className="w-full bg-zinc-900/80 border border-white/10 rounded-xl pl-9 pr-8 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-yellow-500/50 transition-colors"
          />
          {searchInput && (
            <button
              onClick={() => setSearchInput("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-zinc-900/60 border border-white/8 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/8 bg-zinc-950/60 text-zinc-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Status & Action</th>
                <th className="px-5 py-3.5">Registered</th>
                <th className="px-5 py-3.5">Last Login</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <Loader2 size={24} className="animate-spin text-yellow-400 mx-auto mb-2" />
                    <span className="text-zinc-500 text-xs">Loading registered users...</span>
                  </td>
                </tr>
              ) : !data?.users || data.users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-zinc-500">
                    <Users size={32} className="mx-auto mb-2 text-zinc-600" />
                    <p className="text-sm font-semibold text-zinc-400">No users found</p>
                    <p className="text-xs text-zinc-600 mt-1">Try adjusting your filters or search keywords</p>
                  </td>
                </tr>
              ) : (
                data.users.map((user: AdminUserListingItem) => (
                  <tr
                    key={user.id}
                    onClick={() => navigate(`/admin/users/${user.id}`)}
                    className="hover:bg-zinc-800/40 transition-colors cursor-pointer group"
                  >
                    {/* User Identity */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-yellow-400 shrink-0 text-sm">
                          {user.name?.charAt(0).toUpperCase() ||
                            user.username?.charAt(0).toUpperCase() ||
                            user.email.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-white group-hover:text-yellow-400 transition-colors truncate">
                            {user.name || "Nameless User"}
                          </p>
                          <p className="text-[11px] text-zinc-500 truncate">
                            @{user.username || "no_username"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-5 py-3.5 font-mono text-zinc-300">
                      {user.email}
                    </td>

                    {/* Status & Quick Status Changer */}
                    <td className="px-5 py-3.5" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-2">
                        {updatingUserId === user.id ? (
                          <div className="flex items-center gap-1.5 text-xs text-yellow-400">
                            <Loader2 size={13} className="animate-spin" />
                            <span>Updating...</span>
                          </div>
                        ) : (
                          <>
                            {getStatusBadge(user.status)}

                            {/* Dropdown status switcher */}
                            <div className="relative group/status">
                              <select
                                value={user.status}
                                onChange={(e) =>
                                  statusMutation.mutate({
                                    id: user.id,
                                    status: e.target.value as UserStatus,
                                  })
                                }
                                className="opacity-0 group-hover/status:opacity-100 hover:opacity-100 focus:opacity-100 transition-opacity bg-zinc-900 border border-white/15 text-zinc-300 text-[11px] rounded-lg px-2 py-1 outline-none cursor-pointer"
                                title="Change status"
                              >
                                <option value="ACTIVE">Set ACTIVE</option>
                                <option value="BLOCKED">Set BLOCKED</option>
                                <option value="DELETED">Set DELETED</option>
                              </select>
                            </div>
                          </>
                        )}
                      </div>
                    </td>

                    {/* Registered Date */}
                    <td className="px-5 py-3.5 text-zinc-400">
                      {user.registeredAt
                        ? new Date(user.registeredAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "—"}
                    </td>

                    {/* Last Login Date */}
                    <td className="px-5 py-3.5 text-zinc-400">
                      {user.lastLoginAt
                        ? new Date(user.lastLoginAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : <span className="text-zinc-600">Never</span>}
                    </td>

                    {/* Action */}
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/admin/users/${user.id}`);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-yellow-500 hover:text-black text-zinc-300 transition-all cursor-pointer"
                      >
                        <Eye size={13} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {data && data.totalPages > 1 && (
          <div className="px-5 py-4 border-t border-white/8 bg-zinc-950/40 flex items-center justify-between text-xs text-zinc-400">
            <span>
              Showing Page <span className="text-white font-semibold">{data.page}</span> of{" "}
              <span className="text-white font-semibold">{data.totalPages}</span> ({data.total} total users)
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-300"
              >
                <ChevronLeft size={14} />
                Previous
              </button>
              <button
                onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                disabled={page >= data.totalPages}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-300"
              >
                Next
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
