"use client"

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"
import { revenueLine, hourlyTraffic, categoryShare, bestSellers } from "@/lib/data"

const axis = { fontSize: 11, fill: "var(--muted-foreground)" }

function TooltipBox({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border bg-card px-3 py-2 text-xs shadow-medium">
      <p className="mb-1 font-semibold">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} className="text-muted-foreground">
          {p.name}: <span className="font-semibold text-foreground">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

export function RevenueArea() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={revenueLine} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.28} />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="day" tick={axis} tickLine={false} axisLine={false} interval={1} />
        <YAxis tick={axis} tickLine={false} axisLine={false} width={48} />
        <Tooltip content={<TooltipBox />} />
        <Area type="monotone" dataKey="ciro" stroke="var(--accent)" strokeWidth={2.5} fill="url(#rev)" />
        <Area type="monotone" dataKey="hedef" stroke="var(--muted-foreground)" strokeDasharray="4 4" strokeWidth={1.5} fill="none" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function HourlyBars() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={hourlyTraffic} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="hour" tick={axis} tickLine={false} axisLine={false} />
        <YAxis tick={axis} tickLine={false} axisLine={false} width={40} />
        <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--accent-soft)" }} />
        <Bar dataKey="value" name="Sipariş" fill="var(--accent)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

const pieColors = ["var(--accent)", "var(--info)", "var(--warning)", "var(--success)", "var(--danger)"]

export function CategoryPie() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={categoryShare}
          dataKey="value"
          nameKey="name"
          innerRadius={54}
          outerRadius={88}
          paddingAngle={2}
          stroke="var(--card)"
          strokeWidth={2}
        >
          {categoryShare.map((_, i) => (
            <Cell key={i} fill={pieColors[i % pieColors.length]} />
          ))}
        </Pie>
        <Tooltip content={<TooltipBox />} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function BestSellerBars() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={bestSellers} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
        <XAxis type="number" tick={axis} tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey="name" tick={axis} tickLine={false} axisLine={false} width={92} />
        <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--accent-soft)" }} />
        <Bar dataKey="value" name="Adet" fill="var(--accent)" radius={[0, 4, 4, 0]} barSize={18} />
      </BarChart>
    </ResponsiveContainer>
  )
}
