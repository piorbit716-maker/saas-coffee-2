"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Bell, ChevronRight, Search, ChevronDown } from "lucide-react"
import { ALL_NAV_ITEMS } from "@/lib/nav"

function useNow() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

export function Header() {
  const pathname = usePathname()
  const now = useNow()

  const current = ALL_NAV_ITEMS.find((i) => (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href)))
  const pageTitle = current?.label ?? "Özet"

  const timeStr = now
    ? now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "--:--:--"
  const dateStr = now
    ? now.toLocaleDateString("tr-TR", { day: "2-digit", month: "long", weekday: "long" })
    : ""

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b bg-background/80 px-6 backdrop-blur">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
        <span className="text-muted-foreground">Admin</span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
        <span className="font-semibold">{pageTitle}</span>
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Ara..."
            className="h-9 w-56 rounded-btn border bg-card pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring"
          />
        </div>

        <div className="hidden text-right sm:block">
          <p className="font-mono text-sm font-semibold tabular-nums leading-tight">{timeStr}</p>
          <p className="text-xs capitalize text-muted-foreground">{dateStr}</p>
        </div>

        <button
          aria-label="Bildirimler"
          className="relative flex h-9 w-9 items-center justify-center rounded-btn border bg-card text-muted-foreground transition-colors hover:text-foreground"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
            3
          </span>
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 rounded-btn border bg-card py-1 pl-1 pr-2 transition-colors hover:bg-accent-soft"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground">
              MA
            </span>
            <span className="text-sm font-medium">Mehmet</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="animate-fade-in absolute right-0 top-full z-20 mt-2 w-48 overflow-hidden rounded-card border bg-card shadow-medium">
                {["Profil", "Ayarlar", "Yardım"].map((item) => (
                  <button
                    key={item}
                    className="block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-accent-soft"
                  >
                    {item}
                  </button>
                ))}
                <div className="border-t">
                  <button className="block w-full px-4 py-2.5 text-left text-sm text-danger transition-colors hover:bg-danger-soft">
                    Çıkış Yap
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
