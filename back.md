# Spécifications Backend - Système de Gestion Académique IUC

Ce document contient toutes les spécifications nécessaires pour créer un backend Laravel 100% compatible avec le frontend Angular développé.

## 🎯 Vue d'ensemble

Le backend doit être développé en **Laravel 11+** avec **PHP 8.2+** et doit fournir une API RESTful complète pour le système de gestion académique de l'IUC.

## 📋 Structure de l'API

### Base URL
- **Développement**: `http://localhost:8000/api`
- **Production**: `https://api.iuc-edu.cm/api`

### Format des Réponses

Toutes les réponses doivent suivre ce format :

```json
{
  "success": true,
  "data": { ... },
  "message": "Opération réussie"
}
```

En cas d'erreur :

```json
{
  "success": false,
  "message": "Message d'erreur",
  "errors": {
    "field": ["Erreur de validation"]
  }
}
```

## 🔐 Authentification

### POST /api/auth/login

**Request Body:**
```json
{
  "email": "admin@iuc.edu.cm",
  "password": "password",
  "rememberMe": false
}
```

**Response 200:**
```json
{
  "success": true,
  "data": {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "user": {
      "id": "1",
      "matricule": "ADMIN001",
      "email": "admin@iuc.edu.cm",
      "firstName": "Admin",
      "lastName": "IUC",
      "fullName": "Admin IUC",
      "gender": "M",
      "status": "ACTIVE",
      "emailVerified": true,
      "roles": ["ADMIN"],
      "permissions": ["*"],
      "createdAt": "2024-01-01T00:00:00Z"
    },
    "expiresIn": 28800000
  }
}
```

**Erreurs possibles:**
- 401: Email ou mot de passe incorrect
- 422: Erreurs de validation

### POST /api/auth/logout

**Headers:** `Authorization: Bearer {token}`

**Response 200:**
```json
{
  "success": true,
  "message": "Déconnexion réussie"
}
```

### POST /api/auth/refresh

**Headers:** `Authorization: Bearer {token}`

**Response 200:** Même format que `/login`

### GET /api/auth/me

**Headers:** `Authorization: Bearer {token}`

**Response 200:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "matricule": "ADMIN001",
    ...
  }
}
```

## 👥 Gestion des Utilisateurs

### GET /api/users

**Query Parameters:**
- `page` (int): Numéro de page
- `per_page` (int): Éléments par page (défaut: 20)
- `search` (string): Recherche (nom, email, matricule)
- `role` (string): Filtrer par rôle
- `status` (string): Filtrer par statut

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "matricule": "ADMIN001",
      "email": "admin@iuc.edu.cm",
      "firstName": "Admin",
      "lastName": "IUC",
      "fullName": "Admin IUC",
      "gender": "M",
      "status": "ACTIVE",
      "roles": ["ADMIN"],
      "permissions": ["*"],
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "total": 100,
    "per_page": 20
  }
}
```

### GET /api/users/{id}

**Response 200:** Objet utilisateur complet

### POST /api/users

**Request Body:**
```json
{
  "matricule": "TEACH002",
  "email": "nouveau@iuc.edu.cm",
  "firstName": "Nouveau",
  "lastName": "Enseignant",
  "password": "password123",
  "gender": "M",
  "roles": ["TEACHER"],
  "permissions": ["grades:create", "grades:read"]
}
```

**Response 201:** Utilisateur créé

### PUT /api/users/{id}

**Request Body:** Même format que POST

**Response 200:** Utilisateur mis à jour

### DELETE /api/users/{id}

**Response 200:**
```json
{
  "success": true,
  "message": "Utilisateur supprimé"
}
```

### POST /api/users/{id}/activate

**Response 200:** Utilisateur activé

### POST /api/users/{id}/deactivate

**Response 200:** Utilisateur désactivé

## 🎓 Gestion des Étudiants

### GET /api/students

