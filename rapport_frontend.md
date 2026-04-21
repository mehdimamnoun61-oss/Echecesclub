# RAPPORT DE PROJET — Plateforme Web EchecsClub
# Développement Frontend

*Année universitaire : 2025–2026*

---

# TABLE DES MATIÈRES

- Chapitre I  — Le Développement Web : Généralités
- Chapitre II — Conception du Projet EchecsClub
- Chapitre III — Environnement de Développement du Projet EchecsClub
- Chapitre IV — Présentation du Projet EchecsClub

---

# INTRODUCTION GÉNÉRALE

Dans un monde de plus en plus connecté, les associations sportives et culturelles ressentent le besoin croissant de se doter d'outils numériques modernes pour gérer leurs activités, communiquer avec leurs membres et valoriser leur image. Les clubs d'échecs, malgré leur ancienneté et leur richesse intellectuelle, ne font pas exception à cette tendance.

C'est dans ce contexte que s'inscrit le projet **EchecsClub**, une plateforme web dédiée à la gestion complète d'un club d'échecs. Ce projet a pour ambition de centraliser la gestion des membres, des tournois, des matchs et des leçons pédagogiques au sein d'une interface moderne, intuitive et entièrement responsive.

Le présent rapport se concentre exclusivement sur la partie **frontend** de cette plateforme, développée avec les technologies modernes du web. Il décrit les choix technologiques effectués, la conception de l'interface utilisateur, l'architecture du code, ainsi que les différentes fonctionnalités implémentées.

Ce document est structuré en quatre chapitres. Le premier pose les bases théoriques du développement web moderne. Le second détaille la conception et l'architecture du projet. Le troisième présente l'environnement de développement utilisé. Enfin, le quatrième chapitre offre une présentation détaillée des pages et fonctionnalités réalisées.

---

# CHAPITRE I — LE DÉVELOPPEMENT WEB : GÉNÉRALITÉS

## 1.1 Introduction

Le développement web est l'ensemble des activités liées à la création de sites et d'applications accessibles via un navigateur internet. Il englobe aussi bien la conception visuelle que la programmation logique, la gestion des données et l'optimisation des performances. Au fil des années, ce domaine a connu une évolution spectaculaire, passant de simples pages HTML statiques à des applications web complexes et interactives.

## 1.2 Évolution du Développement Web

### 1.2.1 Le Web Statique (Web 1.0)

Les premières pages web, apparues dans les années 1990, étaient entièrement statiques. Elles consistaient en de simples fichiers HTML affichant du texte et des images, sans aucune interactivité. L'utilisateur était un simple consommateur passif d'information.

### 1.2.2 Le Web Dynamique (Web 2.0)

L'avènement du Web 2.0 au début des années 2000 a marqué un tournant décisif. Les pages sont devenues dynamiques grâce à l'introduction de langages côté serveur (PHP, ASP) et de bases de données. L'utilisateur pouvait désormais interagir avec le contenu, s'inscrire, commenter et partager.

### 1.2.3 Les Applications Web Modernes (SPA)

Aujourd'hui, le développement web est dominé par le paradigme des **Single Page Applications (SPA)**. Ces applications chargent une seule page HTML et mettent à jour dynamiquement le contenu sans rechargement complet de la page, offrant une expérience utilisateur fluide comparable à celle d'une application native.

## 1.3 Architecture Client-Serveur

Le développement web repose sur une architecture fondamentale : le modèle **client-serveur**.

- **Le client (Frontend)** : C'est la partie visible par l'utilisateur, exécutée dans le navigateur. Elle est responsable de l'affichage, de l'interactivité et de la communication avec le serveur.
- **Le serveur (Backend)** : C'est la partie invisible, qui traite les requêtes, accède aux bases de données et retourne les données au client.
- **L'API (Interface de Programmation)** : Elle constitue le pont de communication entre le frontend et le backend, généralement via le protocole HTTP et le format JSON.

Dans le projet EchecsClub, cette architecture est clairement matérialisée : le frontend React communique avec un backend Laravel via une API REST.

## 1.4 Le Frontend : Définition et Rôle

Le terme **frontend** désigne l'ensemble des technologies et techniques utilisées pour construire la partie visible d'une application web. Il comprend trois piliers fondamentaux :

### 1.4.1 HTML (HyperText Markup Language)

HTML est le langage de balisage qui structure le contenu d'une page web. Il définit la sémantique des éléments : titres, paragraphes, liens, formulaires, tableaux, etc. La version actuelle, HTML5, apporte de nouvelles balises sémantiques et des APIs puissantes.

### 1.4.2 CSS (Cascading Style Sheets)

CSS est le langage de mise en forme qui contrôle l'apparence visuelle des éléments HTML. Il gère les couleurs, les polices, les espacements, les animations et la mise en page responsive. CSS3 a introduit des fonctionnalités avancées comme les animations, les transitions, les variables CSS et les grilles (CSS Grid).

### 1.4.3 JavaScript

JavaScript est le langage de programmation du web côté client. Il permet de rendre les pages interactives, de manipuler le DOM, de communiquer avec des APIs et de gérer la logique applicative. Avec l'introduction d'ES6+, JavaScript est devenu un langage moderne et puissant.

## 1.5 Les Frameworks et Bibliothèques Frontend

Face à la complexité croissante des applications web, des frameworks et bibliothèques ont émergé pour structurer et accélérer le développement.

### 1.5.1 React.js

**React** est une bibliothèque JavaScript open-source développée par Meta (Facebook) en 2013. Elle est basée sur le concept de **composants réutilisables** et utilise un **DOM virtuel** pour optimiser les mises à jour de l'interface. React est aujourd'hui la bibliothèque frontend la plus utilisée au monde.

Ses caractéristiques principales sont :
- **Composants** : L'interface est décomposée en composants indépendants et réutilisables.
- **JSX** : Une syntaxe qui permet d'écrire du HTML directement dans JavaScript.
- **Hooks** : Des fonctions spéciales (useState, useEffect, useContext) qui permettent de gérer l'état et le cycle de vie des composants.
- **Virtual DOM** : Un mécanisme d'optimisation qui minimise les manipulations directes du DOM réel.

### 1.5.2 Vue.js et Angular

Vue.js et Angular sont d'autres frameworks populaires. Vue.js est apprécié pour sa courbe d'apprentissage douce, tandis qu'Angular, développé par Google, est un framework complet adapté aux grandes applications d'entreprise. Pour ce projet, React a été choisi pour sa flexibilité et son écosystème riche.

## 1.6 Le Concept de SPA (Single Page Application)

Une **Single Page Application** est une application web qui fonctionne dans un seul fichier HTML. La navigation entre les pages est gérée côté client par un **routeur JavaScript**, sans rechargement du navigateur. Cela offre plusieurs avantages :

- **Performance** : Seules les données nécessaires sont chargées, pas la page entière.
- **Expérience utilisateur** : Les transitions sont fluides et instantanées.
- **Séparation des responsabilités** : Le frontend et le backend sont totalement découplés.

## 1.7 Les APIs REST

Une **API REST** (Representational State Transfer) est une interface de communication entre le frontend et le backend. Elle utilise les méthodes HTTP standard :

| Méthode | Action |
|---------|--------|
| GET | Récupérer des données |
| POST | Créer une ressource |
| PUT | Modifier une ressource |
| DELETE | Supprimer une ressource |

Les données sont échangées au format **JSON** (JavaScript Object Notation), léger et facile à manipuler en JavaScript.

## 1.8 Le Design Responsive

Le **Responsive Web Design** est une approche de conception qui vise à rendre les interfaces web adaptables à tous les types d'écrans : ordinateurs de bureau, tablettes et smartphones. Il repose sur l'utilisation de **Media Queries CSS**, de grilles flexibles et d'images adaptatives.

## 1.9 Les Bonnes Pratiques du Développement Frontend

### 1.9.1 La Séparation des Responsabilités

L'un des principes fondamentaux du développement frontend moderne est la séparation claire des responsabilités. Chaque composant, module ou fichier doit avoir une responsabilité unique et bien définie. Dans React, cela se traduit par :

