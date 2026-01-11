"use client"

import { useState } from "react"
import { useBudget } from "@/lib/budget-context"
import { CATEGORIES, type Expense, type Category } from "@/lib/types"
import { MoreVertical, Check, Pencil, Trash2, X, ArrowUpDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CategoryIcon } from "@/components/category-icon"
import { CategorySelect } from "@/components/category-select"

function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr)
  const day = date.getDate()
  const month = date.toLocaleString("en-US", { month: "short" })
  return `${day} ${month}`
}

type SortType = "deadline-near" | "deadline-far" | "amount-low" | "amount-high"

export function ExpenseList() {
  const { filteredExpenses, deleteExpense, updateExpense, toggleExpenseDone, currency } = useBudget()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editExpense, setEditExpense] = useState<Expense | null>(null)
  const [editForm, setEditForm] = useState({ amount: "", description: "", category: "food" as Category })
  const [sortBy, setSortBy] = useState<SortType>("deadline-near")

  const getCategoryInfo = (categoryId: string) => {
    return CATEGORIES.find((c) => c.id === categoryId)
  }

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    switch (sortBy) {
      case "deadline-near":
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      case "deadline-far":
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      case "amount-low":
        return a.amount - b.amount
      case "amount-high":
        return b.amount - a.amount
      default:
        return 0
    }
  })

  const getSortLabel = () => {
    switch (sortBy) {
      case "deadline-near":
        return "Nearest"
      case "deadline-far":
        return "Farthest"
      case "amount-low":
        return "Low to High"
      case "amount-high":
        return "High to Low"
    }
  }

  const handleEditClick = (expense: Expense) => {
    setEditExpense(expense)
    setEditForm({
      amount: expense.amount.toString(),
      description: expense.description,
      category: expense.category,
    })
  }

  const handleEditSave = () => {
    if (editExpense && editForm.amount && editForm.description) {
      updateExpense(editExpense.id, {
        amount: Number.parseFloat(editForm.amount),
        description: editForm.description,
        category: editForm.category,
      })
      setEditExpense(null)
    }
  }

  const handleDelete = () => {
    if (deleteId) {
      deleteExpense(deleteId)
      setDeleteId(null)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-muted-foreground">Expenses</h2>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <ArrowUpDown className="w-3 h-3" />
              {getSortLabel()}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel className="text-xs">Sort by Deadline</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setSortBy("deadline-near")}>
              Nearest first {sortBy === "deadline-near" && <Check className="w-3 h-3 ml-auto" />}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("deadline-far")}>
              Farthest first {sortBy === "deadline-far" && <Check className="w-3 h-3 ml-auto" />}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs">Sort by Amount</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setSortBy("amount-low")}>
              Low to High {sortBy === "amount-low" && <Check className="w-3 h-3 ml-auto" />}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("amount-high")}>
              High to Low {sortBy === "amount-high" && <Check className="w-3 h-3 ml-auto" />}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="space-y-1">
        {sortedExpenses.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">No expenses this month. Tap + to add one.</p>
        ) : (
          sortedExpenses.map((expense) => {
            const category = getCategoryInfo(expense.category)
            return (
              <div
                key={expense.id}
                className={`flex items-center justify-between py-2 px-3 bg-muted/50 rounded-lg ${
                  expense.done ? "opacity-60" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center shrink-0">
                    {category && <CategoryIcon icon={category.icon} className="w-3.5 h-3.5 text-foreground" />}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium truncate ${expense.done ? "line-through text-muted-foreground" : ""}`}
                    >
                      {expense.description}
                    </p>
                    <p className="text-xs text-muted-foreground">{formatShortDate(expense.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`text-sm font-semibold ${expense.done ? "line-through text-muted-foreground" : ""}`}>
                    {currency}
                    {expense.amount}
                  </span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => toggleExpenseDone(expense.id)}>
                        {expense.done ? (
                          <>
                            <X className="w-4 h-4 mr-2" />
                            Undo
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4 mr-2" />
                            Done
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleEditClick(expense)}>
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setDeleteId(expense.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Expense</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this expense? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Expense Dialog */}
      <Dialog open={!!editExpense} onOpenChange={() => setEditExpense(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Expense</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-amount">Amount</Label>
              <Input
                id="edit-amount"
                type="number"
                value={editForm.amount}
                onChange={(e) => setEditForm((f) => ({ ...f, amount: e.target.value }))}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Description</Label>
              <Input
                id="edit-description"
                value={editForm.description}
                onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="What was this for?"
              />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <CategorySelect
                value={editForm.category}
                onValueChange={(val) => setEditForm((f) => ({ ...f, category: val }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditExpense(null)}>
              Cancel
            </Button>
            <Button onClick={handleEditSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
