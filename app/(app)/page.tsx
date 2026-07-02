"use client"

import { CreditCard, Armchair, ClipboardList, Star } from "lucide-react"
import { PageTitle, KpiCard, Card, CardHeader } from "@/components/ui/kit"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { TablesGrid } from "@/components/dashboard/tables-grid"
import { RecentOrders } from "@/components/dashboard/recent-orders"

export default function OzetPage() {
  return (
    <div>
      <PageTitle title="Özet" subtitle="İşletmenizin bugünkü genel durumu" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={CreditCard}
          iconClass="bg-success-soft text-success"
          label="Günlük Ciro"
          value="₺2.840"
          trend="12%"
          trendUp
          period="geçen döneme göre"
        />
        <KpiCard
          icon={Armchair}
          iconClass="bg-info-soft text-info"
          label="Aktif Masalar"
          value="8/24"
          trend="4%"
          trendUp
          period="doluluk oranı"
        />
        <KpiCard
          icon={ClipboardList}
          iconClass="bg-warning-soft text-warning"
          label="Bekleyen Sipariş"
          value="3"
          trend="3%"
          trendUp={false}
          period="mutfakta"
        />
        <KpiCard
          icon={Star}
          iconClass="bg-accent-soft text-foreground"
          label="Müşteri Memnuniyeti"
          value="4.7"
          trend="2%"
          trendUp
          period="son 30 gün"
        />
      </div>

      <Card className="mt-6">
        <CardHeader title="Ciro — Son 14 Gün" />
        <div className="mt-4">
          <RevenueChart />
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TablesGrid />
        <RecentOrders />
      </div>
    </div>
  )
}
