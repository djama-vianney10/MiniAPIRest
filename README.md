# Mini API REST - Gestion Utilisateurs et Transactions

Ce projet est une **mini API REST** développée avec **Node.js** et **Express**, ayant pour objectif de fournir une API **fonctionnelle, structurée et sécurisée**.  

---

## Objectif

Concevoir une API REST fonctionnelle permettant :

- La création d’un utilisateur
- La création d’une transaction
- La consultation de la liste des transactions

---

## Technologies et outils utilisés

- **Node.js**  
- **Express.js**  
- **MongoDB** (base de données)  
- **Mongoose** (ODM pour MongoDB)  
- **dotenv** (variables d'environnement)  
- **cors** (gestion des requêtes cross-origin)  
- **Nodemon** (redémarrage automatique du serveur durant le développement)  

---

## Installation

1. **Cloner le dépôt**

```bash
git clone https://github.com/djama-vianney10/MiniAPIRest.git

##Se déplacer dans le projet
cd nom_du_projet

##Installer les dépendances
npm install

##Démarrer le serveur en mode développement
npm run dev

Le serveur sera accessible sur http://localhost:3000


##Structure du projet
project-root/
│
├─ db/
│  └─ Connect_DB.js        # Connexion à MongoDB
│
├─ models/
│  ├─ userModels.js        # Modèle Utilisateur
│  └─ transactionModels.js # Modèle Transaction
│
├─ controllers/
│  ├─ AddUser.js         # Gestion des utilisateurs
│  └─ Transaction.js  # Gestion des transactions
│  └─ GetAllTransaction.js  # Gestion des transactions
│
├─ routes/
│  └─ routes.js             # Définition des endpoints API
│
├─ .env                     # Variables d'environnement
├─ .gitignore                # fichier a ignoré lors du git push
├─ package.json
└─ index.js                # Point d'entrée de l'application



