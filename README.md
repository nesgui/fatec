# Site web de la FATEC

Site de la **Faculté de Théologie Évangélique du Congo** (Kinshasa, RDC) : site public bilingue (français / anglais)
et espace d'administration, dans un seul projet Next.js.

- **Site public** : identité de la brochure FATEC (bordeaux, ocre, pêche ; polices Oswald + Inter).
- **Administration** : thème Datta Able (repris du template), sous `/fr/admin` ou `/en/admin`.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000  → redirige vers /fr
npm run build    # build de production
npm run lint
```

## Stack

| Rôle | Outil |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) + TypeScript |
| Langues | next-intl : URL préfixées (`/fr`, `/en`) et traduites (`/fr/qui-sommes-nous` ↔ `/en/about`) |
| Interface | React-Bootstrap + SCSS |
| Formulaires | react-hook-form + Zod (étape 3) |

## Structure

```
messages/            fr.json, en.json : tous les textes de l'interface
src/
├─ app/[locale]/
│  ├─ (site)/        site public : layout racine + pages (accueil, la faculté, formations, admissions…)
│  └─ (admin)/admin/ administration : layout racine Datta Able + modules
├─ components/
│  ├─ site/          en-tête, pied de page, sélecteur de langue…
│  └─ admin/         AdminShell (barre latérale + en-tête), MainCard, menu.ts
├─ config/site.ts    nom, coordonnées, fondateur (source : brochure officielle)
├─ i18n/             langues, URL traduites, navigation
├─ proxy.ts          détection de la langue (et, à l'étape 2, protection de /admin)
└─ styles/
   ├─ public.scss    thème du site public
   ├─ admin.scss     thème Datta Able
   └─ fonts/         icônes Phosphor et Tabler
```

### Deux mises en page racines

`(site)` et `(admin)` ont chacune leur propre `<html>`. Les deux thèmes CSS ne se mélangent donc jamais.
Passer de l'un à l'autre recharge la page complètement : utiliser un simple `<a href>` (et non `<Link>`) pour ces liens.

## Conventions

- **Ajouter une page publique** : créer `src/app/[locale]/(site)/<dossier>/page.tsx`, déclarer son URL dans
  `src/i18n/routing.ts` (`pathnames`), ajouter ses textes dans `messages/fr.json` et `messages/en.json`.
- **Ajouter un module admin** : même principe sous `(admin)/admin/`, puis une entrée dans `components/admin/menu.ts`.
- Liens internes : toujours `Link` de `@/i18n/navigation` (gère la langue et les URL traduites).
- Les composants React-Bootstrap à sous-composants (`Card.Header`, `Navbar.Toggle`…) doivent être utilisés
  dans un fichier marqué `'use client'`.

## Hébergement : VPS Contabo

Le site est en production sur **https://fatec-rdc.com** (et `www.`), sur un VPS Contabo sous Ubuntu 24.04 (77.216.250.62) :

- Node.js 22 ; chaque version est clonée et construite en mode serveur (sans export statique) dans
  `/var/www/fatec-releases/<date>-<commit>/` ; `/var/www/fatec` est un lien vers la version en ligne ;
- PM2 lance le site depuis `/var/www/fatec` (processus `fatec`, port 3000) et le relance au redémarrage du serveur ;
- Nginx sert de reverse proxy (`/etc/nginx/sites-available/fatec`), avec HTTPS Let's Encrypt (certbot, renouvellement automatique) ;
- **`/fr/admin` et `/en/admin` renvoient 404 dans Nginx** tant que l'authentification (étape 2) n'existe pas.
  Supprimer la ligne `location ~ ^/(fr|en)/admin` de la configuration Nginx une fois `/admin` protégé.

### Déploiement automatique

**Chaque push sur `master` met le site en ligne** (workflow `.github/workflows/deploy-production.yml`, 3 à 4 min) :

1. GitHub Actions se connecte au serveur avec la clé du secret `DEPLOY_SSH_KEY`. Cette clé ne peut lancer
   qu'une commande, `/usr/local/bin/fatec-deploy` (`restrict,command=…` dans `/root/.ssh/authorized_keys`).
2. Le script ([scripts/deploy/fatec-deploy.sh](scripts/deploy/fatec-deploy.sh)) clone `master` dans un nouveau dossier,
   lance `npm ci` et `npm run build`, puis bascule le lien `/var/www/fatec` et redémarre PM2.
3. Si le build échoue, le site en ligne ne change pas. Si la nouvelle version ne répond pas sur `/fr`, le script revient
   à la précédente. Dans les deux cas le workflow passe en rouge (l'onglet **Actions** de GitHub affiche le journal).

Les 3 dernières versions sont gardées. Autres usages :

- relancer un déploiement : onglet **Actions → Déploiement production → Run workflow** (case « force » pour reconstruire) ;
- à la main, sur le serveur : `fatec-deploy` (ou `fatec-deploy force`) ;
- revenir à une version précédente, sur le serveur :
  `ls /var/www/fatec-releases` puis `ln -sfn /var/www/fatec-releases/<dossier> /var/www/fatec && pm2 restart fatec`.

Le script du serveur n'est pas mis à jour par le déploiement : après une modification de
`scripts/deploy/fatec-deploy.sh`, le recopier dans `/usr/local/bin/fatec-deploy`.

### Ancienne démo GitHub Pages (désactivée)

L'export statique publié sur `nesgui.github.io/fatec` est arrêté depuis le 14/12/2026 : Pages est supprimé
et le workflow `.github/workflows/deploy.yml` est désactivé. Pour le relancer : réactiver le workflow
(`gh workflow enable`) puis réactiver Pages (source « GitHub Actions ») dans les paramètres du dépôt.

Tester l'export statique en local (sous Git Bash, préfixer par `MSYS_NO_PATHCONV=1`) : retirer temporairement `src/proxy.ts`,
le dossier `(admin)` et la ligne `export const instant = false;` de `(site)/[...rest]/page.tsx`, puis `NEXT_PUBLIC_STATIC_EXPORT=1 NEXT_PUBLIC_BASE_PATH=/fatec npx next build && node scripts/static-extras.mjs`.

## Avancement

- [x] **Étape 1 – Fondations** : projet, bilinguisme, identité FATEC, site public (accueil + pages provisoires), coquille admin
- [ ] **Étape 2** : base de données (PostgreSQL + Prisma), authentification et rôles, protection de `/admin`
- [ ] **Étape 3** : modules admin (formations, cours, enseignants, candidatures, étudiants, actualités) et pages publiques alimentées par la base
- [ ] **Étape 4** : formulaire de candidature en ligne, contact, dons (Mobile Money)
- [ ] **Étape 5** : SEO, accessibilité, tests, déploiement
