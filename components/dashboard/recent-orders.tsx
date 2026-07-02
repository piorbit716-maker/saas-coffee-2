import { ArrowRight } from "lucide-react"
import { Card, CardHeader, Badge } from "@/components/ui/kit"
import { recentOrders, ORDER_STATUS } from "@/lib/data"

export function RecentOrders() {
  return (
    <Card className="flex flex-col">
      <CardHeader title="Son Siparişler" />
      <ul className="flex-1 divide-y px-5">
        {recentOrders.map((o) => {
          const status = ORDER_STATUS[o.status]
          return (
            <li key={o.id} className="flex items-center justify-between gap-3 py-3.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{o.id}</span>
                  <span className="text-xs text-muted-foreground">{o.table}</span>
                </div>
                <p className="mt-0.5 truncate text-sm text-muted-foreground">{o.items}</p>
              </div>
              <div className="flex flex-col items-end gap-1 whitespace-nowrap">
                <span className="text-sm font-bold">₺{o.amount}</span>
                <div className="flex items-center gap-2">
                  <Badge tone={status.tone}>{status.label}</Badge>
                  <span className="text-xs text-muted-foreground">{o.ago}</span>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <div className="px-5 pb-5 pt-2">
        <button className="flex items-center gap-1 text-sm font-semibold text-accent transition-opacity hover:opacity-80">
          Hepsini Gör <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </Card>
  )
}
