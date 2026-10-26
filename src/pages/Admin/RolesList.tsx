import * as React from "react";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  Users,
  Loader2,
  X,
  Lock,
} from "lucide-react";
import { toast } from "react-toastify";
import { adminService } from "@/features/admin/services/admin.service";
import type { Role } from "@/features/admin/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RolesList() {
  const queryClient = useQueryClient();

  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [roleName, setRoleName] = useState("");
  const [roleDescription, setRoleDescription] = useState("");
  const [deletingRoleId, setDeletingRoleId] = useState<string | null>(null);

  // Fetch roles
  const { data: roles, isLoading } = useQuery({
    queryKey: ["adminRoles"],
    queryFn: () => adminService.getRoles(),
  });

  // Create role mutation
  const createMutation = useMutation({
    mutationFn: (data: { name: string; description?: string }) =>
      adminService.createRole(data),
    onSuccess: (newRole) => {
      toast.success(`Role '${newRole.name}' created successfully`);
      queryClient.invalidateQueries({ queryKey: ["adminRoles"] });
      closeModal();
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Failed to create role");
    },
  });

  // Update role mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { name?: string; description?: string } }) =>
      adminService.updateRole(id, data),
    onSuccess: (updated) => {
      toast.success(`Role '${updated.name}' updated successfully`);
      queryClient.invalidateQueries({ queryKey: ["adminRoles"] });
      closeModal();
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Failed to update role");
    },
  });

  // Delete role mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteRole(id),
    onSuccess: () => {
      toast.success("Role deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["adminRoles"] });
      setDeletingRoleId(null);
    },
    onError: (err: any) => {
      setDeletingRoleId(null);
      toast.error(err.response?.data?.message || "Failed to delete role");
    },
  });

  const openCreateModal = () => {
    setSelectedRole(null);
    setRoleName("");
    setRoleDescription("");
    setModalMode("create");
  };

  const openEditModal = (role: Role) => {
    setSelectedRole(role);
    setRoleName(role.name);
    setRoleDescription(role.description || "");
    setModalMode("edit");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedRole(null);
    setRoleName("");
    setRoleDescription("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleName.trim()) {
      toast.error("Role name is required");
      return;
    }

    if (modalMode === "create") {
      createMutation.mutate({
        name: roleName.trim(),
        description: roleDescription.trim() || undefined,
      });
    } else if (modalMode === "edit" && selectedRole) {
      updateMutation.mutate({
        id: selectedRole.id,
        data: {
          name: roleName.trim(),
          description: roleDescription.trim() || undefined,
        },
      });
    }
  };

  const handleDelete = (role: Role) => {
    if (role.name === "SUPER_ADMIN" || role.name === "ADMIN") {
      toast.error(`Cannot delete system role: ${role.name}`);
      return;
    }

    if ((role._count?.admins ?? 0) > 0) {
      toast.error(`Cannot delete role '${role.name}' because ${role._count?.admins} admin(s) are assigned to it.`);
      return;
    }

    if (confirm(`Are you sure you want to delete role '${role.name}'?`)) {
      setDeletingRoleId(role.id);
      deleteMutation.mutate(role.id);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-6xl mx-auto font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <ShieldCheck className="text-yellow-400" size={22} />
            Administrative Roles
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Configure permission tiers, create custom roles, and assign administrative scope
          </p>
        </div>

        <Button
          onClick={openCreateModal}
          className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs gap-1.5 h-10 px-4 rounded-xl shadow-lg shadow-yellow-500/20 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} strokeWidth={2.5} />
          Add New Role
        </Button>
      </div>

      {/* Roles Table */}
      <div className="bg-zinc-900/60 border border-white/8 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/8 bg-zinc-950/60 text-zinc-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="px-5 py-3.5">Role Name</th>
                <th className="px-5 py-3.5">Description</th>
                <th className="px-5 py-3.5">Assigned Admins</th>
                <th className="px-5 py-3.5">Created Date</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <Loader2 size={24} className="animate-spin text-yellow-400 mx-auto mb-2" />
                    <span className="text-zinc-500 text-xs">Loading roles...</span>
                  </td>
                </tr>
              ) : !roles || roles.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center text-zinc-500">
                    <ShieldCheck size={32} className="mx-auto mb-2 text-zinc-600" />
                    <p className="text-sm font-semibold text-zinc-400">No roles found</p>
                  </td>
                </tr>
              ) : (
                roles.map((role) => {
                  const isSystemRole = role.name === "SUPER_ADMIN" || role.name === "ADMIN";
                  return (
                    <tr key={role.id} className="hover:bg-zinc-800/40 transition-colors">
                      {/* Name */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-lg text-xs font-bold tracking-wider font-mono bg-yellow-500/10 text-yellow-400 border border-yellow-500/25">
                            {role.name}
                          </span>
                          {isSystemRole && (
                            <span
                              className="text-zinc-500"
                              title="Protected built-in system role"
                            >
                              <Lock size={12} />
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Description */}
                      <td className="px-5 py-3.5 text-zinc-300 max-w-xs truncate">
                        {role.description || <span className="text-zinc-600 italic">No description</span>}
                      </td>

                      {/* Assigned count */}
                      <td className="px-5 py-3.5">
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-zinc-800 border border-white/5 text-zinc-300 font-semibold text-[11px]">
                          <Users size={12} className="text-yellow-400" />
                          <span>{role._count?.admins ?? 0}</span>
                        </div>
                      </td>

                      {/* Created date */}
                      <td className="px-5 py-3.5 text-zinc-400 font-mono text-[11px]">
                        {new Date(role.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(role)}
                            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                            title="Edit Role"
                          >
                            <Pencil size={14} />
                          </button>
                          {!isSystemRole && (
                            <button
                              onClick={() => handleDelete(role)}
                              disabled={deletingRoleId === role.id}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-40"
                              title="Delete Role"
                            >
                              {deletingRoleId === role.id ? (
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

      {/* Create / Edit Role Modal */}
      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            onClick={closeModal}
          />
          <div className="relative z-10 w-full max-w-md bg-[#0e0e12] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck size={18} className="text-yellow-400" />
                {modalMode === "create" ? "Create New Role" : `Edit Role: ${selectedRole?.name}`}
              </h3>
              <button
                onClick={closeModal}
                className="text-zinc-500 hover:text-white p-1 rounded-lg"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">
                  Role Name (e.g. MODERATOR, SUPPORT)
                </label>
                <Input
                  type="text"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  disabled={modalMode === "edit" && selectedRole?.name === "SUPER_ADMIN"}
                  placeholder="ROLE_NAME"
                  className="bg-zinc-900 border-white/10 text-white placeholder:text-zinc-600 uppercase font-mono text-sm h-10 rounded-xl"
                  required
                />
                {modalMode === "edit" && selectedRole?.name === "SUPER_ADMIN" && (
                  <p className="text-[11px] text-zinc-500">
                    The name of the system SUPER_ADMIN role is protected and cannot be changed.
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Description</label>
                <textarea
                  value={roleDescription}
                  onChange={(e) => setRoleDescription(e.target.value)}
                  placeholder="Explain what this role grants access to..."
                  rows={3}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-yellow-500/50 resize-none"
                />
              </div>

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
                    "Create Role"
                  ) : (
                    "Save Changes"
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
