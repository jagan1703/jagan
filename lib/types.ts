export type TransactionType = "income" | "expense"

export type Category = "salary" | "food" | "transport" | "bills" | "shopping" | "other"

export interface Transaction {
  id: string
  date: string
  type: TransactionType
  category: Category
  amount: number
  notes: string
}

export interface TransactionFilters {
  dateFrom: string
  dateTo: string
  category: Category | "all"
  type: TransactionType | "all"
}
