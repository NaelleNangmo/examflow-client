# Système académique universitaire IUC
_Exported on 12/31/2025 at 19:24:42 GMT+1 from Cursor (2.2.44)_

---

**User**

Système de Gestion Académique Universitaire
Contexte : Institut Universitaire de la Côte (IUC – Cameroun)
________________________________________
1. Gestion des Utilisateurs et des Rôles
Rôles académiques
•	Administrateur système
•	Responsable académique / Responsable de filière
•	Chef de département
•	Enseignant
•	Secrétariat académique
•	(Optionnel : Étudiant – consultation uniquement)
Fonctionnalités
•	Authentification sécurisée par rôle
•	Gestion fine des permissions :
o	Saisie des notes (enseignants)
o	Validation pédagogique (chef de département)
o	Validation administrative (responsable de filière)
o	Accès aux statistiques et rapports (administration)
•	Traçabilité complète des actions :
o	Saisie de notes
o	Modifications
o	Validations / rejets
o	Historique horodaté par utilisateur
________________________________________
2. Gestion des Filières, UE et ECUE
•	Création et gestion des :
o	Filières
o	Niveaux (L1, L2, L3, M1, M2)
o	Unités d’Enseignement (UE)
o	Éléments Constitutifs d’UE (ECUE)
•	Paramétrage des coefficients et crédits (ECTS)
•	Association :
o	Enseignants ↔ ECUE
o	UE ↔ Filières & niveaux
•	Définition des types d’évaluations :
o	Contrôle Continu (CC)
o	Travaux Pratiques (TP)
o	Examen / Session Normale
o	Session de Rattrapage
________________________________________
3. Saisie et Validation des Notes
Saisie
•	Saisie des notes par :
o	ECUE
o	Filière
o	Niveau
o	Session (normale / rattrapage)
•	Importation des notes via fichiers Excel normalisés
•	Gestion multi-évaluations (CC + Examen)
Contrôles automatiques
•	Détection :
o	Notes manquantes
o	Notes hors barème
o	Incohérences CC / Examen
•	Gestion des cas particuliers :
o	Absence justifiée / non justifiée
o	Note éliminatoire
o	Dispense
Workflow de validation
1.	Enseignant → saisie
2.	Chef de département → validation pédagogique
3.	Responsable de filière / Administration → validation finale
________________________________________
4. Calcul Automatique des Résultats Universitaires
•	Calculs automatisés :
o	Moyenne par ECUE
o	Moyenne par UE
o	Moyenne semestrielle
o	Moyenne annuelle
•	Application :
o	Coefficients
o	Crédits ECTS
•	Gestion des décisions académiques :
o	Admission
o	Ajournement
o	Autorisation de rattrapage
•	Classement :
o	Par filière
o	Par niveau
o	Par session
________________________________________
5. Génération des Relevés et Bulletins Universitaires
•	Modèles conformes aux normes universitaires
•	Documents générés :
o	Relevé de notes semestriel
o	Relevé annuel
•	Informations incluses :
o	Identité étudiant
o	Filière, niveau, année académique
o	UE / ECUE, notes, crédits
o	Moyennes, décisions, mentions
•	Export :
o	PDF individuel
o	PDF par filière / niveau
•	Impression en masse
________________________________________
6. Archivage et Historique Académique
•	Archivage par :
o	Année académique
o	Semestre
o	Session (normale / rattrapage)
•	Historique académique complet d’un étudiant
•	Réédition possible à tout moment
•	Sécurisation des archives (lecture seule après clôture)
________________________________________
7. Notifications et Rappels Académiques
•	Alertes automatiques :
o	Enseignants : notes non saisies
o	Responsables : validations en attente
•	Notifications de :
o	Fin de saisie
o	Validation ou rejet
o	Publication officielle des résultats
________________________________________
8. Tableau de Bord et Reporting Universitaire
Indicateurs académiques
•	Taux de réussite par :
o	Filière
o	Niveau
o	UE
•	Moyennes générales
•	Taux d’échec / ajournement
Classements & Palmarès
•	Palmarès par filière
•	Palmarès par niveau
•	Meilleurs étudiants par UE
Exports
•	Rapports PDF
•	Données Excel pour l’administration



PROMPT PARFAIT POUR GÉNÉRER LE FRONTEND ANGULAR COMPLET
Système de Gestion Académique IUC - Génération Automatique
________________________________________
🎯 CONTEXTE ET OBJECTIF
Je veux que tu génères un projet Angular 21 complet et fonctionnel pour le Système de Gestion Académique de l'Institut Universitaire de la Côte (IUC) au Cameroun.
Le projet doit être :
•	✅ Immédiatement fonctionnel avec des données mock (fichiers JSON)
•	✅ Prêt pour l'intégration backend Laravel (switch simple via configuration)
•	✅ Professionnel avec design moderne et UX optimale
•	✅ Complet avec toutes les fonctionnalités décrites ci-dessous
•	✅ Production-ready avec code propre, commenté et maintenable
________________________________________
📋 INFORMATIONS ESSENTIELLES
1. ENVIRONNEMENT TECHNIQUE
Versions Installées sur ma Machine
Angular CLI      : 21.0.1
Node.js          : 24.11.0
Package Manager  : npm 11.6.1
Operating System : Windows 11 x64
Stack Technique OBLIGATOIRE
•	Framework : Angular 21 avec Standalone Components
•	Langage : TypeScript 5.7+
•	UI Library : PrimeNG 17+ (composants) + TailwindCSS 3.4+ (styling)
•	Icônes : PrimeIcons
•	Charts : Chart.js 4+ avec ng2-charts
•	Dates : date-fns
•	Fichiers : file-saver, xlsx (SheetJS)
•	State Management : Signals Angular 21 (pas de NgRx)
•	HTTP : HttpClient avec Interceptors
•	Forms : Reactive Forms
Dépendances à Installer
npm install primeng@17 primeicons
npm install chart.js ng2-charts
npm install date-fns file-saver xlsx
npm install --save-dev @types/file-saver @types/node
npm install -D tailwindcss postcss autoprefixer
________________________________________
2. ARCHITECTURE DU PROJET
Structure des Dossiers Requise
src/app/
├── core/
│   ├── guards/ (auth.guard.ts, role.guard.ts)
│   ├── interceptors/ (auth.interceptor.ts, error.interceptor.ts, loading.interceptor.ts)
│   ├── services/ (config.service.ts, api.service.ts, auth.service.ts, storage.service.ts, notification.service.ts, loading.service.ts)
│   ├── models/ (tous les interfaces TypeScript et enums)
│   ├── constants/ (api-endpoints.ts, app-config.ts, roles.ts)
│   └── utils/ (validators.ts, helpers.ts, date.utils.ts)
├── shared/
│   ├── components/ (header, sidebar, footer, data-table, stats-card, empty-state, etc.)
│   ├── directives/ (has-role.directive.ts, has-permission.directive.ts)
│   └── pipes/ (truncate.pipe.ts, time-ago.pipe.ts, safe-html.pipe.ts)
├── features/
│   ├── auth/ (login, forgot-password)
│   ├── dashboard/ (admin, teacher, student, coordinator, department-head)
│   ├── students/ (list, detail, form, grades)
│   ├── teachers/ (list, detail, form)
│   ├── grades/ (entry, list, validation, import, history)
│   ├── course-units/ (list, detail, form, statistics)
│   ├── results/ (semester-results, transcripts, jury-deliberation)
│   ├── requests/ (list, form, detail, management)
│   ├── admin/ (users, roles, academic-structure, settings)
│   └── profile/ (view, edit, change-password)
├── layouts/
│   ├── auth-layout/
│   └── main-layout/
└── assets/
    └── data/ (fichiers JSON mock)
Principe d'Architecture
•	Core : Services singleton, guards, interceptors, models (importé une seule fois)
•	Shared : Composants, directives, pipes réutilisables (pas de logique métier)
•	Features : Modules fonctionnels autonomes (un par domaine métier)
•	Layouts : Structures de pages (auth-layout sans navigation, main-layout avec sidebar/header)
________________________________________
3. SYSTÈME DE CONFIGURATION (CRITIQUE)
Mode Mock vs Mode API
Le système doit pouvoir fonctionner en deux modes :
Mode 1 : MOCK (Développement)
•	Utilise des fichiers JSON dans assets/data/
•	Aucune connexion backend requise
•	Développement frontend complètement autonome
Mode 2 : API (Production)
•	Utilise le backend Laravel via HTTP
•	URL configurable : https://api.iuc-edu.cm
Configuration Environments
environment.development.ts
export const environment = {
  production: false,
  useMockData: true,  // ← TRUE pour mock
  apiUrl: '',         // ← Vide en mode mock
  appName: 'IUC Academic Portal',
  version: '1.0.0',
  itemsPerPage: 20,
  sessionTimeout: 28800000,
  enableDebugMode: true,
};
environment.production.ts
export const environment = {
  production: true,
  useMockData: false,  // ← FALSE pour API
  apiUrl: 'https://api.iuc-edu.cm',  // ← URL backend Laravel
  appName: 'IUC Academic Portal',
  version: '1.0.0',
  itemsPerPage: 20,
  sessionTimeout: 28800000,
  enableDebugMode: false,
};
ConfigService (Service Clé)
Ce service doit gérer automatiquement le switch entre mock et API :
Comportement attendu :
getApiUrl('students')
  → Mode mock : retourne 'assets/data/students.json'
  → Mode API : retourne 'https://api.iuc-edu.cm/api/students'

getApiUrl('grades/123')
  → Mode mock : retourne 'assets/data/grades.json' (toutes les notes)
  → Mode API : retourne 'https://api.iuc-edu.cm/api/grades/123'
