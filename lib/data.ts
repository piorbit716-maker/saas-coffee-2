export type TableStatus = "empty" | "active" | "waiting" | "flag"

export type RestaurantTable = {
  id: number
  status: TableStatus
  guests: number
  server?: string
  total?: number
  openedAgo?: string
  items?: { name: string; qty: number }[]
}

export const TABLE_STATUS_LABEL: Record<TableStatus, string> = {
  empty: "Boş",
  active: "Dolu",
  waiting: "Bekliyor",
  flag: "İlgi Bekliyor",
}

export const tables: RestaurantTable[] = Array.from({ length: 24 }, (_, i) => {
  const id = i + 1
  const pattern: TableStatus[] = ["active", "empty", "waiting", "empty", "active", "flag"]
  const status = pattern[i % pattern.length]
  if (status === "empty") return { id, status, guests: 0 }
  return {
    id,
    status,
    guests: (i % 4) + 1,
    server: ["Ayşe", "Mert", "Deniz", "Elif"][i % 4],
    total: 180 + ((i * 73) % 640),
    openedAgo: `${(i % 5) * 12 + 8} dk`,
    items: [
      { name: "Adana Kebap", qty: (i % 3) + 1 },
      { name: "Ayran", qty: (i % 2) + 1 },
      { name: "Künefe", qty: 1 },
    ],
  }
})

export type Order = {
  id: string
  table: string
  items: string
  amount: number
  status: "preparing" | "ready" | "served" | "paid"
  ago: string
}

export const recentOrders: Order[] = [
  { id: "#1042", table: "Masa 4", items: "2× Adana, 1× Ayran, Künefe", amount: 420, status: "preparing", ago: "2 dk önce" },
  { id: "#1041", table: "Masa 11", items: "1× Karışık Izgara, 2× Şalgam", amount: 380, status: "ready", ago: "6 dk önce" },
  { id: "#1040", table: "Paket", items: "3× Lahmacun, 1× Cola", amount: 210, status: "served", ago: "12 dk önce" },
  { id: "#1039", table: "Masa 7", items: "1× İskender, Su", amount: 260, status: "paid", ago: "18 dk önce" },
  { id: "#1038", table: "Masa 2", items: "2× Pide, Ayran", amount: 190, status: "paid", ago: "24 dk önce" },
]

export const ORDER_STATUS: Record<Order["status"], { label: string; tone: "warning" | "info" | "success" | "muted" }> = {
  preparing: { label: "Hazırlanıyor", tone: "warning" },
  ready: { label: "Hazır", tone: "info" },
  served: { label: "Servis Edildi", tone: "success" },
  paid: { label: "Ödendi", tone: "muted" },
}

// Last 14 days revenue
const dayLabels = ["18 Haz", "19 Haz", "20 Haz", "21 Haz", "22 Haz", "23 Haz", "24 Haz", "25 Haz", "26 Haz", "27 Haz", "28 Haz", "29 Haz", "30 Haz", "01 Tem"]
export const revenue14 = dayLabels.map((d, i) => ({
  day: d,
  amount: [780, 920, 700, 1180, 1240, 980, 860, 1020, 1140, 1520, 1780, 1160, 940, 1080][i],
}))

export const revenueLine = dayLabels.map((d, i) => ({
  day: d,
  ciro: [780, 920, 700, 1180, 1240, 980, 860, 1020, 1140, 1520, 1780, 1160, 940, 1080][i],
  hedef: 1100,
}))

export type Product = {
  id: number
  name: string
  category: string
  price: number
  stock: "in" | "low" | "out"
  calories: number
  active: boolean
  image: string
}

export const categories = ["Kebaplar", "Pideler", "Çorbalar", "Tatlılar", "İçecekler", "Salatalar"]

