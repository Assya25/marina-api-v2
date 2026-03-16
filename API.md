# Documentation API - Port de plaisance Russell

## Authentification

### POST /login

Permet de connecter un utilisateur.

#### Body

```json
{
  "email": "admin@test.com",
  "password": "123456"
}
```

#### Réponse attendue

- Redirection vers `/dashboard` si la connexion réussit
- Message d’erreur sinon

### GET /logout

Permet de déconnecter l’utilisateur courant.

#### Réponse attendue

- Redirection vers `/`

---

## Utilisateurs

> Toutes les routes suivantes sont protégées par authentification.

### GET /users

Permet d’afficher la liste de tous les utilisateurs.

#### Réponse attendue

```json
[
  {
    "_id": "ID_UTILISATEUR",
    "username": "admin",
    "email": "admin@test.com"
  }
]
```

### GET /users/:email

Permet d’afficher un utilisateur à partir de son adresse email.

#### Exemple

```text
/users/admin@test.com
```

#### Réponse attendue

```json
{
  "_id": "ID_UTILISATEUR",
  "username": "admin",
  "email": "admin@test.com"
}
```

### POST /users

Permet de créer un nouvel utilisateur.

#### Body

```json
{
  "username": "nouvelutilisateur",
  "email": "user@test.com",
  "password": "123456"
}
```

#### Réponse attendue

```json
{
  "message": "Utilisateur créé avec succès",
  "user": {
    "username": "nouvelutilisateur",
    "email": "user@test.com"
  }
}
```

### PUT /users/:email

Permet de modifier un utilisateur existant.

#### Exemple

```text
/users/admin@test.com
```

#### Body

```json
{
  "username": "admin2"
}
```

ou

```json
{
  "password": "nouveaumotdepasse"
}
```

#### Réponse attendue

```json
{
  "_id": "ID_UTILISATEUR",
  "username": "admin2",
  "email": "admin@test.com"
}
```

### DELETE /users/:email

Permet de supprimer un utilisateur.

#### Exemple

```text
/users/user@test.com
```

#### Réponse attendue

```text
Utilisateur supprimé avec succès
```

---

## Catways

> Toutes les routes suivantes sont protégées par authentification.

### GET /catways

Permet d’afficher la liste de tous les catways.

#### Réponse attendue

```json
[
  {
    "_id": "ID_CATWAY",
    "catwayNumber": 1,
    "catwayType": "short",
    "catwayState": "bon état"
  }
]
```

### GET /catways/:id

Permet d’afficher un catway précis à partir de son numéro.

#### Exemple

```text
/catways/1
```

#### Réponse attendue

```json
{
  "_id": "ID_CATWAY",
  "catwayNumber": 1,
  "catwayType": "short",
  "catwayState": "bon état"
}
```

### POST /catways

Permet de créer un nouveau catway.

#### Body

```json
{
  "catwayNumber": 30,
  "catwayType": "long",
  "catwayState": "Disponible"
}
```

#### Réponse attendue

```json
{
  "_id": "ID_CATWAY",
  "catwayNumber": 30,
  "catwayType": "long",
  "catwayState": "Disponible"
}
```

### PUT /catways/:id

Permet de modifier l’état d’un catway existant.

#### Exemple

```text
/catways/30
```

#### Body

```json
{
  "catwayState": "Occupé"
}
```

#### Réponse attendue

```json
{
  "_id": "ID_CATWAY",
  "catwayNumber": 30,
  "catwayType": "long",
  "catwayState": "Occupé"
}
```

### DELETE /catways/:id

Permet de supprimer un catway.

#### Exemple

```text
/catways/30
```

#### Réponse attendue

```text
Catway supprimé avec succès
```

---

## Réservations

> Toutes les routes suivantes sont protégées par authentification.

### GET /catways/:id/reservations

Permet d’afficher la liste des réservations d’un catway.

#### Exemple

```text
/catways/1/reservations
```

#### Réponse attendue

```json
[
  {
    "_id": "ID_RESERVATION",
    "catwayNumber": 1,
    "clientName": "Thomas Martin",
    "boatName": "Nom du bateau",
    "startDate": "2025-01-10T00:00:00.000Z",
    "endDate": "2025-01-20T00:00:00.000Z"
  }
]
```

### GET /catways/:id/reservations/:idReservation

Permet d’afficher une réservation précise.

#### Exemple

```text
/catways/1/reservations/ID_RESERVATION
```

#### Réponse attendue

```json
{
  "_id": "ID_RESERVATION",
  "catwayNumber": 1,
  "clientName": "Thomas Martin",
  "boatName": "Nom du bateau",
  "startDate": "2025-01-10T00:00:00.000Z",
  "endDate": "2025-01-20T00:00:00.000Z"
}
```

### POST /catways/:id/reservations

Permet de créer une réservation sur un catway.

#### Exemple

```text
/catways/1/reservations
```

#### Body

```json
{
  "clientName": "Sophie Bernard",
  "boatName": "L'Etoile",
  "startDate": "2026-04-01",
  "endDate": "2026-04-10"
}
```

#### Réponse attendue

```json
{
  "_id": "ID_RESERVATION",
  "catwayNumber": 1,
  "clientName": "Sophie Bernard",
  "boatName": "L'Etoile",
  "startDate": "2026-04-01T00:00:00.000Z",
  "endDate": "2026-04-10T00:00:00.000Z"
}
```

### PUT /catways/:id/reservations/:idReservation

Permet de modifier une réservation existante.

#### Exemple

```text
/catways/1/reservations/ID_RESERVATION
```

#### Body

```json
{
  "clientName": "Sophie Bernard",
  "boatName": "L'Etoile Bleue",
  "startDate": "2026-04-01",
  "endDate": "2026-04-12"
}
```

#### Réponse attendue

```json
{
  "_id": "ID_RESERVATION",
  "catwayNumber": 1,
  "clientName": "Sophie Bernard",
  "boatName": "L'Etoile Bleue",
  "startDate": "2026-04-01T00:00:00.000Z",
  "endDate": "2026-04-12T00:00:00.000Z"
}
```

### DELETE /catways/:id/reservations/:idReservation

Permet de supprimer une réservation.

#### Exemple

```text
/catways/1/reservations/ID_RESERVATION
```

#### Réponse attendue

```text
Réservation supprimée avec succès
```

---

## Codes HTTP utilisés

- `200` : requête réussie
- `201` : ressource créée avec succès
- `400` : requête invalide
- `401` : accès non autorisé
- `404` : ressource introuvable
- `409` : conflit de données
- `500` : erreur serveur

## Remarques

- Les routes `/users`, `/catways` et `/catways/:id/reservations` sont protégées par un middleware d’authentification
- L’utilisateur doit être connecté pour accéder au tableau de bord et aux données
- Les mots de passe sont stockés de manière sécurisée avec `bcrypt`
- Les données initiales des catways et des réservations sont importées depuis `catways.json` et `reservations.json`