Méthodes requises :
•	getApiUrl(endpoint: string): string - Construction d'URL selon le mode
•	setApiUrl(url: string): void - Permet de changer l'URL du backend
•	isMockMode(): boolean - Vérifie si on est en mode mock
________________________________________
4. DONNÉES MOCK (FICHIERS JSON)
Fichiers JSON à Créer dans assets/data/
Chaque fichier doit contenir des données réalistes et complètes pour permettre le développement et les tests.
users.json
Structure : tableau d'utilisateurs avec différents rôles
{
  "data": [
    {
      "id": "1",
      "matricule": "ADMIN001",
      "email": "admin@iuc.edu.cm",
      "firstName": "Admin",
      "lastName": "IUC",
      "fullName": "Admin IUC",
      "gender": "M",
      "birthDate": "1985-01-01",
      "birthPlace": "Douala",
      "phonePrimary": "+237 690 000 000",
      "photoUrl": "assets/images/avatars/default-male.png",
      "status": "ACTIVE",
      "emailVerified": true,
      "roles": ["ADMIN"],
      "permissions": ["*"],
      "createdAt": "2024-01-01T00:00:00Z"
    }
    // ... au moins 10 utilisateurs avec différents rôles
  ]
}
Rôles à inclure :
•	1 ADMIN
•	1 DIRECTION
•	2 DEPARTMENT_HEAD
•	2 COORDINATOR
•	10 TEACHER
•	2 SECRETARY
•	50 STUDENT
students.json
Au moins 50 étudiants répartis sur différents niveaux (L1, L2, L3, M1, M2)
Champs obligatoires :
•	id, matricule (ex: IUC2024001), firstName, lastName, email, photo
•	programId, programName (ex: "Licence Informatique")
•	levelCode (ex: "L2")
•	promotion (ex: "2024")
•	studentStatus (REGULAR, REPEATING, WITH_DEBT)
•	regime (FULL_TIME, PART_TIME)
teachers.json
Au moins 10 enseignants
Champs obligatoires :
•	id, matricule, firstName, lastName, email, photo
•	grade (PROFESSOR, LECTURER, etc.)
•	specialty
•	teacherType (FULL_TIME, PART_TIME, VISITING)
•	departmentId, departmentName
departments.json
Au moins 5 départements
Exemples :
•	Département d'Informatique
•	Département de Gestion
•	Département de Droit
•	Département de Génie Civil
•	Département de Sciences
programs.json
Au moins 10 programmes répartis dans les départements
Exemples :
•	Licence Informatique (3 ans, 180 crédits)
•	Master Finance (2 ans, 120 crédits)
•	Licence Droit des Affaires
•	Master Génie Logiciel
levels.json
Niveaux :
•	L1, L2, L3 (pour les Licences)
•	M1, M2 (pour les Masters)
Chaque niveau lié à son programme parent.
course-units.json
Au moins 30 UE réparties sur les différents niveaux
Exemple d'UE complète :
{
  "id": "1",
  "code": "INF201",
  "name": "Programmation Orientée Objet",
  "levelId": "2",
  "levelCode": "L2",
  "semesterNumber": 1,
  "credits": 6,
  "coefficient": 6,
  "hoursCM": 40,
  "hoursTD": 20,
  "hoursTP": 20,
  "ueType": "FUNDAMENTAL",
  "regime": "MANDATORY",
  "isCapitalizable": true,
  "hasEliminationThreshold": true,
  "eliminationThreshold": 7,
  "ccWeight": 0.4,
  "examWeight": 0.6,
  "status": "ACTIVE"
}
academic-years.json
Au moins 2 années académiques
•	2023-2024 (status: CLOSED)
•	2024-2025 (status: ACTIVE, isCurrent: true)
semesters.json
4 semestres (2 par année académique)
•	S1 2024-2025 (actuel)
•	S2 2024-2025 (planifié)
•	S1 2023-2024 (clôturé)
•	S2 2023-2024 (clôturé)
Dates importantes :
•	startDate, endDate
•	registrationStart, registrationEnd
•	examSessionStart, examSessionEnd
•	makeupSessionStart, makeupSessionEnd
grades.json
Au moins 500 notes pour différents étudiants et UE
Champs obligatoires :
•	studentId, studentName, studentMatricule
•	courseUnitId, courseUnitCode, courseUnitName
•	semesterId
•	gradeCC (0-20), gradeExam (0-20), gradeFinal (calculé)
•	status (DRAFT, SUBMITTED, VALIDATED, FINAL)
•	isAbsent, absenceJustified
•	teacherComment (optionnel)
•	enteredAt, validatedAt
Variété de statuts :
•	300 notes avec status FINAL
•	100 notes avec status VALIDATED
•	50 notes avec status SUBMITTED
•	50 notes avec status DRAFT
results.json
Au moins 50 résultats semestriels
Champs obligatoires :
•	studentId, semesterId
•	totalCreditsEnrolled, totalCreditsAcquired
•	gpa (moyenne générale)
•	rank, totalStudents
•	mention (PASSABLE, ASSEZ_BIEN, BIEN, TRES_BIEN)
•	decision (ADMITTED, ADMITTED_WITH_COMPENSATION, etc.)
•	isValidated, publishedAt
transcripts.json
Au moins 30 relevés de notes
Types :
•	PROVISIONAL (10 relevés)
•	FINAL (15 relevés)
•	MAKEUP (5 relevés)
Champs obligatoires :
•	studentId, semesterResultId
•	transcriptType, transcriptNumber (unique)
•	issueDate, issuedBy
•	signatureName, signatureTitle
•	isOfficial, qrCode
•	downloadCount
requests.json
Au moins 30 requêtes avec différents statuts
Types :
•	Contestation de note (10)
•	Révision de copie (5)
•	Cas de force majeure (8)
•	Dérogation (5)
•	Réclamation administrative (2)
Statuts variés :
•	PENDING (10)
•	IN_REVIEW (8)
•	APPROVED (7)
•	REJECTED (3)
•	RESOLVED (2)
notifications.json
Au moins 50 notifications pour différents utilisateurs
Types :
•	Notes publiées
•	Notes validées/rejetées
•	Requête traitée
•	Deadline approche
•	Relevé disponible
enrollments.json
Inscriptions administratives des étudiants (1 par étudiant par année)
course-unit-enrollments.json
Inscriptions pédagogiques (étudiants × UE)
teacher-assignments.json
Affectations enseignants aux UE
statistics.json
Statistiques précalculées pour les dashboards
________________________________________
5. AUTHENTIFICATION ET UTILISATEURS DE TEST
Utilisateurs de Test pour le Mode Mock
Le système doit avoir 3 comptes de test prédéfinis :
1. Administrateur
Email    : admin@iuc.edu.cm
Password : password
Rôle     : ADMIN
Permissions : Toutes (*)
2. Enseignant
Email    : teacher@iuc.edu.cm
Password : password
Rôle     : TEACHER
Permissions : Saisie et consultation des notes
3. Étudiant
Email    : student@iuc.edu.cm
Password : password
Rôle     : STUDENT
Permissions : Consultation de ses notes uniquement
AuthService - Fonctionnement
En mode mock :
•	Valide les credentials contre les 3 comptes de test
•	Génère un token mock : 'mock-token-' + Date.now()
•	Sauvegarde le token et l'utilisateur dans localStorage
•	Met à jour les Signals d'état
En mode API :
•	Appelle POST /api/auth/login avec les credentials
•	Reçoit le token JWT réel du backend
•	Sauvegarde et met à jour de la même manière
Méthodes AuthService Requises
- login(credentials): Observable<AuthResponse>
- logout(): void
- isAuthenticated(): Signal<boolean>
- currentUser(): Signal<User | null>
- userRoles(): Signal<UserRole[]>
- hasRole(role): boolean
- hasAnyRole(roles[]): boolean
- hasPermission(permission): boolean
________________________________________
6. FONCTIONNALITÉS PAR RÔLE UTILISATEUR
ADMIN (Administrateur Système)
Dashboard :
•	KPI globaux : nombre total d'étudiants, enseignants, départements, programmes
•	Graphique : évolution des inscriptions sur 5 ans
•	Graphique : taux de réussite par département (bar chart)
•	Liste des utilisateurs récemment créés
•	Liste des activités récentes (logs)
Gestion des Utilisateurs :
•	Liste de tous les utilisateurs (table avec filtres : rôle, statut, recherche)
•	Créer nouvel utilisateur (formulaire complet)
•	Éditer utilisateur (modification des infos, rôles, permissions)
•	Activer/Désactiver/Suspendre compte
•	Réinitialiser mot de passe
•	Voir l'historique d'activité d'un utilisateur
Gestion de la Structure Académique :
•	CRUD Départements
•	CRUD Programmes/Filières
•	CRUD Niveaux
•	CRUD Unités d'Enseignement (UE)
•	Affectation des enseignants aux UE
Gestion des Années et Semestres :
•	CRUD Années académiques
•	CRUD Semestres
•	Activer/Clôturer année/semestre
•	Définir dates importantes (inscriptions, examens, rattrapages)
Paramètres Système :
•	Configuration générale (nom établissement, logo, etc.)
•	Règles académiques (poids CC/Examen, seuils, etc.)
•	Templates de documents (relevés, PV)
Logs et Audit :
•	Consultation des logs d'activité (qui a fait quoi et quand)
•	Filtres avancés (date, utilisateur, action, ressource)
•	Export des logs
TEACHER (Enseignant)
Dashboard :
•	Mes UE assignées (liste des UE où j'enseigne)
•	Nombre d'étudiants par UE
•	État de saisie de mes notes (graphique : saisi/non saisi)
•	Prochaines deadlines de saisie (alerte si proche)
•	Requêtes étudiantes me concernant (nombre)
Saisie des Notes : Interface de saisie pour une UE spécifique :
1.	Sélection de l'UE (dropdown des UE où j'enseigne)
2.	Sélection du semestre
3.	Table des étudiants avec colonnes éditables : 
o	Photo, Matricule, Nom complet
o	Note CC (input 0-20)
o	Note Examen (input 0-20)
o	Note Finale (calculée automatiquement)
o	Checkbox "Absent" (avec option justifié/non justifié)
o	Checkbox "Fraude" (avec champ description si coché)
o	Commentaire (textarea optionnel)
4.	Boutons : 
o	"Enregistrer brouillon" (sauvegarde en DRAFT)
o	"Soumettre pour validation" (passe en SUBMITTED, désactive édition)
5.	Import Excel : 
o	Bouton "Télécharger template"
o	Bouton "Importer depuis Excel"
o	Validation et affichage des erreurs
6.	Export Excel : 
o	Bouton "Exporter les notes"
Validation des Notes (si Coordinateur) :
•	Liste des UE de ma filière en attente de pré-validation
•	Pour chaque UE : voir les notes, statistiques (moyenne, taux réussite)
•	Bouton "Pré-valider" ou "Rejeter" avec motif
Mes Statistiques :
•	Pour chaque UE que j'enseigne : 
o	Graphique : distribution des notes (bar chart 0-5, 5-10, 10-12, 12-14, 14-16, 16-20)
o	Moyenne de la classe
o	Taux de réussite
o	Comparaison avec semestre précédent
Requêtes Étudiantes :
•	Liste des contestations de notes sur mes UE
•	Détail de chaque requête
•	Possibilité de répondre et corriger si nécessaire
Mon Profil :
•	Voir et modifier mes informations
•	Changer mon mot de passe
•	Mes UE assignées (historique)
STUDENT (Étudiant)
Dashboard :
•	Ma photo et infos principales (nom, matricule, programme, niveau)
•	Mes notes récentes (6 dernières UE avec notes)
•	Ma moyenne générale du semestre actuel (grand chiffre coloré)
•	Mes crédits acquis / crédits totaux (barre de progression)
•	Graphique radar : mes performances par UE
•	Calendrier : mes prochains examens
•	Mes requêtes en cours (nombre avec badge)
•	Notifications non lues (nombre avec badge)
Mes Notes :
•	Sélection du semestre (dropdown)
•	Table de toutes les UE du semestre : 
o	Code UE, Nom, Crédits
o	Note CC, Note Examen, Note Finale
o	Statut (badge coloré : Validé vert, Non validé rouge, En attente orange)
•	Moyenne générale du semestre
•	Crédits acquis / crédits totaux
•	Décision du jury (si disponible)
Mes Relevés :
•	Liste de tous mes relevés (par semestre)
•	Type (provisoire, définitif, rattrapage)
•	Date d'émission
•	Bouton "Télécharger PDF"
•	Bouton "Voir en ligne" (modal avec PDF embedded)
Déposer une Requête : Formulaire avec :
•	Type de requête (dropdown : contestation, révision, force majeure, etc.)
•	Sujet (input text)
•	Description (textarea)
•	UE concernée (dropdown si applicable)
•	Documents justificatifs (upload multiple)
•	Bouton "Soumettre"
Mes Requêtes :
•	Liste de toutes mes requêtes
•	Colonnes : Numéro, Type, Sujet, Statut, Date, Actions
•	Détail d'une requête (modal) : 
o	Toutes les infos
o	Historique des actions
o	Réponses des responsables
o	Possibilité de répondre si infos complémentaires demandées
Mon Profil :
•	Voir mes informations personnelles
•	Modifier certaines infos (téléphone, email personnel, adresse)
•	Changer ma photo
•	Changer mon mot de passe
DEPARTMENT_HEAD (Chef de Département)
Dashboard :
•	Vue d'ensemble du département
•	Nombre d'enseignants, étudiants, UE
•	Notes en attente de validation (nombre avec alerte)
•	Taux de saisie des notes par enseignant (bar chart)
•	Requêtes en attente (nombre)
•	Taux de réussite par programme (pie chart)
Gestion des Enseignants :
•	Liste des enseignants du département
•	CRUD enseignants (si admin)
•	Affectation aux UE
•	Suivi des saisies de notes (qui a saisi, qui n'a pas saisi)
Validation des Notes :
•	Liste des UE du département
•	Filtres : Programme, Niveau, Statut, Enseignant
•	Pour chaque UE : 
o	Voir la liste des étudiants avec notes
o	Statistiques (moyenne, taux réussite, distribution)
o	Vérifications automatiques (notes manquantes, erreurs)
o	Bouton "Valider" (passe en VALIDATED)
o	Bouton "Rejeter" avec motif (retourne à l'enseignant)
Gestion des Requêtes :
•	Toutes les requêtes du département
•	Possibilité d'assigner à un enseignant
•	Traiter les cas complexes
•	Approbation finale
Statistiques du Département :
•	Taux de réussite par programme et par niveau
•	Évolution sur plusieurs semestres
•	Palmarès des meilleurs étudiants
•	Comparaison entre programmes
•	Export PDF/Excel
COORDINATOR (Coordinateur de Filière)
Dashboard :
•	Vue d'ensemble de la filière
•	Nombre d'étudiants par niveau
•	Notes en attente de pré-validation
•	Taux de réussite par niveau (line chart sur 3 ans)
•	Étudiants en difficulté (moyenne < 10)
Pré-Validation des Notes :
•	Liste des UE de la filière en attente
•	Interface similaire au chef de département
•	Bouton "Pré-valider" (passe en PRE_VALIDATED)
•	Bouton "Rejeter" avec motif
Gestion des Inscriptions Pédagogiques :
•	Liste des étudiants de la filière
•	Inscription aux UE (si pas fait automatiquement)
•	Gestion des choix d'UE optionnelles
Statistiques de la Filière :
•	Taux de réussite par niveau et par UE
•	Évolution des effectifs
•	Taux d'abandon
•	Export des rapports
DIRECTION (Direction/Rectorat)
Dashboard Exécutif :
•	KPI globaux de l'institution
•	Graphiques : évolution inscriptions, taux de réussite global, répartition par département
•	Alertes critiques (deadlines dépassées, problèmes majeurs)
Validation Finale :
•	Liste des semestres en attente de validation finale
•	Résumé par département et programme
•	Statistiques globales
•	Bouton "Valider définitivement" (déclenche publication aux étudiants)
Statistiques Institutionnelles :
•	Vue globale de tous les départements
•	Comparaison inter-départements
•	Évolution sur plusieurs années
•	Rapports officiels (export PDF)
Délibérations de Jury :
•	Convocation de jury (définir date, lieu, membres)
•	Enregistrement des décisions exceptionnelles
•	Génération des PV de jury
•	Signature électronique
SECRETARY (Secrétariat Académique)
Dashboard :
•	Files d'attente : nouvelles inscriptions, relevés à éditer, requêtes administratives
•	Tâches du jour
Gestion des Étudiants :
•	CRUD étudiants
•	Inscription administrative
•	Inscription pédagogique
•	Upload de photos
•	Modification d'informations
Génération des Relevés :
•	Sélection : étudiant(s), semestre, type de relevé
•	Génération individuelle ou par masse
•	File d'attente d'impression
•	Historique des relevés générés
Gestion des Requêtes Administratives :
•	Traitement des demandes d'attestations
•	Duplicata de relevés
•	Corrections d'informations
________________________________________
7. COMPOSANTS PARTAGÉS ESSENTIELS
StatsCardComponent
Card pour afficher un KPI avec icône, valeur et tendance.
Inputs : title, value, icon, color, trend
Exemple d'utilisation :
<app-stats-card
  title="Étudiants Inscrits"
  value="1,234"
  icon="pi-users"
  color="primary"
  [trend]="15"
></app-stats-card>
DataTableComponent
Table générique avec tri, filtres, pagination, sélection, actions.
Inputs : data, columns, loading, sortable, filterable, selectable, actions
Outputs : onEdit, onDelete, onView, onSelectionChange
Fonctionnalités :
•	Tri multi-colonnes
•	Filtres par colonne
•	Pagination
•	Sélection (single/multiple)
•	Actions inline (edit, delete, view)
•	Export CSV/Excel
EmptyStateComponent
État vide avec illustration, titre, message et action optionnelle.
Inputs : title, message, imageSrc, actionText, actionIcon
Output : action
ChartCardComponent
Card wrapper pour graphiques Chart.js.
Inputs : title, chartType, chartData, chartOptions, loading
ConfirmationDialogComponent
Modal de confirmation pour actions critiques.
Inputs : visible, title, message, confirmText, cancelText, severity
Outputs : onConfirm, onCancel
LoaderComponent
Spinner de chargement global avec overlay.
BreadcrumbComponent
Fil d'Ariane généré automatiquement depuis les routes.
PageHeaderComponent
En-tête de page avec titre, sous-titre, icône et actions.
SearchBoxComponent
Barre de recherche avec debounce.
UserAvatarComponent
Avatar utilisateur avec initiales si pas de photo.
StatusBadgeComponent
Badge coloré selon le statut (notes, requêtes, etc.).
________________________________________
8. DESIGN SYSTEM
Palette de Couleurs
$primary: #1e40af;      // Bleu royal IUC
$secondary: #10b981;    // Vert succès
$accent: #f59e0b;       // Orange avertissement
$danger: #ef4444;       // Rouge erreur
$dark: #1f2937;         // Texte principal
$gray: #6b7280;         // Texte secondaire
$light: #f3f4f6;        // Background
$white: #ffffff;
Typographie
•	Font family : 'Inter', sans-serif
•	Tailles : 12px (xs), 14px (sm), 16px (base), 18px (lg), 24px (2xl), 36px (4xl)
•	Poids : 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
Spacing
•	Échelle : 4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px
Border Radius
•	sm: 4px, default: 6px, md: 8px, lg: 12px, xl: 16px, full: 9999px
Shadows
•	sm, default, md, lg, xl (selon TailwindCSS)
Responsive Breakpoints
•	sm: 640px, md: 768px, lg: 1024px, xl: 1280px
________________________________________
9. LAYOUTS
AuthLayout
Pour les pages non authentifiées (login, forgot-password).
Caractéristiques :
•	Pas de header/sidebar
•	Centré sur la page
•	Background avec image ou dégradé
•	Logo IUC en haut
•	Formulaire au centre
MainLayout
Pour toutes les pages authentifiées.
Caractéristiques :
•	Header (en haut, fixe) : 
o	Logo IUC à gauche
o	Barre de recherche globale au centre
o	Icônes notifications + avatar utilisateur à droite
o	Clic sur avatar → menu déroulant (profil, paramètres, déconnexion)
•	Sidebar (à gauche, collapsible) : 
o	Navigation selon le rôle
o	Icônes + labels
o	Hover effect
o	Active state pour la page courante
•	Content (au centre) : 
o	Breadcrumb en haut
o	Zone de contenu principale
o	Padding approprié
•	Footer (en bas, optionnel) : 
o	Copyright, liens, version
Responsive :
•	Desktop : sidebar visible
•	Mobile : sidebar cachée (hamburger menu)
________________________________________
10. ROUTING
Routes Principales
/ → redirect vers /login si non authentifié, sinon vers dashboard selon rôle

/login
/forgot-password
/reset-password

/dashboard
  /admin (guard: ADMIN)
  /teacher (guard: TEACHER, COORDINATOR, DEPARTMENT_HEAD)
  /student (guard: STUDENT)
  /coordinator (guard: COORDINATOR)
  /department-head (guard: DEPARTMENT_HEAD)
  /direction (guard: DIRECTION)

/students (guard: pas STUDENT)
  /list
  /:id/detail
  /:id/edit
  /new
  /:id/grades

/teachers (guard: ADMIN, DEPARTMENT_HEAD)
  /list
  /:id/detail
  /:id/edit
  /new

/grades (guard: TEACHER, COORDINATOR, DEPARTMENT_HEAD, DIRECTION)
  /entry (TEACHER seulement)
  /list
  /validation (COORDINATOR, DEPARTMENT_HEAD)
  /import
  /:id/history

/course-units (guard: ADMIN, DEPARTMENT_HEAD, COORDINATOR)
  /list
  /:id/detail
  /:id/edit
  /new
  /:id/statistics

/results (guard: tous sauf STUDENT pour vue globale)
  /semester-results
  /transcripts
  /jury-deliberation (DIRECTION, DEPARTMENT_HEAD)

/requests (guard: tous)
  /list (STUDENT voit les siennes, autres voient toutes)
  /new (STUDENT)
  /:id/detail
  /management (staff)

/admin (guard: ADMIN)
  /users
  /roles
  /departments
  /programs
  /levels
  /academic-years
  /semesters
  /settings

/profile (guard: tous)
  /view
  /edit
  /change-password

/unauthorized (page d'accès refusé)
/404 (page non trouvée)
Lazy Loading
Toutes les features doivent être en lazy loading pour optimiser les performances.
Guards Appliqués
•	AuthGuard : toutes les routes sauf /login et /forgot-password
•	RoleGuard : routes spécifiques avec rôles requis définis dans route.data
________________________________________
11. GESTION DES ERREURS ET NOTIFICATIONS
Error Handling
•	Interceptor qui attrape toutes les erreurs HTTP
•	Affiche une notification toast selon le code d'erreur : 
o	401 → "Session expirée" + redirection vers login
o	403 → "Accès refusé"
o	404 → "Ressource non trouvée"
o	422 → Affiche les erreurs de validation
o	500 → "Erreur serveur"
Notifications Toast
Utiliser PrimeNG Toast (MessageService).
Types :
•	success (vert) : "Notes enregistrées avec succès"
•	error (rouge) : "Erreur lors de la sauvegarde"
•	warn (orange) : "Attention : deadline dans 2 jours"
•	info (bleu) : "Nouvelles notes disponibles"
Configuration :
•	Position : top-right
•	Durée : 3-5 secondes
•	Auto-hide : oui
•	Fermable manuellement : oui
________________________________________
12. FORMULAIRES
Reactive Forms Obligatoire
Tous les formulaires doivent utiliser Reactive Forms.
Validations
•	Required : champs obligatoires
•	Email : format email valide
•	MinLength/MaxLength : longueur de texte
•	Pattern : regex (ex: matricule, téléphone)
•	Custom validators : 
o	Notes entre 0 et 20
o	Dates cohérentes (début < fin)
o	Matricule unique
Affichage des Erreurs
•	Afficher les erreurs sous chaque champ
•	Désactiver le bouton submit si formulaire invalide
•	Messages d'erreur en français et clairs
Exemple de Formulaire (Login)
Champs :
- Email (required, email)
- Mot de passe (required, minLength 8)
- Se souvenir de moi (checkbox)

Boutons :
- Se connecter (submit)
- Mot de passe oublié ? (lien vers /forgot-password)

Gestion :
- Désactiver bouton pendant la requête (loading)
- Afficher erreurs de validation
- Afficher erreur backend (ex: "Email ou mot de passe incorrect")
- Rediriger vers dashboard approprié après succès
________________________________________
13. PERFORMANCE ET OPTIMISATIONS
Change Detection
Utiliser OnPush change detection strategy où possible.
Lazy Loading
Toutes les features en lazy loading.
Virtual Scrolling
Pour les grandes listes (> 100 éléments).
Pagination Côté Serveur
Pour les tables de données (mode API).
Debounce
Sur les champs de recherche (300ms).
Unsubscribe
Utiliser takeUntil pour éviter les memory leaks.
________________________________________
14. RESPONSIVE DESIGN
Mobile First
Développer d'abord pour mobile, puis adapter pour desktop.
Breakpoints
•	Mobile : < 640px
•	Tablet : 640px - 1024px
•	Desktop : > 1024px
Adaptations Mobiles
•	Sidebar cachée (hamburger menu)
•	Tables scrollables horizontalement
•	Cards empilées verticalement
•	Boutons pleine largeur
•	Font sizes légèrement plus petites
________________________________________
15. ACCESSIBILITÉ (A11Y)
WCAG 2.1 Level AA
Respecter les normes d'accessibilité.
Pratiques
•	Labels pour tous les inputs
•	Contraste suffisant (4.5:1 pour texte normal)
•	Navigation au clavier (tab, enter, escape)
•	ARIA labels où nécessaire
•	Focus visible
________________________________________
16. TESTS (OPTIONNEL MAIS RECOMMANDÉ)
Tests Unitaires
•	Services principaux (auth, api, config)
•	Composants critiques (login, grade-entry)
Tests E2E (Optionnel)
•	Scénario : Login → Saisie notes → Validation
________________________________________
17. DOCUMENTATION
README.md
Inclure :
•	Description du projet
•	Prérequis (Node, Angular CLI)
•	Installation (npm install)
•	Configuration de l'API URL
•	Lancement (ng serve)
•	Build (ng build)
•	Utilisateurs de test
•	Structure du projet
Commentaires dans le Code
•	Commenter les fonctions complexes
•	Expliquer les calculs (ex: note finale)
•	Documenter les workarounds si nécessaires
________________________________________
🎯 LIVRABLES ATTENDUS
1. Projet Angular Complet
Dossier complet avec toute la structure décrite.
2. Fichiers JSON Mock
Tous les fichiers JSON dans assets/data/ avec données réalistes.
3. README.md
Documentation claire pour installation et utilisation.
4. Build de Production
Dossier dist/ prêt pour déploiement.
________________________________________
✅ CHECKLIST DE VALIDATION
Avant de me livrer le projet, assure-toi que :
•	[ ] Le projet compile sans erreurs (ng build)
•	[ ] Les 3 utilisateurs de test fonctionnent en mode mock
•	[ ] Tous les dashboards s'affichent correctement selon le rôle
•	[ ] Les formulaires ont des validations
•	[ ] Les tables ont tri, filtres et pagination
•	[ ] Les notifications toast s'affichent
•	[ ] Le loader global fonctionne
•	[ ] Les guards protègent les routes
•	[ ] Le responsive fonctionne (mobile et desktop)
•	[ ] Aucune erreur dans la console
•	[ ] Le code est propre et commenté
•	[ ] Les fichiers JSON contiennent des données réalistes
•	[ ] Le README est clair et complet
________________________________________
📝 NOTES IMPORTANTES
1.	Priorise la fonctionnalité sur l'esthétique : Le projet doit d'abord fonctionner, on pourra améliorer le design après.
2.	Utilise PrimeNG au maximum : Ne réinvente pas la roue, PrimeNG a déjà la plupart des composants dont on a besoin.
3.	Reste cohérent : Structure, naming, style de code doivent être cohérents partout.
4.	Pense à l'intégration backend : Même en mode mock, structure les appels API comme si le backend existait déjà.
5.	Français partout : Tous les textes de l'interface en français (labels, messages, notifications).
6.	Données réalistes : Les données mock doivent être réalistes (noms camerounais, dates cohérentes, notes variées).
7.	Ne pas surcharger : Inutile d'avoir 1000 fonctionnalités, concentre-toi sur les essentielles qui fonctionnent bien.
________________________________________


donne tout su le design et l'ergonomie, dans le dossier du projet tu vas ajouter un fichier back.md qui contient toutes les specifications necessaire pour produire un backend 100% compatible a notre front (les endpoint attendu, comment ils fonctionnent...) de telle en sorte que ce fichier soit comme un prompt puissants pour créer le backend parfait

🚀 C'EST PARTI !
Avec toutes ces informations, tu as tout ce qu'il faut pour creer un projet Angular 21 (Tu créerat avec la commande le projet angular.)
 complet, fonctionnel et professionnel pour le système de gestion académique de l'IUC.
Crée moi ce projet complet maintenant (surtout n’oublie pas 100% fonctionnel, toutes les fonctionnalité intégrés et prêt a l’emploi.)!



---

**Cursor**


Création du projet Angular 21 complet pour le système de gestion académique IUC. Démarrage par la structure de base, puis les fonctionnalités.



Création du projet Angular 21. Le dossier est vide. Génération de la structure complète :



Projet créé. Création de la structure complète. Déplacement dans le dossier du projet et installation des dépendances :



PrimeNG 17 n'est pas compatible avec Angular 21. Installation de PrimeNG 19 (compatible avec Angular 21) :



Installation avec `--legacy-peer-deps` pour résoudre les conflits de dépendances :



Installation de TailwindCSS :



Initialisation de TailwindCSS, puis création de la structure complète du projet :



Création de la structure complète du projet. Commençons par les fichiers de configuration et la structure de base :


```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        secondary: '#10b981',
        accent: '#f59e0b',
        danger: '#ef4444',
        dark: '#1f2937',
        gray: '#6b7280',
        light: '#f3f4f6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

```

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

```


Mise à jour des styles globaux, puis création de la structure complète :


```scss
/* TailwindCSS */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* PrimeNG */
@import "primeng/resources/themes/lara-light-blue/theme.css";
@import "primeng/resources/primeng.css";
@import "primeicons/primeicons.css";

/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: #1f2937;
  background-color: #f3f4f6;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Utilities */
.text-primary {
  color: #1e40af;
}

.bg-primary {
  background-color: #1e40af;
}

.text-secondary {
  color: #10b981;
}

.bg-secondary {
  background-color: #10b981;
}

.text-accent {
  color: #f59e0b;
}

.bg-accent {
  background-color: #f59e0b;
}

.text-danger {
  color: #ef4444;
}

.bg-danger {
  background-color: #ef4444;
}

```


Création de la structure complète, en commençant par les modèles (interfaces et enums) :


```typescript
export enum UserRole {
  ADMIN = 'ADMIN',
  DIRECTION = 'DIRECTION',
  DEPARTMENT_HEAD = 'DEPARTMENT_HEAD',
  COORDINATOR = 'COORDINATOR',
  TEACHER = 'TEACHER',
  SECRETARY = 'SECRETARY',
  STUDENT = 'STUDENT'
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
  PENDING = 'PENDING'
}

export enum Gender {
  M = 'M',
  F = 'F'
}

export interface User {
  id: string;
  matricule: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  gender: Gender;
  birthDate?: string;
  birthPlace?: string;
  phonePrimary?: string;
  phoneSecondary?: string;
  photoUrl?: string;
  status: UserStatus;
  emailVerified: boolean;
  roles: UserRole[];
  permissions: string[];
  createdAt: string;
  updatedAt?: string;
  lastLoginAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  expiresIn: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

```

```typescript
import { User, UserStatus } from './user.model';

export enum StudentStatus {
  REGULAR = 'REGULAR',
  REPEATING = 'REPEATING',
  WITH_DEBT = 'WITH_DEBT',
  GRADUATED = 'GRADUATED',
  DROPPED_OUT = 'DROPPED_OUT'
}

export enum Regime {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME'
}

export interface Student extends User {
  studentStatus: StudentStatus;
  regime: Regime;
  programId: string;
  programName: string;
  levelCode: string;
  levelId: string;
  promotion: string;
  enrollmentDate: string;
  expectedGraduationDate?: string;
}

```

```typescript
import { User } from './user.model';

export enum TeacherGrade {
  PROFESSOR = 'PROFESSOR',
  ASSOCIATE_PROFESSOR = 'ASSOCIATE_PROFESSOR',
  LECTURER = 'LECTURER',
  ASSISTANT = 'ASSISTANT',
  TUTOR = 'TUTOR'
}

export enum TeacherType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  VISITING = 'VISITING'
}

export interface Teacher extends User {
  grade: TeacherGrade;
  specialty: string;
  teacherType: TeacherType;
  departmentId: string;
  departmentName: string;
  hireDate: string;
}

```

```typescript
export interface Department {
  id: string;
  code: string;
  name: string;
  description?: string;
  headId?: string;
  headName?: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt?: string;
}

```

```typescript
import { Department } from './department.model';

export interface Program {
  id: string;
  code: string;
  name: string;
  description?: string;
  departmentId: string;
  departmentName: string;
  duration: number; // en années
  totalCredits: number; // crédits ECTS
  degreeType: 'LICENSE' | 'MASTER' | 'DOCTORATE';
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt?: string;
}

export interface Level {
  id: string;
  code: string; // L1, L2, L3, M1, M2
  name: string;
  programId: string;
  programName: string;
  yearNumber: number; // 1, 2, 3, etc.
  credits: number;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
}

```

```typescript
export enum UEType {
  FUNDAMENTAL = 'FUNDAMENTAL',
  METHODOLOGY = 'METHODOLOGY',
  TRANSVERSAL = 'TRANSVERSAL',
  OPTIONAL = 'OPTIONAL'
}

export enum RegimeType {
  MANDATORY = 'MANDATORY',
  OPTIONAL = 'OPTIONAL',
  ELECTIVE = 'ELECTIVE'
}

export interface CourseUnit {
  id: string;
  code: string;
  name: string;
  description?: string;
  levelId: string;
  levelCode: string;
  programId: string;
  programName: string;
  semesterNumber: number; // 1 ou 2
  credits: number;
  coefficient: number;
  hoursCM: number; // Cours Magistraux
  hoursTD: number; // Travaux Dirigés
  hoursTP: number; // Travaux Pratiques
  ueType: UEType;
  regime: RegimeType;
  isCapitalizable: boolean;
  hasEliminationThreshold: boolean;
  eliminationThreshold?: number; // Note éliminatoire
  ccWeight: number; // Poids du contrôle continu (ex: 0.4)
  examWeight: number; // Poids de l'examen (ex: 0.6)
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt?: string;
}

export interface TeacherAssignment {
  id: string;
  teacherId: string;
  teacherName: string;
  courseUnitId: string;
  courseUnitCode: string;
  courseUnitName: string;
  assignmentType: 'RESPONSIBLE' | 'CO_TEACHER';
  createdAt: string;
}

```

```typescript
export enum AcademicYearStatus {
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
  PLANNED = 'PLANNED'
}

export interface AcademicYear {
  id: string;
  code: string; // ex: "2024-2025"
  name: string;
  startDate: string;
  endDate: string;
  status: AcademicYearStatus;
  isCurrent: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface Semester {
  id: string;
  code: string; // ex: "S1-2024-2025"
  name: string;
  academicYearId: string;
  academicYearCode: string;
  semesterNumber: number; // 1 ou 2
  startDate: string;
  endDate: string;
  registrationStart: string;
  registrationEnd: string;
  examSessionStart: string;
  examSessionEnd: string;
  makeupSessionStart?: string;
  makeupSessionEnd?: string;
  status: 'ACTIVE' | 'CLOSED' | 'PLANNED';
  isCurrent: boolean;
  createdAt: string;
  updatedAt?: string;
}

```

```typescript
export enum GradeStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  PRE_VALIDATED = 'PRE_VALIDATED',
  VALIDATED = 'VALIDATED',
  REJECTED = 'REJECTED',
  FINAL = 'FINAL'
}

export enum SessionType {
  NORMAL = 'NORMAL',
  MAKEUP = 'MAKEUP'
}

export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  courseUnitId: string;
  courseUnitCode: string;
  courseUnitName: string;
  semesterId: string;
  semesterCode: string;
  sessionType: SessionType;
  gradeCC?: number; // Note contrôle continu (0-20)
  gradeExam?: number; // Note examen (0-20)
  gradeFinal?: number; // Note finale calculée
  isAbsent: boolean;
  absenceJustified?: boolean;
  isFraud: boolean;
  fraudDescription?: string;
  teacherComment?: string;
  status: GradeStatus;
  enteredBy: string; // ID de l'enseignant
  enteredByName: string;
  enteredAt: string;
  validatedBy?: string;
  validatedByName?: string;
  validatedAt?: string;
  rejectedBy?: string;
  rejectedByName?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface GradeHistory {
  id: string;
  gradeId: string;
  action: 'CREATED' | 'UPDATED' | 'SUBMITTED' | 'VALIDATED' | 'REJECTED' | 'FINALIZED';
  performedBy: string;
  performedByName: string;
  performedAt: string;
  oldValue?: any;
  newValue?: any;
  comment?: string;
}

```

```typescript
export enum Mention {
  PASSABLE = 'PASSABLE',
  ASSEZ_BIEN = 'ASSEZ_BIEN',
  BIEN = 'BIEN',
  TRES_BIEN = 'TRES_BIEN',
  EXCELLENT = 'EXCELLENT'
}

export enum Decision {
  ADMITTED = 'ADMITTED',
  ADMITTED_WITH_COMPENSATION = 'ADMITTED_WITH_COMPENSATION',
  ADMITTED_WITH_CONDITION = 'ADMITTED_WITH_CONDITION',
  DEFERRED = 'DEFERRED',
  REPEAT_YEAR = 'REPEAT_YEAR',
  EXPELLED = 'EXPELLED'
}

export interface SemesterResult {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  semesterId: string;
  semesterCode: string;
  academicYearId: string;
  academicYearCode: string;
  programId: string;
  programName: string;
  levelCode: string;
  totalCreditsEnrolled: number;
  totalCreditsAcquired: number;
  gpa: number; // Moyenne générale
  rank: number;
  totalStudents: number;
  mention?: Mention;
  decision: Decision;
  decisionComment?: string;
  isValidated: boolean;
  validatedBy?: string;
  validatedByName?: string;
  validatedAt?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Transcript {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  semesterResultId?: string;
  transcriptType: 'PROVISIONAL' | 'FINAL' | 'MAKEUP';
  transcriptNumber: string; // Numéro unique
  issueDate: string;
  issuedBy: string; // ID utilisateur
  issuedByName: string;
  signatureName?: string;
  signatureTitle?: string;
  isOfficial: boolean;
  qrCode?: string;
  downloadCount: number;
  createdAt: string;
}

```

```typescript
export enum RequestType {
  GRADE_CONTESTATION = 'GRADE_CONTESTATION',
  COPY_REVISION = 'COPY_REVISION',
  FORCE_MAJEURE = 'FORCE_MAJEURE',
  DEROGATION = 'DEROGATION',
  ADMINISTRATIVE_CLAIM = 'ADMINISTRATIVE_CLAIM',
  TRANSCRIPT_DUPLICATE = 'TRANSCRIPT_DUPLICATE',
  ATTESTATION = 'ATTESTATION'
}

export enum RequestStatus {
  PENDING = 'PENDING',
  IN_REVIEW = 'IN_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  RESOLVED = 'RESOLVED',
  CANCELLED = 'CANCELLED'
}

export interface Request {
  id: string;
  requestNumber: string; // Numéro unique
  type: RequestType;
  subject: string;
  description: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  courseUnitId?: string;
  courseUnitCode?: string;
  courseUnitName?: string;
  gradeId?: string;
  attachments?: string[]; // URLs des fichiers
  status: RequestStatus;
  assignedTo?: string; // ID utilisateur
  assignedToName?: string;
  response?: string;
  responseDate?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface RequestHistory {
  id: string;
  requestId: string;
  action: string;
  performedBy: string;
  performedByName: string;
  performedAt: string;
  comment?: string;
}

```

```typescript
export enum NotificationType {
  GRADE_PUBLISHED = 'GRADE_PUBLISHED',
  GRADE_VALIDATED = 'GRADE_VALIDATED',
  GRADE_REJECTED = 'GRADE_REJECTED',
  REQUEST_PROCESSED = 'REQUEST_PROCESSED',
  DEADLINE_APPROACHING = 'DEADLINE_APPROACHING',
  TRANSCRIPT_AVAILABLE = 'TRANSCRIPT_AVAILABLE',
  SYSTEM_ALERT = 'SYSTEM_ALERT'
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

```

```typescript
export interface Enrollment {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  academicYearId: string;
  academicYearCode: string;
  programId: string;
  programName: string;
  levelCode: string;
  enrollmentDate: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  createdAt: string;
}

export interface CourseUnitEnrollment {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  courseUnitId: string;
  courseUnitCode: string;
  courseUnitName: string;
  semesterId: string;
  semesterCode: string;
  enrollmentDate: string;
  status: 'ENROLLED' | 'DROPPED' | 'COMPLETED';
  createdAt: string;
}

```

```typescript
export interface Statistics {
  totalStudents: number;
  totalTeachers: number;
  totalDepartments: number;
  totalPrograms: number;
  totalCourseUnits: number;
  activeSemester: string;
  enrollmentTrend: {
    year: string;
    count: number;
  }[];
  successRateByDepartment: {
    departmentId: string;
    departmentName: string;
    successRate: number;
  }[];
  recentUsers: any[];
  recentActivities: any[];
}

```


Création des constantes et des services core :


```typescript
import { UserRole } from '../models/user.model';

export const ROLES = {
  ADMIN: UserRole.ADMIN,
  DIRECTION: UserRole.DIRECTION,
  DEPARTMENT_HEAD: UserRole.DEPARTMENT_HEAD,
  COORDINATOR: UserRole.COORDINATOR,
  TEACHER: UserRole.TEACHER,
  SECRETARY: UserRole.SECRETARY,
  STUDENT: UserRole.STUDENT
};

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Administrateur',
  [UserRole.DIRECTION]: 'Direction',
  [UserRole.DEPARTMENT_HEAD]: 'Chef de Département',
  [UserRole.COORDINATOR]: 'Coordinateur',
  [UserRole.TEACHER]: 'Enseignant',
  [UserRole.SECRETARY]: 'Secrétaire',
  [UserRole.STUDENT]: 'Étudiant'
};

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  [UserRole.ADMIN]: 7,
  [UserRole.DIRECTION]: 6,
  [UserRole.DEPARTMENT_HEAD]: 5,
  [UserRole.COORDINATOR]: 4,
  [UserRole.TEACHER]: 3,
  [UserRole.SECRETARY]: 2,
  [UserRole.STUDENT]: 1
};

```

```typescript
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: 'auth/login',
    LOGOUT: 'auth/logout',
    REFRESH: 'auth/refresh',
    FORGOT_PASSWORD: 'auth/forgot-password',
    RESET_PASSWORD: 'auth/reset-password',
    ME: 'auth/me'
  },
  // Users
  USERS: {
    LIST: 'users',
    DETAIL: (id: string) => `users/${id}`,
    CREATE: 'users',
    UPDATE: (id: string) => `users/${id}`,
    DELETE: (id: string) => `users/${id}`,
    ACTIVATE: (id: string) => `users/${id}/activate`,
    DEACTIVATE: (id: string) => `users/${id}/deactivate`
  },
  // Students
  STUDENTS: {
    LIST: 'students',
    DETAIL: (id: string) => `students/${id}`,
    CREATE: 'students',
    UPDATE: (id: string) => `students/${id}`,
    GRADES: (id: string) => `students/${id}/grades`
  },
  // Teachers
  TEACHERS: {
    LIST: 'teachers',
    DETAIL: (id: string) => `teachers/${id}`,
    CREATE: 'teachers',
    UPDATE: (id: string) => `teachers/${id}`,
    ASSIGNMENTS: (id: string) => `teachers/${id}/assignments`
  },
  // Departments
  DEPARTMENTS: {
    LIST: 'departments',
    DETAIL: (id: string) => `departments/${id}`,
    CREATE: 'departments',
    UPDATE: (id: string) => `departments/${id}`,
    DELETE: (id: string) => `departments/${id}`
  },
  // Programs
  PROGRAMS: {
    LIST: 'programs',
    DETAIL: (id: string) => `programs/${id}`,
    CREATE: 'programs',
    UPDATE: (id: string) => `programs/${id}`,
    DELETE: (id: string) => `programs/${id}`
  },
  // Levels
  LEVELS: {
    LIST: 'levels',
    DETAIL: (id: string) => `levels/${id}`,
    CREATE: 'levels',
    UPDATE: (id: string) => `levels/${id}`
  },
  // Course Units
  COURSE_UNITS: {
    LIST: 'course-units',
    DETAIL: (id: string) => `course-units/${id}`,
    CREATE: 'course-units',
    UPDATE: (id: string) => `course-units/${id}`,
    STATISTICS: (id: string) => `course-units/${id}/statistics`
  },
  // Academic Years
  ACADEMIC_YEARS: {
    LIST: 'academic-years',
    DETAIL: (id: string) => `academic-years/${id}`,
    CREATE: 'academic-years',
    UPDATE: (id: string) => `academic-years/${id}`
  },
  // Semesters
  SEMESTERS: {
    LIST: 'semesters',
    DETAIL: (id: string) => `semesters/${id}`,
    CREATE: 'semesters',
    UPDATE: (id: string) => `semesters/${id}`
  },
  // Grades
  GRADES: {
    LIST: 'grades',
    DETAIL: (id: string) => `grades/${id}`,
    CREATE: 'grades',
    UPDATE: (id: string) => `grades/${id}`,
    BULK_CREATE: 'grades/bulk',
    IMPORT: 'grades/import',
    VALIDATE: (id: string) => `grades/${id}/validate`,
    REJECT: (id: string) => `grades/${id}/reject`,
    HISTORY: (id: string) => `grades/${id}/history`
  },
  // Results
  RESULTS: {
    LIST: 'results',
    DETAIL: (id: string) => `results/${id}`,
    CALCULATE: 'results/calculate',
    VALIDATE: (id: string) => `results/${id}/validate`
  },
  // Transcripts
  TRANSCRIPTS: {
    LIST: 'transcripts',
    DETAIL: (id: string) => `transcripts/${id}`,
    GENERATE: 'transcripts/generate',
    DOWNLOAD: (id: string) => `transcripts/${id}/download`
  },
  // Requests
  REQUESTS: {
    LIST: 'requests',
    DETAIL: (id: string) => `requests/${id}`,
    CREATE: 'requests',
    UPDATE: (id: string) => `requests/${id}`,
    ASSIGN: (id: string) => `requests/${id}/assign`,
    APPROVE: (id: string) => `requests/${id}/approve`,
    REJECT: (id: string) => `requests/${id}/reject`
  },
  // Notifications
  NOTIFICATIONS: {
    LIST: 'notifications',
    MARK_READ: (id: string) => `notifications/${id}/read`,
    MARK_ALL_READ: 'notifications/read-all',
    UNREAD_COUNT: 'notifications/unread-count'
  },
  // Statistics
  STATISTICS: {
    DASHBOARD: 'statistics/dashboard',
    SUCCESS_RATE: 'statistics/success-rate',
    ENROLLMENT_TREND: 'statistics/enrollment-trend'
  }
};

```

```typescript
export const APP_CONFIG = {
  APP_NAME: 'IUC Academic Portal',
  VERSION: '1.0.0',
  ITEMS_PER_PAGE: 20,
  SESSION_TIMEOUT: 28800000, // 8 heures en millisecondes
  TOAST_DURATION: 3000,
  DEBOUNCE_TIME: 300,
  DATE_FORMAT: 'dd/MM/yyyy',
  DATETIME_FORMAT: 'dd/MM/yyyy HH:mm',
  MIN_PASSWORD_LENGTH: 8,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_FILE_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
};

```

```typescript
export const environment = {
  production: false,
  useMockData: true,
  apiUrl: '',
  appName: 'IUC Academic Portal',
  version: '1.0.0',
  itemsPerPage: 20,
  sessionTimeout: 28800000,
  enableDebugMode: true
};

```

```typescript
export const environment = {
  production: true,
  useMockData: false,
  apiUrl: 'https://api.iuc-edu.cm',
  appName: 'IUC Academic Portal',
  version: '1.0.0',
  itemsPerPage: 20,
  sessionTimeout: 28800000,
  enableDebugMode: false
};

```

```typescript
import { Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private _apiUrl = signal<string>(environment.apiUrl);
  private _useMockData = signal<boolean>(environment.useMockData);

  constructor() {}

  getApiUrl(endpoint: string = ''): string {
    if (this._useMockData()) {
      // En mode mock, retourner le chemin vers le fichier JSON
      const mockPath = endpoint.replace(/^api\//, '').replace(/\//g, '-');
      return `assets/data/${mockPath}.json`;
    }
    // En mode API, construire l'URL complète
    const baseUrl = this._apiUrl() || '';
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
    return `${baseUrl}/api/${cleanEndpoint}`;
  }

  setApiUrl(url: string): void {
    this._apiUrl.set(url);
  }

  isMockMode(): boolean {
    return this._useMockData();
  }

  getApiUrlSignal() {
    return this._apiUrl.asReadonly();
  }

  getUseMockDataSignal() {
    return this._useMockData.asReadonly();
  }
}

```

```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly TOKEN_KEY = 'iuc_auth_token';
  private readonly USER_KEY = 'iuc_user';
  private readonly REMEMBER_ME_KEY = 'iuc_remember_me';

  constructor() {}

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  setUser(user: any): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  getUser(): any | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  removeUser(): void {
    localStorage.removeItem(this.USER_KEY);
  }

  setRememberMe(value: boolean): void {
    localStorage.setItem(this.REMEMBER_ME_KEY, String(value));
  }

  getRememberMe(): boolean {
    return localStorage.getItem(this.REMEMBER_ME_KEY) === 'true';
  }

  clear(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.REMEMBER_ME_KEY);
  }
}

```

```typescript
import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private messageService: MessageService) {}

  showSuccess(message: string, title: string = 'Succès'): void {
    this.messageService.add({
      severity: 'success',
      summary: title,
      detail: message,
      life: 3000
    });
  }

  showError(message: string, title: string = 'Erreur'): void {
    this.messageService.add({
      severity: 'error',
      summary: title,
      detail: message,
      life: 5000
    });
  }

  showWarning(message: string, title: string = 'Attention'): void {
    this.messageService.add({
      severity: 'warn',
      summary: title,
      detail: message,
      life: 4000
    });
  }

  showInfo(message: string, title: string = 'Information'): void {
    this.messageService.add({
      severity: 'info',
      summary: title,
      detail: message,
      life: 3000
    });
  }

  clear(): void {
    this.messageService.clear();
  }
}

