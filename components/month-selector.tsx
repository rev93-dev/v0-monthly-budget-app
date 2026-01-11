"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useBudget } from "@/lib/budget-context"

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

export function MonthSelector() {
  const { currentMonth, setCurrentMonth } = useBudget()

  const [year, month] = currentMonth.split("-").map(Number)
  const monthName = MONTH_NAMES[month - 1]

  const goToPreviousMonth = () => {
    const newMonth = month === 1 ? 12 : month - 1
    const newYear = month === 1 ? year - 1 : year
    setCurrentMonth(`${newYear}-${String(newMonth).padStart(2, "0")}`)
  }

  const goToNextMonth = () => {
    const newMonth = month === 12 ? 1 : month + 1
    const newYear = month === 12 ? year + 1 : year
    setCurrentMonth(`${newYear}-${String(newMonth).padStart(2, "0")}`)
  }

  return (
    <div className="flex items-center justify-center gap-2 py-2 bg-card border-b border-border">
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={goToPreviousMonth}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="text-sm font-medium min-w-[120px] text-center">
        {monthName} {year}
      </span>
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={goToNextMonth}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}
