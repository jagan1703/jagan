"use client"

import { useState } from "react"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TransactionsTable } from "@/components/transactions-table"
import { TransactionFilters } from "@/components/transaction-filters"
import type { Category, TransactionType } from "@/lib/types"

export default function TransactionsPage() {
  const [filters, setFilters] = useState({
    dateFrom: "",
    dateTo: "",
    category: "all" as Category | "all",
    type: "all" as TransactionType | "all",
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
          <p className="text-muted-foreground">
            View and manage all your transactions
          </p>
        </div>
        <Button asChild>
          <Link href="/add">
            <PlusCircle className="mr-2 size-4" />
            Add Transaction
          </Link>
        </Button>
      </div>
      <TransactionFilters filters={filters} onFiltersChange={setFilters} />
      <TransactionsTable filters={filters} />
    </div>
  )
}
