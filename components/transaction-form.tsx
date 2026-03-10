"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field"
import { useTransactions } from "@/lib/transaction-context"
import type { Transaction, TransactionType, Category } from "@/lib/types"

interface TransactionFormProps {
  editTransaction?: Transaction
  onComplete?: () => void
}

const categories: { value: Category; label: string }[] = [
  { value: "salary", label: "Salary" },
  { value: "food", label: "Food" },
  { value: "transport", label: "Transport" },
  { value: "bills", label: "Bills" },
  { value: "shopping", label: "Shopping" },
  { value: "other", label: "Other" },
]

export function TransactionForm({ editTransaction, onComplete }: TransactionFormProps) {
  const router = useRouter()
  const { addTransaction, updateTransaction } = useTransactions()
  
  const [date, setDate] = useState(editTransaction?.date || new Date().toISOString().split("T")[0])
  const [type, setType] = useState<TransactionType>(editTransaction?.type || "expense")
  const [category, setCategory] = useState<Category>(editTransaction?.category || "other")
  const [amount, setAmount] = useState(editTransaction?.amount.toString() || "")
  const [notes, setNotes] = useState(editTransaction?.notes || "")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newErrors: Record<string, string> = {}
    
    if (!date) newErrors.date = "Date is required"
    if (!amount || parseFloat(amount) <= 0) newErrors.amount = "Please enter a valid amount"
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const transactionData = {
      date,
      type,
      category,
      amount: parseFloat(amount),
      notes,
    }

    if (editTransaction) {
      updateTransaction(editTransaction.id, transactionData)
    } else {
      addTransaction(transactionData)
    }

    if (onComplete) {
      onComplete()
    } else {
      router.push("/transactions")
    }
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>
          {editTransaction ? "Edit Transaction" : "Add New Transaction"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="date">Date</FieldLabel>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value)
                  setErrors((prev) => ({ ...prev, date: "" }))
                }}
              />
              {errors.date && <FieldError>{errors.date}</FieldError>}
            </Field>

            <Field>
              <FieldLabel htmlFor="type">Transaction Type</FieldLabel>
              <Select value={type} onValueChange={(val) => setType(val as TransactionType)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="category">Category</FieldLabel>
              <Select value={category} onValueChange={(val) => setCategory(val as Category)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="amount">Amount</FieldLabel>
              <Input
                id="amount"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setErrors((prev) => ({ ...prev, amount: "" }))
                }}
              />
              {errors.amount && <FieldError>{errors.amount}</FieldError>}
            </Field>

            <Field>
              <FieldLabel htmlFor="notes">Notes (Optional)</FieldLabel>
              <Textarea
                id="notes"
                placeholder="Add any additional details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </Field>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                {editTransaction ? "Update Transaction" : "Add Transaction"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  if (onComplete) {
                    onComplete()
                  } else {
                    router.back()
                  }
                }}
              >
                Cancel
              </Button>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
