"use client"

import { useRouter } from "next/navigation"
import { useBudget } from "@/lib/budget-context"

export function StatsBar() {
  const { totalIncome, totalExpenses, allowance, currency } = useBudget()
  const router = useRouter()

  return (
    <div className="flex items-center justify-between bg-card border-b border-border px-4 py-3">
      <button
        onClick={() => router.push("/income")}
        className="flex flex-col items-center hover:opacity-70 transition-opacity"
      >
        <span className="text-xs text-muted-foreground">Income</span>
        <span className="text-sm font-semibold text-emerald-500">
          {currency}
          {totalIncome.toLocaleString()}
        </span>
      </button>
      <div className="h-8 w-px bg-border" />
      <button
        onClick={() => router.push("/add")}
        className="flex flex-col items-center hover:opacity-70 transition-opacity"
      >
        <span className="text-xs text-muted-foreground">Spent</span>
        <span className="text-sm font-semibold text-rose-500">
          {currency}
          {totalExpenses.toLocaleString()}
        </span>
      </button>
      <div className="h-8 w-px bg-border" />
      <div className="flex flex-col items-center">
        <span className="text-xs text-muted-foreground">Left</span>
        <span className="text-sm font-semibold text-blue-500">
          {currency}
          {allowance.toLocaleString()}
        </span>
      </div>
    </div>
  )
}
