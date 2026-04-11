# Gestion de Tontines - Full Stack

Une application moderne et intuitive pour la gestion de groupes d'épargne (Tontines).
## Presentation du projet
https://youtu.be/F8Y9M-0rkYw


## Fonctionnalités
- **Gestion des membres** : Ajout, suppression et liste des participants.
- **Gestion des cotisations** : Définition des montants et des fréquences (mensuelle/hebdomadaire).
- **Suivi des paiements** : Enregistrement des cotisations par période et par membre.
- **Gestion des tours** : Organisation de l'ordre de passage des bénéficiaires.
* **Tableau de bord** : Statistiques en temps réel (Total collecté, membres actifs).

## Technologies
- **Frontend** : React (Vite) + Tailwind CSS v4.
- **Backend** : Node.js (Express).
- **Base de données** : MySQL.

## Installation et Lancement

### 1. Base de données
Importez le fichier `init.sql` situé à la racine dans votre serveur MySQL pour créer les tables nécessaires.

### 2. Backend
```bash
cd backend
npm install
npm run dev
```
Le serveur tourne sur `http://localhost:5000`.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
L'application est accessible sur `http://localhost:5173`.

## Structure du Projet
Le backend est organisé de manière modulaire :
- `config/` : Connexion à la base de données.
- `controllers/` : Logique métier et requêtes SQL.
- `routes/` : Définition des points d'entrée de l'API.
- `server.js` : Point d'entrée principal.
