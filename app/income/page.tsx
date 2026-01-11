"use client"

import { useState } from "react"
import { useBudget } from "@/lib/budget-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MonthSelector } from "@/components/month-selector"
import { BottomNav } from "@/components/bottom-nav"
import { Plus, Trash2, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function IncomePage() {
  const { filteredIncomes, addIncome, deleteIncome, totalIncome, currency, currentMonth } = useBudget()
  const [newLabel, setNewLabel] = useState("")
  const [newAmount, setNewAmount] = useState("")
  const router = useRouter()

  const handleAddIncome = () => {
    const amount = Number.parseFloat(newAmount)
    if (newLabel.trim() && !isNaN(amount) && amount > 0) {
      addIncome({ label: newLabel.trim(), amount, month: currentMonth })
      setNewLabel("")
      setNewAmount("")
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      <MonthSelector />

      <main className="flex-1 p-4 space-y-4">
        <div className="flex items-center gap-2">
          <button onClick={() => router.back()} className="p-1 hover:bg-muted rounded">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">Income Sources</h1>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">This month's income</span>
          <span className="text-sm font-semibold text-emerald-500">
            {currency}
            {totalIncome.toLocaleString()}
          </span>
        </div>

        {/* Income List */}
        <div className="space-y-2">
          {filteredIncomes.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No income sources for this month</p>
          ) : (
            filteredIncomes.map((income) => (
              <div key={income.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">{income.label}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-emerald-500">
                    {currency}
                    {income.amount.toLocaleString()}
                  </span>
                  <button
                    onClick={() => deleteIncome(income.id)}
                    className="p-1 text-muted-foreground hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Add Income Form */}
        <div className="space-y-3 pt-4 border-t border-border">
          <Label className="text-xs text-muted-foreground">Add New Income</Label>
          <div className="flex gap-2">
            <Input
              placeholder="Label (e.g. Salary)"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="flex-1"
            />
            <div className="relative w-28">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{currency}</span>
              <Input
                type="number"
                placeholder="Amount"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                className="pl-7"
                min="0"
              />
            </div>
            <Button size="icon" onClick={handleAddIncome}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
