import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AdminUser } from "./types";

interface AdminAuthState {
  admin: AdminUser | null;
  token: string | null;
  setAdminAuth: (admin: AdminUser, token: string) => void;
  updateAdminProfile: (admin: Partial<AdminUser>) => void;
  logout: () => void;
}

export const useAdminAuthStore = create<AdminAuthState>()(
  persist(
    (set) => ({
      admin: null,
      token: null,

      setAdminAuth: (admin, token) => set({ admin, token }),

      updateAdminProfile: (updated) =>
        set((state) => ({
          admin: state.admin ? { ...state.admin, ...updated } : null,
        })),

      logout: () => {
        set({ admin: null, token: null });
      },
    }),
    {
      name: "admin-auth-storage",
    }
  )
);