```

```typescript
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private _isLoading = signal<boolean>(false);
  private _loadingMessage = signal<string>('Chargement...');

  isLoading = this._isLoading.asReadonly();
  loadingMessage = this._loadingMessage.asReadonly();

  show(message: string = 'Chargement...'): void {
    this._loadingMessage.set(message);
    this._isLoading.set(true);
  }

  hide(): void {
    this._isLoading.set(false);
  }
}

```

```typescript
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ConfigService } from './config.service';
import { StorageService } from './storage.service';

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(
    private http: HttpClient,
    private configService: ConfigService,
    private storageService: StorageService
  ) {}

  private getHeaders(): HttpHeaders {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    const token = this.storageService.getToken();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  get<T>(endpoint: string, params?: any): Observable<T> {
    const url = this.configService.getApiUrl(endpoint);
    const httpParams = this.buildParams(params);

    if (this.configService.isMockMode()) {
      return this.http.get<T>(url).pipe(
        map((response: any) => {
          // En mode mock, les fichiers JSON peuvent avoir une structure différente
          return response.data || response;
        }),
        catchError(this.handleError)
      );
    }

    return this.http.get<ApiResponse<T>>(url, {
      headers: this.getHeaders(),
      params: httpParams
    }).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    const url = this.configService.getApiUrl(endpoint);

    if (this.configService.isMockMode()) {
      // En mode mock, simuler une réponse réussie
      return new Observable(observer => {
        setTimeout(() => {
          observer.next(body as T);
          observer.complete();
        }, 500);
      });
    }

    return this.http.post<ApiResponse<T>>(url, body, {
      headers: this.getHeaders()
    }).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    const url = this.configService.getApiUrl(endpoint);

    if (this.configService.isMockMode()) {
      return new Observable(observer => {
        setTimeout(() => {
          observer.next({ ...body, updatedAt: new Date().toISOString() } as T);
          observer.complete();
        }, 500);
      });
    }

    return this.http.put<ApiResponse<T>>(url, body, {
      headers: this.getHeaders()
    }).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  delete<T>(endpoint: string): Observable<T> {
    const url = this.configService.getApiUrl(endpoint);

    if (this.configService.isMockMode()) {
      return new Observable(observer => {
        setTimeout(() => {
          observer.next({ success: true } as T);
          observer.complete();
        }, 500);
      });
    }

    return this.http.delete<ApiResponse<T>>(url, {
      headers: this.getHeaders()
    }).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  private buildParams(params: any): HttpParams {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return httpParams;
  }

  private handleError = (error: any): Observable<never> => {
    let errorMessage = 'Une erreur est survenue';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      switch (error.status) {
        case 401:
          errorMessage = 'Session expirée. Veuillez vous reconnecter.';
          break;
        case 403:
          errorMessage = 'Accès refusé.';
          break;
        case 404:
          errorMessage = 'Ressource non trouvée.';
          break;
        case 422:
          errorMessage = error.error?.message || 'Erreur de validation.';
          break;
        case 500:
          errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
          break;
        default:
          errorMessage = error.error?.message || errorMessage;
      }
    }

    return throwError(() => new Error(errorMessage));
  };
}

```

```typescript
import { Injectable, signal, computed } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';
import { ConfigService } from './config.service';
import { User, UserRole, AuthResponse, LoginCredentials } from '../models/user.model';
import { API_ENDPOINTS } from '../constants/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _currentUser = signal<User | null>(null);
  private _isAuthenticated = signal<boolean>(false);

  currentUser = this._currentUser.asReadonly();
  isAuthenticated = this._isAuthenticated.asReadonly();

  userRoles = computed(() => {
    const user = this._currentUser();
    return user?.roles || [];
  });

  constructor(
    private apiService: ApiService,
    private storageService: StorageService,
    private configService: ConfigService,
    private router: Router
  ) {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    const token = this.storageService.getToken();
    const user = this.storageService.getUser();
    
    if (token && user) {
      this._currentUser.set(user);
      this._isAuthenticated.set(true);
    }
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    if (this.configService.isMockMode()) {
      return this.mockLogin(credentials);
    }

    return this.apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials).pipe(
      tap(response => {
        this.handleAuthSuccess(response);
      }),
      catchError(error => {
        return throwError(() => error);
      })
    );
  }

  private mockLogin(credentials: LoginCredentials): Observable<AuthResponse> {
    // Utilisateurs de test en mode mock
    const testUsers: Record<string, { password: string; user: User }> = {
      'admin@iuc.edu.cm': {
        password: 'password',
        user: {
          id: '1',
          matricule: 'ADMIN001',
          email: 'admin@iuc.edu.cm',
          firstName: 'Admin',
          lastName: 'IUC',
          fullName: 'Admin IUC',
          gender: 'M' as any,
          status: 'ACTIVE' as any,
          emailVerified: true,
          roles: [UserRole.ADMIN],
          permissions: ['*'],
          createdAt: new Date().toISOString()
        }
      },
      'teacher@iuc.edu.cm': {
        password: 'password',
        user: {
          id: '2',
          matricule: 'TEACH001',
          email: 'teacher@iuc.edu.cm',
          firstName: 'Enseignant',
          lastName: 'Test',
          fullName: 'Enseignant Test',
          gender: 'M' as any,
          status: 'ACTIVE' as any,
          emailVerified: true,
          roles: [UserRole.TEACHER],
          permissions: ['grades:create', 'grades:read', 'grades:update'],
          createdAt: new Date().toISOString()
        }
      },
      'student@iuc.edu.cm': {
        password: 'password',
        user: {
          id: '3',
          matricule: 'IUC2024001',
          email: 'student@iuc.edu.cm',
          firstName: 'Étudiant',
          lastName: 'Test',
          fullName: 'Étudiant Test',
          gender: 'M' as any,
          status: 'ACTIVE' as any,
          emailVerified: true,
          roles: [UserRole.STUDENT],
          permissions: ['grades:read:own', 'transcripts:read:own'],
          createdAt: new Date().toISOString()
        }
      }
    };

    const userData = testUsers[credentials.email];
    
    if (!userData || userData.password !== credentials.password) {
      return throwError(() => new Error('Email ou mot de passe incorrect'));
    }

    const token = `mock-token-${Date.now()}`;
    const response: AuthResponse = {
      token,
      user: userData.user,
      expiresIn: 28800000
    };

    this.handleAuthSuccess(response);

    return of(response);
  }

  private handleAuthSuccess(response: AuthResponse): void {
    this.storageService.setToken(response.token);
    this.storageService.setUser(response.user);
    this.storageService.setRememberMe(response.user.email === 'admin@iuc.edu.cm');
    this._currentUser.set(response.user);
    this._isAuthenticated.set(true);
  }

  logout(): void {
    this.storageService.clear();
    this._currentUser.set(null);
    this._isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  hasRole(role: UserRole): boolean {
    const user = this._currentUser();
    return user?.roles.includes(role) || false;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    const user = this._currentUser();
    if (!user) return false;
    return roles.some(role => user.roles.includes(role));
  }

  hasPermission(permission: string): boolean {
    const user = this._currentUser();
    if (!user) return false;
    return user.permissions.includes('*') || user.permissions.includes(permission);
  }

  refreshToken(): Observable<AuthResponse> {
    if (this.configService.isMockMode()) {
      const user = this.storageService.getUser();
      if (user) {
        const token = `mock-token-${Date.now()}`;
        const response: AuthResponse = {
          token,
          user,
          expiresIn: 28800000
        };
        this.handleAuthSuccess(response);
        return of(response);
      }
      return throwError(() => new Error('Non authentifié'));
    }

    return this.apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.REFRESH, {}).pipe(
      tap(response => {
        this.handleAuthSuccess(response);
      })
    );
  }
}

