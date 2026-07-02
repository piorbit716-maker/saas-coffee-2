"use client"

import { THEMES, useTheme } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

export function ThemeSwitcher({ collapsed }: { collapsed: boolean }) {
  const { theme, setTheme } = useTheme()

  return (
    <div className={cn("flex items-center gap-2", collapsed ? "flex-col" : "px-1")}>
      {!collapsed && (
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Tema</span>
      )}
      <div className={cn("flex gap-1.5", collapsed && "flex-col")}>
        {THEMES.map((t) => {
          const active = theme === t.key
          return (
            <button
              key={t.key}
              onClick={() => setTheme(t.key)}
              aria-label={`${t.label} temasını uygula`}
              aria-pressed={active}
              title={t.label}
              className={cn(
                "h-6 w-6 rounded-md border transition-all",
                active ? "ring-2 ring-accent ring-offset-1 ring-offset-sidebar" : "opacity-80 hover:opacity-100",
              )}
              style={{ backgroundColor: t.swatch }}
            />
          )
        })}
      </div>
    </div>
  )
}
