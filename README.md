# 📚 Library Management System

Application de gestion de bibliothèque avec architecture microservices.

## 🏗️ Architecture

- **Frontend**: React (Port 3000)
- **Customers Service**: Express + MongoDB (Port 5555)
- **Books Service**: Express + MongoDB (Port 4545)
- **Orders Service**: Express + MongoDB (Port 7777)

## 🚀 Déploiement

### Backend (Render.com - GRATUIT)
Chaque microservice doit être déployé séparément sur Render.com

### Frontend (Vercel - GRATUIT)
Le frontend React est déployé sur Vercel

## 📦 Installation locale

```bash
# Installer les dépendances du frontend
cd library-frontend
npm install

# Démarrer le frontend
npm start

# Démarrer les services backend (dans des terminaux séparés)
cd Library/customers
node customers.js

cd Library/books
node books.js

cd Library/orders
node orders.js
```

## 🔧 Variables d'environnement

Créer un fichier `.env` dans chaque service backend avec :
```
MONGODB_URI=votre_uri_mongodb
PORT=port_du_service
```
