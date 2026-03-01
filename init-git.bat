@echo off
echo ========================================
echo   INITIALISATION GIT
echo ========================================
echo.

git init
echo [OK] Git initialise

git add .
echo [OK] Fichiers ajoutes

git commit -m "Initial commit - Library Management System"
echo [OK] Premier commit cree

echo.
echo ========================================
echo   PROCHAINES ETAPES :
echo ========================================
echo 1. Creez un repo sur GitHub : https://github.com/new
echo 2. Executez ces commandes :
echo.
echo    git remote add origin https://github.com/VOTRE_USERNAME/library-management-system.git
echo    git branch -M main
echo    git push -u origin main
echo.
pause
