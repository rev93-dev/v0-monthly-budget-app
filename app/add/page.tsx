"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useBudget } from "@/lib/budget-context"
import type { Category } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { CategorySelect } from "@/components/category-select"

export default function AddExpensePage() {
  const router = useRouter()
  const { addExpense, currentMonth, currency } = useBudget()
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState<Category>("food")
  const [date, setDate] = useState("")

  useEffect(() => {
    const [year, month] = currentMonth.split("-")
    const today = new Date()
    const currentYear = today.getFullYear()
    const currentMonthNum = today.getMonth() + 1

    // If selected month is current month, use today's date
    if (Number.parseInt(year) === currentYear && Number.parseInt(month) === currentMonthNum) {
      setDate(today.toISOString().split("T")[0])
    } else {
      // Otherwise default to first day of selected month
      setDate(`${year}-${month}-01`)
    }
  }, [currentMonth])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || !description) return

    addExpense({
      amount: Number.parseFloat(amount),
      description,
      category,
      date,
    })

    router.push("/")
  }

  return (
    <div className="flex flex-col min-h-screen pb-20">
      <header className="flex items-center gap-3 p-4 border-b border-border">
        <Link href="/" className="p-1 hover:bg-muted rounded-lg">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-lg font-semibold">Add Expense</h1>
      </header>

      <form onSubmit={handleSubmit} className="flex-1 p-4 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="amount">Amount</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{currency}</span>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="pl-7 text-2xl h-14"
              step="0.01"
              min="0"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            placeholder="What did you spend on?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>

        <div className="space-y-2">
          <Label>Category</Label>
          <CategorySelect value={category} onValueChange={setCategory} />
        </div>

        <Button type="submit" className="w-full h-12" size="lg">
          Add Expense
        </Button>
      </form>
    </div>
  )
}
