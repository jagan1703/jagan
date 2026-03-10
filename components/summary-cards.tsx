"use client"

import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/lib/transaction-context"

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

export function SummaryCards() {
  const { totalIncome, totalExpenses, balance, profitLoss } = useTransactions()

  const cards = [
    {
      title: "Total Income",
      value: formatCurrency(totalIncome),
      icon: TrendingUp,
      className: "text-emerald-600",
      bgClassName: "bg-emerald-50",
    },
    {
      title: "Total Expenses",
      value: formatCurrency(totalExpenses),
      icon: TrendingDown,
      className: "text-rose-600",
      bgClassName: "bg-rose-50",
    },
    {
      title: "Net Profit/Loss",
      value: formatCurrency(profitLoss),
      icon: DollarSign,
      className: profitLoss >= 0 ? "text-emerald-600" : "text-rose-600",
      bgClassName: profitLoss >= 0 ? "bg-emerald-50" : "bg-rose-50",
    },
    {
      title: "Current Balance",
      value: formatCurrency(balance),
      icon: Wallet,
      className: balance >= 0 ? "text-blue-600" : "text-rose-600",
      bgClassName: balance >= 0 ? "bg-blue-50" : "bg-rose-50",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={`rounded-full p-2 ${card.bgClassName}`}>
              <card.icon className={`size-4 ${card.className}`} />
            </div>
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${card.className}`}>
              {card.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
