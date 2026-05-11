import { create } from "zustand";
import { persist } from "zustand/middleware";

type ThemeType = "dark" | "light";

type ThemeState = {
  theme: ThemeType;

  setTheme: (theme: ThemeType) => void;
  toggleTheme: () => void;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "dark",

      setTheme: (theme) => set({ theme }),

      toggleTheme: () =>
        set({
          theme: get().theme === "dark" ? "light" : "dark",
        }),
    }),
    {
      name: "theme-storage",
    },
  ),
);
