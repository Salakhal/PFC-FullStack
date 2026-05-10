# ✅ TaskManager - Application de Gestion de Tâches Collaborative

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![React](https://img.shields.io/badge/React-v18-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-v7-green)
![Socket.io](https://img.shields.io/badge/Socket.io-v4-black)

## 📋 Description

TaskManager est une application web full-stack de gestion de tâches collaborative permettant à plusieurs utilisateurs de gérer une liste de tâches partagée **en temps réel**. Les modifications effectuées par un utilisateur sont instantanément visibles par tous les autres utilisateurs connectés, sans avoir à rafraîchir la page.

### ✨ Fonctionnalités

#### Fonctionnalités de base
- ✅ Visualisation d'une liste de tâches partagée
- ✅ Ajout de nouvelles tâches (titre, description, priorité)
- ✅ Marquage des tâches comme terminées/non terminées
- ✅ Suppression des tâches avec confirmation
- ✅ Modifications en temps réel via Socket.IO
- ✅ Filtrage des tâches (Toutes, À faire, Terminées)

#### Fonctionnalités avancées
- 🎯 **Système de priorité** (Haute, Moyenne, Basse) avec code couleur
- 📊 **Statistiques en temps réel** (nombre total, terminées, actives)
- 🔌 **Indicateur de connexion** Socket.IO
- 📱 **Design responsive** adapté à tous les écrans
- 🎨 **Interface moderne** avec animations et transitions
- ⚡ **État de chargement** pour toutes les actions asynchrones
- 🛡️ **Gestion des erreurs** complète

## 🏗️ Architecture Technique

### Stack Technologique

| Technologie | Version | Utilisation |
|-------------|---------|-------------|
| **Node.js** | v18+ | Runtime JavaScript |
| **Express.js** | v4.18 | Framework backend |
| **MongoDB** | v7 | Base de données |
| **Mongoose** | v7.3 | ODM pour MongoDB |
| **React** | v18 | Framework frontend |
| **Socket.IO** | v4.6 | Communication temps réel |
| **Axios** | v1.3 | Requêtes HTTP |

### Structure du Projet
```
task-manager/
│
├── backend/                                 # Serveur Node.js/Express
│   ├── src/
│   │   ├── controllers/
│   │   │   └── taskController.js           # Logique métier des tâches
│   │   ├── models/
│   │   │   └── task.js                     # Modèle MongoDB (schéma Task)
│   │   ├── routes/
│   │   │   └── tasks.js                    # Routes API pour les tâches
│   │   └── index.js                        # Point d'entrée du serveur
│   ├── .env                                 # Variables d'environnement
│   ├── .gitignore                           # Fichiers ignorés par Git
│   └── package.json                         # Dépendances backend
│
├── frontend/                               # Application React
│   ├── public/
│   │   ├── index.html                      # Template HTML principal
│   │   └── favicon.ico                     # Icône du site
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.js                 # Formulaire d'ajout de tâche
│   │   │   ├── TaskItem.js                 # Élément individuel de tâche
│   │   │   ├── TaskList.js                 # Liste complète des tâches
│   │   │   └── TaskFilter.js               # Composant de filtrage
│   │   ├── hooks/
│   │   │   └── useTasks.js                 # Hook personnalisé (état + API)
│   │   ├── App.js                          # Composant principal
│   │   ├── App.css                         # Styles globaux
│   │   └── index.js                        # Point d'entrée React
│   └── package.json                         # Dépendances frontend
│
└── README.md                                # Documentation du projet
```

## 🚀 Installation et Configuration

### Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- [Node.js](https://nodejs.org/) (v18 ou supérieure)
- [npm](https://www.npmjs.com/) (v9 ou supérieure)
- [MongoDB](https://www.mongodb.com/try/download/community) (v7 ou supérieure)

### Installation

#### 1. Cloner le projet (ou créer la structure)

```bash
git clone https://github.com/votre-username/task-manager.git
cd task-manager
```
### 2. Installer le Backend
```
cd backend
npm init -y
npm install express mongoose socket.io cors dotenv
npm install --save-dev nodemon
```
### 3. Installer le Frontend
```cd ..
npx create-react-app frontend
cd frontend
npm install axios socket.io-client
```
### 4. Configuration MongoDB
```
net start MongoDB
```

## Démarrage de l'Application
##Terminal 1 - Backend
```
cd backend
npm run dev
```
## Terminal 2 - Frontend
```
cd frontend
npm start
```
L'application s'ouvrira automatiquement sur `http://localhost:3000`

## 📖 Utilisation

### Ajouter une tâche

1. Remplissez le champ **"Titre"** (obligatoire)
2. Ajoutez une **description** (optionnelle)
3. Choisissez la **priorité** (Basse/Moyenne/Haute)
4. Cliquez sur **"Ajouter la tâche"**

### Gérer les tâches

| Action | Description |
|--------|-------------|
| ✅ **Marquer comme terminée** | Cochez la case à gauche de la tâche |
| 🗑️ **Supprimer** | Cliquez sur l'icône corbeille |
| 🔍 **Filtrer** | Utilisez les boutons "Toutes", "À faire", "Terminées" |

### Indicateurs visuels

| Priorité | Couleur | Icône |
|----------|---------|-------|
| **Haute** | 🔴 Bordure rouge | 🔴 |
| **Moyenne** | 🟡 Bordure jaune | 🟡 |
| **Basse** | 🟢 Bordure verte | 🟢 |

### Exemple d'utilisation

```bash
# Ajout d'une tâche importante
Titre: "🚀 Finaliser le projet Task Manager"
Description: "Compléter toutes les fonctionnalités et la documentation"
Priorité: Haute
```

## 🎥 Démo du Projet



https://github.com/user-attachments/assets/ee7b804c-7afa-4c2d-b42b-304eec38a5bf




## 👤 Auteur

* **École Normale Supérieure de Marrakech**
  
* **Réalisé par :** SALMA LAKHAL
  
* **Filière  :** CLE_INFO_S5

  
* **Encadré par :** Pr. Mohamed LACHGAR

* **Cours :** `Développement web full-stack avec JavaScript`
