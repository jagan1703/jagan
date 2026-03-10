"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldLabel } from "@/components/ui/field"
import type { Category, TransactionType } from "@/lib/types"
import { X } from "lucide-react"

interface TransactionFiltersProps {
  filters: {
    dateFrom: string
    dateTo: string
    category: Category | "all"
    type: TransactionType | "all"
  }
  onFiltersChange: (filters: TransactionFiltersProps["filters"]) => void
}

const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All Categories" },
  { value: "salary", label: "Salary" },
  { value: "food", label: "Food" },
  { value: "transport", label: "Transport" },
  { value: "bills", label: "Bills" },
  { value: "shopping", label: "Shopping" },
  { value: "other", label: "Other" },
]

export function TransactionFilters({ filters, onFiltersChange }: TransactionFiltersProps) {
  const hasFilters =
    filters.dateFrom ||
    filters.dateTo ||
    filters.category !== "all" ||
    filters.type !== "all"

  const clearFilters = () => {
    onFiltersChange({
      dateFrom: "",
      dateTo: "",
      category: "all",
      type: "all",
    })
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-wrap items-end gap-4">
          <Field className="min-w-[150px] flex-1">
            <FieldLabel htmlFor="dateFrom">From Date</FieldLabel>
            <Input
              id="dateFrom"
              type="date"
              value={filters.dateFrom}
              onChange={(e) =>
                onFiltersChange({ ...filters, dateFrom: e.target.value })
              }
            />
          </Field>

          <Field className="min-w-[150px] flex-1">
            <FieldLabel htmlFor="dateTo">To Date</FieldLabel>
            <Input
              id="dateTo"
              type="date"
              value={filters.dateTo}
              onChange={(e) =>
                onFiltersChange({ ...filters, dateTo: e.target.value })
              }
            />
          </Field>

          <Field className="min-w-[150px] flex-1">
            <FieldLabel htmlFor="category">Category</FieldLabel>
            <Select
              value={filters.category}
              onValueChange={(val) =>
                onFiltersChange({ ...filters, category: val as Category | "all" })
              }
            >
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

          <Field className="min-w-[150px] flex-1">
            <FieldLabel htmlFor="type">Type</FieldLabel>
            <Select
              value={filters.type}
              onValueChange={(val) =>
                onFiltersChange({ ...filters, type: val as TransactionType | "all" })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </Field>

          {hasFilters && (
            <Button variant="ghost" onClick={clearFilters} className="shrink-0">
              <X className="mr-2 size-4" />
              Clear
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
