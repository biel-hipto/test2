# 🚀 Setup GitHub Repository pour Amplifon España

## Étape 1 : Créer le Repository sur GitHub.com

1. **Allez sur GitHub.com** et connectez-vous
2. **Cliquez sur le bouton vert "New"** ou l'icône "+" → "New repository"
3. **Remplissez les informations** :
   - **Repository name** : `amplifon-espana-landing-page`
   - **Description** : `Landing page moderne pour Amplifon España inspirée de Club Fibre - Hono + Tailwind CSS`
   - **Visibility** : Public (recommandé) ou Private
   - **❌ NE PAS** cocher "Add a README file" 
   - **❌ NE PAS** ajouter .gitignore ou license (on a déjà tout)
4. **Cliquez sur "Create repository"**

## Étape 2 : Commands à Exécuter

Après création du repository, GitHub vous donnera des commandes. Utilisez celles-ci :

```bash
# Télécharger le projet
wget https://page.gensparksite.com/project_backups/amplifon-espana-landing-page.tar.gz
tar -xzf amplifon-espana-landing-page.tar.gz
cd home/user/webapp

# Ajouter votre repository GitHub (remplacez VOTRE_USERNAME)
git remote add origin https://github.com/VOTRE_USERNAME/amplifon-espana-landing-page.git

# Pousser le code
git branch -M main
git push -u origin main
```

## Étape 3 : Utiliser avec Cursor

```bash
# Cloner depuis GitHub
git clone https://github.com/VOTRE_USERNAME/amplifon-espana-landing-page.git
cd amplifon-espana-landing-page

# Installer et démarrer
npm install
npm run build
npm run dev
```

## 📦 Backup Direct (Alternative)

Si vous préférez skip GitHub pour l'instant :
**Téléchargement direct** : https://page.gensparksite.com/project_backups/amplifon-espana-landing-page.tar.gz

## 🌐 Démo Live

**URL de démo** : https://3000-idlmktjz4jpl562kqutq4-6532622b.e2b.dev

---

## ✅ Contenu du Projet

- Landing page complète Amplifon España
- Hero section inspirée de Club Fibre  
- Formulaire de contact fonctionnel
- 4 sections : Services, Produits, Témoignages, Contact
- Images générées par IA (logo, hero, produits, témoignages)
- Design responsive avec Tailwind CSS
- Backend Hono + TypeScript
- Prêt pour déploiement Cloudflare Pages
- Configuration PM2 pour development
- Documentation complète