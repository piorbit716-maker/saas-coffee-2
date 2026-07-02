"use client"

import { useState } from "react"
import { Upload, X, Plus, Check } from "lucide-react"
import { SlideOver, Field, inputClass, PrimaryButton, GhostButton } from "@/components/ui/kit"
import { categories } from "@/lib/data"
import { cn } from "@/lib/utils"

export function AddProductPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [calorieMode, setCalorieMode] = useState<"manual" | "component">("manual")
  const [sides, setSides] = useState<string[]>(["Ayran", "Cacık"])
  const [sideInput, setSideInput] = useState("")
  const [saved, setSaved] = useState(false)

  const addSide = () => {
    const v = sideInput.trim()
    if (v && !sides.includes(v)) setSides((s) => [...s, v])
    setSideInput("")
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      onClose()
    }, 900)
  }

  return (
    <SlideOver
      open={open}
      onClose={onClose}
      title="Yeni Ürün Ekle"
      subtitle="Menüye yeni bir ürün tanımlayın"
      width="max-w-lg"
      footer={
        <div className="flex items-center justify-end gap-2">
          <GhostButton onClick={onClose}>İptal</GhostButton>
          <PrimaryButton onClick={handleSave} disabled={saved}>
            {saved ? (
              <>
                <Check className="animate-check-pop h-4 w-4" /> Kaydedildi
              </>
            ) : (
              "Ürünü Kaydet"
            )}
          </PrimaryButton>
        </div>
      }
    >
      <div className="space-y-7">
        <Section title="Temel Bilgiler">
          <Field label="Ürün Adı">
            <input className={inputClass} placeholder="Örn. Adana Kebap" />
          </Field>
          <Field label="Açıklama">
            <textarea className={cn(inputClass, "h-20 py-2")} placeholder="Kısa açıklama" />
          </Field>
          <Field label="Kategori">
            <select className={inputClass}>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
        </Section>

        <Section title="Fiyat & Stok">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Fiyat (₺)">
              <input type="number" className={inputClass} placeholder="0" />
            </Field>
            <Field label="Stok Durumu">
              <select className={inputClass}>
                <option>Stokta</option>
                <option>Az</option>
                <option>Tükendi</option>
              </select>
            </Field>
          </div>
        </Section>

        <Section title="Beslenme (Kalori)">
          <div className="mb-3 inline-flex rounded-btn border p-0.5">
            {(["manual", "component"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setCalorieMode(m)}
                className={cn(
                  "rounded-[6px] px-3 py-1.5 text-sm font-medium transition-colors",
                  calorieMode === m ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {m === "manual" ? "Manuel" : "Bileşen bazlı"}
              </button>
            ))}
          </div>
          {calorieMode === "manual" ? (
            <Field label="Toplam Kalori (kcal)">
              <input type="number" className={inputClass} placeholder="0" />
            </Field>
          ) : (
            <p className="rounded-btn bg-accent-soft px-3 py-2.5 text-sm text-muted-foreground">
              Bileşenleri ekledikçe kalori otomatik hesaplanır.
            </p>
          )}
        </Section>

        <Section title="Görseller">
          <div className="flex cursor-pointer flex-col items-center justify-center rounded-card border border-dashed py-8 text-center transition-colors hover:bg-accent-soft">
            <Upload className="mb-2 h-6 w-6 text-muted-foreground" />
            <p className="text-sm font-medium">Görsel sürükleyin veya seçin</p>
            <p className="text-xs text-muted-foreground">PNG, JPG — en fazla 5MB</p>
          </div>
        </Section>

        <Section title="Yan Öğeler">
          <div className="mb-3 flex flex-wrap gap-2">
            {sides.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium"
              >
                {s}
                <button onClick={() => setSides((cur) => cur.filter((x) => x !== s))} aria-label={`${s} kaldır`}>
                  <X className="h-3.5 w-3.5 text-muted-foreground hover:text-danger" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={sideInput}
              onChange={(e) => setSideInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  e.preventDefault()
                  addSide()
                }
              }}
              className={inputClass}
              placeholder="Yan öğe ekle"
            />
            <GhostButton onClick={addSide} className="shrink-0 px-3">
              <Plus className="h-4 w-4" />
            </GhostButton>
          </div>
        </Section>
      </div>
    </SlideOver>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  )
}
