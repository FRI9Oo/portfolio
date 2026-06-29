# Portfolio — Youssef Ait Jilali

Site portfolio personnel construit en **React + Vite**, basé sur le CV.

## 🚀 Lancer en local

Prérequis : [Node.js](https://nodejs.org) version 18 ou plus (installe `npm` avec).

```bash
# 1. Aller dans le dossier du projet
cd portfolio

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Le site s'ouvre sur `http://localhost:5173`. Toute modification de fichier se recharge automatiquement.

## 📦 Construire la version de production

```bash
npm run build
```

Cela génère un dossier `dist/` contenant les fichiers statiques optimisés (HTML, CSS, JS) — c'est ce dossier qu'on déploie.

Pour vérifier le build localement avant de déployer :
```bash
npm run preview
```

## 🌐 Déployer gratuitement

### Option recommandée : Vercel (le plus simple)

1. Créez un compte sur [vercel.com](https://vercel.com) (connexion possible avec GitHub).
2. Mettez votre projet sur GitHub :
   ```bash
   git init
   git add .
   git commit -m "Premier commit du portfolio"
   ```
   Créez un nouveau repo sur [github.com/new](https://github.com/new), puis :
   ```bash
   git remote add origin https://github.com/VOTRE_USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```
3. Sur Vercel : **Add New → Project**, importez votre repo GitHub.
4. Vercel détecte automatiquement Vite. Laissez les réglages par défaut et cliquez **Deploy**.
5. En ~30 secondes, votre site est en ligne sur une URL du type `portfolio-youssef.vercel.app`.
6. Chaque nouveau `git push` redéploie automatiquement le site.

### Alternative : Netlify

1. Créez un compte sur [netlify.com](https://netlify.com).
2. **Add new site → Import an existing project**, connectez votre repo GitHub.
3. Build command : `npm run build` — Publish directory : `dist`.
4. Cliquez **Deploy site**.

### Alternative sans Git : Netlify Drop

Si vous ne voulez pas utiliser GitHub :
1. Lancez `npm run build` en local.
2. Allez sur [app.netlify.com/drop](https://app.netlify.com/drop).
3. Glissez-déposez le dossier `dist/` généré. Le site est en ligne immédiatement.

### Nom de domaine personnalisé (optionnel)

Vercel et Netlify permettent tous les deux d'ajouter un domaine personnalisé (ex: `youssefaitjilali.com`) gratuitement dans les réglages du projet, une fois le domaine acheté chez un registrar (Namecheap, OVH, etc.).

## 🛠️ Structure du projet

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── index.css          # tokens de design (couleurs, typo)
    ├── App.jsx
    └── components/
        ├── Hero.jsx       # bannière + terminal animé
        ├── About.jsx
        ├── Experience.jsx # timeline des expériences
        ├── Skills.jsx
        ├── Education.jsx
        ├── Extras.jsx     # langues + centres d'intérêt
        └── Footer.jsx
```

## ✏️ Personnaliser le contenu

Tout le texte est dans les fichiers `.jsx` du dossier `src/components/`. Pas besoin de toucher au CSS pour changer un texte — chaque composant a ses données en haut du fichier sous forme de liste/tableau JavaScript (`EXPERIENCES`, `EDUCATION`, `LANGUAGES`, etc.).

Pour ajouter une photo de profil ou des liens GitHub/LinkedIn plus tard, le plus simple est de les ajouter dans `Hero.jsx` (photo) et `Footer.jsx` (liens).
