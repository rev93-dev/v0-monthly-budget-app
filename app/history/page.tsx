"use client"

import { useBudget } from "@/lib/budget-context"
import { CATEGORIES } from "@/lib/types"
import { Trash2 } from "lucide-react"
import { StatsBar } from "@/components/stats-bar"

export default function HistoryPage() {
  const { expenses, deleteExpense } = useBudget()

  const getCategoryInfo = (categoryId: string) => {
    return CATEGORIES.find((c) => c.id === categoryId)
  }

  // Group expenses by date
  const groupedExpenses = expenses.reduce(
    (groups, expense) => {
      const date = expense.date
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(expense)
      return groups
    },
    {} as Record<string, typeof expenses>,
  )

  const sortedDates = Object.keys(groupedExpenses).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  }

  return (
    <div className="flex flex-col min-h-screen pb-20">
      <StatsBar />
      <main className="flex-1 p-4 space-y-4">
        <h2 className="text-sm font-medium text-muted-foreground">Transaction History</h2>

        {sortedDates.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">No transactions yet</p>
        ) : (
          sortedDates.map((date) => (
            <div key={date} className="space-y-2">
              <h3 className="text-xs font-medium text-muted-foreground">{formatDate(date)}</h3>
              <div className="space-y-2">
                {groupedExpenses[date].map((expense) => {
                  const category = getCategoryInfo(expense.category)
                  return (
                    <div key={expense.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category?.color }} />
                        <div>
                          <p className="text-sm font-medium">{expense.description}</p>
                          <p className="text-xs text-muted-foreground">{category?.label}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">-${expense.amount}</span>
                        <button
                          onClick={() => deleteExpense(expense.id)}
                          className="p-1 text-muted-foreground hover:text-rose-500 transition-colors"
                          aria-label="Delete expense"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  )
}
