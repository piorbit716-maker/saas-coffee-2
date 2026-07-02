"use client"

import { useState, type ReactNode } from "react"
import { Sidebar } from "@/components/shell/sidebar"
import { Header } from "@/components/shell/header"
import { cn } from "@/lib/utils"

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className={cn("flex min-h-screen flex-col transition-[padding] duration-300", collapsed ? "pl-[60px]" : "pl-[240px]")}>
        <Header />
        <main className="flex-1 px-6 py-6">{children}</main>
      </div>
    </div>
  )
}
