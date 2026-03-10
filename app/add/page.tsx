"use client"

import { TransactionForm } from "@/components/transaction-form"

export default function AddTransactionPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Add Transaction</h1>
        <p className="text-muted-foreground">
          Record a new income or expense transaction
        </p>
      </div>
      <TransactionForm />
    </div>
  )
}
