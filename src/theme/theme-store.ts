import { create } from "zustand";

type ThemeState = {
  theme: "dark";
};

export const useThemeStore = create<ThemeState>(() => ({
  theme: "dark",
}));
