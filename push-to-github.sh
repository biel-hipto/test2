#!/bin/bash

echo "🚀 Script de Push Automatique vers GitHub"
echo "========================================="

# Vérifier si le remote origin existe
if git remote get-url origin >/dev/null 2>&1; then
    echo "✅ Remote origin configuré"
    git remote -v
else
    echo "❌ Pas de remote configuré"
    echo "📝 Veuillez d'abord ajouter votre repository :"
    echo "git remote add origin https://github.com/VOTRE_USERNAME/amplifon-espana-landing-page.git"
    exit 1
fi

# Ajouter tous les fichiers
echo "📦 Ajout des fichiers..."
git add .

# Commit si des changements
if git diff --staged --quiet; then
    echo "✅ Aucun changement à committer"
else
    echo "💾 Commit des changements..."
    git commit -m "Landing page Amplifon España - Version complète $(date +'%Y-%m-%d %H:%M')"
fi

# Push vers GitHub
echo "🚀 Push vers GitHub..."
git push -u origin main

echo "✅ Push terminé !"
echo "🌐 Votre repository est maintenant sur GitHub"
