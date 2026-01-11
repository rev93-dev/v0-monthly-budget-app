import { StatsBar } from "@/components/stats-bar"
import { ExpenseList } from "@/components/expense-list"
import { MonthSelector } from "@/components/month-selector"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen pb-20">
      <MonthSelector />
      <StatsBar />
      <main className="flex-1 p-4">
        <ExpenseList />
      </main>
    </div>
  )
}
