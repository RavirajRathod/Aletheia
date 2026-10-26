import * as React from "react";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  UserCog,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Loader2,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { adminService } from "@/features/admin/services/admin.service";
import type { AdminUser } from "@/features/admin/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminsList() {
  const queryClient = useQueryClient();

  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [selectedAdmin, setSelectedAdmin] = useState<AdminUser | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleId, setRoleId] = useState("");
  const [password, setPassword] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [deletingAdminId, setDeletingAdminId] = useState<string | null>(null);

  // Queries
  const { data: admins, isLoading: isAdminsLoading } = useQuery({
    queryKey: ["adminAdminsList"],
    queryFn: () => adminService.getAdmins(),
  });

  const { data: roles } = useQuery({
    queryKey: ["adminRoles"],
    queryFn: () => adminService.getRoles(),
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (data: { name?: string; email: string; roleId: string; password: string }) =>
      adminService.createAdmin(data),
    onSuccess: (newAdmin) => {
      toast.success(`Admin '${newAdmin.email}' created successfully`);
      queryClient.invalidateQueries({ queryKey: ["adminAdminsList"] });
      queryClient.invalidateQueries({ queryKey: ["adminRoles"] });
      closeModal();
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Failed to create administrator");
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: {
        name?: string;
        email?: string;
        roleId?: string;
        password?: string;
        isActive?: boolean;
      };
    }) => adminService.updateAdmin(id, data),
    onSuccess: (updated) => {
      toast.success(`Admin '${updated.email}' updated successfully`);
      queryClient.invalidateQueries({ queryKey: ["adminAdminsList"] });
      queryClient.invalidateQueries({ queryKey: ["adminRoles"] });
      closeModal();
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Failed to update administrator");
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteAdmin(id),
    onSuccess: (res) => {
      toast.success(res.message || "Admin deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["adminAdminsList"] });
      queryClient.invalidateQueries({ queryKey: ["adminRoles"] });
      setDeletingAdminId(null);
    },
    onError: (err: any) => {
      setDeletingAdminId(null);
      toast.error(err.response?.data?.message || "Failed to delete administrator");
    },
  });

  const openCreateModal = () => {
    setSelectedAdmin(null);
    setName("");
    setEmail("");
    setRoleId(roles && roles.length > 0 ? roles[0].id : "");
    setPassword("");
    setIsActive(true);
    setShowPassword(false);
    setModalMode("create");
  };

  const openEditModal = (admin: AdminUser) => {
    setSelectedAdmin(admin);
    setName(admin.name || "");
    setEmail(admin.email);
    setRoleId(admin.roleId || admin.role?.id || "");
    setPassword("");
    setIsActive(admin.isActive);
    setShowPassword(false);
    setModalMode("edit");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedAdmin(null);
    setName("");
    setEmail("");
    setRoleId("");
    setPassword("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Email is required");
      return;
    }
    if (!roleId) {
      toast.error("Please select a role");
      return;
    }

    if (modalMode === "create") {
      if (!password || password.length < 6) {
        toast.error("Password is required and must be at least 6 characters");
        return;
      }
      createMutation.mutate({
        name: name.trim() || undefined,
        email: email.trim().toLowerCase(),
        roleId,
        password,
      });
    } else if (modalMode === "edit" && selectedAdmin) {
      updateMutation.mutate({
        id: selectedAdmin.id,
        data: {
          name: name.trim() || undefined,
          email: email.trim().toLowerCase(),
          roleId,
          ...(password && password.trim().length >= 6 ? { password } : {}),
          isActive,
        },
      });
    }
  };

  const handleDelete = (admin: AdminUser) => {
    if (admin.email === "aletheius0@gmail.com") {
      toast.error("The root super administrator account (aletheius0@gmail.com) cannot be deleted.");
      return;
    }

    if (confirm(`Are you sure you want to delete admin '${admin.email}'? This action is permanent.`)) {
      setDeletingAdminId(admin.id);
      deleteMutation.mutate(admin.id);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-6xl mx-auto font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <UserCog className="text-yellow-400" size={22} />
            Administrator Accounts
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Provision and audit administrative users with assigned roles and credentials
          </p>
        </div>

        <Button
          onClick={openCreateModal}
          className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs gap-1.5 h-10 px-4 rounded-xl shadow-lg shadow-yellow-500/20 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} strokeWidth={2.5} />
          Create New Admin
        </Button>
      </div>

      {/* Admins Table */}
      <div className="bg-zinc-900/60 border border-white/8 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/8 bg-zinc-950/60 text-zinc-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="px-5 py-3.5">Administrator</th>
                <th className="px-5 py-3.5">Assigned Role</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Last Login</th>
                <th className="px-5 py-3.5">Created</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isAdminsLoading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <Loader2 size={24} className="animate-spin text-yellow-400 mx-auto mb-2" />
                    <span className="text-zinc-500 text-xs">Loading administrators...</span>
                  </td>
                </tr>
              ) : !admins || admins.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-zinc-500">
                    <UserCog size={32} className="mx-auto mb-2 text-zinc-600" />
                    <p className="text-sm font-semibold text-zinc-400">No administrators found</p>
                  </td>
                </tr>
              ) : (
                admins.map((admin) => {
                  const isRootAdmin = admin.email === "aletheius0@gmail.com";
                  return (
                    <tr key={admin.id} className="hover:bg-zinc-800/40 transition-colors">
                      {/* Identity */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-yellow-400 text-sm shrink-0">
                            {admin.name?.charAt(0).toUpperCase() || admin.email.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-white truncate">
                              {admin.name || "Administrator"}
                            </p>
                            <p className="text-[11px] font-mono text-zinc-500 truncate">{admin.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Role Badge */}
                      <td className="px-5 py-3.5">
                        <span className="px-2.5 py-1 rounded-lg text-xs font-bold tracking-wider font-mono bg-yellow-500/10 text-yellow-400 border border-yellow-500/25">
                          {admin.role?.name || "UNASSIGNED"}
                        </span>
                      </td>

                      {/* Active Status */}
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                            admin.isActive
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                              : "bg-red-500/10 border-red-500/20 text-red-400"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              admin.isActive ? "bg-emerald-400" : "bg-red-400"
                            }`}
                          />
                          {admin.isActive ? "Active" : "Disabled"}
                        </span>
                      </td>

                      {/* Last Login */}
                      <td className="px-5 py-3.5 text-zinc-400 font-mono text-[11px]">
                        {admin.lastLoginAt
                          ? new Date(admin.lastLoginAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : <span className="text-zinc-600">Never</span>}
                      </td>

                      {/* Created Date */}
                      <td className="px-5 py-3.5 text-zinc-400 font-mono text-[11px]">
                        {new Date(admin.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(admin)}
                            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                            title="Edit Admin"
                          >
                            <Pencil size={14} />
                          </button>
                          {!isRootAdmin && (
                            <button
                              onClick={() => handleDelete(admin)}
                              disabled={deletingAdminId === admin.id}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-40"
                              title="Delete Admin"
                            >
                              {deletingAdminId === admin.id ? (
                                <Loader2 size={14} className="animate-spin text-red-400" />
                              ) : (
                                <Trash2 size={14} />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Admin Modal */}
      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            onClick={closeModal}
          />
          <div className="relative z-10 w-full max-w-md bg-[#0e0e12] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <UserCog size={18} className="text-yellow-400" />
                {modalMode === "create" ? "Create Administrator" : `Edit Admin: ${selectedAdmin?.email}`}
              </h3>
              <button
                onClick={closeModal}
                className="text-zinc-500 hover:text-white p-1 rounded-lg"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Full Name</label>
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Connor"
                  className="bg-zinc-900 border-white/10 text-white placeholder:text-zinc-600 text-xs h-10 rounded-xl"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Admin Email Address</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@aletheia.com"
                  className="bg-zinc-900 border-white/10 text-white placeholder:text-zinc-600 font-mono text-xs h-10 rounded-xl"
                  required
                />
              </div>

              {/* Role Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Assigned Role</label>
                <select
                  value={roleId}
                  onChange={(e) => setRoleId(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 text-white text-xs h-10 rounded-xl px-3 outline-none cursor-pointer"
                  required
                >
                  <option value="" disabled>Select a role</option>
                  {roles?.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} {r.description ? `— ${r.description}` : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">
                  {modalMode === "create" ? "Admin Password" : "New Password (leave empty to keep current)"}
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={modalMode === "create" ? "Minimum 6 characters" : "Enter new password if changing"}
                    className="bg-zinc-900 border-white/10 text-white placeholder:text-zinc-600 text-xs h-10 rounded-xl pr-10"
                    required={modalMode === "create"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Active Toggle for Edit Mode */}
              {modalMode === "edit" && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/5">
                  <div>
                    <p className="text-xs font-semibold text-white">Account Status</p>
                    <p className="text-[11px] text-zinc-500">Allow this admin to log in to the portal</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsActive(!isActive)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                      isActive ? "bg-emerald-500" : "bg-zinc-700"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-lg transform transition-transform duration-200 ${
                        isActive ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/8">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={closeModal}
                  className="text-zinc-400 hover:text-white text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs px-5 rounded-xl cursor-pointer"
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    <span className="flex items-center gap-1.5">
                      <Loader2 size={13} className="animate-spin" /> Saving...
                    </span>
                  ) : modalMode === "create" ? (
                    "Create Admin Account"
                  ) : (
                    "Save Admin Details"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