export const products: Product[] = [
  { id: 1, name: "Adana Kebap", category: "Kebaplar", price: 240, stock: "in", calories: 720, active: true, image: "/adana-kebap-plate.png" },
  { id: 2, name: "İskender", category: "Kebaplar", price: 280, stock: "in", calories: 860, active: true, image: "/iskender-kebab-yogurt-tomato.png" },
  { id: 3, name: "Karışık Izgara", category: "Kebaplar", price: 360, stock: "low", calories: 980, active: true, image: "/mixed-grill-platter.png" },
  { id: 4, name: "Lahmacun", category: "Pideler", price: 70, stock: "in", calories: 300, active: true, image: "/lahmacun-turkish-flatbread.png" },
  { id: 5, name: "Kıymalı Pide", category: "Pideler", price: 150, stock: "in", calories: 540, active: false, image: "/turkish-pide-minced-meat.png" },
  { id: 6, name: "Mercimek Çorbası", category: "Çorbalar", price: 60, stock: "in", calories: 180, active: true, image: "/lentil-soup-bowl.png" },
  { id: 7, name: "Künefe", category: "Tatlılar", price: 120, stock: "in", calories: 620, active: true, image: "/kunefe-dessert-pistachio.png" },
  { id: 8, name: "Baklava", category: "Tatlılar", price: 140, stock: "out", calories: 510, active: false, image: "/baklava-pistachio.png" },
  { id: 9, name: "Ayran", category: "İçecekler", price: 25, stock: "in", calories: 90, active: true, image: "/ayran-yogurt-drink.png" },
  { id: 10, name: "Şalgam", category: "İçecekler", price: 30, stock: "low", calories: 40, active: true, image: "/salgam-turnip-juice.png" },
  { id: 11, name: "Çoban Salata", category: "Salatalar", price: 55, stock: "in", calories: 120, active: true, image: "/shepherd-salad-tomato-cucumber.png" },
  { id: 12, name: "Sütlaç", category: "Tatlılar", price: 80, stock: "in", calories: 340, active: true, image: "/turkish-rice-pudding-sutlac.png" },
]

export const STOCK_TONE: Record<Product["stock"], { label: string; color: string }> = {
  in: { label: "Stokta", color: "var(--success)" },
  low: { label: "Az", color: "var(--warning)" },
  out: { label: "Tükendi", color: "var(--danger)" },
}

export type Staff = {
  id: number
  name: string
  role: string
  active: boolean
  ordersToday: number
  rating: number
  color: string
}

export const staff: Staff[] = [
  { id: 1, name: "Ayşe Yıldız", role: "Garson", active: true, ordersToday: 34, rating: 4.8, color: "#16a34a" },
  { id: 2, name: "Mert Kaya", role: "Şef", active: true, ordersToday: 0, rating: 4.9, color: "#2563eb" },
  { id: 3, name: "Deniz Arslan", role: "Garson", active: true, ordersToday: 28, rating: 4.6, color: "#d97706" },
  { id: 4, name: "Elif Demir", role: "Kasiyer", active: false, ordersToday: 0, rating: 4.7, color: "#dc2626" },
  { id: 5, name: "Can Öztürk", role: "Komi", active: true, ordersToday: 19, rating: 4.4, color: "#7c3aed" },
  { id: 6, name: "Zeynep Şahin", role: "Garson", active: true, ordersToday: 41, rating: 4.9, color: "#0891b2" },
]

export const bestSellers = [
  { name: "Adana Kebap", value: 142 },
  { name: "İskender", value: 118 },
  { name: "Lahmacun", value: 96 },
  { name: "Künefe", value: 88 },
  { name: "Ayran", value: 76 },
]

export const categoryShare = [
  { name: "Kebaplar", value: 42 },
  { name: "Pideler", value: 21 },
  { name: "Tatlılar", value: 16 },
  { name: "İçecekler", value: 12 },
  { name: "Çorbalar", value: 9 },
]

export const hourlyTraffic = [
  { hour: "10", value: 8 },
  { hour: "11", value: 14 },
  { hour: "12", value: 46 },
  { hour: "13", value: 58 },
  { hour: "14", value: 34 },
  { hour: "15", value: 18 },
  { hour: "16", value: 22 },
  { hour: "17", value: 30 },
  { hour: "18", value: 44 },
  { hour: "19", value: 72 },
  { hour: "20", value: 88 },
  { hour: "21", value: 64 },
  { hour: "22", value: 32 },
]

// Weekly heatmap: rows = days, cols = hours (10:00 – 23:00)
export const heatmapDays = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]
export const heatmapHours = Array.from({ length: 14 }, (_, i) => 10 + i)
export const heatmap: number[][] = heatmapDays.map((_, d) =>
  heatmapHours.map((h) => {
    const lunch = Math.max(0, 100 - Math.abs(h - 13) * 22)
    const dinner = Math.max(0, 100 - Math.abs(h - 20) * 18)
    const weekend = d >= 4 ? 1.25 : 1
    return Math.round(Math.min(100, (lunch * 0.6 + dinner) * weekend * (0.7 + ((d * 7 + h) % 5) / 10)))
  }),
)

export const analyticsKpis = [
  { label: "Toplam Ciro", value: "₺284.500", trend: "+12,4%", up: true },
  { label: "Sipariş Sayısı", value: "1.284", trend: "+8,1%", up: true },
  { label: "Ort. Sepet", value: "₺221", trend: "-2,3%", up: false },
  { label: "İptal Oranı", value: "%2,1", trend: "-0,5%", up: true },
]

export const revenueByChannel = [
  { channel: "Salon", value: 168000 },
  { channel: "Paket", value: 74000 },
  { channel: "Online", value: 42500 },
]