- Des composants qui gèrent uniquement leur propre affichage
- Des hooks personnalisés qui encapsulent la logique métier
- Des services dédiés à la communication avec les APIs
- Des contextes pour la gestion de l'état global

### 1.9.2 La Performance Frontend

La performance est un critère essentiel de qualité d'une application web. Plusieurs techniques sont utilisées pour l'optimiser :

- **Lazy Loading** : Chargement différé des composants et des images
- **Mémoïsation** : Utilisation de `useCallback` et `useMemo` pour éviter les recalculs inutiles
- **Optimisation des re-renders** : Structuration des composants pour minimiser les mises à jour du DOM
- **Code Splitting** : Division du bundle JavaScript en chunks chargés à la demande

### 1.9.3 La Sécurité Frontend

Bien que la sécurité principale soit gérée côté serveur, le frontend doit également respecter certaines bonnes pratiques :

- **Validation des entrées** : Vérification des données saisies par l'utilisateur avant envoi
- **Protection XSS** : Éviter l'injection de code malveillant via les entrées utilisateur
- **Gestion sécurisée des tokens** : Stockage approprié des tokens d'authentification
- **HTTPS** : Utilisation exclusive de connexions sécurisées en production

### 1.9.4 L'Accessibilité Web (A11y)

L'accessibilité web vise à rendre les applications utilisables par tous, y compris les personnes en situation de handicap. Les bonnes pratiques incluent :

- Utilisation d'attributs `aria-label` et `aria-expanded` pour les éléments interactifs
- Contraste suffisant entre le texte et l'arrière-plan
- Navigation au clavier pour tous les éléments interactifs
- Textes alternatifs pour les images (`alt`)

## 1.10 Comparaison des Approches de Développement Frontend

### 1.10.1 Applications Multi-Pages (MPA) vs Single Page Applications (SPA)

| Critère | MPA | SPA |
|---------|-----|-----|
| Chargement initial | Rapide | Plus lent (bundle JS) |
| Navigation | Rechargement complet | Instantanée |
| SEO | Excellent | Nécessite SSR |
| Complexité | Simple | Plus complexe |
| Expérience utilisateur | Standard | Fluide et moderne |
| Maintenance | Par page | Par composant |

Pour EchecsClub, l'approche SPA a été choisie car l'expérience utilisateur fluide et la navigation instantanée sont prioritaires sur le référencement naturel.

### 1.10.2 CSS Natif vs Frameworks CSS

| Approche | Avantages | Inconvénients |
|----------|-----------|---------------|
| CSS Natif | Contrôle total, performances optimales | Plus de code à écrire |
| Tailwind CSS | Développement rapide, cohérence | Classes verboses, bundle plus lourd |
| Bootstrap | Composants prêts à l'emploi | Design générique, personnalisation limitée |
| CSS Modules | Isolation des styles | Configuration supplémentaire |

EchecsClub utilise le CSS natif avec variables pour un contrôle maximal et des performances optimales.

## 1.11 Conclusion

Le développement web frontend a considérablement évolué ces dernières années. Les applications modernes exigent des interfaces riches, performantes et accessibles sur tous les appareils. Les technologies comme React, combinées à des outils de build modernes comme Vite, permettent de répondre à ces exigences avec efficacité et élégance. La maîtrise de ces technologies est aujourd'hui une compétence fondamentale pour tout développeur web.

---

# CHAPITRE II — CONCEPTION DU PROJET ECHECSCLUB

## 2.1 Introduction

La phase de conception est une étape cruciale dans tout projet de développement logiciel. Elle permet de définir clairement les besoins, d'identifier les acteurs, de modéliser les fonctionnalités et de planifier l'architecture avant d'écrire la moindre ligne de code. Ce chapitre présente la démarche de conception adoptée pour le frontend de la plateforme EchecsClub.

## 2.2 Présentation du Projet

**EchecsClub** est une plateforme web dédiée à la gestion d'un club d'échecs. Elle permet de :

- Gérer les membres du club (inscription, profil, classement ELO)
- Organiser et suivre les tournois
- Consulter les résultats des matchs avec calcul automatique du score ELO
- Accéder à des leçons pédagogiques classées par niveau et catégorie
- Administrer l'ensemble du contenu via un panel dédié

## 2.3 Identification des Acteurs

Le système distingue trois types d'utilisateurs :

### 2.3.1 Le Visiteur (Non connecté)
Un visiteur peut consulter les informations publiques du club sans s'authentifier :
- Consulter le classement ELO
- Voir la liste des membres
- Parcourir les tournois et leurs résultats
- Lire les leçons d'échecs

### 2.3.2 Le Joueur (Membre connecté)
Un membre inscrit et connecté dispose de fonctionnalités supplémentaires :
- S'inscrire à un tournoi
- Accéder à son profil personnel
- Modifier son mot de passe

### 2.3.3 L'Administrateur
L'administrateur dispose d'un accès complet à toutes les fonctionnalités :
- Gérer les membres (CRUD complet)
- Créer et gérer les tournois
- Enregistrer les résultats des matchs
- Gérer les leçons pédagogiques
- Accéder au panel d'administration

## 2.4 Cas d'Utilisation

**Acteur : Visiteur**
- Consulter la page d'accueil
- Voir le classement ELO
- Parcourir les tournois
- Lire les leçons
- Voir la liste des membres
- S'inscrire / Se connecter

**Acteur : Joueur (hérite du Visiteur)**
- Participer à un tournoi
- Consulter son profil
- Modifier son mot de passe
- Se déconnecter

**Acteur : Administrateur (hérite du Joueur)**
- Accéder au panel admin
- Gérer les membres (ajouter, modifier, supprimer)
- Gérer les tournois (créer, modifier, supprimer)
- Enregistrer les matchs avec calcul ELO
- Gérer les leçons (créer, modifier, supprimer)

## 2.5 Architecture Frontend

### 2.5.1 Architecture Générale

Le frontend adopte une architecture **SPA (Single Page Application)** basée sur React. L'application est organisée selon le principe de séparation des responsabilités :

```
src/
├── assets/               → Ressources statiques (images, icônes)
├── components/           → Composants réutilisables
│   ├── admin/            → Composants du panel admin
│   │   ├── AdminMembres.jsx
│   │   ├── AdminTournois.jsx
│   │   └── AdminLecons.jsx
│   ├── Navbar.jsx        → Barre de navigation principale
│   ├── ProtectedRoute.jsx → Garde de routes sécurisées
│   └── CrystalKnight.jsx → Composant logo SVG
├── context/              → Gestion de l'état global
│   └── AuthContext.jsx
├── pages/                → Pages de l'application
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Classement.jsx
│   ├── Tournois.jsx
│   ├── Lecons.jsx
│   ├── Membres.jsx
│   ├── Profile.jsx
│   └── Admin.jsx
└── services/             → Communication avec l'API
    └── api.js
```

### 2.5.2 Gestion de l'État

L'état global de l'application, notamment l'authentification de l'utilisateur, est géré via le **Context API** de React. Le composant `AuthProvider` encapsule toute l'application et expose les fonctions `login`, `logout` et `register` ainsi que l'objet `user` courant.

### 2.5.3 Gestion du Routage

La navigation entre les pages est assurée par **React Router DOM v7**. Certaines routes sont protégées par le composant `ProtectedRoute` qui vérifie l'authentification et le rôle de l'utilisateur avant d'autoriser l'accès.

| Route | Composant | Protection |
|-------|-----------|------------|
| `/` | Home | Publique |
| `/login` | Login | Publique |
| `/register` | Register | Publique |
| `/classement` | Classement | Publique |
| `/tournois` | Tournois | Publique |
| `/lecons` | Lecons | Publique |
| `/membres` | Membres | Publique |
| `/profile` | Profile | Connecté uniquement |
| `/admin` | Admin | Administrateur uniquement |

## 2.6 Système de Design

### 2.6.1 Palette de Couleurs

Un système de design cohérent a été défini via des variables CSS globales :

