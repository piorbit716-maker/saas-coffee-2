"use client"

import Image from "next/image"
import { Pencil, MoreHorizontal } from "lucide-react"
import { cn, formatTL } from "@/lib/utils"
import { Badge } from "@/components/ui/kit"
import type { Product } from "@/lib/data"

const stockLabels: Record<Product["stock"], { label: string; tone: "success" | "warning" | "danger" }> = {
  in: { label: "Stokta", tone: "success" },
  low: { label: "Az kaldı", tone: "warning" },
  out: { label: "Tükendi", tone: "danger" },
}

export function ProductCard({ product, onEdit }: { product: Product; onEdit: (p: Product) => void }) {
  const stock = stockLabels[product.stock]
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className={cn(
            "object-cover transition-transform duration-300 group-hover:scale-105",
            !product.active && "grayscale",
          )}
        />
        <div className="absolute left-2 top-2 flex gap-1.5">
          <Badge tone={stock.tone}>{stock.label}</Badge>
          {!product.active && <Badge tone="muted">Pasif</Badge>}
        </div>
        <button
          type="button"
          onClick={() => onEdit(product)}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-background/90 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity group-hover:opacity-100 hover:bg-background"
          aria-label={`${product.name} düzenle`}
        >
          <Pencil className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-tight text-foreground text-pretty">{product.name}</h3>
          <button type="button" className="text-muted-foreground hover:text-foreground" aria-label="Daha fazla">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground">{product.category}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-base font-bold text-foreground">{formatTL(product.price)}</span>
          <span className="text-xs text-muted-foreground">{product.calories} kcal</span>
        </div>
      </div>
    </div>
  )
}
