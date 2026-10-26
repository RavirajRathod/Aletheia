import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  CheckCircle2,
  Ban,
  Trash2,
  Mail,
  Calendar,
  Clock,
  Shield,
  MapPin,
  Phone,
  Link as LinkIcon,
  Lock,
  Globe2,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { toast } from "react-toastify";
import { adminService } from "@/features/admin/services/admin.service";
import type { UserStatus } from "@/features/admin/types";
import { Button } from "@/components/ui/button";

export default function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["adminUserDetail", id],
    queryFn: () => adminService.getUserDetail(id!),
    enabled: !!id,
  });

  const statusMutation = useMutation({
    mutationFn: (newStatus: UserStatus) =>
      adminService.updateUserStatus(user!.id, newStatus),
    onSuccess: (updated) => {
      toast.success(`User status changed to ${updated.status}`);
      queryClient.invalidateQueries({ queryKey: ["adminUserDetail", id] });
      queryClient.invalidateQueries({ queryKey: ["adminUsers"] });
      queryClient.invalidateQueries({ queryKey: ["adminStats"] });
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Failed to update user status");
    },
  });

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-yellow-400" />
          <span className="text-xs text-zinc-400 font-medium">Loading user dossier...</span>
        </div>
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="p-8 max-w-xl mx-auto mt-12 text-center rounded-3xl border border-red-500/20 bg-red-500/5 space-y-4">
        <AlertTriangle size={32} className="text-red-400 mx-auto" />
        <h3 className="text-lg font-bold text-white">User not found</h3>
        <p className="text-xs text-zinc-400">
          {(error as any)?.response?.data?.message || "The requested user profile does not exist or has been removed."}
        </p>
        <Button onClick={() => navigate("/admin/users")} variant="outline" className="mt-2 text-xs">
          Return to Users Directory
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-5xl mx-auto font-sans">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate("/admin/users")}
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} />
          Back to Users Directory
        </button>
      </div>

      {/* User Hero Banner */}
      <div className="relative rounded-3xl bg-zinc-900/60 border border-white/8 overflow-hidden shadow-2xl">
        {/* Cover image or gradient banner */}
        <div className="h-40 sm:h-48 w-full relative bg-gradient-to-r from-zinc-800 via-zinc-900 to-black overflow-hidden">
          {user.coverImage ? (
            <img
              src={user.coverImage}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/10 via-amber-500/5 to-transparent" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />

          {/* Privacy badge */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${
                user.isPrivate
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                  : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
              }`}
            >
              {user.isPrivate ? <Lock size={12} /> : <Globe2 size={12} />}
              {user.isPrivate ? "Private Profile" : "Public Profile"}
            </span>
          </div>
        </div>

        {/* Profile Info Row */}
        <div className="px-6 sm:px-8 pb-8 pt-0 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-6">
            <div className="relative">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name || "User"}
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover border-4 border-zinc-950 bg-zinc-800 shadow-xl"
                />
              ) : (
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl border-4 border-zinc-950 bg-zinc-800 flex items-center justify-center text-3xl font-black text-yellow-400 shadow-xl">
                  {user.name?.charAt(0).toUpperCase() || user.email.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            {/* Current Status Pill */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-400 font-medium">Account Status:</span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  user.status === "ACTIVE"
                    ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                    : user.status === "BLOCKED"
                    ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                    : "bg-red-500/15 border-red-500/30 text-red-400"
                }`}
              >
                {user.status === "ACTIVE" && <CheckCircle2 size={13} />}
                {user.status === "BLOCKED" && <Ban size={13} />}
                {user.status === "DELETED" && <Trash2 size={13} />}
                {user.status}
              </span>
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              {user.name || "Nameless User"}
            </h1>
            <p className="text-sm font-semibold text-zinc-400 mt-0.5">
              @{user.username || "no_username"}
            </p>
            {user.bio && (
              <p className="text-xs text-zinc-300 mt-3 max-w-2xl leading-relaxed">
                {user.bio}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Status Management Box */}
      <div className="rounded-3xl bg-zinc-900/40 border border-white/8 p-6 md:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/6 pb-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Shield className="text-yellow-400" size={18} />
              Change User Status
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Select a new status for this user. Updates immediately synchronize across the entire platform.
            </p>
          </div>
          {statusMutation.isPending && (
            <div className="flex items-center gap-2 text-xs text-yellow-400 font-medium">
              <Loader2 size={14} className="animate-spin" />
              Calling API...
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {/* Active status option */}
          <button
            type="button"
            onClick={() => statusMutation.mutate("ACTIVE")}
            disabled={statusMutation.isPending || user.status === "ACTIVE"}
            className={[
              "flex flex-col items-start gap-2 p-4 rounded-2xl border text-left transition-all cursor-pointer disabled:cursor-not-allowed",
              user.status === "ACTIVE"
                ? "bg-emerald-500/15 border-emerald-500/40 ring-1 ring-emerald-500/30 text-white"
                : "bg-zinc-900/60 border-white/8 hover:border-emerald-500/30 hover:bg-emerald-500/5 text-zinc-400 hover:text-white",
            ].join(" ")}
          >
            <div className="flex items-center justify-between w-full">
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                <CheckCircle2 size={15} />
                ACTIVE
              </span>
              {user.status === "ACTIVE" && (
                <span className="text-[10px] font-bold bg-emerald-400 text-black px-1.5 py-0.2 rounded">
                  CURRENT
                </span>
              )}
            </div>
            <p className="text-[11px] text-zinc-400 leading-snug">
              User can log in normally, post, and interact across all services.
            </p>
          </button>

          {/* Blocked status option */}
          <button
            type="button"
            onClick={() => statusMutation.mutate("BLOCKED")}
            disabled={statusMutation.isPending || user.status === "BLOCKED"}
            className={[
              "flex flex-col items-start gap-2 p-4 rounded-2xl border text-left transition-all cursor-pointer disabled:cursor-not-allowed",
              user.status === "BLOCKED"
                ? "bg-amber-500/15 border-amber-500/40 ring-1 ring-amber-500/30 text-white"
                : "bg-zinc-900/60 border-white/8 hover:border-amber-500/30 hover:bg-amber-500/5 text-zinc-400 hover:text-white",
            ].join(" ")}
          >
            <div className="flex items-center justify-between w-full">
              <span className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <Ban size={15} />
                BLOCKED
              </span>
              {user.status === "BLOCKED" && (
                <span className="text-[10px] font-bold bg-amber-400 text-black px-1.5 py-0.2 rounded">
                  CURRENT
                </span>
              )}
            </div>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Blocks user from logging in. Active tokens are invalidated immediately.
            </p>
          </button>

          {/* Deleted status option */}
          <button
            type="button"
            onClick={() => statusMutation.mutate("DELETED")}
            disabled={statusMutation.isPending || user.status === "DELETED"}
            className={[
              "flex flex-col items-start gap-2 p-4 rounded-2xl border text-left transition-all cursor-pointer disabled:cursor-not-allowed",
              user.status === "DELETED"
                ? "bg-red-500/15 border-red-500/40 ring-1 ring-red-500/30 text-white"
                : "bg-zinc-900/60 border-white/8 hover:border-red-500/30 hover:bg-red-500/5 text-zinc-400 hover:text-white",
            ].join(" ")}
          >
            <div className="flex items-center justify-between w-full">
              <span className="flex items-center gap-1.5 text-xs font-bold text-red-400">
                <Trash2 size={15} />
                DELETED
              </span>
              {user.status === "DELETED" && (
                <span className="text-[10px] font-bold bg-red-400 text-black px-1.5 py-0.2 rounded">
                  CURRENT
                </span>
              )}
            </div>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Marks account as deactivated. Prevents any login or token issuance.
            </p>
          </button>
        </div>
      </div>

      {/* Dossier Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Account Details */}
        <div className="rounded-3xl bg-zinc-900/40 border border-white/8 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-[11px] text-zinc-400 border-b border-white/6 pb-3">
            Account Metadata
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between py-1 border-b border-white/4">
              <span className="text-zinc-500 flex items-center gap-2">
                <Mail size={14} /> Email
              </span>
              <span className="text-white font-mono">{user.email}</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/4">
              <span className="text-zinc-500 flex items-center gap-2">
                <Calendar size={14} /> Registered At
              </span>
              <span className="text-white">
                {user.registeredAt ? new Date(user.registeredAt).toLocaleString() : "—"}
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/4">
              <span className="text-zinc-500 flex items-center gap-2">
                <Clock size={14} /> Last Login
              </span>
              <span className="text-white">
                {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "Never logged in"}
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-zinc-500">System User ID</span>
              <span className="text-zinc-400 font-mono text-[11px]">{user.userId || user.id}</span>
            </div>
          </div>
        </div>

        {/* Profile & Location */}
        <div className="rounded-3xl bg-zinc-900/40 border border-white/8 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-[11px] text-zinc-400 border-b border-white/6 pb-3">
            Profile Attributes
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between py-1 border-b border-white/4">
              <span className="text-zinc-500 flex items-center gap-2">
                <MapPin size={14} /> Location
              </span>
              <span className="text-white">{user.location || "Not provided"}</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/4">
              <span className="text-zinc-500 flex items-center gap-2">
                <Phone size={14} /> Contact Number
              </span>
              <span className="text-white">{user.contactNum || "Not provided"}</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-white/4">
              <span className="text-zinc-500 flex items-center gap-2">
                <LinkIcon size={14} /> Website
              </span>
              {user.website ? (
                <a
                  href={user.website.startsWith("http") ? user.website : `https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:underline truncate max-w-[200px]"
                >
                  {user.website}
                </a>
              ) : (
                <span className="text-zinc-500">Not provided</span>
              )}
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-zinc-500">Social Accounts</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {user.socialLinks?.twitter && (
                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-300 font-medium">
                    Twitter: @{user.socialLinks.twitter}
                  </span>
                )}
                {user.socialLinks?.github && (
                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-300 font-medium">
                    GitHub: {user.socialLinks.github}
                  </span>
                )}
                {user.socialLinks?.linkedin && (
                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-300 font-medium">
                    LinkedIn: {user.socialLinks.linkedin}
                  </span>
                )}
                {user.socialLinks?.instagram && (
                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-300 font-medium">
                    IG: @{user.socialLinks.instagram}
                  </span>
                )}
                {(!user.socialLinks || Object.keys(user.socialLinks).length === 0) && (
                  <span className="text-zinc-500">None linked</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
