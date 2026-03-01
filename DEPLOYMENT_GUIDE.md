# 🚀 GUIDE DE DÉPLOIEMENT COMPLET

## PARTIE 1 : POUSSER SUR GITHUB

### 1. Initialiser Git (dans le dossier app-library)
```bash
cd c:\Users\dell\Desktop\Cloud\app-library
git init
git add .
git commit -m "Initial commit - Library Management System"
```

### 2. Créer un repo sur GitHub
- Allez sur https://github.com/new
- Nom du repo : `library-management-system`
- Laissez VIDE (pas de README, pas de .gitignore)
- Cliquez "Create repository"

### 3. Pousser le code
```bash
git remote add origin https://github.com/VOTRE_USERNAME/library-management-system.git
git branch -M main
git push -u origin main
```

---

## PARTIE 2 : DÉPLOYER LES BACKENDS SUR RENDER.COM

### A. Service CUSTOMERS (Port 5555)

1. Allez sur https://render.com (créez un compte gratuit)
2. Cliquez "New +" → "Web Service"
3. Connectez votre repo GitHub
4. Configuration :
   - **Name**: `library-customers-service`
   - **Root Directory**: `Library/customers`
   - **Build Command**: `npm install`
   - **Start Command**: `node customers.js`
   - **Plan**: Free

5. Variables d'environnement (Environment) :
   ```
   MONGODB_URI = mongodb+srv://douaebenayad96_db_user:sn9ipJZpPwrebhYj@cluster0.xehkekr.mongodb.net/library
   PORT = 5555
   ```

6. Cliquez "Create Web Service"
7. **NOTEZ L'URL** : `https://library-customers-service.onrender.com`

### B. Service BOOKS (Port 4545)

Répétez les mêmes étapes :
- **Name**: `library-books-service`
- **Root Directory**: `Library/books`
- **Start Command**: `node books.js`
- Variables d'environnement :
  ```
  MONGODB_URI = mongodb+srv://douaebenayad96_db_user:sn9ipJZpPwrebhYj@cluster0.xehkekr.mongodb.net/library
  PORT = 4545
  ```
- **NOTEZ L'URL** : `https://library-books-service.onrender.com`

### C. Service ORDERS (Port 7777)

Répétez les mêmes étapes :
- **Name**: `library-orders-service`
- **Root Directory**: `Library/orders`
- **Start Command**: `node orders.js`
- Variables d'environnement :
  ```
  MONGODB_URI = mongodb+srv://douaebenayad96_db_user:sn9ipJZpPwrebhYj@cluster0.xehkekr.mongodb.net/library
  PORT = 7777
  CUSTOMERS_URL = https://library-customers-service.onrender.com
  BOOKS_URL = https://library-books-service.onrender.com
  ```
- **NOTEZ L'URL** : `https://library-orders-service.onrender.com`

---

## PARTIE 3 : DÉPLOYER LE FRONTEND SUR VERCEL

### 1. Mettre à jour api.js avec les URLs de production

Modifiez `library-frontend/src/services/api.js` :
```javascript
const API = {
    customers: axios.create({
        baseURL: process.env.REACT_APP_CUSTOMERS_URL || 'http://localhost:5555'
    }),
    books: axios.create({
        baseURL: process.env.REACT_APP_BOOKS_URL || 'http://localhost:4545'
    }),
    orders: axios.create({
        baseURL: process.env.REACT_APP_ORDERS_URL || 'http://localhost:7777'
    })
};
```

### 2. Pousser les changements sur GitHub
```bash
git add .
git commit -m "Update API URLs for production"
git push
```

### 3. Déployer sur Vercel

1. Allez sur https://vercel.com (connectez-vous avec GitHub)
2. Cliquez "Add New..." → "Project"
3. Importez votre repo `library-management-system`
4. Configuration :
   - **Framework Preset**: Create React App
   - **Root Directory**: `library-frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

5. Variables d'environnement :
   ```
   REACT_APP_CUSTOMERS_URL = https://library-customers-service.onrender.com
   REACT_APP_BOOKS_URL = https://library-books-service.onrender.com
   REACT_APP_ORDERS_URL = https://library-orders-service.onrender.com
   ```

6. Cliquez "Deploy"
7. **NOTEZ L'URL** : `https://votre-app.vercel.app`

### 4. Mettre à jour CORS dans les backends

Retournez sur Render.com et ajoutez cette variable d'environnement à TOUS les services :
```
FRONTEND_URL = https://votre-app.vercel.app
```

---

## ✅ VÉRIFICATION FINALE

1. Visitez votre app Vercel : `https://votre-app.vercel.app`
2. Testez toutes les fonctionnalités
3. Vérifiez la console du navigateur (F12) pour les erreurs

---

## ⚠️ NOTES IMPORTANTES

- **Render.com gratuit** : Les services s'endorment après 15 min d'inactivité (premier chargement = 30-60 sec)
- **MongoDB Atlas** : Vérifiez que l'IP `0.0.0.0/0` est autorisée dans Network Access
- **CORS** : Si erreur CORS, ajoutez l'URL Vercel dans la config CORS de chaque backend

---

## 🔧 COMMANDES UTILES

```bash
# Voir les logs Git
git log --oneline

# Annuler le dernier commit (si erreur)
git reset --soft HEAD~1

# Forcer un push
git push -f origin main

# Voir les changements
git status
```
