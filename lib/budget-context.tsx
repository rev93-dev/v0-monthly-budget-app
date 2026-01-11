"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Expense, Income, BudgetState } from "./types"

interface BudgetContextType {
  currentMonth: string
  setCurrentMonth: (month: string) => void
  currency: string
  setCurrency: (currency: string) => void
  incomes: Income[]
  filteredIncomes: Income[]
  totalIncome: number
  expenses: Expense[]
  filteredExpenses: Expense[]
  addIncome: (income: Omit<Income, "id">) => void
  deleteIncome: (id: string) => void
  addExpense: (expense: Omit<Expense, "id">) => void
  updateExpense: (id: string, expense: Partial<Omit<Expense, "id">>) => void
  toggleExpenseDone: (id: string) => void
  deleteExpense: (id: string) => void
  totalExpenses: number
  allowance: number
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined)

const getCurrentMonth = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
}

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth())
  const [currency, setCurrency] = useState("$")

  const [state, setState] = useState<BudgetState>({
    incomes: [
      { id: "1", label: "Salary", amount: 2500, month: "2026-01" },
      { id: "2", label: "Freelance", amount: 500, month: "2026-01" },
    ],
    expenses: [
      { id: "1", amount: 45, category: "food", description: "Groceries", date: "2026-01-10", done: false },
      { id: "2", amount: 30, category: "transport", description: "Gas", date: "2026-01-09", done: false },
      { id: "3", amount: 120, category: "bills", description: "Electricity", date: "2026-01-08", done: false },
      { id: "4", amount: 65, category: "shopping", description: "Clothes", date: "2026-01-07", done: false },
      { id: "5", amount: 15, category: "entertainment", description: "Netflix", date: "2026-01-06", done: false },
    ],
  })

  const filteredIncomes = state.incomes.filter((inc) => inc.month === currentMonth)
  const filteredExpenses = state.expenses.filter((exp) => exp.date.startsWith(currentMonth))

  const totalIncome = filteredIncomes.reduce((sum, inc) => sum + inc.amount, 0)
  const totalExpenses = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0)
  const allowance = Math.max(0, totalIncome - totalExpenses)

  const addIncome = (income: Omit<Income, "id">) => {
    const newIncome: Income = {
      ...income,
      id: Date.now().toString(),
    }
    setState((prev) => ({
      ...prev,
      incomes: [...prev.incomes, newIncome],
    }))
  }

  const deleteIncome = (id: string) => {
    setState((prev) => ({
      ...prev,
      incomes: prev.incomes.filter((inc) => inc.id !== id),
    }))
  }

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
      done: false,
    }
    setState((prev) => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses],
    }))
  }

  const updateExpense = (id: string, updates: Partial<Omit<Expense, "id">>) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.map((exp) => (exp.id === id ? { ...exp, ...updates } : exp)),
    }))
  }

  const toggleExpenseDone = (id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.map((exp) => (exp.id === id ? { ...exp, done: !exp.done } : exp)),
    }))
  }

  const deleteExpense = (id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((exp) => exp.id !== id),
    }))
  }

  return (
    <BudgetContext.Provider
      value={{
        currentMonth,
        setCurrentMonth,
        currency,
        setCurrency,
        incomes: state.incomes,
        filteredIncomes,
        totalIncome,
        expenses: state.expenses,
        filteredExpenses,
        addIncome,
        deleteIncome,
        addExpense,
        updateExpense,
        toggleExpenseDone,
        deleteExpense,
        totalExpenses,
        allowance,
      }}
    >
      {children}
    </BudgetContext.Provider>
  )
}

export function useBudget() {
  const context = useContext(BudgetContext)
  if (!context) {
    throw new Error("useBudget must be used within a BudgetProvider")
  }
  return context
}