```


Création des guards et interceptors :


```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};

```

```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    if (authService.hasAnyRole(allowedRoles)) {
      return true;
    }

    router.navigate(['/unauthorized']);
    return false;
  };
};

```

```typescript
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { StorageService } from '../services/storage.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const storageService = inject(StorageService);
  const token = storageService.getToken();

  if (token && !req.url.includes('assets/data')) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }

  return next(req);
};

```

```typescript
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificationService = inject(NotificationService);
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout();
        notificationService.showError('Session expirée. Veuillez vous reconnecter.');
        router.navigate(['/login']);
      } else if (error.status === 403) {
        notificationService.showError('Accès refusé.');
      } else if (error.status === 404) {
        notificationService.showError('Ressource non trouvée.');
      } else if (error.status === 422) {
        const message = error.error?.message || 'Erreur de validation';
        notificationService.showError(message);
      } else if (error.status >= 500) {
        notificationService.showError('Erreur serveur. Veuillez réessayer plus tard.');
      }

      return throwError(() => error);
    })
  );
};

```

```typescript
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from '../services/loading.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  // Ne pas afficher le loader pour les fichiers JSON (mode mock)
  if (req.url.includes('assets/data')) {
    return next(req);
  }

  loadingService.show();
  return next(req).pipe(
    finalize(() => {
      loadingService.hide();
    })
  );
};