**Query Parameters:** Identiques à `/users` + `programId`, `levelCode`, `promotion`

**Response 200:** Liste d'étudiants avec champs supplémentaires:
- `studentStatus`: REGULAR, REPEATING, WITH_DEBT, etc.
- `regime`: FULL_TIME, PART_TIME
- `programId`, `programName`
- `levelCode`, `levelId`
- `promotion`

### GET /api/students/{id}

**Response 200:** Étudiant complet

### GET /api/students/{id}/grades

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "courseUnitId": "1",
      "courseUnitCode": "INF201",
      "courseUnitName": "Programmation Orientée Objet",
      "semesterId": "1",
      "gradeCC": 14,
      "gradeExam": 16,
      "gradeFinal": 15.2,
      "status": "FINAL",
      "enteredAt": "2024-12-15T00:00:00Z"
    }
  ]
}
```

## 👨‍🏫 Gestion des Enseignants

### GET /api/teachers

**Response 200:** Liste d'enseignants avec champs:
- `grade`: PROFESSOR, LECTURER, etc.
- `specialty`
- `teacherType`: FULL_TIME, PART_TIME, VISITING
- `departmentId`, `departmentName`

### GET /api/teachers/{id}/assignments

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "courseUnitId": "1",
      "courseUnitCode": "INF201",
      "courseUnitName": "Programmation Orientée Objet",
      "assignmentType": "RESPONSIBLE"
    }
  ]
}
```

## 📚 Gestion des Notes

### GET /api/grades

**Query Parameters:**
- `courseUnitId`, `semesterId`, `studentId`
- `status`: DRAFT, SUBMITTED, VALIDATED, FINAL
- `sessionType`: NORMAL, MAKEUP

**Response 200:** Liste de notes

### GET /api/grades/{id}

**Response 200:** Note complète

### POST /api/grades

**Request Body:**
```json
{
  "studentId": "3",
  "courseUnitId": "1",
  "semesterId": "1",
  "sessionType": "NORMAL",
  "gradeCC": 14,
  "gradeExam": 16,
  "isAbsent": false,
  "absenceJustified": false,
  "isFraud": false,
  "teacherComment": "Bon travail"
}
```

**Response 201:** Note créée

### PUT /api/grades/{id}

**Request Body:** Même format que POST

**Response 200:** Note mise à jour

### POST /api/grades/bulk

**Request Body:**
```json
{
  "courseUnitId": "1",
  "semesterId": "1",
  "grades": [
    {
      "studentId": "3",
      "gradeCC": 14,
      "gradeExam": 16
    }
  ]
}
```

**Response 201:** Notes créées en masse

### POST /api/grades/import

**Request:** Multipart form avec fichier Excel

**Response 201:**
```json
{
  "success": true,
  "data": {
    "imported": 50,
    "errors": []
  }
}
```

### POST /api/grades/{id}/validate

**Response 200:** Note validée

### POST /api/grades/{id}/reject

**Request Body:**
```json
{
  "reason": "Notes incohérentes"
}
```

**Response 200:** Note rejetée

