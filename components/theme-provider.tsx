"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type ThemeKey = "alabaster" | "obsidian" | "gold"

export const THEMES: { key: ThemeKey; label: string; swatch: string }[] = [
  { key: "alabaster", label: "Alabaster", swatch: "#ffffff" },
  { key: "obsidian", label: "Obsidian", swatch: "#0f0f0f" },
  { key: "gold", label: "Gold", swatch: "#c9a45c" },
]

const STORAGE_KEY = "isveren-theme"

type ThemeContextValue = {
  theme: ThemeKey
  setTheme: (t: ThemeKey) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeKey>("alabaster")

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY)) as ThemeKey | null
    if (stored === "alabaster" || stored === "obsidian" || stored === "gold") {
      setThemeState(stored)
    }
  }, [])

  const setTheme = (t: ThemeKey) => {
    setThemeState(t)
    document.documentElement.setAttribute("data-theme", t)
    try {
      localStorage.setItem(STORAGE_KEY, t)
    } catch {}
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}
