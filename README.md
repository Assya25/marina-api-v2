# API Port de plaisance Russell

## Description

Cette application permet de gérer le port de plaisance Russell à travers une API développée avec Node.js, Express et MongoDB.

Elle permet :
- l’authentification d’un utilisateur
- l’accès à un tableau de bord protégé
- la consultation des utilisateurs
- la gestion des catways
- la gestion des réservations
- l’import de données initiales depuis des fichiers JSON

## Technologies utilisées

- Node.js
- Express
- MongoDB
- Mongoose
- EJS
- express-session
- bcrypt
- Nodemon

## Prérequis

Avant de lancer le projet, il faut disposer de :
- Node.js
- npm
- un cluster MongoDB Atlas
- un fichier `.env` correctement configuré

## Structure du projet

```bash
marina-api-v2/
├── controllers/
│   ├── authControllers.js
│   ├── catwayControllers.js
│   ├── reservationControllers.js
│   └── userControllers.js
├── middlewares/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   ├── catway.js
│   └── reservations.js
├── routes/
│   ├── authRoutes.js
│   ├── catwayRoutes.js
│   ├── reservationRoutes.js
│   └── userRoutes.js
├── scripts/
│   ├── seedCatway.js
│   └── seedReservations.js
├── views/
│   └── pages/
│       ├── dashboard.ejs
│       └── home.ejs
├── .env
├── .gitignore
├── API.md
├── app.js
├── catways.json
├── package.json
├── README.md
└── reservations.json
```

## Installation

Cloner le dépôt :

```bash
git clone <url-du-repo>
cd marina-api-v2
```

Installer les dépendances :

```bash
npm install
```

## Configuration

Créer un fichier `.env` à la racine du projet avec le contenu suivant :

```env
PORT=3000
SESSION_SECRET=un_secret_de_session
MONGO_URI=votre_uri_mongodb
```

## Lancement du projet

Pour démarrer le serveur en mode développement :

```bash
npm run dev
```

Pour démarrer le serveur en mode normal :

```bash
npm start
```

Une fois le serveur lancé, l’application est disponible à l’adresse :

```text
http://localhost:3000
```

## Import des données

Le projet utilise deux fichiers JSON fournis :
- `catways.json`
- `reservations.json`

Pour importer les catways dans la base de données :

```bash
npm run seed:catways
```

Pour importer les réservations dans la base de données :

```bash
npm run seed:reservations
```

## Fonctionnement de l’application

L’utilisateur peut se connecter depuis la page d’accueil grâce à un formulaire de connexion.

Après connexion :
- une session est créée
- l’utilisateur est redirigé vers le tableau de bord
- les routes protégées deviennent accessibles

Le tableau de bord est uniquement accessible à un utilisateur connecté.

Il permet d’accéder :
- à la liste des utilisateurs
- à la liste des catways
- aux réservations d’un catway
- à la déconnexion

L’application permet également :
- d’afficher la liste des utilisateurs
- d’afficher un utilisateur par email
- de créer un utilisateur
- de modifier un utilisateur
- de supprimer un utilisateur
- d’afficher tous les catways
- d’afficher un catway précis
- de créer un catway
- de modifier l’état d’un catway
- de supprimer un catway
- d’afficher toutes les réservations d’un catway
- d’afficher une réservation précise
- de créer une réservation
- de modifier une réservation
- de supprimer une réservation

## Sécurité

- Les mots de passe sont hashés avec `bcrypt`
- Les routes sensibles sont protégées par un middleware d’authentification
- Le tableau de bord n’est accessible qu’à un utilisateur connecté
- Les variables sensibles sont stockées dans le fichier `.env`

## Scripts disponibles

```bash
npm run dev
npm start
npm run seed:catways
npm run seed:reservations
```

## Documentation API

La documentation des routes est disponible dans le fichier `API.md`.

## Auteur

Réalisé par Assya Adaidi.s