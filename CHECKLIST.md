# ✅ CHECKLIST DE DÉPLOIEMENT

## AVANT DE COMMENCER

- [ ] Compte GitHub créé
- [ ] Compte Render.com créé (gratuit)
- [ ] Compte Vercel créé (gratuit)
- [ ] Git installé sur votre PC

---

## ÉTAPE 1 : GITHUB

- [ ] Exécuter `init-git.bat` OU les commandes manuellement
- [ ] Créer un repo sur https://github.com/new
- [ ] Pousser le code avec `git push`
- [ ] Vérifier que le code est visible sur GitHub

---

## ÉTAPE 2 : RENDER.COM (3 services)

### Service CUSTOMERS
- [ ] Créer le web service
- [ ] Root Directory : `Library/customers`
- [ ] Start Command : `node customers.js`
- [ ] Ajouter MONGODB_URI
- [ ] Noter l'URL : ___________________________________

### Service BOOKS
- [ ] Créer le web service
- [ ] Root Directory : `Library/books`
- [ ] Start Command : `node books.js`
- [ ] Ajouter MONGODB_URI
- [ ] Noter l'URL : ___________________________________

### Service ORDERS
- [ ] Créer le web service
- [ ] Root Directory : `Library/orders`
- [ ] Start Command : `node orders.js`
- [ ] Ajouter MONGODB_URI, CUSTOMERS_URL, BOOKS_URL
- [ ] Noter l'URL : ___________________________________

---

## ÉTAPE 3 : VERCEL

- [ ] Importer le repo GitHub
- [ ] Root Directory : `library-frontend`
- [ ] Ajouter les 3 variables REACT_APP_*_URL
- [ ] Déployer
- [ ] Noter l'URL : ___________________________________

---

## ÉTAPE 4 : FINALISATION

- [ ] Retourner sur Render.com
- [ ] Ajouter FRONTEND_URL à TOUS les services
- [ ] Redémarrer tous les services Render
- [ ] Tester l'application sur Vercel

---

## URLS FINALES

- Frontend : https://_________________________________.vercel.app
- Customers : https://_________________________________.onrender.com
- Books : https://_________________________________.onrender.com
- Orders : https://_________________________________.onrender.com

---

## 🎉 DÉPLOIEMENT TERMINÉ !

Date : _______________
Temps total : _______________
