"use client"

import { MonthlyReport } from "@/components/monthly-report"
import { ProfitLossSummary } from "@/components/profit-loss-summary"

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Analyze your financial data with detailed reports
        </p>
      </div>
      <MonthlyReport />
      <ProfitLossSummary />
    </div>
  )
}
