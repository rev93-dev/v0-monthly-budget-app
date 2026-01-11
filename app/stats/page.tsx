"use client"

import { useState } from "react"
import { useBudget } from "@/lib/budget-context"
import { CATEGORIES, type Category } from "@/lib/types"
import { StatsBar } from "@/components/stats-bar"
import { MonthSelector } from "@/components/month-selector"
import { CategoryIcon } from "@/components/category-icon"
import { ChevronDown, ChevronUp } from "lucide-react"

function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr)
  const day = date.getDate()
  const month = date.toLocaleString("en-US", { month: "short" })
  return `${day} ${month}`
}

export default function StatsPage() {
  const { filteredExpenses, totalIncome } = useBudget()
  const [expandedCategory, setExpandedCategory] = useState<Category | null>(null)

  const getCategoryTotal = (categoryId: Category) => {
    return filteredExpenses.filter((exp) => exp.category === categoryId).reduce((sum, exp) => sum + exp.amount, 0)
  }

  const getCategoryExpenses = (categoryId: Category) => {
    return filteredExpenses
      .filter((exp) => exp.category === categoryId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  const totalSpent = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0)

  const categoryStats = CATEGORIES.map((cat) => ({
    ...cat,
    spent: getCategoryTotal(cat.id),
    percentage: totalSpent > 0 ? (getCategoryTotal(cat.id) / totalSpent) * 100 : 0,
  }))
    .filter((cat) => cat.spent > 0)
    .sort((a, b) => b.spent - a.spent)

  const toggleCategory = (categoryId: Category) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId)
  }

  return (
    <div className="flex flex-col min-h-screen pb-20">
      <MonthSelector />
      <StatsBar />
      <main className="flex-1 p-4 space-y-6">
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">Categories Summary</h2>
          {categoryStats.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No expenses this month.</p>
          ) : (
            <div className="space-y-2">
              {categoryStats.map((cat) => {
                const isExpanded = expandedCategory === cat.id
                const categoryExpenses = getCategoryExpenses(cat.id)

                return (
                  <div key={cat.id} className="bg-muted/50 rounded-lg overflow-hidden">
                    <button
                      onClick={() => toggleCategory(cat.id)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-muted/70 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <CategoryIcon icon={cat.icon} className="w-4 h-4 text-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{cat.label}</span>
                          <span className="text-sm font-semibold">${cat.spent}</span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full mt-1 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-foreground/70"
                            style={{ width: `${cat.percentage}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-muted-foreground w-8 text-right">
                          {cat.percentage.toFixed(0)}%
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-border/50">
                        {categoryExpenses.map((expense) => (
                          <div
                            key={expense.id}
                            className={`flex items-center justify-between py-2 px-4 text-sm ${
                              expense.done ? "opacity-60" : ""
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <p className={`text-xs font-medium truncate ${expense.done ? "line-through" : ""}`}>
                                {expense.description}
                              </p>
                              <p className="text-[10px] text-muted-foreground">{formatShortDate(expense.date)}</p>
                            </div>
                            <span
                              className={`text-xs font-semibold ${expense.done ? "line-through text-muted-foreground" : ""}`}
                            >
                              ${expense.amount}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