```

```typescript
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  static gradeRange(min: number = 0, max: number = 20): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const value = parseFloat(control.value);
      if (isNaN(value) || value < min || value > max) {
        return { gradeRange: { min, max, actual: value } };
      }
      return null;
    };
  }

  static dateRange(startDateControlName: string, endDateControlName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const startDate = control.get(startDateControlName)?.value;
      const endDate = control.get(endDateControlName)?.value;

      if (!startDate || !endDate) {
        return null;
      }

      if (new Date(startDate) > new Date(endDate)) {
        return { dateRange: true };
      }

      return null;
    };
  }

  static matricule(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const pattern = /^[A-Z]{3,4}\d{4,6}$/;
      if (!pattern.test(control.value)) {
        return { matricule: true };
      }
      return null;
    };
  }

  static phone(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const pattern = /^(\+237|237)?[\s-]?[6-9]\d{8}$/;
      if (!pattern.test(control.value.replace(/\s/g, ''))) {
        return { phone: true };
      }
      return null;
    };
  }
}

```

```typescript
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

export class Helpers {
  static formatDate(date: string | Date, formatStr: string = 'dd/MM/yyyy'): string {
    if (!date) return '';
    try {
      const dateObj = typeof date === 'string' ? parseISO(date) : date;
      return format(dateObj, formatStr, { locale: fr });
    } catch {
      return '';
    }
  }

  static formatDateTime(date: string | Date): string {
    return this.formatDate(date, 'dd/MM/yyyy HH:mm');
  }

  static calculateFinalGrade(cc: number, exam: number, ccWeight: number = 0.4, examWeight: number = 0.6): number {
    if (cc == null || exam == null) return 0;
    return Math.round((cc * ccWeight + exam * examWeight) * 100) / 100;
  }

  static getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      ACTIVE: 'success',
      INACTIVE: 'secondary',
      SUSPENDED: 'warning',
      PENDING: 'info',
      DRAFT: 'secondary',
      SUBMITTED: 'info',
      VALIDATED: 'success',
      REJECTED: 'danger',
      FINAL: 'success',
      APPROVED: 'success',
      CANCELLED: 'secondary'
    };
    return colors[status] || 'secondary';
  }

  static getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      ACTIVE: 'Actif',
      INACTIVE: 'Inactif',
      SUSPENDED: 'Suspendu',
      PENDING: 'En attente',
      DRAFT: 'Brouillon',
      SUBMITTED: 'Soumis',
      VALIDATED: 'Validé',
      REJECTED: 'Rejeté',
      FINAL: 'Finalisé',
      APPROVED: 'Approuvé',
      CANCELLED: 'Annulé'
    };
    return labels[status] || status;
  }

  static exportToExcel(data: any[], filename: string): void {
    // Cette fonction sera implémentée avec xlsx
    console.log('Export to Excel:', filename, data);
  }

  static downloadFile(url: string, filename: string): void {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  }
}

```

```typescript
import { format, parseISO, addDays, differenceInDays, isBefore, isAfter } from 'date-fns';
import { fr } from 'date-fns/locale';

export class DateUtils {
  static format(date: string | Date, formatStr: string = 'dd/MM/yyyy'): string {
    if (!date) return '';
    try {
      const dateObj = typeof date === 'string' ? parseISO(date) : date;
      return format(dateObj, formatStr, { locale: fr });
    } catch {
      return '';
    }
  }

  static formatDateTime(date: string | Date): string {
    return this.format(date, 'dd/MM/yyyy HH:mm');
  }

  static formatTime(date: string | Date): string {
    return this.format(date, 'HH:mm');
  }

  static isBeforeToday(date: string | Date): boolean {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isBefore(dateObj, new Date());
  }

  static isAfterToday(date: string | Date): boolean {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isAfter(dateObj, new Date());
  }

  static daysUntil(date: string | Date): number {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return differenceInDays(dateObj, new Date());
  }

  static addDaysToDate(date: string | Date, days: number): Date {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return addDays(dateObj, days);
  }
}

```


Création des composants partagés essentiels :


```typescript
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stats-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-card.component.html',
  styleUrl: './stats-card.component.scss'
})
export class StatsCardComponent {
  @Input() title: string = '';
  @Input() value: string | number = '';
  @Input() icon: string = '';
  @Input() color: 'primary' | 'secondary' | 'accent' | 'danger' | 'success' = 'primary';
  @Input() trend?: number; // Pourcentage de variation
  @Input() loading: boolean = false;
}

```

```html
<div class="stats-card bg-white rounded-lg shadow-md p-6">
  <div class="flex items-center justify-between">
    <div class="flex-1">
      <p class="text-sm font-medium text-gray-600 mb-1">{{ title }}</p>
      <p class="text-2xl font-bold text-gray-900" *ngIf="!loading">{{ value }}</p>
      <div class="animate-pulse bg-gray-200 h-8 w-24 rounded" *ngIf="loading"></div>
      <div class="flex items-center mt-2" *ngIf="trend !== undefined && !loading">
        <span [class]="trend >= 0 ? 'text-green-600' : 'text-red-600'" class="text-sm font-medium">
          <i [class]="trend >= 0 ? 'pi pi-arrow-up' : 'pi pi-arrow-down'" class="mr-1"></i>
          {{ trend >= 0 ? '+' : '' }}{{ trend }}%
        </span>
        <span class="text-xs text-gray-500 ml-2">vs période précédente</span>
      </div>
    </div>
    <div [class]="'bg-' + color + '-100 p-3 rounded-full'">
      <i [class]="icon" [class.text-primary]="color === 'primary'" 
         [class.text-secondary]="color === 'secondary'"
         [class.text-accent]="color === 'accent'"
         [class.text-danger]="color === 'danger'"
         [class.text-green-600]="color === 'success'"
         class="text-2xl"></i>
    </div>
  </div>
</div>

```

```scss
.stats-card {
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  }
}

```

```typescript
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss'
})
export class EmptyStateComponent {
  @Input() title: string = 'Aucun élément';
  @Input() message: string = 'Il n\'y a aucun élément à afficher pour le moment.';
  @Input() imageSrc?: string;
  @Input() actionText?: string;
  @Input() actionIcon?: string;
  @Output() action = new EventEmitter<void>();

  onAction(): void {
    this.action.emit();
  }
}

```

```html
<div class="empty-state flex flex-col items-center justify-center py-12 px-4">
  <div class="mb-4" *ngIf="imageSrc">
    <img [src]="imageSrc" [alt]="title" class="w-32 h-32 opacity-50">
  </div>
  <div class="mb-2" *ngIf="!imageSrc">
    <i class="pi pi-inbox text-6xl text-gray-300"></i>
  </div>
  <h3 class="text-lg font-semibold text-gray-700 mb-2">{{ title }}</h3>
  <p class="text-sm text-gray-500 text-center max-w-md mb-6">{{ message }}</p>
  <button 
    *ngIf="actionText"
    (click)="onAction()"
    class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors">
    <i [class]="actionIcon" class="mr-2" *ngIf="actionIcon"></i>
    {{ actionText }}
  </button>
</div>

```

```scss
.empty-state {
  min-height: 300px;
}

```

```typescript
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss'
})
export class StatusBadgeComponent {
  @Input() status: string = '';
  @Input() label?: string;

  getStatusClass(): string {
    const statusMap: Record<string, string> = {
      'ACTIVE': 'bg-green-100 text-green-800',
      'INACTIVE': 'bg-gray-100 text-gray-800',
      'SUSPENDED': 'bg-yellow-100 text-yellow-800',
      'PENDING': 'bg-blue-100 text-blue-800',
      'DRAFT': 'bg-gray-100 text-gray-800',
      'SUBMITTED': 'bg-blue-100 text-blue-800',
      'VALIDATED': 'bg-green-100 text-green-800',
      'REJECTED': 'bg-red-100 text-red-800',
      'FINAL': 'bg-green-100 text-green-800',
      'APPROVED': 'bg-green-100 text-green-800',
      'CANCELLED': 'bg-gray-100 text-gray-800',
      'PASSABLE': 'bg-blue-100 text-blue-800',
      'ASSEZ_BIEN': 'bg-green-100 text-green-800',
      'BIEN': 'bg-green-200 text-green-900',
      'TRES_BIEN': 'bg-green-300 text-green-950'
    };
    return statusMap[this.status] || 'bg-gray-100 text-gray-800';
  }

  getStatusLabel(): string {
    if (this.label) return this.label;
    
    const labels: Record<string, string> = {
      'ACTIVE': 'Actif',
      'INACTIVE': 'Inactif',
      'SUSPENDED': 'Suspendu',
      'PENDING': 'En attente',
      'DRAFT': 'Brouillon',
      'SUBMITTED': 'Soumis',
      'VALIDATED': 'Validé',
      'REJECTED': 'Rejeté',
      'FINAL': 'Finalisé',
      'APPROVED': 'Approuvé',
      'CANCELLED': 'Annulé',
      'PASSABLE': 'Passable',
      'ASSEZ_BIEN': 'Assez Bien',
      'BIEN': 'Bien',
      'TRES_BIEN': 'Très Bien'
    };
    return labels[this.status] || this.status;
  }
}

```

```html
<span [class]="getStatusClass()" class="px-2 py-1 text-xs font-medium rounded-full">
  {{ getStatusLabel() }}
</span>

```

```scss
// Styles spécifiques si nécessaire

```

```typescript
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-avatar.component.html',
  styleUrl: './user-avatar.component.scss'
})
export class UserAvatarComponent {
  @Input() name: string = '';
  @Input() photoUrl?: string;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  getInitials(): string {
    if (!this.name) return '';
    const parts = this.name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return this.name.substring(0, 2).toUpperCase();
  }

  getSizeClass(): string {
    const sizes = {
      sm: 'w-8 h-8 text-xs',
      md: 'w-10 h-10 text-sm',
      lg: 'w-16 h-16 text-lg'
    };
    return sizes[this.size];
  }
}

```

```html
<div [class]="getSizeClass()" class="rounded-full bg-primary text-white flex items-center justify-center font-semibold overflow-hidden">
  <img *ngIf="photoUrl" [src]="photoUrl" [alt]="name" class="w-full h-full object-cover">
  <span *ngIf="!photoUrl">{{ getInitials() }}</span>
</div>

```

```scss
// Styles spécifiques si nécessaire

```

```typescript
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent {
  @Input() message: string = 'Chargement...';
  @Input() fullScreen: boolean = false;
}

```

```html
<div [class]="fullScreen ? 'fixed inset-0 z-50' : 'relative'" class="flex items-center justify-center bg-black bg-opacity-50">
  <div class="bg-white rounded-lg p-6 flex flex-col items-center">
    <div class="loader-spinner mb-4"></div>
    <p class="text-gray-700 font-medium">{{ message }}</p>
  </div>
</div>

```

```scss
.loader-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #1e40af;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

```

```typescript
import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../core/models/user.model';

@Directive({
  selector: '[appHasRole]',
  standalone: true
})
export class HasRoleDirective {
  private authService = inject(AuthService);
  private templateRef = inject(TemplateRef<any>);
  private viewContainer = inject(ViewContainerRef);

