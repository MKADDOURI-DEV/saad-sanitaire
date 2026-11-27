# SANITAIRES SAAD — Site corporate

Site vitrine trilingue (français, anglais, arabe) pour SANITAIRES SAAD SARL,
entreprise d'installations techniques du bâtiment.

- React 19 + Vite + TanStack Start + Tailwind CSS
- Icônes Lucide
- Contenu statique stocké dans le projet (aucune base de données pour les pages)
- Formulaires contact et devis enregistrés via un point d'entrée serveur

---

## 1. Structure du projet

```
src/
  routes/            une page = un fichier (index, a-propos, services, ...)
  components/site/   header, footer, cartes, formulaires, hero de page
  components/home/   sections de la page d'accueil
  content/           textes FR / EN / AR + chemins des images
  lib/i18n.jsx       sélecteur de langue, direction RTL
  lib/server-fns.js  réception des formulaires
public/
  robots.txt, sitemap.xml
```

## 2. Lancer le projet en local

```bash
npm install
npm run dev
```

## 3. Build de production

```bash
npm run build
npm run preview
```

## 4. Récupérer le code source (ZIP / GitHub)

Le projet vit dans l'espace Base44. Pour en obtenir une copie complète :

1. Connectez un dépôt GitHub à l'espace Base44 (synchronisation du code).
2. Clonez ce dépôt, ou téléchargez-le en ZIP depuis GitHub.
3. Le dossier obtenu contient l'intégralité du code, des textes et des images.

## 5. Hébergement

Le projet a deux builds, à partir du même code :

| Commande | Configuration | Sortie | Utilisé par |
| --- | --- | --- | --- |
| `npm run build` | `vite.config.js` | `dist/client`, `dist/server`, `.wrangler/deploy` | publication Base44 |
| `npm run build:vercel` | `vite.config.vercel.js` | `.vercel/output` | Vercel |

### Base44 / Cloudflare

`npm run build` produit l'application **Cloudflare Workers**
(`@cloudflare/vite-plugin` + `wrangler.jsonc`, entrée `src/server.js`). C'est le
build que la plateforme Base44 héberge et publie.

### Vercel

`npm run build:vercel` utilise `vite.config.vercel.js` : le plugin Cloudflare est
remplacé par **Nitro** avec le preset `vercel`, et la sortie est une arborescence
Build Output API v3 que Vercel déploie directement.

```
.vercel/output/config.json                  routes, descripteur de framework
.vercel/output/static/                      assets client, robots.txt, sitemap.xml
.vercel/output/functions/__server.func/     SSR + server functions (Node 24)
```

Procédure :

1. Pousser le projet sur GitHub (voir section 3).
2. Vercel → **Add New Project** → importer le dépôt.
3. Framework preset : **TanStack Start** (détecté). `vercel.json` impose la
   commande de build `npm run build:vercel`.
4. **Settings → Environment Variables** : ajouter `VITE_BASE44_APP_ID` et
   `VITE_BASE44_APP_BASE_URL` pour Production et Preview. Ces variables sont
   intégrées au bundle au moment du build : un redéploiement est nécessaire
   après tout changement.
5. Déployer.

Vérification locale du build Vercel :

```bash
npm run build:vercel
npm run preview:vercel
```

### Limites hors hébergement Base44

- Les images sont sur le CDN de Base44 (`media.base44.com`), pas dans le dépôt.
- Le rapport d'erreurs Base44 (`src/lib/error-capture.server.js`) a besoin de
  `waitUntil` de Cloudflare : sur Vercel, `build/cloudflare-workers-shim.js` le
  neutralise. Les pages et les formulaires ne sont pas concernés.
- Le domaine définitif n'est pas encore configuré : `public/sitemap.xml` et
  `public/robots.txt` contiennent le placeholder `https://votre-domaine.com`.

## 6. Formulaires contact et devis

Les deux formulaires envoient la demande à `src/lib/server-fns.js`, qui
l'enregistre dans l'entité `QuoteRequest` de la plateforme. Les demandes sont
consultables dans l'espace de gestion des données du site.

**Aucun email n'est envoyé automatiquement.** Pour recevoir une notification,
il faut connecter un service d'envoi d'emails (ou brancher un webhook vers votre
boîte `sanitairesaad@yahoo.fr`).

Hors plateforme (Vercel), remplacez l'appel `base44.entities.QuoteRequest.create`
par votre propre API, un service de formulaires ou une fonction serverless.

## 7. Personnaliser le site

| Élément | Fichier |
| --- | --- |
| Logo | `src/components/site/Logo.jsx` (remplacer le monogramme par le fichier officiel) |
| Images | `src/content/images.js` |
| Textes FR | `src/content/fr.js` |
| Textes EN | `src/content/en.js` |
| Textes AR | `src/content/ar.js` |
| Couleurs / polices | `tailwind.config.js` et `src/index.css` |
| Coordonnées | `company` dans les trois fichiers de contenu |
| Titres et descriptions SEO | fonction `head()` de chaque fichier dans `src/routes/` |

## 8. SEO

- Titres, descriptions et balises Open Graph par page
- `public/robots.txt` et `public/sitemap.xml`
- Remplacez `https://votre-domaine.com` par votre domaine définitif dans ces
  deux fichiers avant la mise en ligne
- Toutes les images ont un texte alternatif descriptif
