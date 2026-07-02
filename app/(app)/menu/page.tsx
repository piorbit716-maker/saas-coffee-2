"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { Plus, Search, LayoutGrid, Table as TableIcon, Pencil, UtensilsCrossed } from "lucide-react"
import { PageTitle, PrimaryButton, Badge, EmptyState, inputClass } from "@/components/ui/kit"
import { ProductCard } from "@/components/menu/product-card"
import { AddProductPanel } from "@/components/menu/add-product-panel"
import { products, categories, type Product } from "@/lib/data"
import { cn, formatTL } from "@/lib/utils"

const stockTone = { in: "success", low: "warning", out: "danger" } as const
const stockText = { in: "Stokta", low: "Az kaldı", out: "Tükendi" } as const

export default function MenuPage() {
  const [view, setView] = useState<"grid" | "list">("grid")
  const [cat, setCat] = useState<string>("Tümü")
  const [query, setQuery] = useState("")
  const [panelOpen, setPanelOpen] = useState(false)

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = cat === "Tümü" || p.category === cat
      const matchQuery = p.name.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr"))
      return matchCat && matchQuery
    })
  }, [cat, query])

  return (
    <div>
      <PageTitle
        title="Menü"
        subtitle={`${products.length} ürün · ${categories.length} kategori`}
        action={
          <PrimaryButton onClick={() => setPanelOpen(true)}>
            <Plus className="h-4 w-4" /> Yeni Ürün
          </PrimaryButton>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={cn(inputClass, "pl-9")}
            placeholder="Ürün ara..."
          />
        </div>
        <div className="inline-flex rounded-btn border p-0.5">
          <button
            onClick={() => setView("grid")}
            className={cn(
              "flex h-8 w-9 items-center justify-center rounded-[6px] transition-colors",
              view === "grid" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground",
            )}
            aria-label="Kart görünümü"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setView("list")}
            className={cn(
              "flex h-8 w-9 items-center justify-center rounded-[6px] transition-colors",
              view === "list" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground",
            )}
            aria-label="Liste görünümü"
          >
            <TableIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="scroll-thin mb-6 flex gap-2 overflow-x-auto pb-1">
        {["Tümü", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              cat === c ? "border-accent bg-accent text-accent-foreground" : "hover:bg-accent-soft",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={UtensilsCrossed}
          title="Ürün bulunamadı"
          description="Arama veya kategori filtresiyle eşleşen ürün yok. Filtreleri değiştirin ya da yeni ürün ekleyin."
          action={
            <PrimaryButton onClick={() => setPanelOpen(true)}>
              <Plus className="h-4 w-4" /> Yeni Ürün
            </PrimaryButton>
          }
        />
      ) : view === "grid" ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onEdit={() => setPanelOpen(true)} />
          ))}
        </div>
      ) : (
        <ProductTable rows={filtered} onEdit={() => setPanelOpen(true)} />
      )}

      <AddProductPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
    </div>
  )
}

function ProductTable({ rows, onEdit }: { rows: Product[]; onEdit: (p: Product) => void }) {
  return (
    <div className="overflow-hidden rounded-card border bg-card shadow-soft">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-3 font-semibold">Ürün</th>
            <th className="px-4 py-3 font-semibold">Kategori</th>
            <th className="px-4 py-3 font-semibold">Fiyat</th>
            <th className="hidden px-4 py-3 font-semibold sm:table-cell">Kalori</th>
            <th className="px-4 py-3 font-semibold">Stok</th>
            <th className="px-4 py-3 font-semibold">Durum</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id} className="border-b last:border-0 transition-colors hover:bg-accent-soft/50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image src={p.image || "/placeholder.svg"} alt={p.name} fill sizes="40px" className="object-cover" />
                  </div>
                  <span className="font-semibold">{p.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground">{p.category}</td>
              <td className="px-4 py-3 font-semibold">{formatTL(p.price)}</td>
              <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{p.calories} kcal</td>
              <td className="px-4 py-3">
                <Badge tone={stockTone[p.stock]}>{stockText[p.stock]}</Badge>
              </td>
              <td className="px-4 py-3">
                <Badge tone={p.active ? "success" : "muted"}>{p.active ? "Aktif" : "Pasif"}</Badge>
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => onEdit(p)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent-soft hover:text-foreground"
                  aria-label={`${p.name} düzenle`}
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
