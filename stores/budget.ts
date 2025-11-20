import { defineStore } from 'pinia'
import type { BudgetState, Expense, Percentage } from '~/types'

const defaultExpenses: Expense[] = [
  { id: '1', category: 'Loyer', sharedAmount: 845 },
  { id: '2', category: 'Assurance', sharedAmount: 17.75 },
  { id: '3', category: 'gaz/elec', sharedAmount: 74 },
  { id: '4', category: 'eau (à ajuster)', sharedAmount: 50 },
  { id: '5', category: 'courses (à ajuster)', sharedAmount: 400 },
  { id: '6', category: 'internet', sharedAmount: 35 },
  { id: '7', category: 'netflix pub', sharedAmount: 8 }
]

export const useBudgetStore = defineStore('budget', {
  state: (): BudgetState => ({
    percentages: {
      manon: 40,
      vik: 60
    },
    expenses: defaultExpenses
  }),

  getters: {
    expensesWithCalculations(): Expense[] {
      return this.expenses.map(expense => ({
        ...expense,
        manonAmount: (expense.sharedAmount * this.percentages.manon) / 100,
        vikAmount: (expense.sharedAmount * this.percentages.vik) / 100
      }))
    },

    totalShared(): number {
      return this.expenses.reduce((sum, expense) => sum + expense.sharedAmount, 0)
    },

    totalManon(): number {
      return (this.totalShared * this.percentages.manon) / 100
    },

    totalVik(): number {
      return (this.totalShared * this.percentages.vik) / 100
    },

    // Totaux arrondis à la dizaine supérieure (pour l'affichage header)
    totalManonRounded(): number {
      return Math.ceil(this.totalManon / 10) * 10
    },

    totalVikRounded(): number {
      return Math.ceil(this.totalVik / 10) * 10
    }
  },

  actions: {
    addExpense(category: string, amount: number) {
      const newExpense: Expense = {
        id: Date.now().toString(),
        category,
        sharedAmount: amount
      }
      this.expenses.push(newExpense)
    },

    updateExpense(id: string, amount: number) {
      const expense = this.expenses.find(e => e.id === id)
      if (expense) {
        expense.sharedAmount = amount
      }
    },

    updateExpenseCategory(id: string, category: string) {
      const expense = this.expenses.find(e => e.id === id)
      if (expense) {
        expense.category = category
      }
    },

    deleteExpense(id: string) {
      const index = this.expenses.findIndex(e => e.id === id)
      if (index !== -1) {
        this.expenses.splice(index, 1)
      }
    },

    updatePercentages(manon: number, vik: number) {
      // Validation : la somme doit faire 100
      if (manon + vik === 100) {
        this.percentages.manon = manon
        this.percentages.vik = vik
      }
    },

    initializeDefaultData() {
      // Initialiser avec les données par défaut si vide
      if (this.expenses.length === 0) {
        this.expenses = defaultExpenses
      }
    }
  }
})
