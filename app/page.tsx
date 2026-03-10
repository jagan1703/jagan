"use client"

import { SummaryCards } from "@/components/summary-cards"
import { RecentTransactions } from "@/components/recent-transactions"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your financial activity
        </p>
      </div>
      <SummaryCards />
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentTransactions />
      </div>
    </div>
  )
}
