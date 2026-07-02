"use client"

import { heatmap, heatmapDays, heatmapHours } from "@/lib/data"
import { cn } from "@/lib/utils"

function cellClass(v: number) {
  if (v >= 80) return "bg-accent text-accent-foreground"
  if (v >= 60) return "bg-accent/70 text-accent-foreground"
  if (v >= 40) return "bg-accent/45"
  if (v >= 20) return "bg-accent/25"
  if (v > 0) return "bg-accent/12"
  return "bg-muted"
}

export function TrafficHeatmap() {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[560px]">
        <div className="mb-1 flex gap-1 pl-9">
          {heatmapHours.map((h) => (
            <div key={h} className="flex-1 text-center text-[10px] font-medium text-muted-foreground">
              {h}
            </div>
          ))}
        </div>
        {heatmap.map((row, d) => (
          <div key={d} className="mb-1 flex items-center gap-1">
            <div className="w-8 shrink-0 text-xs font-semibold text-muted-foreground">{heatmapDays[d]}</div>
            {row.map((v, h) => (
              <div
                key={h}
                title={`${heatmapDays[d]} ${heatmapHours[h]}:00 — yoğunluk ${v}`}
                className={cn(
                  "flex aspect-square flex-1 items-center justify-center rounded-[4px] text-[9px] font-semibold transition-transform hover:scale-110",
                  cellClass(v),
                )}
              >
                {v >= 60 ? v : ""}
              </div>
            ))}
          </div>
        ))}
        <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground">
          <span>Az</span>
          <span className="h-3 w-3 rounded-[3px] bg-accent/12" />
          <span className="h-3 w-3 rounded-[3px] bg-accent/25" />
          <span className="h-3 w-3 rounded-[3px] bg-accent/45" />
          <span className="h-3 w-3 rounded-[3px] bg-accent/70" />
          <span className="h-3 w-3 rounded-[3px] bg-accent" />
          <span>Çok</span>
        </div>
      </div>
    </div>
  )
}
