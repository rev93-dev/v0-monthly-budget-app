export interface Expense {
  id: string
  amount: number
  category: Category
  description: string
  date: string
  done?: boolean
}

export interface Income {
  id: string
  label: string
  amount: number
  month: string
}

export type Category =
  | "food"
  | "transport"
  | "bills"
  | "shopping"
  | "entertainment"
  | "health"
  | "education"
  | "subscriptions"
  | "other"

export interface BudgetState {
  incomes: Income[]
  expenses: Expense[]
}

export const CATEGORIES: { id: Category; label: string; icon: string }[] = [
  { id: "food", label: "Food", icon: "utensils" },
  { id: "transport", label: "Transport", icon: "car" },
  { id: "bills", label: "Bills", icon: "receipt" },
  { id: "shopping", label: "Shopping", icon: "shopping-bag" },
  { id: "entertainment", label: "Entertainment", icon: "gamepad-2" },
  { id: "health", label: "Health", icon: "heart-pulse" },
  { id: "education", label: "Education", icon: "graduation-cap" },
  { id: "subscriptions", label: "Subscriptions", icon: "repeat" },
  { id: "other", label: "Other", icon: "circle-ellipsis" },
]
