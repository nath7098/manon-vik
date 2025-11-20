import { PiniaPluginContext } from 'pinia'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.$pinia.use(({ store }: PiniaPluginContext) => {
    if (store.$id === 'budget') {
      const storageKey = 'budget-app-data'

      // Restaurer l'état depuis localStorage
      const savedState = localStorage.getItem(storageKey)
      if (savedState) {
        try {
          store.$patch(JSON.parse(savedState))
        } catch (error) {
          console.error('Erreur lors de la restauration des données:', error)
        }
      }

      // Sauvegarder l'état dans localStorage à chaque modification
      store.$subscribe((mutation, state) => {
        try {
          localStorage.setItem(storageKey, JSON.stringify(state))
        } catch (error) {
          console.error('Erreur lors de la sauvegarde des données:', error)
        }
      })
    }
  })
})
