"use client"

import { useState } from "react"
import { Card, CardHeader, SlideOver, Badge } from "@/components/ui/kit"
import { tables, TABLE_STATUS_LABEL, type RestaurantTable, type TableStatus } from "@/lib/data"
import { cn } from "@/lib/utils"

const filters: { key: "all" | TableStatus; label: string }[] = [
  { key: "active", label: "Dolu" },
  { key: "waiting", label: "Bekliyor" },
  { key: "flag", label: "İlgi Bekliyor" },
]

const statusStyles: Record<TableStatus, string> = {
  empty: "border-border bg-muted text-muted-foreground",
  active: "border-success/40 bg-success-soft text-success shadow-[0_0_0_1px_var(--success)]",
  waiting: "border-warning/40 bg-warning-soft text-warning",
  flag: "border-danger/40 bg-danger-soft text-danger",
}

export function TablesGrid() {
  const [active, setActive] = useState<"all" | TableStatus>("all")
  const [selected, setSelected] = useState<RestaurantTable | null>(null)

  const shown = tables

  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Aktif Masalar"
        action={
          <div className="flex items-center gap-3 text-xs">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive((cur) => (cur === f.key ? "all" : f.key))}
                className={cn(
                  "font-medium transition-colors",
                  active === f.key ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid grid-cols-4 gap-2.5 p-5 sm:grid-cols-6">
        {shown.map((t) => {
          const dimmed = active !== "all" && t.status !== active
          return (
            <button
              key={t.id}
              onClick={() => t.status !== "empty" && setSelected(t)}
              disabled={t.status === "empty"}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center rounded-xl border text-sm font-bold transition-all",
                statusStyles[t.status],
                t.status !== "empty" && "hover:scale-[1.04] cursor-pointer",
                dimmed && "opacity-30",
              )}
            >
              {t.status === "flag" && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger animate-flag-pulse" />
              )}
              {t.id}
              {t.status !== "empty" && <span className="text-[10px] font-medium opacity-80">{t.guests} kişi</span>}
            </button>
          )
        })}
      </div>

      <SlideOver
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `Masa ${selected.id}` : ""}
        subtitle={selected ? TABLE_STATUS_LABEL[selected.status] : ""}
      >
        {selected && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Kişi" value={`${selected.guests}`} />
              <Stat label="Garson" value={selected.server ?? "-"} />
              <Stat label="Açılış" value={selected.openedAgo ?? "-"} />
              <Stat label="Tutar" value={`₺${selected.total?.toLocaleString("tr-TR") ?? 0}`} />
            </div>
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Sipariş</p>
              <div className="divide-y rounded-card border">
                {selected.items?.map((it, i) => (
                  <div key={i} className="flex items-center justify-between px-3 py-2.5 text-sm">
                    <span>{it.name}</span>
                    <span className="font-semibold text-muted-foreground">×{it.qty}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-card bg-accent-soft px-4 py-3">
              <span className="text-sm font-semibold">Durum</span>
              <Badge tone={selected.status === "flag" ? "danger" : selected.status === "waiting" ? "warning" : "success"}>
                {TABLE_STATUS_LABEL[selected.status]}
              </Badge>
            </div>
          </div>
        )}
      </SlideOver>
    </Card>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-card border p-3">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-bold">{value}</p>
    </div>
  )
}
