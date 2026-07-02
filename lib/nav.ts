import {
  LayoutGrid,
  TrendingUp,
  CalendarDays,
  MessageSquareText,
  Phone,
  Utensils,
  Package,
  Tag,
  Star,
  Zap,
  User,
  Shield,
  MapPin,
  Building2,
  Truck,
  Plug,
  Printer,
  Palette,
  type LucideIcon,
} from "lucide-react"

export type NavItem = {
  label: string
  href: string
  icon: LucideIcon
}

export type NavGroup = {
  label: string
  items: NavItem[]
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "İşletme",
    items: [
      { label: "Özet", href: "/", icon: LayoutGrid },
      { label: "Analiz", href: "/analiz", icon: TrendingUp },
      { label: "Rezervasyon", href: "/rezervasyon", icon: CalendarDays },
      { label: "Geri Bildirim", href: "/geri-bildirim", icon: MessageSquareText },
      { label: "Telefon Siparişi", href: "/telefon-siparisi", icon: Phone },
    ],
  },
  {
    label: "Menü & Ürün",
    items: [
      { label: "Menü", href: "/menu", icon: Utensils },
      { label: "Stok", href: "/stok", icon: Package },
      { label: "Kampanyalar", href: "/kampanyalar", icon: Tag },
      { label: "Ödül Sistemi", href: "/odul-sistemi", icon: Star },
      { label: "Dinamik Fiyat", href: "/dinamik-fiyat", icon: Zap },
    ],
  },
  {
    label: "Personel",
    items: [
      { label: "Personel", href: "/personel", icon: User },
      { label: "Roller", href: "/roller", icon: Shield },
      { label: "Birim Atamaları", href: "/birim-atamalari", icon: MapPin },
      { label: "Bölümler", href: "/bolumler", icon: Building2 },
    ],
  },
  {
    label: "Entegrasyonlar",
    items: [
      { label: "Kurye", href: "/kurye", icon: Truck },
      { label: "Platformlar", href: "/platformlar", icon: Plug },
      { label: "POS & e-Fatura", href: "/pos-efatura", icon: Printer },
    ],
  },
  {
    label: "Ayarlar",
    items: [{ label: "Görünüm & Tema", href: "/tema", icon: Palette }],
  },
]

export const ALL_NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items)
