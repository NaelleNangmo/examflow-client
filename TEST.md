# Tests de Fonctionnement

## ✅ Vérifications Effectuées

1. **Build réussi** : Le projet compile sans erreurs
2. **Routing configuré** : 
   - Route `/` redirige vers `/login`
   - Route `/login` charge le composant de connexion avec le layout auth
   - Routes protégées avec guards d'authentification
3. **Guards fonctionnels** : authGuard et roleGuard corrigés pour utiliser les signals
4. **Layouts créés** : auth-layout et main-layout
5. **Composants de base** : login, dashboards, layouts

## 🧪 Tests à Effectuer

### 1. Test de la Page de Login
- Ouvrir `http://localhost:4200`
- Vérifier que la page de login s'affiche
- Vérifier le design (fond dégradé, formulaire centré)

### 2. Test de Connexion
- Email: `admin@iuc.edu.cm`
- Password: `password`
- Vérifier la redirection vers `/dashboard/admin`

### 3. Test des Dashboards
- Admin: `/dashboard/admin` - doit afficher les statistiques
- Teacher: `/dashboard/teacher` - doit afficher les UE assignées
- Student: `/dashboard/student` - doit afficher les notes

### 4. Test de Navigation
- Vérifier que le sidebar s'affiche après connexion
- Vérifier que les liens du menu fonctionnent
- Vérifier le responsive (mobile/desktop)

## 🔧 Commandes Utiles

```bash
# Lancer le serveur de développement
npm start

# Build de production
npm run build

# Vérifier les erreurs de linting
ng lint
```

## 📝 Notes

- Le projet est en mode MOCK par défaut (données JSON)
- Les 3 comptes de test sont fonctionnels
- Le routing utilise le lazy loading pour optimiser les performances

