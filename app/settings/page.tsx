"use client"

import { useState } from "react"
import { useBudget } from "@/lib/budget-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StatsBar } from "@/components/stats-bar"
import { BottomNav } from "@/components/bottom-nav"
import { Check } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

const DEFAULT_CURRENCIES = [
  { symbol: "$", label: "USD ($)" },
  { symbol: "€", label: "EUR (€)" },
  { symbol: "£", label: "GBP (£)" },
  { symbol: "¥", label: "JPY (¥)" },
  { symbol: "₹", label: "INR (₹)" },
  { symbol: "₽", label: "RUB (₽)" },
  { symbol: "", label: "None" },
]

export default function SettingsPage() {
  const { currency, setCurrency } = useBudget()
  const [customCurrency, setCustomCurrency] = useState("")
  const [showCustomInput, setShowCustomInput] = useState(false)

  const handleCustomCurrencySubmit = () => {
    setCurrency(customCurrency)
    setShowCustomInput(false)
    setCustomCurrency("")
  }

  return (
    <div className="flex flex-col min-h-screen pb-20">
      <StatsBar />
      <main className="flex-1 p-4 space-y-6">
        <div className="space-y-4">
          <h2 className="text-sm font-medium text-muted-foreground">Currency</h2>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between bg-transparent">
                  {currency || "None"}
                  <span className="text-muted-foreground text-xs">Change</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {DEFAULT_CURRENCIES.map((curr) => (
                  <DropdownMenuItem key={curr.label} onClick={() => setCurrency(curr.symbol)}>
                    {curr.label}
                    {currency === curr.symbol && <Check className="w-4 h-4 ml-auto" />}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setShowCustomInput(true)}>Custom...</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {showCustomInput && (
            <div className="flex gap-2">
              <Input
                placeholder="Enter symbol (e.g. ₿)"
                value={customCurrency}
                onChange={(e) => setCustomCurrency(e.target.value)}
                className="flex-1"
              />
              <Button size="sm" onClick={handleCustomCurrencySubmit}>
                Set
              </Button>
              <Button size="sm" variant="outline" onClick={() => setShowCustomInput(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-medium text-muted-foreground">About</h2>
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm">Monthly Budget App</p>
            <p className="text-xs text-muted-foreground mt-1">Version 1.0.0</p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
