<template>
  <div class="card">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <div class="text-2xl">📊</div>
        <h2 class="text-lg font-semibold text-n-text">Tableau des dépenses</h2>
      </div>
      <button
        @click="addNewExpense"
        class="btn-primary flex items-center gap-2"
      >
        <span class="text-lg leading-none">+</span>
        <span>Nouvelle dépense</span>
      </button>
    </div>

    <div class="overflow-x-auto -mx-8 px-8">
      <table class="notion-table">
        <thead>
          <tr>
            <th class="w-1/4">Catégorie</th>
            <th class="w-1/4 text-right">Compte commun</th>
            <th class="w-1/4 text-right">
              <div class="flex items-center justify-end gap-2">
                <span>Manon</span>
                <span class="badge">{{ budgetStore.percentages.manon }}%</span>
              </div>
            </th>
            <th class="w-1/4 text-right">
              <div class="flex items-center justify-end gap-2">
                <span>Vik</span>
                <span class="badge">{{ budgetStore.percentages.vik }}%</span>
              </div>
            </th>
            <th class="w-16"></th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="expense in budgetStore.expensesWithCalculations"
            :key="expense.id"
          >
            <!-- Catégorie (éditable) -->
            <td>
              <input
                :value="expense.category"
                type="text"
                class="w-full px-2 py-1.5 bg-transparent border border-transparent rounded
                       hover:bg-n-bg-hover hover:border-n-border
                       focus:bg-n-bg focus:border-n-accent focus:ring-1 focus:ring-n-accent
                       focus:outline-none transition-all duration-150 text-n-text"
                @blur="updateCategory(expense.id, $event)"
                @keyup.enter="($event.target as HTMLInputElement).blur()"
              />
            </td>

            <!-- Compte commun (éditable) -->
            <td class="text-right">
              <div class="flex items-center justify-end gap-1">
                <input
                  :value="expense.sharedAmount"
                  type="number"
                  step="0.01"
                  min="0"
                  class="w-full px-2 py-1.5 bg-transparent border border-transparent rounded text-right
                         hover:bg-n-bg-hover hover:border-n-border
                         focus:bg-n-bg focus:border-n-accent focus:ring-1 focus:ring-n-accent
                         focus:outline-none transition-all duration-150 font-medium text-n-text"
                  @blur="updateAmount(expense.id, $event)"
                  @keyup.enter="($event.target as HTMLInputElement).blur()"
                />
                <span class="text-n-text-light text-sm">€</span>
              </div>
            </td>

            <!-- Manon (calculé, non éditable) -->
            <td class="text-right">
              <span class="font-medium text-n-text">
                {{ formatCurrency(expense.manonAmount || 0) }}
              </span>
            </td>

            <!-- Vik (calculé, non éditable) -->
            <td class="text-right">
              <span class="font-medium text-n-text">
                {{ formatCurrency(expense.vikAmount || 0) }}
              </span>
            </td>

            <!-- Actions -->
            <td class="text-center">
              <button
                @click="deleteExpense(expense.id)"
                class="btn-danger opacity-0 group-hover:opacity-100 transition-opacity"
                title="Supprimer"
              >
                <span class="text-sm">🗑️</span>
              </button>
            </td>
          </tr>

          <!-- Ligne de total -->
          <tr class="bg-n-bg-secondary font-semibold border-t-2 border-n-border">
            <td class="text-n-text">
              <div class="flex items-center gap-2">
                <span class="text-lg">∑</span>
                <span>Total</span>
              </div>
            </td>
            <td class="text-right text-n-text">
              {{ formatCurrency(budgetStore.totalShared) }}
            </td>
            <td class="text-right text-n-accent">
              {{ formatCurrency(budgetStore.totalManon) }}
            </td>
            <td class="text-right text-n-accent">
              {{ formatCurrency(budgetStore.totalVik) }}
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Info sur l'édition -->
    <div class="mt-6 flex items-center gap-2 text-sm text-n-text-lighter">
      <span>💡</span>
      <span>Cliquez sur une cellule pour modifier</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBudgetStore } from '~/stores/budget'

const budgetStore = useBudgetStore()

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

const updateAmount = (id: string, event: Event) => {
  const target = event.target as HTMLInputElement
  const newAmount = parseFloat(target.value)
  if (!isNaN(newAmount) && newAmount >= 0) {
    budgetStore.updateExpense(id, newAmount)
  }
}

const updateCategory = (id: string, event: Event) => {
  const target = event.target as HTMLInputElement
  const newCategory = target.value.trim()
  if (newCategory) {
    budgetStore.updateExpenseCategory(id, newCategory)
  }
}

const deleteExpense = (id: string) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette dépense ?')) {
    budgetStore.deleteExpense(id)
  }
}

const addNewExpense = () => {
  const category = prompt('Nom de la nouvelle dépense :')
  if (category && category.trim()) {
    const amountStr = prompt('Montant (€) :')
    const amount = parseFloat(amountStr || '0')
    if (!isNaN(amount) && amount >= 0) {
      budgetStore.addExpense(category.trim(), amount)
    }
  }
}
</script>

<style scoped>
/* Afficher le bouton supprimer au hover de la ligne */
tbody tr:hover .btn-danger {
  opacity: 1;
}
</style>
