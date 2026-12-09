"use client";
import React, { createContext, useContext, useEffect, useState, type ReactNode, type Dispatch, type SetStateAction } from "react";

type Setter = Dispatch<SetStateAction<string>>;
type Appearance = { mode: string; setMode: Setter; accent: string; setAccent: Setter; density: string; setDensity: Setter; sidebar: string; setSidebar: Setter; theme: string; setTheme: (theme: string) => void; toggleTheme: () => void };
const AppearanceContext = createContext<Appearance | null>(null);

const STORAGE_KEYS = {
  mode: "wt-mode",
  accent: "wt-accent",
  density: "wt-density",
  sidebar: "wt-sidebar",
};

// WorkTrace AppearanceProvider — manages mode, accent color, density, and sidebar mode.
// Persists to localStorage. Applies via data attributes on <html> so CSS variables drive all components.
export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState(() => (typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEYS.mode) : null) || "dark");
  const [accent, setAccent] = useState(() => (typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEYS.accent) : null) || "blue");
  const [density, setDensity] = useState(() => (typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEYS.density) : null) || "default");
  const [sidebar, setSidebar] = useState(() => (typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEYS.sidebar) : null) || "expanded");

  useEffect(() => {
    const root = document.documentElement;

    // Mode: dark is default (no class), light adds .theme-light
    const effectiveMode =
      mode === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : mode;
    root.classList.remove("theme-light");
    if (effectiveMode === "light") root.classList.add("theme-light");
    root.setAttribute("data-mode", effectiveMode);
    localStorage.setItem(STORAGE_KEYS.mode, mode);

    // Accent: applied via [data-accent="..."] CSS variable overrides
    root.setAttribute("data-accent", accent);
    localStorage.setItem(STORAGE_KEYS.accent, accent);

    // Density: applied via [data-density="..."] to adjust base font-size
    root.setAttribute("data-density", density);
    localStorage.setItem(STORAGE_KEYS.density, density);

    // Sidebar mode
    root.setAttribute("data-sidebar", sidebar);
    localStorage.setItem(STORAGE_KEYS.sidebar, sidebar);
  }, [mode, accent, density, sidebar]);

  // Listen for system theme changes when mode is "system"
  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      const root = document.documentElement;
      root.classList.remove("theme-light");
      if (!mq.matches) root.classList.add("theme-light");
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [mode]);

  // Backward compatibility: existing code uses useTheme().theme / setTheme / toggleTheme
  const theme = mode;
  const setTheme = (t: string) => setMode(t === "light" || t === "dark" || t === "system" ? t : "dark");
  const toggleTheme = () => setMode((m) => (m === "dark" ? "light" : "dark"));

  return (
    <AppearanceContext.Provider
      value={{ mode, setMode, accent, setAccent, density, setDensity, sidebar, setSidebar, theme, setTheme, toggleTheme }}
    >
      {children}
    </AppearanceContext.Provider>
  );
}

// Backward compat alias
export const ThemeProvider = AppearanceProvider;

export function useTheme() {
  const ctx = useContext(AppearanceContext);
  if (!ctx) throw new Error("useTheme must be used within AppearanceProvider");
  return ctx;
}

export function useAppearance() {
  return useTheme();
}