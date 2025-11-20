import type { Expense, Percentage } from '~/types'

export const useBudgetCalculations = () => {
  /**
   * Calcule les montants individuels pour une dépense
   */
  const calculateIndividualAmounts = (
    sharedAmount: number,
    percentages: Percentage
  ) => {
    return {
      manonAmount: (sharedAmount * percentages.manon) / 100,
      vikAmount: (sharedAmount * percentages.vik) / 100
    }
  }

  /**
   * Calcule le total d'une liste de dépenses
   */
  const calculateTotal = (expenses: Expense[]): number => {
    return expenses.reduce((sum, expense) => sum + expense.sharedAmount, 0)
  }

  /**
   * Calcule les totaux individuels
   */
  const calculateIndividualTotals = (
    totalShared: number,
    percentages: Percentage
  ) => {
    return {
      totalManon: (totalShared * percentages.manon) / 100,
      totalVik: (totalShared * percentages.vik) / 100
    }
  }

  /**
   * Formate un montant en euros
   */
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  /**
   * Valide que les pourcentages font 100
   */
  const validatePercentages = (manon: number, vik: number): boolean => {
    return manon + vik === 100
  }

  return {
    calculateIndividualAmounts,
    calculateTotal,
    calculateIndividualTotals,
    formatCurrency,
    validatePercentages
  }
}
