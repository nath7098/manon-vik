# Manon & Vik - Application de Gestion de Budget Commun

Application web moderne pour gérer un budget partagé entre Manon et Vik, construite avec Nuxt 3, TypeScript et Tailwind CSS.

## Fonctionnalités

- **Gestion des pourcentages** : Ajustez la répartition entre Manon (40%) et Vik (60%)
- **Tableau des dépenses** :
  - Édition inline des catégories et montants
  - Calcul automatique des montants individuels
  - Ajout/suppression de dépenses
  - Total automatique
- **Persistance locale** : Toutes les données sont sauvegardées dans le localStorage du navigateur
- **Interface moderne** : Design épuré et responsive avec Tailwind CSS

## Stack Technique

- **Framework** : Nuxt 3 (Vue 3)
- **Langage** : TypeScript
- **UI** : Tailwind CSS
- **State Management** : Pinia avec persistance localStorage
- **Déploiement** : Compatible Vercel (gratuit)

## Installation

1. Installez les dépendances :
```bash
npm install
```

2. Lancez le serveur de développement :
```bash
npm run dev
```

3. Ouvrez votre navigateur à l'adresse : `http://localhost:3000`

## Scripts disponibles

- `npm run dev` : Lance le serveur de développement
- `npm run build` : Construit l'application pour la production
- `npm run generate` : Génère une version statique
- `npm run preview` : Prévisualise la version de production

## Déploiement sur Vercel

1. Créez un compte sur [Vercel](https://vercel.com)
2. Connectez votre repository Git
3. Vercel détectera automatiquement Nuxt 3 et configurera le projet
4. Déployez !

Ou utilisez la commande :
```bash
npx vercel
```

## Structure du projet

```
manon_vik/
├── assets/
│   └── css/
│       └── main.css          # Styles globaux et Tailwind
├── components/
│   ├── PercentageCard.vue    # Gestion des pourcentages
│   └── ExpensesTable.vue     # Tableau des dépenses
├── composables/
│   └── useBudgetCalculations.ts  # Logique de calcul réutilisable
├── pages/
│   └── index.vue             # Page principale
├── plugins/
│   └── pinia-persist.client.ts   # Plugin de persistance
├── stores/
│   └── budget.ts             # Store Pinia principal
├── types/
│   └── index.ts              # Types TypeScript
├── app.vue                   # Composant racine
├── nuxt.config.ts            # Configuration Nuxt
└── tailwind.config.ts        # Configuration Tailwind
```

## Données initiales

L'application est préchargée avec les dépenses suivantes :
- Loyer : 845 €
- Assurance : 17,75 €
- Gaz/Électricité : 74 €
- Eau : 50 €
- Courses : 400 €
- Internet : 35 €
- Netflix : 8 €

**Total** : 1 429,75 € (Manon: 571,90 € | Vik: 857,85 €)

## Utilisation

### Modifier les pourcentages
1. Ajustez les valeurs dans la card "Répartition des dépenses"
2. La somme doit toujours faire 100%
3. Les montants du tableau se mettent à jour automatiquement

### Gérer les dépenses
- **Éditer** : Cliquez directement sur les champs pour modifier
- **Ajouter** : Cliquez sur "+ Ajouter une dépense"
- **Supprimer** : Cliquez sur l'icône 🗑️

### Persistance
Toutes les modifications sont automatiquement sauvegardées dans le localStorage de votre navigateur. Les données persistent même après fermeture du navigateur.

## Notes techniques

- **SSR-safe** : La persistance localStorage est gérée côté client uniquement
- **TypeScript strict** : Typage complet pour une meilleure maintenabilité
- **Responsive** : Compatible mobile, tablette et desktop
- **Format français** : Montants affichés avec virgule décimale et symbole €

## Licence

Projet personnel - Tous droits réservés
