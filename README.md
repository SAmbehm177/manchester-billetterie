# Manchester Billetterie

Plateforme de billetterie officielle pour les matchs de Manchester United et Manchester City en Premier League.

Projet full-stack développé dans le cadre du cursus L3 Informatique et Génie Logiciel (UTA, Côte d'Ivoire).

---

## Stack technique

| Couche      | Technologie                     |
|-------------|---------------------------------|
| Backend     | Laravel 11, PHP 8.3, MySQL      |
| Auth        | Laravel Sanctum (tokens Bearer) |
| Frontend    | Next.js 15, TypeScript, Tailwind |
| State       | Zustand                         |
| HTTP        | Axios                           |
| Versioning  | Git, GitHub                     |

---

## Architecture du projet

```
manchester-billetterie/
├── backend/           # API Laravel (REST)
├── frontend/          # Application Next.js
├── docker-compose.yml
└── README.md
```

---

## Installation manuelle

### Prérequis

- PHP >= 8.2
- Composer
- Node.js >= 18
- MySQL >= 8.0

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

### Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

---

## Installation avec Docker

```bash
docker-compose up --build
```

Les services seront disponibles sur :

- Frontend : http://localhost:3000
- Backend : http://localhost:8000
- MySQL : localhost:3306

---

## Comptes de test

| Email                         | Mot de passe | Rôle  |
|-------------------------------|--------------|-------|
| admin@billetterie.com         | password     | admin |
| user@billetterie.com          | password     | user  |

---

## Modèle de données

| Table            | Rôle                              |
|------------------|-----------------------------------|
| users            | Utilisateurs et administrateurs   |
| football_matches | Matchs de Premier League          |
| tickets          | Réservations de places            |
| subscriptions    | Abonnements membres               |

---

## Endpoints API principaux

| Méthode | Route                       | Description                | Auth    |
|---------|-----------------------------|----------------------------|---------|
| POST    | /api/auth/register          | Inscription                | Public  |
| POST    | /api/auth/login             | Connexion                  | Public  |
| POST    | /api/auth/logout            | Déconnexion                | Requise |
| GET     | /api/auth/me                | Utilisateur connecté       | Requise |
| GET     | /api/matchs                 | Liste des matchs           | Public  |
| GET     | /api/matchs/{id}            | Détail d'un match          | Public  |
| POST    | /api/tickets                | Créer une réservation      | Requise |
| GET     | /api/tickets                | Mes réservations           | Requise |
| DELETE  | /api/tickets/{id}           | Annuler une réservation    | Requise |
| GET     | /api/admin/dashboard        | Statistiques globales      | Admin   |
| GET     | /api/admin/matchs           | Liste admin des matchs     | Admin   |
| POST    | /api/admin/matchs           | Créer un match             | Admin   |
| PUT     | /api/admin/matchs/{id}      | Modifier un match          | Admin   |
| DELETE  | /api/admin/matchs/{id}      | Supprimer un match         | Admin   |
| GET     | /api/admin/reservations     | Liste des réservations     | Admin   |

---

## Fonctionnalités

- Authentification sécurisée avec Laravel Sanctum
- Consultation du calendrier des matchs (United et City)
- Réservation de places par zone (Tribune Nord, Sud, Est, Ouest)
- Plan du stade interactif avec sélection de zone
- Système de panier avec confirmation de réservation
- Gestion des tickets avec annulation
- Espace admin : création et gestion des matchs, suivi des ventes
- Page réservations admin avec toutes les transactions

> **Note** : La page Abonnements est actuellement une page de présentation statique.
> La souscription aux abonnements et la gestion des paiements ne sont pas encore implémentées.

---

## Conventions Git

Les commits suivent la convention [Conventional Commits](https://www.conventionalcommits.org/) :

```
feat: ajout de la réservation de tickets
fix: correction du calcul du total panier
refactor: extraction de la logique métier dans TicketService
chore: mise à jour des dépendances
docs: mise à jour du README
```

---

## Auteur

Développé par Ambehm — Etudiant L3 IGL, UTA Côte d'Ivoire

---

## Licence

MIT