| Variable | Valeur | Usage |
|----------|--------|-------|
| `--navy` | `#0B1D3A` | Couleur principale (fond) |
| `--gold` | `#D4AF37` | Couleur d'accent (or) |
| `--surface-1` | `#111827` | Fond des cartes |
| `--surface-2` | `#1F2937` | Fond des éléments secondaires |
| `--text-primary` | `#FFFFFF` | Texte principal |
| `--text-secondary` | `#9CA3AF` | Texte secondaire |
| `--success` | `#10B981` | Messages de succès |
| `--danger` | `#EF4444` | Messages d'erreur |

### 2.6.2 Typographie

La police **Inter** (Google Fonts) a été choisie pour sa lisibilité et son aspect moderne. Une hiérarchie typographique claire est définie :
- Titres principaux : 28–50px, font-weight 800
- Sous-titres : 17–22px, font-weight 700
- Corps de texte : 14–16px, font-weight 400–500

### 2.6.3 Composants Réutilisables

Le système de design définit un ensemble de composants CSS réutilisables :

- **Boutons** : `.btn-primary`, `.btn-outline`, `.btn-ghost`, `.btn-danger`, `.btn-sm`, `.btn-lg`
- **Cartes** : `.card`, `.card-hover`, `.card-glass`
- **Badges** : `.badge-gold`, `.badge-green`, `.badge-blue`, `.badge-red`, `.badge-gray`
- **Formulaires** : `.form-group`, styles unifiés pour `input`, `select`, `textarea`
- **Alertes** : `.alert-success`, `.alert-error`, `.alert-info`
- **Avatars** : `.avatar-sm`, `.avatar-md`, `.avatar-lg`, `.avatar-xl`
- **Tables** : Styles globaux avec hover effects et striping

### 2.6.4 Principes UX Adoptés

- **Cohérence visuelle** : Même palette, mêmes composants, même espacement sur toutes les pages
- **Hiérarchie visuelle** : Les éléments importants sont mis en avant par la taille, la couleur et le contraste
- **Feedback utilisateur** : Chaque action déclenche un retour visuel (messages de succès/erreur, états de chargement)
- **Responsive Design** : Adaptation fluide à tous les formats d'écran via Media Queries
- **Effets premium** : Glassmorphism, animations CSS, hover effects, grille interactive

## 2.7 Maquettage et Wireframes

### 2.7.1 Approche de Design

Avant le développement, une réflexion approfondie sur l'interface a été menée. Le design s'inspire des plateformes d'échecs professionnelles comme Chess.com, tout en adoptant une esthétique plus minimaliste et premium. Le thème sombre a été choisi pour plusieurs raisons :

- **Confort visuel** : Réduit la fatigue oculaire lors de longues sessions
- **Esthétique premium** : Associé aux interfaces haut de gamme et professionnelles
- **Mise en valeur des couleurs** : Les accents dorés et bleus ressortent davantage sur fond sombre
- **Tendance actuelle** : Le dark mode est plébiscité par les utilisateurs modernes

### 2.7.2 Hiérarchie des Pages

La structure de navigation a été conçue pour être intuitive et accessible :

```
Page d'Accueil (/)
├── Classement (/classement)
├── Tournois (/tournois)
│   └── Détail d'un tournoi
├── Leçons (/lecons)
│   └── Détail d'une leçon
├── Membres (/membres)
├── Connexion (/login)
├── Inscription (/register)
├── Profil (/profile)          [Connecté]
└── Administration (/admin)    [Admin]
    ├── Gestion des membres
    ├── Gestion des tournois
    └── Gestion des leçons
```

### 2.7.3 Flux Utilisateur Principal

Le flux principal d'un nouveau visiteur est :
1. Arrivée sur la page d'accueil → découverte du club
2. Consultation du classement et des tournois → intérêt
3. Inscription → création du compte
4. Connexion → accès aux fonctionnalités membres
5. Participation à un tournoi → engagement

## 2.8 Gestion des Erreurs et États de l'Interface

### 2.8.1 États de Chargement

Chaque appel API peut prendre du temps. L'interface gère trois états distincts :
- **Chargement** : Affichage d'un indicateur ou d'un texte "Chargement..."
- **Succès** : Affichage des données récupérées
- **Erreur** : Affichage d'un message d'erreur approprié

### 2.8.2 États Vides

Quand une liste est vide (aucun tournoi, aucun membre), un état vide est affiché avec une icône et un message explicatif, plutôt qu'un tableau vide ou une page blanche.

### 2.8.3 Données de Fallback

La page d'accueil affiche des données de démonstration si l'API ne retourne aucune leçon, garantissant que la page ne soit jamais vide lors de la première visite.

## 2.9 Conclusion

La phase de conception a permis de définir une architecture claire, un système de design cohérent et une expérience utilisateur soignée. La réflexion approfondie sur les acteurs, les cas d'utilisation et les flux utilisateurs a guidé toutes les décisions de développement. Ces fondations solides ont facilité le développement et garantissent la maintenabilité et l'évolutivité du code.

---

# CHAPITRE III — ENVIRONNEMENT DE DÉVELOPPEMENT DU PROJET ECHECSCLUB

## 3.1 Introduction

Le choix des outils de développement est une décision stratégique qui influence directement la productivité, la qualité du code et la maintenabilité du projet. Ce chapitre présente l'ensemble des technologies, outils et configurations utilisés pour développer le frontend d'EchecsClub.

## 3.2 Technologies Frontend Utilisées

### 3.2.1 React 19

**React** est la bibliothèque JavaScript principale utilisée pour construire l'interface utilisateur. La version 19 apporte des améliorations significatives en termes de performance et de gestion de l'état concurrent.

**Pourquoi React ?**
- Composants réutilisables qui réduisent la duplication de code
- Virtual DOM pour des mises à jour d'interface performantes
- Écosystème riche et communauté active
- Hooks modernes pour une gestion d'état élégante

Dans ce projet, les hooks suivants sont utilisés :

| Hook | Usage dans le projet |
|------|---------------------|
| `useState` | Gestion de l'état local (formulaires, données, UI) |
| `useEffect` | Appels API au chargement, abonnements aux événements |
| `useContext` | Consommation du contexte d'authentification |
| `useCallback` | Mémoïsation des handlers de la grille interactive |
| `useRef` | Référence DOM pour fermeture du dropdown au clic extérieur |
| `useNavigate` | Redirection programmatique après login/logout |
| `useLocation` | Détection de la route active pour la navbar |

### 3.2.2 React Router DOM v7

**React Router DOM** est la bibliothèque de routage standard pour les applications React. La version 7 offre une API déclarative et performante pour gérer la navigation côté client.

Fonctionnalités utilisées :
- `BrowserRouter` : Routeur basé sur l'historique du navigateur
- `Routes` et `Route` : Définition des correspondances URL/composant
- `Link` : Navigation sans rechargement de page
- `useNavigate` : Redirection programmatique
- `useLocation` : Accès à l'URL courante pour l'état actif des liens
- `Navigate` : Redirection déclarative dans `ProtectedRoute`

### 3.2.3 CSS Natif avec Variables Personnalisées

Contrairement à de nombreux projets qui utilisent des frameworks CSS comme Tailwind ou Bootstrap, EchecsClub utilise du **CSS natif** avec des **variables CSS personnalisées** (Custom Properties). Ce choix offre :

- Un contrôle total sur le design sans surcharge de classes
- Des performances optimales (pas de CSS inutilisé)
- Une cohérence garantie par les variables globales dans `index.css`
- Des animations et effets avancés (glassmorphism, gradients, keyframes)

Chaque page possède son propre fichier CSS importé directement dans le composant, assurant l'isolation des styles.

### 3.2.4 Google Fonts — Inter

La police **Inter** est chargée via Google Fonts. Conçue spécifiquement pour les interfaces numériques, elle offre une excellente lisibilité à toutes les tailles et sur tous les écrans.

## 3.3 Outils de Build et de Développement

### 3.3.1 Vite 8

