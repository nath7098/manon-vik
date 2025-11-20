<template>
  <div class="min-h-screen">
    <!-- Header avec style Notion -->
    <header class="border-b border-n-border bg-n-bg sticky top-0 z-10 backdrop-blur-sm bg-opacity-80">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="text-4xl">💰</div>
            <div>
              <h1 class="text-2xl font-bold text-n-text">
                Manon & Vik
              </h1>
              <p class="text-sm text-n-text-light mt-0.5">
                Budget commun
              </p>
            </div>
          </div>

          <!-- Stats rapides -->
          <div class="hidden md:flex items-center gap-6">
            <div class="text-right">
              <p class="text-xs text-n-text-lighter uppercase tracking-wide">Total</p>
              <p class="text-lg font-semibold text-n-text">
                {{ formatCurrency(budgetStore.totalShared) }}
              </p>
            </div>
            <div class="h-10 w-px bg-n-border"></div>
            <div class="text-right">
              <p class="text-xs text-n-text-lighter uppercase tracking-wide">Manon</p>
              <p class="text-lg font-semibold text-n-accent">
                {{ formatCurrency(budgetStore.totalManon) }}
              </p>
            </div>
            <div class="text-right">
              <p class="text-xs text-n-text-lighter uppercase tracking-wide">Vik</p>
              <p class="text-lg font-semibold text-n-accent">
                {{ formatCurrency(budgetStore.totalVik) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Contenu principal -->
    <main class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="space-y-6">
        <!-- Card des pourcentages -->
        <PercentageCard />

        <!-- Card du tableau des dépenses -->
        <ExpensesTable />
      </div>
    </main>

    <!-- Footer minimaliste -->
    <footer class="border-t border-n-border mt-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex items-center justify-between text-sm text-n-text-lighter">
          <div class="flex items-center gap-2">
            <span>💾</span>
            <span>Données sauvegardées automatiquement</span>
          </div>
          <div class="hidden sm:block">
            Nuxt 3 • Made with ❤️
          </div>
        </div>
      </div>
    </footer>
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

// Initialiser les données par défaut au chargement de la page
onMounted(() => {
  budgetStore.initializeDefaultData()
})
</script>