### GET /api/grades/{id}/history

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "action": "CREATED",
      "performedBy": "2",
      "performedByName": "Enseignant Test",
      "performedAt": "2024-12-15T00:00:00Z",
      "oldValue": null,
      "newValue": { "gradeCC": 14 },
      "comment": "Note saisie"
    }
  ]
}
```

## 📊 Statistiques

### GET /api/statistics/dashboard

**Response 200:**
```json
{
  "success": true,
  "data": {
    "totalStudents": 1250,
    "totalTeachers": 85,
    "totalDepartments": 5,
    "totalPrograms": 12,
    "enrollmentTrend": [
      { "year": "2024", "count": 1250 }
    ],
    "successRateByDepartment": [
      { "departmentId": "1", "departmentName": "Informatique", "successRate": 78.5 }
    ],
    "recentActivities": []
  }
}
```

## 🏢 Gestion des Départements

### GET /api/departments

**Response 200:** Liste des départements

### POST /api/departments

**Request Body:**
```json
{
  "code": "INFO",
  "name": "Département d'Informatique",
  "description": "Description",
  "headId": "5"
}
```

## 📖 Gestion des Programmes

### GET /api/programs

**Response 200:** Liste des programmes avec niveaux associés

### POST /api/programs

**Request Body:**
```json
{
  "code": "LIC-INFO",
  "name": "Licence Informatique",
  "departmentId": "1",
  "duration": 3,
  "totalCredits": 180,
  "degreeType": "LICENSE"
}
```

## 📝 Gestion des Unités d'Enseignement

### GET /api/course-units

**Query Parameters:** `programId`, `levelId`, `semesterNumber`

**Response 200:** Liste des UE

### POST /api/course-units

**Request Body:**
```json
{
  "code": "INF201",
  "name": "Programmation Orientée Objet",
  "levelId": "2",
  "semesterNumber": 1,
  "credits": 6,
  "coefficient": 6,
  "hoursCM": 40,
  "hoursTD": 20,
  "hoursTP": 20,
  "ueType": "FUNDAMENTAL",
  "regime": "MANDATORY",
  "ccWeight": 0.4,
  "examWeight": 0.6,
  "eliminationThreshold": 7
}
```

## 📅 Gestion des Années et Semestres

### GET /api/academic-years

**Response 200:** Liste des années académiques

### GET /api/semesters

**Query Parameters:** `academicYearId`, `isCurrent`

**Response 200:** Liste des semestres

## 📄 Gestion des Résultats

### GET /api/results

**Query Parameters:** `semesterId`, `studentId`, `programId`

**Response 200:** Liste des résultats semestriels

### POST /api/results/calculate

**Request Body:**
```json
{
  "semesterId": "1"
}
```

**Response 200:** Résultats calculés

## 🔔 Notifications

### GET /api/notifications

**Response 200:** Liste des notifications de l'utilisateur connecté

### POST /api/notifications/{id}/read

**Response 200:** Notification marquée comme lue

### POST /api/notifications/read-all

**Response 200:** Toutes les notifications marquées comme lues

### GET /api/notifications/unread-count

**Response 200:**
```json
{
  "success": true,
  "data": {
    "count": 5
  }
}
```

## 🔒 Sécurité

1. **Authentification JWT**: Utiliser Laravel Sanctum ou JWT
2. **Autorisation**: Middleware basé sur les rôles
3. **Validation**: Form Requests Laravel
4. **Rate Limiting**: Limiter les requêtes par IP
5. **CORS**: Configurer pour le domaine frontend
6. **Sanitization**: Nettoyer toutes les entrées utilisateur

## 📝 Notes Importantes

1. Tous les timestamps doivent être au format ISO 8601 (UTC)
2. Les IDs peuvent être des UUIDs ou des entiers
3. Implémenter la pagination pour toutes les listes
4. Gérer les relations entre entités (étudiants ↔ UE, enseignants ↔ UE)
5. Calculer automatiquement les moyennes et résultats
6. Logger toutes les actions importantes (audit trail)
7. Gérer les cas particuliers (absences, fraudes, dispenses)

## 🧪 Tests

Le backend doit inclure :
- Tests unitaires pour les modèles et services
- Tests d'intégration pour les endpoints API
- Tests de validation
- Tests de sécurité (autorisation)

## 📦 Dépendances Laravel Recommandées

```json
{
  "require": {
    "laravel/framework": "^11.0",
    "laravel/sanctum": "^4.0",
    "spatie/laravel-permission": "^6.0",
    "maatwebsite/excel": "^3.1",
    "barryvdh/laravel-dompdf": "^3.0"
  }
}
```

---

Ce document doit servir de référence complète pour développer le backend Laravel compatible avec le frontend Angular.

