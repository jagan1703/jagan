"use client"

import { useMemo } from "react"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useTransactions } from "@/lib/transaction-context"
import type { Category } from "@/lib/types"

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

const categoryLabels: Record<Category, string> = {
  salary: "Salary",
  food: "Food",
  transport: "Transport",
  bills: "Bills",
  shopping: "Shopping",
  other: "Other",
}

export function ProfitLossSummary() {
  const { transactions, totalIncome, totalExpenses, profitLoss } = useTransactions()

  const monthlyStats = useMemo(() => {
    const grouped: Record<string, { income: number; expense: number }> = {}

    transactions.forEach((t) => {
      const date = new Date(t.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      
      if (!grouped[monthKey]) {
        grouped[monthKey] = { income: 0, expense: 0 }
      }

      if (t.type === "income") {
        grouped[monthKey].income += t.amount
      } else {
        grouped[monthKey].expense += t.amount
      }
    })

    return Object.entries(grouped)
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([month, data]) => {
        const [year, monthNum] = month.split("-")
        const monthName = new Date(parseInt(year), parseInt(monthNum) - 1).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })
        return {
          month: monthName,
          income: data.income,
          expense: data.expense,
          profit: data.income - data.expense,
        }
      })
  }, [transactions])

  const categoryBreakdown = useMemo(() => {
    const grouped: Record<Category, number> = {
      salary: 0,
      food: 0,
      transport: 0,
      bills: 0,
      shopping: 0,
      other: 0,
    }

    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        grouped[t.category] += t.amount
      })

    return Object.entries(grouped)
      .filter(([, amount]) => amount > 0)
      .sort(([, a], [, b]) => b - a)
      .map(([category, amount]) => ({
        category: categoryLabels[category as Category],
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      }))
  }, [transactions, totalExpenses])

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Profit/Loss Summary</CardTitle>
          <CardDescription>Overview of your financial performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
              <div>
                <p className="text-sm text-muted-foreground">Net Profit/Loss</p>
                <p className={`text-2xl font-bold ${profitLoss >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                  {formatCurrency(profitLoss)}
                </p>
              </div>
              <div className={`rounded-full p-3 ${profitLoss >= 0 ? "bg-emerald-100" : "bg-rose-100"}`}>
                {profitLoss > 0 ? (
                  <TrendingUp className="size-6 text-emerald-600" />
                ) : profitLoss < 0 ? (
                  <TrendingDown className="size-6 text-rose-600" />
                ) : (
                  <Minus className="size-6 text-muted-foreground" />
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">Total Income</p>
                <p className="text-xl font-semibold text-emerald-600">
                  {formatCurrency(totalIncome)}
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">Total Expenses</p>
                <p className="text-xl font-semibold text-rose-600">
                  {formatCurrency(totalExpenses)}
                </p>
              </div>
            </div>

            {monthlyStats.length > 0 && (
              <div>
                <h4 className="mb-3 font-medium">Monthly Breakdown</h4>
                <div className="flex flex-col gap-2">
                  {monthlyStats.slice(0, 6).map((stat) => (
                    <div
                      key={stat.month}
                      className="flex items-center justify-between rounded-md border px-3 py-2"
                    >
                      <span className="text-sm">{stat.month}</span>
                      <span
                        className={`text-sm font-medium ${
                          stat.profit >= 0 ? "text-emerald-600" : "text-rose-600"
                        }`}
                      >
                        {stat.profit >= 0 ? "+" : ""}
                        {formatCurrency(stat.profit)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Expense Breakdown</CardTitle>
          <CardDescription>Spending by category</CardDescription>
        </CardHeader>
        <CardContent>
          {categoryBreakdown.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No expense data available.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {categoryBreakdown.map((item) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{item.category}</span>
                    <span className="text-sm text-muted-foreground">
                      {formatCurrency(item.amount)} ({item.percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-rose-500 transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
