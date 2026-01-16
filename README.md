# IUC Academic Portal - Système de Gestion Académique

Système complet de gestion académique pour l'Institut Universitaire de la Côte (IUC) au Cameroun, développé avec Angular 21.

## 📋 Table des Matières

- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Lancement](#lancement)
- [Utilisateurs de Test](#utilisateurs-de-test)
- [Structure du Projet](#structure-du-projet)
- [Fonctionnalités](#fonctionnalités)
- [Mode Mock vs API](#mode-mock-vs-api)
- [Build de Production](#build-de-production)
- [Documentation Backend](#documentation-backend)

## 🚀 Prérequis

- **Node.js**: 18.x ou supérieur
- **npm**: 9.x ou supérieur
- **Angular CLI**: 21.0.1 ou supérieur

Vérifiez vos versions :
```bash
node --version
npm --version
ng version
```

## 📦 Installation

1. **Cloner ou naviguer vers le projet**
```bash
cd iuc-academic-portal
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Vérifier l'installation**
```bash
ng version
```

## ⚙️ Configuration

### Environnement de Développement

Le projet est configuré par défaut en **mode MOCK** (données JSON locales).

Fichier : `src/environments/environment.development.ts`
```typescript
export const environment = {
  production: false,
  useMockData: true,  // Mode mock activé
  apiUrl: '',
  ...
};
```

### Environnement de Production

Pour utiliser le backend Laravel, modifiez `src/environments/environment.ts` :
```typescript
export const environment = {
  production: true,
  useMockData: false,  // Mode API activé
  apiUrl: 'https://api.iuc-edu.cm',
  ...
};
```

## 🏃 Lancement

### Serveur de Développement

```bash
npm start
# ou
ng serve
```

L'application sera accessible sur `http://localhost:4200`

### Build de Production

```bash
ng build
```

Les fichiers compilés seront dans le dossier `dist/iuc-academic-portal/`

### Build avec Optimisations

```bash
ng build --configuration production
```

## 👤 Utilisateurs de Test

En mode MOCK, trois comptes de test sont disponibles :

### 1. Administrateur
- **Email**: `admin@iuc.edu.cm`
- **Mot de passe**: `password`
- **Rôle**: ADMIN
- **Permissions**: Toutes (*)

### 2. Enseignant
- **Email**: `teacher@iuc.edu.cm`
- **Mot de passe**: `password`
- **Rôle**: TEACHER
- **Permissions**: Saisie et consultation des notes

### 3. Étudiant
- **Email**: `student@iuc.edu.cm`
- **Mot de passe**: `password`
- **Rôle**: STUDENT
- **Permissions**: Consultation de ses notes uniquement

## 📁 Structure du Projet

```
src/app/
├── core/                    # Services, guards, interceptors, modèles
│   ├── guards/             # Guards d'authentification et autorisation
│   ├── interceptors/       # Interceptors HTTP
│   ├── services/           # Services singleton
│   ├── models/             # Interfaces TypeScript
│   ├── constants/          # Constantes (endpoints, config)
│   └── utils/              # Utilitaires (validators, helpers)
├── shared/                  # Composants, directives, pipes réutilisables
│   ├── components/         # Composants partagés
│   ├── directives/         # Directives personnalisées
│   └── pipes/              # Pipes personnalisés
├── features/               # Modules fonctionnels
│   ├── auth/               # Authentification
│   ├── dashboard/          # Tableaux de bord par rôle
│   ├── students/           # Gestion des étudiants
│   ├── teachers/           # Gestion des enseignants
│   ├── grades/             # Gestion des notes
│   ├── course-units/       # Unités d'enseignement
│   ├── results/            # Résultats et relevés
│   └── requests/           # Requêtes étudiantes
├── layouts/                # Layouts de pages
│   ├── auth-layout/        # Layout pour pages non authentifiées
│   └── main-layout/        # Layout principal avec sidebar
└── assets/
    └── data/               # Fichiers JSON mock
```

## ✨ Fonctionnalités

### Par Rôle

#### 👨‍💼 Administrateur
- Tableau de bord avec KPI globaux
- Gestion complète des utilisateurs
- Gestion de la structure académique (départements, programmes, UE)
- Gestion des années et semestres académiques
- Paramètres système
- Logs et audit

#### 👨‍🏫 Enseignant
- Tableau de bord avec UE assignées
- Saisie des notes (CC, Examen)
- Import/Export Excel
- Validation des notes
- Statistiques par UE
- Gestion des requêtes étudiantes

#### 🎓 Étudiant
- Tableau de bord personnel
- Consultation des notes
- Téléchargement des relevés
- Déposer des requêtes (contestation, révision, etc.)
- Suivi des requêtes

#### 👔 Chef de Département
- Validation pédagogique des notes
- Statistiques du département
- Gestion des enseignants
- Gestion des requêtes

#### 📊 Coordinateur de Filière
- Pré-validation des notes
- Statistiques de la filière
- Gestion des inscriptions pédagogiques

## 🔄 Mode Mock vs API

### Mode MOCK (Développement)

- Utilise les fichiers JSON dans `src/assets/data/`
- Aucune connexion backend requise
- Développement frontend autonome
- Données statiques mais réalistes

**Avantages:**
- Développement rapide
- Pas de dépendance backend
- Tests frontend complets

### Mode API (Production)

- Utilise le backend Laravel
- URL configurable dans `environment.ts`
- Requêtes HTTP réelles
- Données dynamiques

**Configuration:**
1. Modifier `environment.ts` : `useMockData: false`
2. Définir `apiUrl: 'https://api.iuc-edu.cm'`
3. S'assurer que le backend est accessible

## 🛠️ Technologies Utilisées

- **Angular 21**: Framework principal
- **TypeScript 5.7+**: Langage de programmation
- **PrimeNG 21**: Bibliothèque de composants UI
- **TailwindCSS 4**: Framework CSS
- **Chart.js + ng2-charts**: Graphiques
- **date-fns**: Gestion des dates
- **RxJS**: Programmation réactive
- **Angular Signals**: Gestion d'état

## 📝 Scripts Disponibles

```bash
# Développement
npm start              # Lance le serveur de développement
ng serve              # Alternative

# Build
ng build              # Build de développement
ng build --prod      # Build de production optimisé

# Tests
ng test              # Lance les tests unitaires

# Linting
ng lint              # Vérifie le code
```

## 🔧 Configuration Avancée

### Personnaliser les Couleurs

Modifier `tailwind.config.js` :
```javascript
theme: {
  extend: {
    colors: {
      primary: '#1e40af',    // Bleu IUC
      secondary: '#10b981',  // Vert succès
      // ...
    }
  }
}
```

### Ajouter des Endpoints API

Modifier `src/app/core/constants/api-endpoints.ts`

### Modifier les Validations

Modifier `src/app/core/utils/validators.ts`

## 🐛 Dépannage

### Erreur: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Erreur: Port déjà utilisé
```bash
ng serve --port 4201
```

### Erreur de compilation TypeScript
```bash
ng build --configuration development
```

## 📚 Documentation Backend

Consultez le fichier `back.md` à la racine du projet pour toutes les spécifications nécessaires au développement du backend Laravel compatible.

## 🤝 Contribution

1. Créer une branche pour la fonctionnalité
2. Développer et tester
3. Créer une Pull Request

## 📄 Licence

Propriété de l'Institut Universitaire de la Côte (IUC)

## 📞 Support

Pour toute question ou problème, contactez l'équipe de développement.

---

**Version**: 1.0.0  
**Dernière mise à jour**: Décembre 2024