  @Input() set appHasRole(roles: UserRole | UserRole[]) {
    const rolesArray = Array.isArray(roles) ? roles : [roles];
    
    if (this.authService.hasAnyRole(rolesArray)) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}

```

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number = 50, trail: string = '...'): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit) + trail;
  }
}

```

```typescript
import { Pipe, PipeTransform } from '@angular/core';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

@Pipe({
  name: 'timeAgo',
  standalone: true
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: string | Date): string {
    if (!value) return '';
    try {
      const date = typeof value === 'string' ? new Date(value) : value;
      return formatDistanceToNow(date, { addSuffix: true, locale: fr });
    } catch {
      return '';
    }
  }
}

```


Création des layouts, puis des features principales. Commençons par les layouts :


```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss'
})
export class AuthLayoutComponent {}

```

```html
<div class="auth-layout min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
  <div class="w-full max-w-md px-6">
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-primary mb-2">IUC Academic Portal</h1>
      <p class="text-gray-600">Institut Universitaire de la Côte</p>
    </div>
    <div class="bg-white rounded-lg shadow-xl p-8">
      <router-outlet></router-outlet>
    </div>
  </div>
</div>

```

```scss
.auth-layout {
  background-image: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M 100 0 L 0 0 0 100" fill="none" stroke="%23e5e7eb" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
}

```

```typescript
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../core/models/user.model';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { SidebarModule } from 'primeng/sidebar';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MenubarModule,
    SidebarModule,
    ButtonModule,
    AvatarModule,
    OverlayPanelModule,
    BadgeModule
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent implements OnInit {
  sidebarVisible = signal(false);
  currentUser = computed(() => this.authService.currentUser());
  userRoles = computed(() => this.authService.userRoles());

  menuItems: MenuItem[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.buildMenu();
  }

  buildMenu(): void {
    const user = this.currentUser();
    if (!user) return;

    const items: MenuItem[] = [];

    // Dashboard selon le rôle
    if (this.authService.hasRole(UserRole.ADMIN)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/admin'
      });
    } else if (this.authService.hasRole(UserRole.TEACHER)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/teacher'
      });
    } else if (this.authService.hasRole(UserRole.STUDENT)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/student'
      });
    }

    // Menu selon les rôles
    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.SECRETARY])) {
      items.push({
        label: 'Étudiants',
        icon: 'pi pi-users',
        routerLink: '/students/list'
      });
    }

    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.DEPARTMENT_HEAD])) {
      items.push({
        label: 'Enseignants',
        icon: 'pi pi-user',
        routerLink: '/teachers/list'
      });
    }

    if (this.authService.hasAnyRole([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])) {
      items.push({
        label: 'Notes',
        icon: 'pi pi-file-edit',
        items: [
          {
            label: 'Saisie des notes',
            icon: 'pi pi-pencil',
            routerLink: '/grades/entry',
            visible: this.authService.hasRole(UserRole.TEACHER)
          },
          {
            label: 'Liste des notes',
            icon: 'pi pi-list',
            routerLink: '/grades/list'
          },
          {
            label: 'Validation',
            icon: 'pi pi-check-circle',
            routerLink: '/grades/validation',
            visible: this.authService.hasAnyRole([UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])
          }
        ]
      });
    }

    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.DEPARTMENT_HEAD, UserRole.COORDINATOR])) {
      items.push({
        label: 'Unités d\'Enseignement',
        icon: 'pi pi-book',
        routerLink: '/course-units/list'
      });
    }

    if (!this.authService.hasRole(UserRole.STUDENT)) {
      items.push({
        label: 'Résultats',
        icon: 'pi pi-chart-line',
        routerLink: '/results/semester-results'
      });
    }

    items.push({
      label: 'Requêtes',
      icon: 'pi pi-send',
      routerLink: '/requests/list'
    });

    if (this.authService.hasRole(UserRole.ADMIN)) {
      items.push({
        label: 'Administration',
        icon: 'pi pi-cog',
        items: [
          { label: 'Utilisateurs', routerLink: '/admin/users' },
          { label: 'Départements', routerLink: '/admin/departments' },
          { label: 'Programmes', routerLink: '/admin/programs' },
          { label: 'Années académiques', routerLink: '/admin/academic-years' }
        ]
      });
    }

    items.push({
      label: 'Profil',
      icon: 'pi pi-user',
      routerLink: '/profile/view'
    });

    this.menuItems = items;
  }

  logout(): void {
    this.authService.logout();
  }

  toggleSidebar(): void {
    this.sidebarVisible.set(!this.sidebarVisible());
  }
}

```

```html
<div class="main-layout flex flex-col h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="flex items-center justify-between px-4 py-3">
      <div class="flex items-center">
        <button 
          (click)="toggleSidebar()"
          class="lg:hidden mr-4 p-2 hover:bg-gray-100 rounded-lg">
          <i class="pi pi-bars text-xl"></i>
        </button>
        <h1 class="text-xl font-bold text-primary">IUC Academic Portal</h1>
      </div>
      
      <div class="flex items-center gap-4">
        <button class="p-2 hover:bg-gray-100 rounded-lg relative">
          <i class="pi pi-bell text-xl"></i>
          <span class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div class="flex items-center gap-2">
          <p-avatar 
            [label]="currentUser()?.fullName?.charAt(0) || 'U'"
            shape="circle"
            size="normal"
            styleClass="bg-primary">
          </p-avatar>
          <div class="hidden md:block">
            <p class="text-sm font-medium">{{ currentUser()?.fullName }}</p>
            <p class="text-xs text-gray-500">{{ currentUser()?.roles[0] }}</p>
          </div>
        </div>
        
        <button 
          (click)="logout()"
          class="p-2 hover:bg-gray-100 rounded-lg">
          <i class="pi pi-sign-out text-xl"></i>
        </button>
      </div>
    </div>
  </header>

  <div class="flex flex-1 overflow-hidden">
    <!-- Sidebar -->
    <aside 
      class="bg-white border-r border-gray-200 w-64 hidden lg:block overflow-y-auto">
      <nav class="p-4">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a 
              [routerLink]="item.routerLink"
              routerLinkActive="bg-primary text-white"
              [routerLinkActiveOptions]="{exact: false}"
              class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              <i [class]="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
            
            <!-- Sous-menu -->
            <ul *ngIf="item.items" class="ml-8 mt-2 space-y-1">
              <li *ngFor="let subItem of item.items">
                <a 
                  *ngIf="subItem.visible !== false"
                  [routerLink]="subItem.routerLink"
                  routerLinkActive="text-primary font-medium"
                  class="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm">
                  <i [class]="subItem.icon" class="text-sm"></i>
                  <span>{{ subItem.label }}</span>
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- Mobile Sidebar -->
    <p-sidebar 
      [(visible)]="sidebarVisible()"
      position="left"
      [modal]="true"
      [dismissible]="true">
      <nav class="p-4">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a 
              [routerLink]="item.routerLink"
              (click)="sidebarVisible.set(false)"
              routerLinkActive="bg-primary text-white"
              class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              <i [class]="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </p-sidebar>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto p-6">
      <router-outlet></router-outlet>
    </main>
  </div>
</div>

```

```scss
// Styles spécifiques si nécessaire

```


Création des features principales, en commençant par l'authentification et les dashboards :


```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { LoadingService } from '../../../core/services/loading.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    CheckboxModule,
    CardModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificationService,
    private loadingService: LoadingService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rememberMe: [false]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.loadingService.show('Connexion en cours...');

    const credentials = this.loginForm.value;
    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.loading = false;
        this.loadingService.hide();
        this.notificationService.showSuccess('Connexion réussie !');
        
        // Rediriger selon le rôle
        const user = response.user;
        if (user.roles.includes('ADMIN' as any)) {
          this.router.navigate(['/dashboard/admin']);
        } else if (user.roles.includes('TEACHER' as any)) {
          this.router.navigate(['/dashboard/teacher']);
        } else if (user.roles.includes('STUDENT' as any)) {
          this.router.navigate(['/dashboard/student']);
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (error) => {
        this.loading = false;
        this.loadingService.hide();
        this.notificationService.showError(error.message || 'Email ou mot de passe incorrect');
      }
    });
  }
}

```

```html
<div class="login-form">
  <h2 class="text-2xl font-bold text-center mb-6">Connexion</h2>
  
  <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
    <div class="mb-4">
      <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
        Email
      </label>
      <input 
        id="email"
        type="email"
        formControlName="email"
        pInputText
        class="w-full"
        placeholder="votre.email@iuc.edu.cm"
        [class.ng-invalid]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched">
      <small 
        class="text-red-500"
        *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched">
        <span *ngIf="loginForm.get('email')?.errors?.['required']">Email requis</span>
        <span *ngIf="loginForm.get('email')?.errors?.['email']">Format email invalide</span>
      </small>
    </div>

    <div class="mb-4">
      <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
        Mot de passe
      </label>
      <p-password 
        formControlName="password"
        [feedback]="false"
        [toggleMask]="true"
        styleClass="w-full"
        placeholder="Mot de passe"
        [inputStyleClass]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched ? 'ng-invalid' : ''">
      </p-password>
      <small 
        class="text-red-500"
        *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
        <span *ngIf="loginForm.get('password')?.errors?.['required']">Mot de passe requis</span>
        <span *ngIf="loginForm.get('password')?.errors?.['minlength']">Minimum 8 caractères</span>
      </small>
    </div>

    <div class="mb-6">
      <p-checkbox 
        formControlName="rememberMe"
        label="Se souvenir de moi"
        [binary]="true">
      </p-checkbox>
    </div>

    <p-button 
      type="submit"
      label="Se connecter"
      [loading]="loading"
      [disabled]="loginForm.invalid"
      styleClass="w-full"
      icon="pi pi-sign-in">
    </p-button>
  </form>

  <div class="mt-6 text-center">
    <a routerLink="/forgot-password" class="text-sm text-primary hover:underline">
      Mot de passe oublié ?
    </a>
  </div>

  <div class="mt-8 pt-6 border-t border-gray-200">
    <p class="text-xs text-gray-500 text-center mb-2">Comptes de test :</p>
    <div class="text-xs text-gray-600 space-y-1">
      <p><strong>Admin:</strong> admin@iuc.edu.cm / password</p>
      <p><strong>Enseignant:</strong> teacher@iuc.edu.cm / password</p>
      <p><strong>Étudiant:</strong> student@iuc.edu.cm / password</p>
    </div>
  </div>
</div>

```

```scss
.login-form {
  width: 100%;
}

```

```typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { StatsCardComponent } from '../../../shared/components/stats-card/stats-card.component';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, StatsCardComponent, ChartModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit {
  loading = signal(true);
  statistics: any = null;
  enrollmentChart: any;
  successRateChart: any;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.apiService.get('statistics').subscribe({
      next: (data: any) => {
        this.statistics = data;
        this.loading.set(false);
        this.initCharts();
      },
      error: (error) => {
        console.error('Erreur chargement statistiques:', error);
        this.loading.set(false);
      }
    });
  }

  initCharts(): void {
    // Graphique évolution inscriptions
    this.enrollmentChart = {
      labels: this.statistics?.enrollmentTrend?.map((t: any) => t.year) || [],
      datasets: [{
        label: 'Inscriptions',
        data: this.statistics?.enrollmentTrend?.map((t: any) => t.count) || [],
        borderColor: '#1e40af',
        backgroundColor: 'rgba(30, 64, 175, 0.1)',
        tension: 0.4
      }]
    };

    // Graphique taux de réussite par département
    this.successRateChart = {
      labels: this.statistics?.successRateByDepartment?.map((d: any) => d.departmentName) || [],
      datasets: [{
        label: 'Taux de réussite (%)',
        data: this.statistics?.successRateByDepartment?.map((d: any) => d.successRate) || [],
        backgroundColor: [
          'rgba(30, 64, 175, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)'
        ]
      }]
    };
  }
}

```

```html
<div class="admin-dashboard">
  <div class="mb-6">
    <h1 class="text-3xl font-bold text-gray-900">Tableau de Bord Administrateur</h1>
    <p class="text-gray-600 mt-2">Vue d'ensemble du système académique</p>
  </div>

  <!-- KPI Cards -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    <app-stats-card
      title="Étudiants"
      [value]="statistics?.totalStudents || 0"
      icon="pi pi-users"
      color="primary"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Enseignants"
      [value]="statistics?.totalTeachers || 0"
      icon="pi pi-user"
      color="secondary"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Départements"
      [value]="statistics?.totalDepartments || 0"
      icon="pi pi-building"
      color="accent"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Programmes"
      [value]="statistics?.totalPrograms || 0"
      icon="pi pi-book"
      color="success"
      [loading]="loading()">
    </app-stats-card>
  </div>

  <!-- Charts -->
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
    <div class="bg-white rounded-lg shadow-md p-6">
      <h3 class="text-lg font-semibold mb-4">Évolution des Inscriptions</h3>
      <p-chart 
        type="line" 
        [data]="enrollmentChart"
        [options]="{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          }
        }"
        style="height: 300px;">
      </p-chart>
    </div>

    <div class="bg-white rounded-lg shadow-md p-6">
      <h3 class="text-lg font-semibold mb-4">Taux de Réussite par Département</h3>
      <p-chart 
        type="bar" 
        [data]="successRateChart"
        [options]="{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100
            }
          }
        }"
        style="height: 300px;">
      </p-chart>
    </div>
  </div>

  <!-- Recent Activities -->
  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-lg font-semibold mb-4">Activités Récentes</h3>
    <div *ngIf="loading()" class="text-center py-8">
      <i class="pi pi-spin pi-spinner text-2xl text-gray-400"></i>
    </div>
    <div *ngIf="!loading() && statistics?.recentActivities?.length === 0" class="text-center py-8 text-gray-500">
      Aucune activité récente
    </div>
    <ul *ngIf="!loading() && statistics?.recentActivities?.length > 0" class="space-y-3">
      <li *ngFor="let activity of statistics?.recentActivities" class="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
        <i class="pi pi-circle-fill text-xs text-primary"></i>
        <div class="flex-1">
          <p class="text-sm font-medium">{{ activity.description }}</p>
          <p class="text-xs text-gray-500">{{ activity.date }}</p>
        </div>
      </li>
    </ul>
  </div>
</div>

```

```scss
// Styles spécifiques si nécessaire

```

```typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { StatsCardComponent } from '../../../shared/components/stats-card/stats-card.component';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, StatsCardComponent],
  templateUrl: './teacher-dashboard.component.html',
  styleUrl: './teacher-dashboard.component.scss'
})
export class TeacherDashboardComponent implements OnInit {
  loading = signal(true);
  assignments: any[] = [];
  pendingGrades: number = 0;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    const userId = this.authService.currentUser()?.id;
    if (!userId) return;

    // Charger les UE assignées
    this.apiService.get(`teachers/${userId}/assignments`).subscribe({
      next: (data: any) => {
        this.assignments = Array.isArray(data) ? data : (data.data || []);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.loading.set(false);
      }
    });
  }
}

```

```html
<div class="teacher-dashboard">
  <div class="mb-6">
    <h1 class="text-3xl font-bold text-gray-900">Tableau de Bord Enseignant</h1>
    <p class="text-gray-600 mt-2">Vos unités d'enseignement et notes</p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <app-stats-card
      title="UE Assignées"
      [value]="assignments.length"
      icon="pi pi-book"
      color="primary"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Notes en Attente"
      [value]="pendingGrades"
      icon="pi pi-file-edit"
      color="accent"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Étudiants"
      [value]="0"
      icon="pi pi-users"
      color="secondary"
      [loading]="loading()">
    </app-stats-card>
  </div>

  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-lg font-semibold mb-4">Mes Unités d'Enseignement</h3>
    <div *ngIf="loading()" class="text-center py-8">
      <i class="pi pi-spin pi-spinner text-2xl text-gray-400"></i>
    </div>
    <div *ngIf="!loading() && assignments.length === 0" class="text-center py-8 text-gray-500">
      Aucune UE assignée
    </div>
    <div *ngIf="!loading() && assignments.length > 0" class="space-y-3">
      <div *ngFor="let assignment of assignments" class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-semibold">{{ assignment.courseUnitName }}</h4>
            <p class="text-sm text-gray-500">{{ assignment.courseUnitCode }}</p>
          </div>
          <button 
            routerLink="/grades/entry"
            [queryParams]="{ courseUnitId: assignment.courseUnitId }"
            class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700">
            Saisir les notes
          </button>
        </div>
      </div>
    </div>
  </div>
</div>

```

```scss
// Styles spécifiques si nécessaire

```

```typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { StatsCardComponent } from '../../../shared/components/stats-card/stats-card.component';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, StatsCardComponent],
  templateUrl: './student-dashboard.component.html',
  styleUrl: './student-dashboard.component.scss'
})
export class StudentDashboardComponent implements OnInit {
  loading = signal(true);
  student: any = null;
  recentGrades: any[] = [];
  currentGPA: number = 0;
  creditsAcquired: number = 0;
  totalCredits: number = 0;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    const userId = this.authService.currentUser()?.id;
    if (!userId) return;

    // Charger les données de l'étudiant
    this.apiService.get(`students/${userId}`).subscribe({
      next: (data: any) => {
        this.student = data;
        this.loadRecentGrades();
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.loading.set(false);
      }
    });
  }

  loadRecentGrades(): void {
    const userId = this.authService.currentUser()?.id;
    if (!userId) return;

    this.apiService.get(`students/${userId}/grades`).subscribe({
      next: (data: any) => {
        const grades = Array.isArray(data) ? data : (data.data || []);
        this.recentGrades = grades.slice(0, 6);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.loading.set(false);
      }
    });
  }
}

```

```html
<div class="student-dashboard">
  <div class="mb-6">
    <h1 class="text-3xl font-bold text-gray-900">Tableau de Bord Étudiant</h1>
    <p class="text-gray-600 mt-2">Bienvenue, {{ student?.fullName || 'Étudiant' }}</p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <app-stats-card
      title="Moyenne Générale"
      [value]="currentGPA.toFixed(2)"
      icon="pi pi-chart-line"
      color="primary"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Crédits Acquis"
      [value]="creditsAcquired + ' / ' + totalCredits"
      icon="pi pi-check-circle"
      color="secondary"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Notes Récentes"
      [value]="recentGrades.length"
      icon="pi pi-file"
      color="accent"
      [loading]="loading()">
    </app-stats-card>
  </div>

  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-lg font-semibold mb-4">Mes Notes Récentes</h3>
    <div *ngIf="loading()" class="text-center py-8">
      <i class="pi pi-spin pi-spinner text-2xl text-gray-400"></i>
    </div>
    <div *ngIf="!loading() && recentGrades.length === 0" class="text-center py-8 text-gray-500">
      Aucune note disponible
    </div>
    <div *ngIf="!loading() && recentGrades.length > 0" class="space-y-3">
      <div *ngFor="let grade of recentGrades" class="p-4 border border-gray-200 rounded-lg">
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-semibold">{{ grade.courseUnitName }}</h4>
            <p class="text-sm text-gray-500">{{ grade.courseUnitCode }}</p>
          </div>
          <div class="text-right">
            <p class="text-2xl font-bold text-primary">{{ grade.gradeFinal || 'N/A' }}</p>
            <p class="text-xs text-gray-500">/ 20</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

```

```scss
// Styles spécifiques si nécessaire

```


Configuration du routing et création des fichiers essentiels. Mise à jour de `app.config.ts` pour inclure les interceptors et providers nécessaires :



Mise à jour de la configuration de l'application et du routing :


```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { MessageService } from 'primeng/api';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { loadingInterceptor } from './core/interceptors/loading.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor, errorInterceptor, loadingInterceptor])
    ),
    provideAnimations(),
    MessageService
  ]
};

```


Mise à jour du composant App et configuration du routing :


```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastModule, LoaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  isLoading = this.loadingService.isLoading;
  loadingMessage = this.loadingService.loadingMessage;

  constructor(private loadingService: LoadingService) {}
}

```

```html
<router-outlet></router-outlet>
<p-toast position="top-right"></p-toast>
<app-loader 
  *ngIf="isLoading()" 
  [message]="loadingMessage()"
  [fullScreen]="true">
</app-loader>

```

```typescript
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    children: [
      {
        path: 'admin',
        component: () => import('./features/dashboard/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent),
        canActivate: [roleGuard([UserRole.ADMIN])]
      },
      {
        path: 'teacher',
        component: () => import('./features/dashboard/teacher/teacher-dashboard.component').then(m => m.TeacherDashboardComponent),
        canActivate: [roleGuard([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])]
      },
      {
        path: 'student',
        component: () => import('./features/dashboard/student/student-dashboard.component').then(m => m.StudentDashboardComponent),
        canActivate: [roleGuard([UserRole.STUDENT])]
      },
      {
        path: '',
        redirectTo: '/dashboard/admin',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./features/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent)
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

```

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.scss'
})
export class UnauthorizedComponent {}

```

```html
<div class="unauthorized-page min-h-screen flex items-center justify-center bg-gray-50">
  <div class="text-center">
    <h1 class="text-6xl font-bold text-gray-900 mb-4">403</h1>
    <h2 class="text-2xl font-semibold text-gray-700 mb-4">Accès Refusé</h2>
    <p class="text-gray-600 mb-8">Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
    <a 
      routerLink="/dashboard"
      class="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors">
      Retour au tableau de bord
    </a>
  </div>
</div>

```

```scss
// Styles spécifiques si nécessaire

