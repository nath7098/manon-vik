export interface Percentage {
  manon: number
  vik: number
}

export interface Expense {
  id: string
  category: string
  sharedAmount: number
  manonAmount?: number
  vikAmount?: number
}

export interface BudgetState {
  percentages: Percentage
  expenses: Expense[]
}
