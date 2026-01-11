"use client"

import { useState } from "react"
import { CATEGORIES, type Category } from "@/lib/types"
import { CategoryIcon } from "@/components/category-icon"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CategorySelectProps {
  value: Category
  onValueChange: (value: Category) => void
}

export function CategorySelect({ value, onValueChange }: CategorySelectProps) {
  const [open, setOpen] = useState(false)
  const selectedCategory = CATEGORIES.find((c) => c.id === value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
          {selectedCategory && (
            <>
              <CategoryIcon icon={selectedCategory.icon} className="w-4 h-4" />
              <span>{selectedCategory.label}</span>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-2" align="start">
        <div className="grid grid-cols-3 gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onValueChange(cat.id)
                setOpen(false)
              }}
              className={cn(
                "flex flex-col items-center gap-1 p-3 rounded-lg transition-colors",
                value === cat.id ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              <CategoryIcon icon={cat.icon} className="w-5 h-5" />
              <span className="text-xs">{cat.label}</span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
