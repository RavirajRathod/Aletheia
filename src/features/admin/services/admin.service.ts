import axios from "axios";
import { useAdminAuthStore } from "../store";
import type {
  AdminStats,
  AdminUser,
  AdminUserDetail,
  GetUsersResponse,
  Role,
  UserStatus,
} from "../types";

export const adminApi = axios.create({
  baseURL: "http://localhost:5000/api/admin",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach admin token if present
adminApi.interceptors.request.use((config) => {
  const token = useAdminAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAdminAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export const adminService = {
  // ── Auth ────────────────────────────────────────────────────────────────
  login: async (credentials: { email: string; password: string }) => {
    const response = await adminApi.post<any>("/auth/login", credentials);
    const token = response.data.token || response.data.data?.token || "";
    const admin = response.data.admin || response.data.data?.admin;
    return { token, admin };
  },

  // ── Stats ───────────────────────────────────────────────────────────────
  getStats: async (): Promise<AdminStats> => {
    const response = await adminApi.get<{ success: boolean; data: AdminStats }>("/stats");
    return response.data.data;
  },

  // ── Users Management ───────────────────────────────────────────────────
  getUsers: async (params?: {
    page?: number;
    limit?: number;
    status?: UserStatus | "ALL";
    search?: string;
  }): Promise<GetUsersResponse> => {
    const response = await adminApi.get<{ success: boolean; data: GetUsersResponse }>("/users", {
      params,
    });
    return response.data.data;
  },

  getUserDetail: async (id: string): Promise<AdminUserDetail> => {
    const response = await adminApi.get<{ success: boolean; data: AdminUserDetail }>(`/users/${id}`);
    return response.data.data;
  },

  updateUserStatus: async (id: string, status: UserStatus) => {
    const response = await adminApi.patch<{ success: boolean; data: any }>(`/users/${id}/status`, {
      status,
    });
    return response.data.data;
  },

  deleteUser: async (id: string) => {
    const response = await adminApi.delete<{ success: boolean; message: string }>(`/users/${id}`);
    return response.data;
  },

  // ── Roles Management ───────────────────────────────────────────────────
  getRoles: async (): Promise<Role[]> => {
    const response = await adminApi.get<{ success: boolean; data: Role[] }>("/roles");
    return response.data.data;
  },

  createRole: async (data: { name: string; description?: string }): Promise<Role> => {
    const response = await adminApi.post<{ success: boolean; data: Role }>("/roles", data);
    return response.data.data;
  },

  updateRole: async (id: string, data: { name?: string; description?: string }): Promise<Role> => {
    const response = await adminApi.patch<{ success: boolean; data: Role }>(`/roles/${id}`, data);
    return response.data.data;
  },

  deleteRole: async (id: string): Promise<{ success: boolean; message: string }> => {
    const response = await adminApi.delete<{ success: boolean; message: string }>(`/roles/${id}`);
    return response.data;
  },

  // ── Admins Management ──────────────────────────────────────────────────
  getAdmins: async (): Promise<AdminUser[]> => {
    const response = await adminApi.get<{ success: boolean; data: AdminUser[] }>("/admins");
    return response.data.data;
  },

  createAdmin: async (data: {
    email: string;
    password: string;
    roleId: string;
    name?: string;
  }): Promise<AdminUser> => {
    const response = await adminApi.post<{ success: boolean; data: AdminUser }>("/admins", data);
    return response.data.data;
  },

  updateAdmin: async (
    id: string,
    data: {
      email?: string;
      password?: string;
      roleId?: string;
      name?: string;
      isActive?: boolean;
    }
  ): Promise<AdminUser> => {
    const response = await adminApi.patch<{ success: boolean; data: AdminUser }>(`/admins/${id}`, data);
    return response.data.data;
  },

  deleteAdmin: async (id: string): Promise<{ success: boolean; message: string }> => {
    const response = await adminApi.delete<{ success: boolean; message: string }>(`/admins/${id}`);
    return response.data;
  },
};