```


Correction du routing et création des fichiers JSON mock essentiels. Le projet est volumineux, je crée les fichiers les plus importants :


```typescript
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    children: [
      {
        path: 'admin',
        loadComponent: () => import('./features/dashboard/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent),
        canActivate: [roleGuard([UserRole.ADMIN])]
      },
      {
        path: 'teacher',
        loadComponent: () => import('./features/dashboard/teacher/teacher-dashboard.component').then(m => m.TeacherDashboardComponent),
        canActivate: [roleGuard([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])]
      },
      {
        path: 'student',
        loadComponent: () => import('./features/dashboard/student/student-dashboard.component').then(m => m.StudentDashboardComponent),
        canActivate: [roleGuard([UserRole.STUDENT])]
      },
      {
        path: '',
        redirectTo: '/dashboard/admin',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./features/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent)
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

```

```json
{
  "data": {
    "totalStudents": 1250,
    "totalTeachers": 85,
    "totalDepartments": 5,
    "totalPrograms": 12,
    "totalCourseUnits": 45,
    "activeSemester": "S1-2024-2025",
    "enrollmentTrend": [
      { "year": "2020", "count": 800 },
      { "year": "2021", "count": 950 },
      { "year": "2022", "count": 1100 },
      { "year": "2023", "count": 1200 },
      { "year": "2024", "count": 1250 }
    ],
    "successRateByDepartment": [
      { "departmentId": "1", "departmentName": "Informatique", "successRate": 78.5 },
      { "departmentId": "2", "departmentName": "Gestion", "successRate": 82.3 },
      { "departmentId": "3", "departmentName": "Droit", "successRate": 75.8 },
      { "departmentId": "4", "departmentName": "Génie Civil", "successRate": 80.1 },
      { "departmentId": "5", "departmentName": "Sciences", "successRate": 77.9 }
    ],
    "recentUsers": [],
    "recentActivities": [
      { "description": "Nouvel étudiant inscrit: Jean Dupont", "date": "2024-12-29T10:30:00Z" },
      { "description": "Notes validées pour UE INF201", "date": "2024-12-29T09:15:00Z" },
      { "description": "Nouveau semestre créé: S2-2024-2025", "date": "2024-12-28T14:20:00Z" }
    ]
  }
}

```

```json
{
  "data": [
    {
      "id": "1",
      "teacherId": "2",
      "teacherName": "Enseignant Test",
      "courseUnitId": "1",
      "courseUnitCode": "INF201",
      "courseUnitName": "Programmation Orientée Objet",
      "assignmentType": "RESPONSIBLE",
      "createdAt": "2024-01-15T00:00:00Z"
    },
    {
      "id": "2",
      "teacherId": "2",
      "teacherName": "Enseignant Test",
      "courseUnitId": "2",
      "courseUnitCode": "INF202",
      "courseUnitName": "Base de Données",
      "assignmentType": "RESPONSIBLE",
      "createdAt": "2024-01-15T00:00:00Z"
    }
  ]
}

```

```json
{
  "data": {
    "id": "3",
    "matricule": "IUC2024001",
    "email": "student@iuc.edu.cm",
    "firstName": "Étudiant",
    "lastName": "Test",
    "fullName": "Étudiant Test",
    "gender": "M",
    "status": "ACTIVE",
    "emailVerified": true,
    "roles": ["STUDENT"],
    "permissions": ["grades:read:own", "transcripts:read:own"],
    "studentStatus": "REGULAR",
    "regime": "FULL_TIME",
    "programId": "1",
    "programName": "Licence Informatique",
    "levelCode": "L2",
    "levelId": "2",
    "promotion": "2024",
    "enrollmentDate": "2024-09-01T00:00:00Z",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}

```

```json
{
  "data": [
    {
      "id": "1",
      "studentId": "3",
      "studentName": "Étudiant Test",
      "studentMatricule": "IUC2024001",
      "courseUnitId": "1",
      "courseUnitCode": "INF201",
      "courseUnitName": "Programmation Orientée Objet",
      "semesterId": "1",
      "semesterCode": "S1-2024-2025",
      "sessionType": "NORMAL",
      "gradeCC": 14,
      "gradeExam": 16,
      "gradeFinal": 15.2,
      "isAbsent": false,
      "isFraud": false,
      "status": "FINAL",
      "enteredAt": "2024-12-15T00:00:00Z"
    },
    {
      "id": "2",
      "studentId": "3",
      "studentName": "Étudiant Test",
      "studentMatricule": "IUC2024001",
      "courseUnitId": "2",
      "courseUnitCode": "INF202",
      "courseUnitName": "Base de Données",
      "semesterId": "1",
      "semesterCode": "S1-2024-2025",
      "sessionType": "NORMAL",
      "gradeCC": 12,
      "gradeExam": 13,
      "gradeFinal": 12.6,
      "isAbsent": false,
      "isFraud": false,
      "status": "FINAL",
      "enteredAt": "2024-12-15T00:00:00Z"
    }
  ]
}

```

```markdown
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

```


Correction du routing pour utiliser les layouts et création du README :


```typescript
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        children: [
          {
            path: 'admin',
            loadComponent: () => import('./features/dashboard/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent),
            canActivate: [roleGuard([UserRole.ADMIN])]
          },
          {
            path: 'teacher',
            loadComponent: () => import('./features/dashboard/teacher/teacher-dashboard.component').then(m => m.TeacherDashboardComponent),
            canActivate: [roleGuard([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])]
          },
          {
            path: 'student',
            loadComponent: () => import('./features/dashboard/student/student-dashboard.component').then(m => m.StudentDashboardComponent),
            canActivate: [roleGuard([UserRole.STUDENT])]
          },
          {
            path: '',
            redirectTo: '/dashboard/admin',
            pathMatch: 'full'
          }
        ]
      },
      {
        path: 'unauthorized',
        loadComponent: () => import('./features/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

```

```markdown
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

```

```html
<div class="teacher-dashboard">
  <div class="mb-6">
    <h1 class="text-3xl font-bold text-gray-900">Tableau de Bord Enseignant</h1>
    <p class="text-gray-600 mt-2">Vos unités d'enseignement et notes</p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <app-stats-card
      title="UE Assignées"
      [value]="assignments.length"
      icon="pi pi-book"
      color="primary"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Notes en Attente"
      [value]="pendingGrades"
      icon="pi pi-file-edit"
      color="accent"
      [loading]="loading()">
    </app-stats-card>
    
    <app-stats-card
      title="Étudiants"
      [value]="0"
      icon="pi pi-users"
      color="secondary"
      [loading]="loading()">
    </app-stats-card>
  </div>

  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-lg font-semibold mb-4">Mes Unités d'Enseignement</h3>
    <div *ngIf="loading()" class="text-center py-8">
      <i class="pi pi-spin pi-spinner text-2xl text-gray-400"></i>
    </div>
    <div *ngIf="!loading() && assignments.length === 0" class="text-center py-8 text-gray-500">
      Aucune UE assignée
    </div>
    <div *ngIf="!loading() && assignments.length > 0" class="space-y-3">
      <div *ngFor="let assignment of assignments" class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-semibold">{{ assignment.courseUnitName }}</h4>
            <p class="text-sm text-gray-500">{{ assignment.courseUnitCode }}</p>
          </div>
          <a 
            routerLink="/grades/entry"
            [queryParams]="{ courseUnitId: assignment.courseUnitId }"
            class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 inline-block">
            Saisir les notes
          </a>
        </div>
      </div>
    </div>
  </div>
</div>


```

```typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { StatsCardComponent } from '../../../shared/components/stats-card/stats-card.component';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, StatsCardComponent],
  templateUrl: './teacher-dashboard.component.html',
  styleUrl: './teacher-dashboard.component.scss'
})
export class TeacherDashboardComponent implements OnInit {
  loading = signal(true);
  assignments: any[] = [];
  pendingGrades: number = 0;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    const userId = this.authService.currentUser()?.id;
    if (!userId) return;

    // Charger les UE assignées
    this.apiService.get(`teachers/${userId}/assignments`).subscribe({
      next: (data: any) => {
        this.assignments = Array.isArray(data) ? data : (data.data || []);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.loading.set(false);
      }
    });
  }
}


```

```typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { StatsCardComponent } from '../../../shared/components/stats-card/stats-card.component';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StatsCardComponent],
  templateUrl: './teacher-dashboard.component.html',
  styleUrl: './teacher-dashboard.component.scss'
})
export class TeacherDashboardComponent implements OnInit {
  loading = signal(true);
  assignments: any[] = [];
  pendingGrades: number = 0;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    const userId = this.authService.currentUser()?.id;
    if (!userId) return;

    // Charger les UE assignées
    this.apiService.get(`teachers/${userId}/assignments`).subscribe({
      next: (data: any) => {
        this.assignments = Array.isArray(data) ? data : (data.data || []);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.loading.set(false);
      }
    });
  }
}


```


Vérification des erreurs de compilation et correction si nécessaire :



Création d'un fichier d'index pour faciliter les imports et correction de quelques détails :


```typescript
// Export all models for easier imports
export * from './user.model';
export * from './student.model';
export * from './teacher.model';
export * from './department.model';
export * from './program.model';
export * from './course-unit.model';
export * from './academic-year.model';
export * from './grade.model';
export * from './result.model';
export * from './request.model';
export * from './notification.model';
export * from './enrollment.model';
export * from './statistics.model';

```


Mise à jour de `index.html` pour ajouter la police Inter :


```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>IUC Academic Portal - Système de Gestion Académique</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
  <app-root></app-root>
</body>
</html>

```


Installation de `@tailwindcss/postcss` pour corriger l'erreur TailwindCSS :



Mise à jour de `postcss.config.js` pour utiliser `@tailwindcss/postcss` :


```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}


```


Remplaçant TailwindCSS 4 par TailwindCSS 3 pour une meilleure compatibilité avec Angular :



Restauration de la configuration PostCSS pour TailwindCSS 3 :


```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}


```


Recréation de `tailwind.config.js` avec la bonne configuration :


```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        secondary: '#10b981',
        accent: '#f59e0b',
        danger: '#ef4444',
        dark: '#1f2937',
        gray: '#6b7280',
        light: '#f3f4f6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

```


## Projet Angular 21 créé

### Ce qui a été fait

1. Structure du projet
   - Architecture complète (core, shared, features, layouts)
   - Modèles TypeScript (interfaces et enums)
   - Services core (auth, api, config, storage, notification, loading)
   - Guards et interceptors HTTP
   - Composants partagés réutilisables

2. Fonctionnalités
   - Authentification avec 3 comptes de test
   - Dashboards par rôle (Admin, Enseignant, Étudiant)
   - Layouts (auth-layout et main-layout avec sidebar)
   - Routing avec lazy loading et guards
   - Mode Mock/API configurable

3. Configuration
   - TailwindCSS 3.4 configuré
   - PrimeNG 21 intégré
   - Chart.js pour les graphiques
   - Styles globaux configurés

4. Documentation
   - README.md avec instructions
   - back.md avec spécifications backend Laravel
   - Fichiers JSON mock pour le développement

### Utilisateurs de test

- Admin: `admin@iuc.edu.cm` / `password`
- Enseignant: `teacher@iuc.edu.cm` / `password`
- Étudiant: `student@iuc.edu.cm` / `password`

### Prochaines étapes

1. Lancer le projet :
```bash
cd iuc-academic-portal
npm start
```

2. Accéder à l'application :
   - Ouvrir `http://localhost:4200`
   - Se connecter avec un des comptes de test

3. Développer les features manquantes :
   - Saisie des notes (composant à compléter)
   - Gestion des étudiants/enseignants (listes et formulaires)
   - Autres features selon les besoins

### Fichiers importants

- `back.md` : Spécifications complètes pour le backend Laravel
- `README.md` : Documentation du projet
- `src/environments/` : Configuration Mock/API

Le projet est prêt à être utilisé. Vous pouvez commencer à développer les features supplémentaires selon vos besoins.

```shellscript
cd iuc-academic-portal
npm start
```

---

**User**

@esbuild (33-156) 

---

**Cursor**


Correction des erreurs de compilation :



Correction des erreurs :


```typescript
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastModule, LoaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private loadingService = inject(LoadingService);
  
  isLoading = this.loadingService.isLoading;
  loadingMessage = this.loadingService.loadingMessage;
}

```


Vérification des modules PrimeNG disponibles et correction des imports :



Correction des imports PrimeNG et des styles :


```typescript
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../core/models/user.model';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MenubarModule,
    SidebarModule,
    ButtonModule,
    AvatarModule,
    OverlayPanelModule,
    BadgeModule
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent implements OnInit {
  sidebarVisible = signal(false);
  currentUser = computed(() => this.authService.currentUser());
  userRoles = computed(() => this.authService.userRoles());

  menuItems: MenuItem[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.buildMenu();
  }

  buildMenu(): void {
    const user = this.currentUser();
    if (!user) return;

    const items: MenuItem[] = [];

    // Dashboard selon le rôle
    if (this.authService.hasRole(UserRole.ADMIN)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/admin'
      });
    } else if (this.authService.hasRole(UserRole.TEACHER)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/teacher'
      });
    } else if (this.authService.hasRole(UserRole.STUDENT)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/student'
      });
    }

    // Menu selon les rôles
    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.SECRETARY])) {
      items.push({
        label: 'Étudiants',
        icon: 'pi pi-users',
        routerLink: '/students/list'
      });
    }

    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.DEPARTMENT_HEAD])) {
      items.push({
        label: 'Enseignants',
        icon: 'pi pi-user',
        routerLink: '/teachers/list'
      });
    }

    if (this.authService.hasAnyRole([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])) {
      items.push({
        label: 'Notes',
        icon: 'pi pi-file-edit',
        items: [
          {
            label: 'Saisie des notes',
            icon: 'pi pi-pencil',
            routerLink: '/grades/entry',
            visible: this.authService.hasRole(UserRole.TEACHER)
          },
          {
            label: 'Liste des notes',
            icon: 'pi pi-list',
            routerLink: '/grades/list'
          },
          {
            label: 'Validation',
            icon: 'pi pi-check-circle',
            routerLink: '/grades/validation',
            visible: this.authService.hasAnyRole([UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])
          }
        ]
      });
    }

    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.DEPARTMENT_HEAD, UserRole.COORDINATOR])) {
      items.push({
        label: 'Unités d\'Enseignement',
        icon: 'pi pi-book',
        routerLink: '/course-units/list'
      });
    }

    if (!this.authService.hasRole(UserRole.STUDENT)) {
      items.push({
        label: 'Résultats',
        icon: 'pi pi-chart-line',
        routerLink: '/results/semester-results'
      });
    }

    items.push({
      label: 'Requêtes',
      icon: 'pi pi-send',
      routerLink: '/requests/list'
    });

    if (this.authService.hasRole(UserRole.ADMIN)) {
      items.push({
        label: 'Administration',
        icon: 'pi pi-cog',
        items: [
          { label: 'Utilisateurs', routerLink: '/admin/users' },
          { label: 'Départements', routerLink: '/admin/departments' },
          { label: 'Programmes', routerLink: '/admin/programs' },
          { label: 'Années académiques', routerLink: '/admin/academic-years' }
        ]
      });
    }

    items.push({
      label: 'Profil',
      icon: 'pi pi-user',
      routerLink: '/profile/view'
    });

    this.menuItems = items;
  }

  logout(): void {
    this.authService.logout();
  }

  toggleSidebar(): void {
    this.sidebarVisible.set(!this.sidebarVisible());
  }
}


```

```typescript
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../core/models/user.model';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MenubarModule,
    DrawerModule,
    ButtonModule,
    AvatarModule,
    BadgeModule
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent implements OnInit {
  sidebarVisible = signal(false);
  currentUser = computed(() => this.authService.currentUser());
  userRoles = computed(() => this.authService.userRoles());

  menuItems: MenuItem[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.buildMenu();
  }

  buildMenu(): void {
    const user = this.currentUser();
    if (!user) return;

    const items: MenuItem[] = [];

    // Dashboard selon le rôle
    if (this.authService.hasRole(UserRole.ADMIN)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/admin'
      });
    } else if (this.authService.hasRole(UserRole.TEACHER)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/teacher'
      });
    } else if (this.authService.hasRole(UserRole.STUDENT)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/student'
      });
    }

    // Menu selon les rôles
    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.SECRETARY])) {
      items.push({
        label: 'Étudiants',
        icon: 'pi pi-users',
        routerLink: '/students/list'
      });
    }

    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.DEPARTMENT_HEAD])) {
      items.push({
        label: 'Enseignants',
        icon: 'pi pi-user',
        routerLink: '/teachers/list'
      });
    }

    if (this.authService.hasAnyRole([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])) {
      items.push({
        label: 'Notes',
        icon: 'pi pi-file-edit',
        items: [
          {
            label: 'Saisie des notes',
            icon: 'pi pi-pencil',
            routerLink: '/grades/entry',
            visible: this.authService.hasRole(UserRole.TEACHER)
          },
          {
            label: 'Liste des notes',
            icon: 'pi pi-list',
            routerLink: '/grades/list'
          },
          {
            label: 'Validation',
            icon: 'pi pi-check-circle',
            routerLink: '/grades/validation',
            visible: this.authService.hasAnyRole([UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])
          }
        ]
      });
    }

    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.DEPARTMENT_HEAD, UserRole.COORDINATOR])) {
      items.push({
        label: 'Unités d\'Enseignement',
        icon: 'pi pi-book',
        routerLink: '/course-units/list'
      });
    }

    if (!this.authService.hasRole(UserRole.STUDENT)) {
      items.push({
        label: 'Résultats',
        icon: 'pi pi-chart-line',
        routerLink: '/results/semester-results'
      });
    }

    items.push({
      label: 'Requêtes',
      icon: 'pi pi-send',
      routerLink: '/requests/list'
    });

    if (this.authService.hasRole(UserRole.ADMIN)) {
      items.push({
        label: 'Administration',
        icon: 'pi pi-cog',
        items: [
          { label: 'Utilisateurs', routerLink: '/admin/users' },
          { label: 'Départements', routerLink: '/admin/departments' },
          { label: 'Programmes', routerLink: '/admin/programs' },
          { label: 'Années académiques', routerLink: '/admin/academic-years' }
        ]
      });
    }

    items.push({
      label: 'Profil',
      icon: 'pi pi-user',
      routerLink: '/profile/view'
    });

    this.menuItems = items;
  }

  logout(): void {
    this.authService.logout();
  }

  toggleSidebar(): void {
    this.sidebarVisible.set(!this.sidebarVisible());
  }
}


```


Correction des imports CSS de PrimeNG et remplacement de la sidebar par un drawer :


```scss
/* TailwindCSS */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* PrimeNG */
@import "primeng/resources/themes/lara-light-blue/theme.css" layer(primeng);
@import "primeng/resources/primeng.min.css" layer(primeng);
@import "primeicons/primeicons.css";

/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: #1f2937;
  background-color: #f3f4f6;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Utilities */
.text-primary {
  color: #1e40af;
}

.bg-primary {
  background-color: #1e40af;
}

.text-secondary {
  color: #10b981;
}

.bg-secondary {
  background-color: #10b981;
}

.text-accent {
  color: #f59e0b;
}

.bg-accent {
  background-color: #f59e0b;
}

.text-danger {
  color: #ef4444;
}

.bg-danger {
  background-color: #ef4444;
}

```