**Vite** est l'outil de build utilisé pour ce projet. Il révolutionne le développement frontend grâce à :

- **Démarrage instantané** : Utilise les modules ES natifs du navigateur, sans bundling au démarrage
- **Hot Module Replacement (HMR)** : Les modifications sont reflétées dans le navigateur en quelques millisecondes
- **Build optimisé** : Utilise Rollup pour produire des bundles optimisés en production

La configuration `vite.config.js` :

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### 3.3.2 Node.js v24 et npm

**Node.js** est l'environnement d'exécution JavaScript utilisé pour les outils de développement. **npm** gère les dépendances du projet.

**Dépendances de production :**

| Package | Version | Rôle |
|---------|---------|------|
| react | ^19.2.4 | Bibliothèque UI principale |
| react-dom | ^19.2.4 | Rendu React dans le DOM |
| react-router-dom | ^7.14.0 | Routage côté client |

**Dépendances de développement :**

| Package | Version | Rôle |
|---------|---------|------|
| vite | ^8.0.4 | Outil de build et serveur de développement |
| @vitejs/plugin-react | ^6.0.1 | Support JSX et Fast Refresh |
| eslint | ^9.39.4 | Analyse statique du code |
| eslint-plugin-react-hooks | ^7.0.1 | Règles des Hooks React |

### 3.3.3 ESLint

**ESLint** est l'outil d'analyse statique du code JavaScript. Il détecte les erreurs potentielles, les mauvaises pratiques et assure la cohérence du style de code.

## 3.4 Environnement de Développement

### 3.4.1 Visual Studio Code (VS Code)

**VS Code** est l'éditeur de code utilisé pour ce projet. Ses extensions clés :

- **ES7+ React/Redux snippets** : Raccourcis pour créer rapidement des composants
- **Prettier** : Formatage automatique du code
- **ESLint** : Intégration des erreurs directement dans l'éditeur
- **Auto Rename Tag** : Renommage automatique des balises JSX

### 3.4.2 Chrome DevTools

Google Chrome avec ses **DevTools** est l'outil principal de débogage :

- **Console** : Affichage des erreurs et logs
- **Network** : Inspection des requêtes API (méthode, headers, payload, réponse)
- **React Developer Tools** : Inspection de l'arbre des composants et de l'état
- **Responsive Design Mode** : Test de l'interface sur différentes tailles d'écran

### 3.4.3 XAMPP / MySQL

Pour le backend, **XAMPP** est utilisé comme serveur local fournissant Apache et MySQL. La base de données `echecs_db` est configurée avec les paramètres suivants dans le fichier `.env` du backend :

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=echecs_db
DB_USERNAME=root
DB_PASSWORD=
```

## 3.5 Architecture de Communication Frontend-Backend

### 3.5.1 Le Service API

Le module `src/services/api.js` centralise toutes les communications HTTP avec le backend Laravel. Il implémente un wrapper autour de l'API `fetch` native :

```javascript
const BASE_URL = 'http://localhost:8000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const api = {
  get:    (path)       => request('GET', path),
  post:   (path, body) => request('POST', path, body),
  put:    (path, body) => request('PUT', path, body),
  delete: (path)       => request('DELETE', path),
};
```

Ce module gère automatiquement :
- L'injection du token Bearer dans chaque requête authentifiée
- La sérialisation du corps des requêtes en JSON
- La désérialisation des réponses JSON
- Le lancement d'exceptions en cas d'erreur HTTP

### 3.5.2 Authentification par Token (Laravel Sanctum)

L'authentification utilise le système de tokens de **Laravel Sanctum**. Le flux est le suivant :

1. L'utilisateur soumet ses identifiants via le formulaire de connexion
2. Le frontend envoie une requête `POST /api/login`
3. Le backend valide les identifiants et retourne un token Bearer
4. Le frontend stocke le token dans le `localStorage`
5. Toutes les requêtes suivantes incluent ce token dans le header `Authorization: Bearer {token}`
6. À la déconnexion, le token est supprimé du `localStorage` et révoqué côté serveur via `POST /api/logout`

### 3.5.3 Persistance de Session

Au chargement de l'application, le `AuthProvider` vérifie si un token existe dans le `localStorage`. Si c'est le cas, il effectue une requête `GET /api/me` pour récupérer les informations de l'utilisateur et restaurer la session automatiquement, sans que l'utilisateur ait à se reconnecter.

## 3.6 Optimisation et Performance

### 3.6.1 Optimisation des Appels API

Pour éviter les appels API redondants, plusieurs stratégies sont adoptées :

- **Appels parallèles** : Sur la page d'accueil, les quatre appels API (classement, tournois, leçons, membres) sont lancés simultanément avec `Promise.all` implicite via des `useEffect` indépendants
- **Gestion des erreurs silencieuse** : Les erreurs API sont capturées avec `.catch(() => {})` pour ne pas bloquer l'affichage
- **Rechargement ciblé** : Dans le panel admin, seule la liste concernée est rechargée après une opération CRUD, pas toute la page

### 3.6.2 Optimisation des Re-renders React

- **useCallback** : Les handlers de la grille interactive (onMouseEnter, onMouseLeave) sont mémoïsés pour éviter la recréation à chaque render
- **Clés stables** : Chaque élément de liste utilise l'`id` de la ressource comme clé React, garantissant des mises à jour minimales du DOM
- **État local vs global** : L'état des formulaires et des filtres est géré localement dans chaque composant, évitant des re-renders globaux inutiles

### 3.6.3 Optimisation CSS

- **Variables CSS** : Définies une seule fois dans `:root`, réutilisées partout sans duplication
- **Transitions GPU** : Les animations utilisent `transform` et `opacity` qui sont accélérées par le GPU du navigateur
- **CSS Grid et Flexbox** : Utilisés pour les mises en page, évitant les calculs JavaScript de positionnement

## 3.7 Gestion des Versions et Déploiement

### 3.7.1 Scripts npm Disponibles

Le fichier `package.json` définit quatre scripts :

| Script | Commande | Description |
|--------|----------|-------------|
| `dev` | `vite` | Lance le serveur de développement avec HMR |
| `build` | `vite build` | Génère le bundle de production optimisé |
| `preview` | `vite preview` | Prévisualise le build de production localement |
| `lint` | `eslint .` | Analyse le code avec ESLint |

### 3.7.2 Structure du Build de Production

Lors du build (`npm run build`), Vite génère un dossier `dist/` contenant :
- `index.html` : Point d'entrée de l'application
- `assets/` : Fichiers JavaScript et CSS minifiés et hashés pour le cache busting
- Les assets statiques (images, polices) optimisés

## 3.8 Conclusion

L'environnement de développement choisi pour EchecsClub est moderne, performant et bien adapté aux exigences du projet. La combinaison React + Vite offre une expérience de développement fluide avec un démarrage instantané et un HMR réactif. L'architecture modulaire, la centralisation des appels API et les optimisations de performance garantissent une application robuste et maintenable sur le long terme.

---

# CHAPITRE IV — PRÉSENTATION DU PROJET ECHECSCLUB

## 4.1 Introduction

Ce chapitre présente en détail les différentes pages et fonctionnalités de la plateforme EchecsClub. Pour chaque page, nous décrirons son rôle, ses fonctionnalités et son implémentation technique.

## 4.2 Structure Générale de l'Application

### 4.2.1 Le Composant Racine — App.jsx

Le composant `App.jsx` est le point d'entrée de l'application. Il configure le `AuthProvider`, le `BrowserRouter`, la `Navbar` globale et toutes les routes de l'application. Les routes `/profile` et `/admin` sont protégées par le composant `ProtectedRoute`.

### 4.2.2 Le Contexte d'Authentification — AuthContext.jsx

Le `AuthContext` est le cœur de la gestion de l'état d'authentification. Il expose :

- `user` : L'objet utilisateur courant (null si non connecté), contenant `nom`, `email`, `role`
- `loading` : Indicateur de chargement initial (empêche le rendu avant la restauration de session)
- `login(email, password)` : Appelle `POST /api/login`, stocke le token, met à jour `user`
- `logout()` : Appelle `POST /api/logout`, supprime le token, réinitialise `user`
- `register(data)` : Appelle `POST /api/register`, stocke le token, met à jour `user`

Une normalisation est effectuée à ce niveau : l'API retourne `name` mais le frontend utilise `nom`, la conversion est faite lors de la connexion et de l'inscription.

### 4.2.3 La Protection des Routes — ProtectedRoute.jsx

Le composant `ProtectedRoute` est un garde de navigation qui :
- Redirige vers `/login` si l'utilisateur n'est pas connecté
- Redirige vers `/` si l'utilisateur connecté n'a pas le rôle `admin` (pour les routes `adminOnly`)
- Affiche le composant enfant si toutes les conditions sont remplies

```jsx
export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}
```

## 4.3 La Barre de Navigation — Navbar

### 4.3.1 Description et Design

La Navbar est un composant sticky présent sur toutes les pages. Elle adopte un effet **glassmorphism** avec un fond semi-transparent (`rgba(11, 29, 58, 0.82)`) et un flou d'arrière-plan (`backdrop-filter: blur(18px)`), lui permettant de se fondre élégamment avec le contenu de la page.

### 4.3.2 Fonctionnalités

**Logo :** Composé d'une image PNG (pièce d'échecs avec poing levé) dans un conteneur avec blue glow effect, suivi du texte "Échecs**Club**" (blanc et or doré `#eab308`).

