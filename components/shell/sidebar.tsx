"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { PanelLeftClose, PanelLeftOpen, LogOut, Utensils } from "lucide-react"
import { NAV_GROUPS } from "@/lib/nav"
import { cn } from "@/lib/utils"
import { ThemeSwitcher } from "@/components/shell/theme-switcher"

export function Sidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean
  onToggle: () => void
}) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 flex flex-col border-r bg-sidebar transition-[width] duration-300 ease-in-out",
        collapsed ? "w-[60px]" : "w-[240px]",
      )}
    >
      {/* Top: logo + collapse */}
      <div className="flex h-16 items-center gap-3 px-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent text-accent-foreground">
          <Utensils className="h-5 w-5" />
        </div>
        {!collapsed && (
          <div className="min-w-0 flex-1 animate-fade-in">
            <p className="truncate text-sm font-bold leading-tight">İşveren Paneli</p>
            <p className="truncate text-xs text-muted-foreground">Lezzet Durağı</p>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={onToggle}
            aria-label="Kenar çubuğunu daralt"
            className="flex h-8 w-8 items-center justify-center rounded-btn text-muted-foreground transition-colors hover:bg-accent-soft hover:text-foreground"
          >
            <PanelLeftClose className="h-[18px] w-[18px]" />
          </button>
        )}
      </div>

      {collapsed && (
        <div className="flex justify-center pb-2">
          <button
            onClick={onToggle}
            aria-label="Kenar çubuğunu genişlet"
            className="flex h-8 w-8 items-center justify-center rounded-btn text-muted-foreground transition-colors hover:bg-accent-soft hover:text-foreground"
          >
            <PanelLeftOpen className="h-[18px] w-[18px]" />
          </button>
        </div>
      )}

      {/* Nav */}
      <nav className="scroll-thin flex-1 overflow-y-auto px-2 pb-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-4">
            {!collapsed && (
              <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {group.label}
              </p>
            )}
            {collapsed && <div className="mx-auto my-3 h-px w-6 bg-border" />}
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
                const Icon = item.icon
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "group relative flex h-10 items-center rounded-btn transition-colors duration-150",
                        collapsed ? "justify-center" : "gap-3 px-3",
                        active
                          ? "bg-sidebar-active font-semibold text-foreground"
                          : "text-muted-foreground hover:bg-accent-soft hover:text-foreground",
                      )}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r bg-accent" />
                      )}
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      {!collapsed && <span className="truncate text-[13px]">{item.label}</span>}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t px-2 py-3">
        <ThemeSwitcher collapsed={collapsed} />
        <div className={cn("mt-3 flex items-center gap-3", collapsed ? "flex-col" : "px-1")}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
            MA
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1 animate-fade-in">
              <p className="truncate text-[13px] font-semibold leading-tight">Mehmet Aydın</p>
              <p className="truncate text-xs text-muted-foreground">Yönetici</p>
            </div>
          )}
          <button
            aria-label="Çıkış yap"
            className="flex h-8 w-8 items-center justify-center rounded-btn text-muted-foreground transition-colors hover:bg-danger-soft hover:text-danger"
          >
            <LogOut className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </aside>
  )
}