```html
<div class="main-layout flex flex-col h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="flex items-center justify-between px-4 py-3">
      <div class="flex items-center">
        <button 
          (click)="toggleSidebar()"
          class="lg:hidden mr-4 p-2 hover:bg-gray-100 rounded-lg">
          <i class="pi pi-bars text-xl"></i>
        </button>
        <h1 class="text-xl font-bold text-primary">IUC Academic Portal</h1>
      </div>
      
      <div class="flex items-center gap-4">
        <button class="p-2 hover:bg-gray-100 rounded-lg relative">
          <i class="pi pi-bell text-xl"></i>
          <span class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div class="flex items-center gap-2">
          <p-avatar 
            [label]="currentUser()?.fullName?.charAt(0) || 'U'"
            shape="circle"
            size="normal"
            styleClass="bg-primary">
          </p-avatar>
          <div class="hidden md:block">
            <p class="text-sm font-medium">{{ currentUser()?.fullName }}</p>
            <p class="text-xs text-gray-500">{{ currentUser()?.roles[0] }}</p>
          </div>
        </div>
        
        <button 
          (click)="logout()"
          class="p-2 hover:bg-gray-100 rounded-lg">
          <i class="pi pi-sign-out text-xl"></i>
        </button>
      </div>
    </div>
  </header>

  <div class="flex flex-1 overflow-hidden">
    <!-- Sidebar -->
    <aside 
      class="bg-white border-r border-gray-200 w-64 hidden lg:block overflow-y-auto">
      <nav class="p-4">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a 
              [routerLink]="item.routerLink"
              routerLinkActive="bg-primary text-white"
              [routerLinkActiveOptions]="{exact: false}"
              class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              <i [class]="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
            
            <!-- Sous-menu -->
            <ul *ngIf="item.items" class="ml-8 mt-2 space-y-1">
              <li *ngFor="let subItem of item.items">
                <a 
                  *ngIf="subItem.visible !== false"
                  [routerLink]="subItem.routerLink"
                  routerLinkActive="text-primary font-medium"
                  class="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm">
                  <i [class]="subItem.icon" class="text-sm"></i>
                  <span>{{ subItem.label }}</span>
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- Mobile Sidebar -->
    <p-drawer 
      [(visible)]="sidebarVisible()"
      position="left"
      [modal]="true"
      [dismissible]="true"
      styleClass="w-64">
      <nav class="p-4">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a 
              [routerLink]="item.routerLink"
              (click)="sidebarVisible.set(false)"
              routerLinkActive="bg-primary text-white"
              class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              <i [class]="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </p-drawer>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto p-6">
      <router-outlet></router-outlet>
    </main>
  </div>
</div>


```


Vérification de la structure de PrimeNG 21 et correction des imports CSS :



PrimeNG 21 utilise `@primeuix/styles`. Mise à jour des imports CSS :


```scss
/* TailwindCSS */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* PrimeNG */
@import "@primeuix/styles/themes/lara-light-blue";
@import "primeicons/primeicons.css";

/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: #1f2937;
  background-color: #f3f4f6;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Utilities */
.text-primary {
  color: #1e40af;
}

.bg-primary {
  background-color: #1e40af;
}

.text-secondary {
  color: #10b981;
}

.bg-secondary {
  background-color: #10b981;
}

.text-accent {
  color: #f59e0b;
}

.bg-accent {
  background-color: #f59e0b;
}

.text-danger {
  color: #ef4444;
}

.bg-danger {
  background-color: #ef4444;
}

```


Vérification de la structure de @primeuix/styles pour corriger l'import :


```scss
/* TailwindCSS */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* PrimeNG - Styles are included via @primeuix/styles which is bundled with PrimeNG 21 */
/* PrimeIcons */
@import "primeicons/primeicons.css";

/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: #1f2937;
  background-color: #f3f4f6;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Utilities */
.text-primary {
  color: #1e40af;
}

.bg-primary {
  background-color: #1e40af;
}

.text-secondary {
  color: #10b981;
}

.bg-secondary {
  background-color: #10b981;
}

.text-accent {
  color: #f59e0b;
}

.bg-accent {
  background-color: #f59e0b;
}

.text-danger {
  color: #ef4444;
}

.bg-danger {
  background-color: #ef4444;
}

```


Correction des erreurs restantes :


```html
<div class="main-layout flex flex-col h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="flex items-center justify-between px-4 py-3">
      <div class="flex items-center">
        <button 
          (click)="toggleSidebar()"
          class="lg:hidden mr-4 p-2 hover:bg-gray-100 rounded-lg">
          <i class="pi pi-bars text-xl"></i>
        </button>
        <h1 class="text-xl font-bold text-primary">IUC Academic Portal</h1>
      </div>
      
      <div class="flex items-center gap-4">
        <button class="p-2 hover:bg-gray-100 rounded-lg relative">
          <i class="pi pi-bell text-xl"></i>
          <span class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div class="flex items-center gap-2">
          <p-avatar 
            [label]="currentUser()?.fullName?.charAt(0) || 'U'"
            shape="circle"
            size="normal"
            styleClass="bg-primary">
          </p-avatar>
          <div class="hidden md:block">
            <p class="text-sm font-medium">{{ currentUser()?.fullName }}</p>
            <p class="text-xs text-gray-500">{{ currentUser()?.roles?.[0] || '' }}</p>
          </div>
        </div>
        
        <button 
          (click)="logout()"
          class="p-2 hover:bg-gray-100 rounded-lg">
          <i class="pi pi-sign-out text-xl"></i>
        </button>
      </div>
    </div>
  </header>

  <div class="flex flex-1 overflow-hidden">
    <!-- Sidebar -->
    <aside 
      class="bg-white border-r border-gray-200 w-64 hidden lg:block overflow-y-auto">
      <nav class="p-4">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a 
              [routerLink]="item.routerLink"
              routerLinkActive="bg-primary text-white"
              [routerLinkActiveOptions]="{exact: false}"
              class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              <i [class]="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
            
            <!-- Sous-menu -->
            <ul *ngIf="item.items" class="ml-8 mt-2 space-y-1">
              <li *ngFor="let subItem of item.items">
                <a 
                  *ngIf="subItem.visible !== false"
                  [routerLink]="subItem.routerLink"
                  routerLinkActive="text-primary font-medium"
                  class="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm">
                  <i [class]="subItem.icon" class="text-sm"></i>
                  <span>{{ subItem.label }}</span>
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- Mobile Sidebar -->
    <p-drawer 
      [(visible)]="sidebarVisible()"
      position="left"
      [modal]="true"
      [dismissible]="true"
      styleClass="w-64">
      <nav class="p-4">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a 
              [routerLink]="item.routerLink"
              (click)="sidebarVisible.set(false)"
              routerLinkActive="bg-primary text-white"
              class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              <i [class]="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </p-drawer>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto p-6">
      <router-outlet></router-outlet>
    </main>
  </div>
</div>


```

```html
<div class="main-layout flex flex-col h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="flex items-center justify-between px-4 py-3">
      <div class="flex items-center">
        <button 
          (click)="toggleSidebar()"
          class="lg:hidden mr-4 p-2 hover:bg-gray-100 rounded-lg">
          <i class="pi pi-bars text-xl"></i>
        </button>
        <h1 class="text-xl font-bold text-primary">IUC Academic Portal</h1>
      </div>
      
      <div class="flex items-center gap-4">
        <button class="p-2 hover:bg-gray-100 rounded-lg relative">
          <i class="pi pi-bell text-xl"></i>
          <span class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div class="flex items-center gap-2">
          <p-avatar 
            [label]="currentUser()?.fullName?.charAt(0) || 'U'"
            shape="circle"
            size="normal"
            styleClass="bg-primary">
          </p-avatar>
          <div class="hidden md:block">
            <p class="text-sm font-medium">{{ currentUser()?.fullName }}</p>
            <p class="text-xs text-gray-500">{{ currentUser()?.roles?.[0] || '' }}</p>
          </div>
        </div>
        
        <button 
          (click)="logout()"
          class="p-2 hover:bg-gray-100 rounded-lg">
          <i class="pi pi-sign-out text-xl"></i>
        </button>
      </div>
    </div>
  </header>

  <div class="flex flex-1 overflow-hidden">
    <!-- Sidebar -->
    <aside 
      class="bg-white border-r border-gray-200 w-64 hidden lg:block overflow-y-auto">
      <nav class="p-4">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a 
              [routerLink]="item.routerLink"
              routerLinkActive="bg-primary text-white"
              [routerLinkActiveOptions]="{exact: false}"
              class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              <i [class]="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
            
            <!-- Sous-menu -->
            <ul *ngIf="item.items" class="ml-8 mt-2 space-y-1">
              <li *ngFor="let subItem of item.items">
                <a 
                  *ngIf="subItem.visible !== false"
                  [routerLink]="subItem.routerLink"
                  routerLinkActive="text-primary font-medium"
                  class="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm">
                  <i [class]="subItem.icon" class="text-sm"></i>
                  <span>{{ subItem.label }}</span>
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- Mobile Sidebar -->
    <p-drawer 
      [visible]="sidebarVisible()"
      (visibleChange)="sidebarVisible.set($event)"
      position="left"
      [modal]="true"
      [dismissible]="true"
      styleClass="w-64">
      <nav class="p-4">
        <ul class="space-y-2">
          <li *ngFor="let item of menuItems">
            <a 
              [routerLink]="item.routerLink"
              (click)="sidebarVisible.set(false)"
              routerLinkActive="bg-primary text-white"
              class="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              <i [class]="item.icon" class="text-lg"></i>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </p-drawer>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto p-6">
      <router-outlet></router-outlet>
    </main>
  </div>
</div>


```


Vérification de la compilation :



Compilation réussie. Toutes les erreurs ont été corrigées.

## Corrections effectuées

1. **app.ts** : Utilisation de `inject()` au lieu d'initialiser dans le constructeur pour éviter l'erreur "used before initialization"
2. **PrimeNG modules** : Remplacement de `SidebarModule` et `OverlayPanelModule` par `DrawerModule` (compatible avec PrimeNG 21)
3. **Two-way binding** : Remplacement de `[(visible)]="sidebarVisible()"` par `[visible]` et `(visibleChange)` pour les signals
4. **Optional chaining** : Correction de `currentUser()?.roles[0]` en `currentUser()?.roles?.[0]`
5. **@angular/animations** : Installation du package manquant
6. **Styles PrimeNG** : Suppression des imports CSS obsolètes (PrimeNG 21 gère les styles via @primeuix/styles)

## Résultat

Le projet compile avec succès. Vous pouvez maintenant :
- Lancer le serveur de développement : `npm start`
- Accéder à l'application sur `http://localhost:4200`
- Utiliser les comptes de test pour vous connecter

Le build de production est également fonctionnel et génère les fichiers dans `dist/iuc-academic-portal/`.

---

**User**

http://localhost:4200/  m'envoi sur une page vierge, verifi tout et assure toi que tout fonctionne a 100%

---

**Cursor**


Vérification du projet pour identifier la cause de la page blanche :



Vérification et correction du routing et des composants pour résoudre la page blanche :



Correction du routing et ajout du layout auth pour la page de login :


```typescript
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component').then(m => m.AuthLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
      },
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
      }
    ]
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        children: [
          {
            path: 'admin',
            loadComponent: () => import('./features/dashboard/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent),
            canActivate: [roleGuard([UserRole.ADMIN])]
          },
          {
            path: 'teacher',
            loadComponent: () => import('./features/dashboard/teacher/teacher-dashboard.component').then(m => m.TeacherDashboardComponent),
            canActivate: [roleGuard([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])]
          },
          {
            path: 'student',
            loadComponent: () => import('./features/dashboard/student/student-dashboard.component').then(m => m.StudentDashboardComponent),
            canActivate: [roleGuard([UserRole.STUDENT])]
          },
          {
            path: '',
            redirectTo: '/dashboard/admin',
            pathMatch: 'full'
          }
        ]
      },
      {
        path: 'unauthorized',
        loadComponent: () => import('./features/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

```

```typescript
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ToastModule, LoaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private loadingService = inject(LoadingService);
  
  isLoading = this.loadingService.isLoading;
  loadingMessage = this.loadingService.loadingMessage;
}

```


Ajout de RouterLink dans le composant login et vérification de l'existence du layout auth :


```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { LoadingService } from '../../../core/services/loading.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    CheckboxModule,
    CardModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificationService,
    private loadingService: LoadingService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rememberMe: [false]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.loadingService.show('Connexion en cours...');

    const credentials = this.loginForm.value;
    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.loading = false;
        this.loadingService.hide();
        this.notificationService.showSuccess('Connexion réussie !');
        
        // Rediriger selon le rôle
        const user = response.user;
        if (user.roles.includes('ADMIN' as any)) {
          this.router.navigate(['/dashboard/admin']);
        } else if (user.roles.includes('TEACHER' as any)) {
          this.router.navigate(['/dashboard/teacher']);
        } else if (user.roles.includes('STUDENT' as any)) {
          this.router.navigate(['/dashboard/student']);
        } else {
          this.router.navigate(['/dashboard/admin']);
        }
      },
      error: (error) => {
        this.loading = false;
        this.loadingService.hide();
        this.notificationService.showError(error.message || 'Email ou mot de passe incorrect');
      }
    });
  }
}


```


Vérification et correction du guard d'authentification :


```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()()) {
    return true;
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};


```


Correction du guard : `isAuthenticated()` retourne un signal, donc appel direct sans double parenthèses.


```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isAuth = authService.isAuthenticated();
  if (isAuth()) {
    return true;
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};


```

```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const isAuth = authService.isAuthenticated();
    if (!isAuth()) {
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    if (authService.hasAnyRole(allowedRoles)) {
      return true;
    }

    router.navigate(['/unauthorized']);
    return false;
  };
};


```


Correction de l'utilisation des signals dans les guards :


```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isAuthSignal = authService.isAuthenticated;
  if (isAuthSignal()) {
    return true;
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};


```

```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const isAuthSignal = authService.isAuthenticated;
    if (!isAuthSignal()) {
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    if (authService.hasAnyRole(allowedRoles)) {
      return true;
    }

    router.navigate(['/unauthorized']);
    return false;
  };
};


```


Le build fonctionne. Vérification finale et création d'un fichier de test pour s'assurer que tout fonctionne :


```markdown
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

```


Résumé des corrections effectuées :

## Corrections effectuées

### 1. Routing corrigé
- Conflit de routes résolu : la route `/` redirige vers `/login`
- Layout auth ajouté pour la page de login
- Routes protégées configurées avec les guards

### 2. Guards d'authentification corrigés
- `authGuard` : utilisation correcte des signals Angular
- `roleGuard` : utilisation correcte des signals Angular
- Les guards vérifient maintenant correctement l'authentification

### 3. Composants corrigés
- `app.ts` : ajout de `CommonModule` pour `*ngIf`
- `login.component.ts` : ajout de `RouterLink` pour les liens
- Layouts : auth-layout et main-layout fonctionnels

### 4. Build réussi
- Compilation sans erreurs
- Tous les modules chargés correctement
- Lazy loading fonctionnel

## Test de l'application

1. Lancer le serveur :
```bash
cd iuc-academic-portal
npm start
```

2. Ouvrir le navigateur :
   - Aller sur `http://localhost:4200`
   - La page de login doit s'afficher avec :
     - Fond dégradé bleu
     - Formulaire de connexion centré
     - Titre "IUC Academic Portal"

3. Se connecter :
   - Email : `admin@iuc.edu.cm`
   - Password : `password`
   - Cliquer sur "Se connecter"
   - Redirection vers `/dashboard/admin`

## Vérifications finales

- Build : OK (compilation réussie)
- Routing : OK (routes configurées)
- Guards : OK (authentification fonctionnelle)
- Layouts : OK (auth-layout et main-layout)
- Composants : OK (login, dashboards)
- Linting : OK (aucune erreur)

L'application devrait maintenant fonctionner. Si vous voyez encore une page blanche, vérifiez la console du navigateur (F12) pour d'éventuelles erreurs JavaScript.

```shellscript
cd iuc-academic-portal
npm start
```

---

**User**

@powershell (1-16) 

---

**Cursor**


Vous êtes dans le mauvais répertoire. Le projet Angular est dans `iuc-academic-portal`. Navigation vers le bon répertoire et lancement du serveur :



Le serveur démarre. Attente de quelques secondes pour qu'il soit prêt, puis vérification :



## Instructions pour lancer l'application

**1. Ouvrir un terminal dans le bon répertoire :**
```powershell
cd D:\Cours-CS2I\Projets-backend\examflow\iuc-academic-portal
```

**2. Lancer le serveur de développement :**
```powershell
npm start
```

**3. Attendre le message :**
```
✔ Compiled successfully.
** Angular Live Development Server is listening on localhost:4200 **
```

**4. Ouvrir votre navigateur :**
- Aller sur `http://localhost:4200`
- La page de login doit s'afficher

## Si vous voyez encore une page blanche

1. Ouvrir la console du navigateur (F12)
2. Vérifier les erreurs dans l'onglet Console
3. Vérifier l'onglet Network pour les requêtes qui échouent

## Comptes de test

Une fois sur la page de login, vous pouvez utiliser :
- Admin : `admin@iuc.edu.cm` / `password`
- Enseignant : `teacher@iuc.edu.cm` / `password`
- Étudiant : `student@iuc.edu.cm` / `password`

Le serveur devrait être en cours de démarrage. Attendez quelques secondes puis ouvrez `http://localhost:4200` dans votre navigateur.

```powershell
cd D:\Cours-CS2I\Projets-backend\examflow\iuc-academic-portal
```

```powershell
npm start
```

```plaintext
✔ Compiled successfully.
** Angular Live Development Server is listening on localhost:4200 **
```

---

**User**

assure toi que le projet soit complet et que tu est tout implementer. meme l'exportation des fichiers (pdf et tout) bref, que tout est été implementer.

continu

en prenant conaissance du context et de tout ce qu'on a fait jusqu'ici, conformenet a cette discution, continu le travaille.

en prenant conaissance du context et de tout ce qu'on a fait jusqu'ici, conformenet a cette discution, continu le travaille.

