<template>
  <div class="card">
    <div class="flex items-center gap-3 mb-6">
      <div class="text-2xl">⚖️</div>
      <h2 class="text-lg font-semibold text-n-text">Répartition des dépenses</h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Manon -->
      <div class="space-y-2">
        <label for="manon-percentage" class="block text-sm font-medium text-n-text-light">
          Manon
        </label>
        <div class="relative">
          <input
            id="manon-percentage"
            v-model.number="localManon"
            type="number"
            min="0"
            max="100"
            step="1"
            class="input-field pr-12 text-lg font-medium"
            @input="handleManonChange"
          />
          <span class="absolute right-3 top-1/2 -translate-y-1/2 text-n-text-light font-medium">
            %
          </span>
        </div>
      </div>

      <!-- Vik -->
      <div class="space-y-2">
        <label for="vik-percentage" class="block text-sm font-medium text-n-text-light">
          Vik
        </label>
        <div class="relative">
          <input
            id="vik-percentage"
            v-model.number="localVik"
            type="number"
            min="0"
            max="100"
            step="1"
            class="input-field pr-12 text-lg font-medium"
            @input="handleVikChange"
          />
          <span class="absolute right-3 top-1/2 -translate-y-1/2 text-n-text-light font-medium">
            %
          </span>
        </div>
      </div>
    </div>

    <!-- Validation -->
    <div class="mt-6">
      <div
        v-if="!isValid"
        class="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg"
      >
        <span class="text-lg">⚠️</span>
        <div class="flex-1">
          <p class="text-sm font-medium text-red-900">Répartition invalide</p>
          <p class="text-sm text-red-700 mt-0.5">
            La somme doit être égale à 100% (actuellement : {{ total }}%)
          </p>
        </div>
      </div>
      <div
        v-else
        class="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg"
      >
        <span class="text-lg">✓</span>
        <div class="flex-1">
          <p class="text-sm font-medium text-green-900">Répartition validée</p>
          <p class="text-sm text-green-700 mt-0.5">
            Les montants sont calculés automatiquement
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useBudgetStore } from '~/stores/budget'

const budgetStore = useBudgetStore()

const localManon = ref(budgetStore.percentages.manon)
const localVik = ref(budgetStore.percentages.vik)

const total = computed(() => localManon.value + localVik.value)
const isValid = computed(() => total.value === 100)

const handleManonChange = () => {
  if (isValid.value) {
    budgetStore.updatePercentages(localManon.value, localVik.value)
  }
}

const handleVikChange = () => {
  if (isValid.value) {
    budgetStore.updatePercentages(localManon.value, localVik.value)
  }
}

// Synchroniser avec le store
watch(() => budgetStore.percentages, (newPercentages) => {
  localManon.value = newPercentages.manon
  localVik.value = newPercentages.vik
}, { deep: true })
</script>
