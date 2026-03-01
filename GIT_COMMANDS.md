# 📝 COMMANDES GIT ESSENTIELLES

## PREMIÈRE FOIS (INITIALISATION)

```bash
# 1. Initialiser Git
git init

# 2. Ajouter tous les fichiers
git add .

# 3. Premier commit
git commit -m "Initial commit - Library Management System"

# 4. Lier au repo GitHub (remplacez VOTRE_USERNAME)
git remote add origin https://github.com/VOTRE_USERNAME/library-management-system.git

# 5. Renommer la branche en main
git branch -M main

# 6. Pousser le code
git push -u origin main
```

---

## APRÈS MODIFICATIONS

```bash
# 1. Voir les fichiers modifiés
git status

# 2. Ajouter les modifications
git add .

# 3. Créer un commit
git commit -m "Description de vos changements"

# 4. Pousser sur GitHub
git push
```

---

## COMMANDES UTILES

```bash
# Voir l'historique des commits
git log --oneline

# Annuler le dernier commit (garde les modifications)
git reset --soft HEAD~1

# Voir les différences
git diff

# Voir les branches
git branch

# Créer une nouvelle branche
git checkout -b nom-de-branche

# Revenir à main
git checkout main

# Cloner un repo
git clone https://github.com/USERNAME/REPO.git
```

---

## EN CAS DE PROBLÈME

```bash
# Forcer un push (ATTENTION : écrase l'historique distant)
git push -f origin main

# Annuler TOUS les changements locaux
git reset --hard HEAD

# Voir l'URL du repo distant
git remote -v

# Changer l'URL du repo distant
git remote set-url origin https://github.com/NOUVEAU_USERNAME/REPO.git
```

---

## MESSAGES DE COMMIT RECOMMANDÉS

- `feat: Ajout de la fonctionnalité X`
- `fix: Correction du bug Y`
- `update: Mise à jour de Z`
- `refactor: Refactorisation du code`
- `docs: Mise à jour de la documentation`
- `style: Amélioration du style CSS`
- `deploy: Configuration pour le déploiement`