**Liens de navigation :** Cinq liens centraux avec un effet de soulignement animé au survol (transition `scaleX` de 0 à 1) et un état actif en or avec underline permanent.

**Dropdown utilisateur :** Quand l'utilisateur est connecté, un bouton pill affiche son avatar et son nom. Au clic, un dropdown animé apparaît avec :
- En-tête avec avatar large, nom et rôle
- Lien "Mon profil"
- Lien "Panel Admin" (visible uniquement pour les administrateurs, en couleur or)
- Bouton "Déconnexion" (en rouge)

La fermeture du dropdown est gérée par un `useEffect` qui écoute les clics en dehors du composant via `useRef`.

**Menu mobile :** Un bouton hamburger (avec animation vers une croix à l'ouverture) apparaît sur les écrans inférieurs à 900px. Il déclenche un menu déroulant animé (`max-height` transition) contenant tous les liens et la zone utilisateur.

## 4.4 Page d'Accueil — Home

### 4.4.1 Section Hero Interactive

La section hero est la pièce maîtresse de la page d'accueil. Elle occupe 92% de la hauteur de l'écran et est composée de trois couches superposées :

**Couche 1 — Grille 8×8 interactive :**
Une grille CSS de 64 cases alternant entre deux nuances de bleu marine (`#0f172a` et `#0d1e3a`). Chaque case réagit au survol de la souris avec un effet de lumière neon bleue (`rgba(0, 170, 255, 0.12)`) et un `box-shadow` interne. L'état des cases illuminées est géré par un `Set` React, mis à jour via les handlers `onMouseEnter` et `onMouseLeave` mémoïsés avec `useCallback`.

**Couche 2 — Overlay gradient :**
Un gradient radial semi-transparent assure la lisibilité du contenu textuel sur la grille.

**Couche 3 — Contenu hero :**
Divisé en deux colonnes :
- **Gauche** : Une carte glassmorphism (`backdrop-filter: blur(20px)`) contenant le badge "Association d'Échecs" avec un point animé (pulse), le titre principal avec le nom en dégradé or, le sous-titre, les deux boutons CTA et une barre de mini-statistiques dynamiques (membres, tournois, top ELO).
- **Droite** : Le logo du club en grand format avec une animation de flottement (`knight-float` keyframe) et un halo de lumière bleue animé en arrière-plan.

### 4.4.2 Section Statistiques

Quatre cartes de statistiques affichant en temps réel (via appels API) le nombre de membres actifs, de tournois organisés, de leçons disponibles et le meilleur score ELO. Chaque carte a un effet hover avec une ligne dorée en haut et une élévation.

### 4.4.3 Section Top Classement & Prochain Tournoi

Deux cartes côte à côte :
- **Top 3 ELO** : Liste des trois meilleurs joueurs avec médailles, avatar, ville et score ELO
- **Prochain tournoi** : Détails du prochain tournoi à venir avec barre de progression des inscriptions et bouton "Participer"

### 4.4.4 Section Dernières Leçons

Grille de trois cartes de leçons récupérées depuis l'API, avec icône de catégorie, titre, extrait du contenu et badges de niveau/catégorie. Des données de fallback sont affichées si l'API ne retourne rien.

## 4.5 Pages d'Authentification — Login & Register

### 4.5.1 Design

Les deux pages partagent le même design : fond avec motif de damier subtil et un halo doré en bas à droite. La carte centrale (max-width 440px) est centrée verticalement et horizontalement.

L'en-tête de chaque carte affiche le logo du club dans un conteneur carré avec blue glow, suivi du titre et d'un sous-titre descriptif.

### 4.5.2 Page de Connexion (Login)

Formulaire avec deux champs (email, mot de passe) et un bouton de soumission. En cas d'erreur (identifiants incorrects), un message d'alerte rouge s'affiche. Une section "Comptes de test" affiche les identifiants de démonstration. Un lien vers la page d'inscription est présent en bas.

### 4.5.3 Page d'Inscription (Register)

Formulaire avec quatre champs (nom complet, email, ville, mot de passe). Une validation côté client vérifie que le mot de passe contient au moins 6 caractères avant l'envoi. Les erreurs de validation retournées par Laravel sont affichées à l'utilisateur.

## 4.6 Page Classement — Classement ELO

### 4.6.1 Podium

Les trois premiers joueurs sont affichés dans un podium visuel. Le premier est centré et plus grand, le deuxième à gauche et le troisième à droite. Chaque carte de podium a un effet hover d'élévation, et la première place a une bordure dorée avec un glow.

### 4.6.2 Tableau de Classement

Un tableau complet de tous les membres triés par ELO décroissant. Chaque ligne affiche le rang (médaille pour le top 3, numéro dans un cercle pour les autres), l'avatar avec initiale, le nom, la ville, le badge de niveau coloré, le score ELO en or et la date d'inscription.

### 4.6.3 Filtres

Une barre de filtres permet de rechercher un joueur par nom et de filtrer par niveau (Tous, Expert, Avancé, Intermédiaire, Débutant).

## 4.7 Page Tournois

### 4.7.1 Vue Liste

Grille de cartes de tournois, chacune affichant le statut (badge coloré : bleu pour "À venir", vert pour "En cours", rouge pour "Terminé"), le nom, la description, les dates, le lieu, le nombre de participants avec une barre de progression et les boutons d'action.

### 4.7.2 Vue Détail

Au clic sur "Voir détails", la vue liste est remplacée par la vue détail du tournoi sélectionné. Elle affiche toutes les informations du tournoi et un tableau des matchs joués (ronde, joueur blanc, résultat, joueur noir, date). Un bouton "Participer" est disponible pour les tournois "À venir".

### 4.7.3 Participation

La fonction `participer` envoie une requête `POST /api/tournois/{id}/participer`. Si l'utilisateur n'est pas connecté, un message l'invite à se connecter. Les erreurs (tournoi complet, déjà inscrit, inscriptions fermées) sont affichées via des alertes.

## 4.8 Page Leçons

### 4.8.1 Vue Grille

Grille de cartes de leçons avec icône de catégorie (symboles d'échecs pour Ouverture/Finale/Mat, emoji pour Tactique/Stratégie), titre, extrait du contenu et badges de niveau et catégorie. Un filtre par niveau est disponible en haut.

### 4.8.2 Vue Détail

Au clic sur une carte, la vue détail s'affiche avec l'en-tête (icône grande, badges, titre, auteur et date) et le contenu complet. Le contenu est parsé ligne par ligne pour détecter les titres (`**texte**`), les listes (`- item` ou `1. item`) et les paragraphes normaux.

## 4.9 Page Membres

Liste de cartes de membres avec avatar (initiale colorée en dégradé or), nom, ville, score ELO et badge de niveau. Une barre de recherche permet de filtrer par nom ou ville, et des boutons de filtre permettent de filtrer par niveau.

## 4.10 Page Profil — Profile

### 4.10.1 Carte de Profil

En-tête avec avatar XL, nom, email, badge de niveau et score ELO affiché en grand format doré.

### 4.10.2 Statistiques

Trois cartes de statistiques : Score ELO, Niveau et Ville.

### 4.10.3 Informations du Compte

Tableau d'informations (nom, email, ville, date d'inscription) récupérées depuis `GET /api/me`.

### 4.10.4 Changement de Mot de Passe

Formulaire avec trois champs : mot de passe actuel, nouveau mot de passe et confirmation. Une validation côté client vérifie la correspondance des deux nouveaux mots de passe. La requête `POST /api/change-password` est envoyée au backend qui vérifie le mot de passe actuel avant de procéder au changement. Les messages de succès et d'erreur sont affichés dynamiquement.

## 4.11 Panel d'Administration — Admin

### 4.11.1 Layout

Le panel admin utilise un layout en deux colonnes : une sidebar fixe à gauche et le contenu principal à droite. Sur mobile, la sidebar passe en mode horizontal avec défilement.

### 4.11.2 Sidebar

La sidebar affiche l'avatar et le nom de l'administrateur connecté, ainsi que trois boutons de navigation vers les sections Membres, Tournois et Leçons. Le bouton actif est mis en évidence avec un fond doré semi-transparent.

### 4.11.3 Gestion des Membres (AdminMembres)

- **Liste** : Tableau avec nom, email, ville, niveau, ELO et boutons d'action
- **Recherche** : Filtre en temps réel par nom
- **Ajout** : Formulaire avec nom, email, ville, niveau, ELO et mot de passe
- **Modification** : Formulaire pré-rempli (sans champ email ni mot de passe)
- **Suppression** : Confirmation avant suppression (cascade sur l'utilisateur associé)

### 4.11.4 Gestion des Tournois (AdminTournois)

- **Liste** : Tableau avec nom, lieu, dates, statut, participants et actions
- **Création/Modification** : Formulaire complet avec tous les champs du tournoi
- **Suppression** : Avec confirmation
- **Ajout de match** : Formulaire spécial permettant de sélectionner les deux joueurs, le résultat (1-0, 0-1, ½-½), la ronde et la date. À la soumission, le backend calcule et met à jour automatiquement les scores ELO des deux joueurs selon la formule Elo standard.

### 4.11.5 Gestion des Leçons (AdminLecons)

- **Liste** : Tableau avec titre, niveau, catégorie, date et actions
- **Création/Modification** : Formulaire avec titre, niveau (Débutant/Intermédiaire/Avancé), catégorie (Ouverture/Tactique/Finale/Mat/Stratégie) et zone de texte pour le contenu
- **Suppression** : Avec confirmation

## 4.12 Responsivité

L'ensemble de l'application est entièrement responsive grâce à des Media Queries CSS définies dans chaque fichier de style :

| Breakpoint | Adaptations |
|------------|-------------|
| < 1100px | Padding réduit, grille stats en 2 colonnes |
| < 900px | Navbar mobile avec hamburger menu |
| < 768px | Hero en colonne unique, grilles en 1 colonne, sidebar admin horizontale |
| < 480px | Tailles de police réduites, padding minimal |

### 4.12.1 Stratégie Mobile-First

La conception responsive adopte une approche progressive : les styles de base ciblent les grands écrans, et les Media Queries ajustent la mise en page pour les écrans plus petits. Les principales adaptations sont :

**Navbar :** Sur mobile, les liens de navigation disparaissent et un bouton hamburger apparaît. Le menu mobile s'affiche en dessous de la navbar avec une animation de glissement.

**Hero :** La disposition en deux colonnes (texte + logo) passe en colonne unique sur mobile. Le logo est affiché au-dessus du texte, et les boutons CTA sont centrés.

**Grilles de contenu :** Les grilles CSS (`auto-fill, minmax(...)`) s'adaptent automatiquement au nombre de colonnes disponibles selon la largeur de l'écran.

**Panel Admin :** La sidebar verticale passe en mode horizontal avec défilement sur mobile, permettant d'accéder à toutes les sections sans perdre d'espace vertical.

## 4.13 Animations et Micro-interactions

### 4.13.1 Animations CSS Définies

Le fichier `index.css` définit plusieurs animations réutilisables :

| Animation | Description | Usage |
|-----------|-------------|-------|
| `fadeIn` | Apparition avec légère translation vers le haut | Pages, cartes, modales |
| `knight-float` | Flottement vertical avec légère rotation | Logo hero |
| `pulse-knight` | Pulsation du halo lumineux | Glow derrière le logo |
| `pulse-gold` | Pulsation du point doré | Badge hero |
| `board-glow` | Variation de l'intensité du glow | Ancien board (remplacé) |

### 4.13.2 Transitions sur les Composants

Tous les éléments interactifs ont des transitions CSS définies :

- **Boutons** : `transform: translateY(-1px)` et augmentation du `box-shadow` au hover
- **Cartes** : `transform: translateY(-4px)` et changement de `border-color` au hover
- **Liens navbar** : Soulignement animé via `transform: scaleX()` sur un pseudo-élément
- **Dropdown** : Apparition avec `opacity` et `transform: translateY + scale` combinés
- **Menu mobile** : Ouverture via `max-height` transition pour un effet de glissement naturel

### 4.13.3 Effets Visuels Avancés

**Glassmorphism :** Appliqué à la navbar, au hero et aux pages d'authentification via `backdrop-filter: blur()`. Cet effet crée une impression de verre dépoli qui s'intègre harmonieusement avec le fond sombre.

**Gradients :** Utilisés extensivement pour les fonds, les boutons, les avatars et les textes accentués. Les gradients linéaires et radiaux créent de la profondeur et du dynamisme.

**Drop shadows :** Les cartes, boutons et éléments importants ont des ombres portées qui créent une hiérarchie visuelle et un effet de profondeur (skeuomorphisme léger).

## 4.14 Gestion des Formulaires

### 4.14.1 Pattern de Gestion d'État des Formulaires

Tous les formulaires de l'application suivent le même pattern React :

```jsx
const [form, setForm] = useState({ champ1: '', champ2: '' });

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};
```

Ce pattern utilise le spread operator pour créer un nouvel objet à chaque modification, garantissant l'immutabilité de l'état React.

### 4.14.2 Validation

Deux niveaux de validation sont implémentés :

**Validation HTML5 native :** L'attribut `required` sur les champs obligatoires, `type="email"` pour la validation du format email, `type="password"` pour le masquage.

**Validation JavaScript :** Vérifications supplémentaires avant soumission (longueur minimale du mot de passe, correspondance des mots de passe dans le formulaire de changement).

**Validation serveur :** Les erreurs retournées par Laravel (email déjà utilisé, format invalide) sont capturées et affichées à l'utilisateur via les alertes.

### 4.14.3 États de Soumission

Chaque formulaire gère un état `loading` qui :
- Désactive le bouton de soumission pendant la requête (évite les doubles soumissions)
- Change le texte du bouton ("Connexion..." au lieu de "Se connecter")
- Réinitialise à `false` après la réponse (succès ou erreur)

## 4.15 Conclusion

La plateforme EchecsClub offre une expérience utilisateur complète et cohérente. Toutes les fonctionnalités prévues ont été implémentées : gestion des membres, tournois, matchs avec calcul ELO, leçons pédagogiques, authentification sécurisée et panel d'administration complet. L'interface premium avec ses effets visuels modernes (glassmorphism, animations, grille interactive) positionne EchecsClub comme une plateforme professionnelle et moderne. La rigueur apportée à la gestion des formulaires, des erreurs et des états de chargement garantit une expérience utilisateur fiable et agréable.

---

# CONCLUSION GÉNÉRALE

Ce projet a permis de développer une plateforme web complète et moderne pour la gestion d'un club d'échecs. Du point de vue frontend, les objectifs fixés ont été pleinement atteints.

**Sur le plan technique :**
- Une architecture SPA robuste basée sur React 19 et React Router DOM v7
- Un système de design cohérent avec variables CSS, composants réutilisables et animations fluides
- Une communication efficace avec le backend via un service API centralisé
- Une authentification sécurisée par tokens avec persistance de session
- Une protection des routes selon les rôles utilisateurs

**Sur le plan UX/UI :**
- Une interface premium inspirée des meilleures pratiques du design moderne
- Des effets visuels avancés (glassmorphism, grille interactive, animations)
- Une responsivité complète sur tous les types d'écrans
- Un feedback utilisateur systématique pour toutes les actions

**Sur le plan fonctionnel :**
- Neuf pages distinctes couvrant tous les besoins du club
- Un panel d'administration complet avec CRUD sur toutes les entités
- Un système de calcul ELO automatique intégré
- Une gestion des tournois avec suivi des matchs en temps réel

**Difficultés rencontrées et solutions apportées :**

Au cours du développement, plusieurs défis ont été surmontés :

- **Synchronisation de l'état d'authentification** : La restauration de session au rechargement de la page nécessitait une gestion précise du cycle de vie React. La solution adoptée utilise un état `loading` qui bloque le rendu de l'application jusqu'à la vérification du token.

- **Normalisation des données API** : Le backend retourne `name` mais le frontend utilise `nom`. Cette normalisation est centralisée dans le `AuthContext` pour éviter toute incohérence.

- **Performance de la grille interactive** : Les 64 handlers d'événements de la grille hero pouvaient causer des problèmes de performance. L'utilisation de `useCallback` et d'un `Set` pour l'état des cases illuminées a résolu ce problème.

- **Gestion du dropdown** : La fermeture du dropdown au clic extérieur nécessitait un `useRef` et un `useEffect` avec un event listener sur le document, correctement nettoyé au démontage du composant.

**Perspectives d'amélioration :**

Plusieurs fonctionnalités pourraient enrichir la plateforme dans une version future :

- **Notifications en temps réel** : Utilisation de WebSockets (Laravel Echo + Pusher) pour notifier les joueurs des résultats de matchs
- **Tableau de bord personnel** : Graphiques d'évolution du score ELO dans le temps
- **Système de messagerie** : Communication entre membres du club
- **Mode hors ligne** : Service Worker pour une utilisation partielle sans connexion
- **Internationalisation** : Support multilingue (français, arabe, anglais)
- **Tests automatisés** : Tests unitaires avec Vitest et tests d'intégration avec Playwright

Ce projet a été une opportunité précieuse d'approfondir les compétences en développement frontend moderne, en architecture d'applications React et en conception d'interfaces utilisateur professionnelles. Il démontre qu'il est possible de créer une application web de qualité professionnelle avec un stack technologique léger et bien maîtrisé.

---

## BIBLIOGRAPHIE ET WEBOGRAPHIE

**Documentation officielle :**
- React Documentation — https://react.dev
- React Router Documentation — https://reactrouter.com
- Vite Documentation — https://vitejs.dev
- MDN Web Docs (CSS, JavaScript, HTML) — https://developer.mozilla.org

**Ressources de référence :**
- CSS Custom Properties Guide — MDN Web Docs
- CSS Grid Layout — MDN Web Docs
- Flexbox Guide — CSS-Tricks
- Inter Font — Google Fonts (https://fonts.google.com/specimen/Inter)

**Outils utilisés :**
- Visual Studio Code — https://code.visualstudio.com
- Google Chrome DevTools — https://developer.chrome.com/docs/devtools
- XAMPP — https://www.apachefriends.org
- Git — https://git-scm.com

---

*Fin du rapport*


---

# ANNEXES

## Annexe A — Code Source : Service API (src/services/api.js)

Ce module centralise toutes les communications HTTP avec le backend. Il gère automatiquement l'injection du token d'authentification dans chaque requête.

```javascript
const BASE_URL = 'http://localhost:8000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const request = async (method, path, body = null) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: getHeaders(),
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data;
  return data;
};

export const api = {
  get:    (path)         => request('GET', path),
  post:   (path, body)   => request('POST', path, body),
  put:    (path, body)   => request('PUT', path, body),
  delete: (path)         => request('DELETE', path),
};
```

---

## Annexe B — Code Source : Contexte d'Authentification (src/context/AuthContext.jsx)

Ce contexte gère l'état global d'authentification et expose les fonctions login, logout et register à tous les composants de l'application.

```jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // Restaurer la session au chargement de la page
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.get('/me')
        .then(data => setUser({ ...data, nom: data.name }))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, motDePasse) => {
    try {
      const data = await api.post('/login', { email, password: motDePasse });
      localStorage.setItem('token', data.token);
      setUser({ ...data.user, nom: data.user.name });
      return { success: true };
    } catch (err) {
      return { success: false, message: err?.errors?.email?.[0] || 'Erreur de connexion.' };
    }
  };

  const logout = async () => {
    try { await api.post('/logout'); } catch (_) {}
    localStorage.removeItem('token');
    setUser(null);
  };

  const register = async (data) => {
    try {
      const res = await api.post('/register', {
        name: data.nom, email: data.email,
        password: data.motDePasse, ville: data.ville,
      });
      localStorage.setItem('token', res.token);
      setUser({ ...res.user, nom: res.user.name });
      return { success: true };
    } catch (err) {
      let msg = "Erreur lors de l'inscription.";
      if (err?.errors) msg = Object.values(err.errors).flat()[0];
      else if (err?.message) msg = err.message;
      return { success: false, message: msg };
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
```

---

## Annexe C — Code Source : Protection des Routes (src/components/ProtectedRoute.jsx)

Ce composant protège les routes sensibles en vérifiant l'authentification et le rôle de l'utilisateur avant d'autoriser l'accès.

```jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}
```

---

## Annexe D — Code Source : Grille Interactive Hero (extrait de src/pages/Home.jsx)

Ce composant implémente la grille 8×8 interactive qui constitue le fond de la section hero. Chaque case s'illumine au survol de la souris.

```jsx
import { useState, useCallback } from 'react';

function ChessHero({ children }) {
  const [lit, setLit] = useState(new Set());

  // useCallback évite la recréation des fonctions à chaque render
  const handleEnter = useCallback((i) => {
    setLit(prev => new Set(prev).add(i));
  }, []);

  const handleLeave = useCallback((i) => {
    setLit(prev => {
      const next = new Set(prev);
      next.delete(i);
      return next;
    });
  }, []);

  return (
    <section className="hero-board-section">
      {/* Grille 8×8 en arrière-plan */}
      <div className="hero-grid-bg" aria-hidden="true">
        {Array.from({ length: 64 }, (_, i) => {
          const row = Math.floor(i / 8);
          const col = i % 8;
          const isDark = (row + col) % 2 !== 0;
          return (
            <div
              key={i}
              className={`hg-cell ${isDark ? 'hg-dark' : 'hg-light'} ${lit.has(i) ? 'hg-lit' : ''}`}
              onMouseEnter={() => handleEnter(i)}
              onMouseLeave={() => handleLeave(i)}
            />
          );
        })}
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-content-layer">{children}</div>
    </section>
  );
}
```

CSS correspondant pour l'effet de lumière neon :

```css
.hero-grid-bg {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(8, 1fr);
  z-index: 0;
}

.hg-light { background: #0f172a; }
.hg-dark  { background: #0d1e3a; }

/* Effet neon bleu au survol */
.hg-cell.hg-lit {
  background: rgba(0, 170, 255, 0.12) !important;
  box-shadow: inset 0 0 28px rgba(0, 170, 255, 0.18),
              inset 0 0 8px  rgba(0, 212, 255, 0.12);
  transition: background 0.25s ease, box-shadow 0.25s ease;
}
```

---

## Annexe E — Code Source : Système de Design (extrait de src/index.css)

Définition des variables CSS globales qui constituent le système de design de l'application.

```css
:root {
  /* Couleurs principales */
  --navy:        #0B1D3A;
  --navy-light:  #0F2548;
  --surface-1:   #111827;
  --surface-2:   #1F2937;
  --gold:        #D4AF37;
  --gold-light:  #E8C84A;
  --gold-dim:    rgba(212,175,55,0.15);
  --gold-border: rgba(212,175,55,0.3);

  /* Texte */
  --text-primary:   #FFFFFF;
  --text-secondary: #9CA3AF;
  --text-muted:     #6B7280;

  /* États */
  --success: #10B981;
  --danger:  #EF4444;
  --warning: #F59E0B;
  --info:    #3B82F6;

  /* Bordures et ombres */
  --border:      rgba(255,255,255,0.08);
  --shadow-md:   0 4px 16px rgba(0,0,0,0.4);
  --shadow-lg:   0 8px 32px rgba(0,0,0,0.5);
  --shadow-gold: 0 0 20px rgba(212,175,55,0.2);

  /* Rayons et transitions */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --transition: 0.2s ease;

  font-family: 'Inter', system-ui, sans-serif;
}

/* Bouton primaire */
.btn-primary {
  background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
  color: var(--navy);
  box-shadow: 0 2px 12px rgba(212,175,55,0.35);
}
.btn-primary:hover {
  box-shadow: 0 4px 20px rgba(212,175,55,0.5);
  transform: translateY(-1px);
}

/* Carte avec effet hover */
.card-hover:hover {
  border-color: var(--gold-border);
  box-shadow: var(--shadow-lg), var(--shadow-gold);
  transform: translateY(-2px);
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes knight-float {
  0%, 100% { transform: translateY(0px)   rotate(0deg); }
  30%       { transform: translateY(-18px) rotate(1deg); }
  60%       { transform: translateY(-10px) rotate(-0.5deg); }
}
```

---

## Annexe F — Code Source : Navbar avec Dropdown (extrait de src/components/Navbar.jsx)

Implémentation du dropdown utilisateur avec fermeture au clic extérieur via `useRef` et `useEffect`.

```jsx
import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout }  = useAuth();
  const navigate          = useNavigate();
  const location          = useLocation();
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  // Fermer le dropdown au clic en dehors
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Fermer le menu mobile au changement de route
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* ... logo et liens ... */}

        {/* Zone utilisateur avec dropdown */}
        {user && (
          <div className="user-area" ref={dropRef}>
            <button
              className={`user-trigger ${dropOpen ? 'user-trigger--open' : ''}`}
              onClick={() => setDropOpen(o => !o)}
              aria-expanded={dropOpen}
              aria-haspopup="true"
            >
              <span className="user-avatar-badge">{user.nom[0]}</span>
              <span className="user-trigger-name">{user.nom}</span>
              {/* Icône chevron animée */}
              <svg className="chevron" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {/* Dropdown panel */}
            <div className={`user-dropdown ${dropOpen ? 'user-dropdown--open' : ''}`}>
              <div className="dropdown-header">
                <span className="user-avatar-badge user-avatar-badge--lg">
                  {user.nom[0]}
                </span>
                <div>
                  <div className="dropdown-name">{user.nom}</div>
                  <div className="dropdown-role">
                    {user.role === 'admin' ? 'Administrateur' : 'Joueur'}
                  </div>
                </div>
              </div>
              <div className="dropdown-divider" />
              <Link to="/profile" className="dropdown-item"
                onClick={() => setDropOpen(false)}>
                Mon profil
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="dropdown-item dropdown-item--admin"
                  onClick={() => setDropOpen(false)}>
                  Panel Admin
                </Link>
              )}
              <div className="dropdown-divider" />
              <button className="dropdown-item dropdown-item--danger"
                onClick={() => { logout(); navigate('/'); }}>
                Déconnexion
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
```

---

## Annexe G — Code Source : Changement de Mot de Passe (extrait de src/pages/Profile.jsx)

Formulaire de changement de mot de passe avec validation côté client et gestion des états de chargement.

```jsx
const [pwForm, setPwForm] = useState({
  current_password: '',
  new_password: '',
  new_password_confirmation: ''
});
const [pwMsg,     setPwMsg]     = useState(null);
const [pwLoading, setPwLoading] = useState(false);

const handlePwSubmit = async (e) => {
  e.preventDefault();

  // Validation côté client
  if (pwForm.new_password !== pwForm.new_password_confirmation) {
    setPwMsg({ type: 'error', text: 'Les mots de passe ne correspondent pas.' });
    return;
  }

  setPwLoading(true);
  setPwMsg(null);

  try {
    const res = await api.post('/change-password', pwForm);
    setPwMsg({ type: 'success', text: res.message });
    // Réinitialiser le formulaire après succès
    setPwForm({ current_password: '', new_password: '', new_password_confirmation: '' });
  } catch (err) {
    setPwMsg({ type: 'error', text: err?.message || 'Erreur lors du changement.' });
  } finally {
    setPwLoading(false);
  }
};

// Rendu du formulaire
return (
  <form onSubmit={handlePwSubmit}>
    {pwMsg && (
      <div className={`alert alert-${pwMsg.type === 'success' ? 'success' : 'error'}`}>
        {pwMsg.text}
      </div>
    )}
    <div className="form-group">
      <label>Mot de passe actuel</label>
      <input type="password" value={pwForm.current_password}
        onChange={e => setPwForm({ ...pwForm, current_password: e.target.value })}
        required />
    </div>
    <div className="form-group">
      <label>Nouveau mot de passe</label>
      <input type="password" value={pwForm.new_password}
        onChange={e => setPwForm({ ...pwForm, new_password: e.target.value })}
        required />
    </div>
    <div className="form-group">
      <label>Confirmer le nouveau mot de passe</label>
      <input type="password" value={pwForm.new_password_confirmation}
        onChange={e => setPwForm({ ...pwForm, new_password_confirmation: e.target.value })}
        required />
    </div>
    <button type="submit" className="btn btn-primary" disabled={pwLoading}>
      {pwLoading ? 'Modification...' : 'Modifier le mot de passe'}
    </button>
  </form>
);
```

---

## Annexe H — Structure Complète du Projet Frontend

```
echecs-club-frontend/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   └── logo.png              ← Logo du club (pièce + poing)
│   │
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminLecons.jsx   ← CRUD leçons
│   │   │   ├── AdminMembres.jsx  ← CRUD membres
│   │   │   └── AdminTournois.jsx ← CRUD tournois + matchs
│   │   ├── Navbar.jsx            ← Navigation principale
│   │   └── ProtectedRoute.jsx    ← Garde de routes
│   │
│   ├── context/
│   │   └── AuthContext.jsx       ← État global d'authentification
│   │
│   ├── pages/
│   │   ├── Admin.jsx             ← Panel d'administration
│   │   ├── Admin.css
│   │   ├── Auth.css              ← Styles partagés Login/Register
│   │   ├── Classement.jsx        ← Classement ELO
│   │   ├── Classement.css
│   │   ├── Home.jsx              ← Page d'accueil
│   │   ├── Home.css
│   │   ├── Lecons.jsx            ← Leçons d'échecs
│   │   ├── Lecons.css
│   │   ├── Login.jsx             ← Connexion
│   │   ├── Membres.jsx           ← Liste des membres
│   │   ├── Membres.css
│   │   ├── Profile.jsx           ← Profil utilisateur
│   │   ├── Register.jsx          ← Inscription
│   │   ├── Tournois.jsx          ← Tournois
│   │   └── Tournois.css
│   │
│   ├── services/
│   │   └── api.js                ← Client HTTP centralisé
│   │
│   ├── App.jsx                   ← Composant racine + routage
│   ├── App.css
│   └── index.css                 ← Système de design global
│
├── index.html                    ← Point d'entrée HTML
├── vite.config.js                ← Configuration Vite
├── package.json                  ← Dépendances npm
└── eslint.config.js              ← Configuration ESLint
```

---

*Fin des Annexes*
