# AACC — Site unifié (refonte 2026)

Site Next.js 15 unifié remplaçant **aacc77.fr** et **rdvpsycho.fr**.
Conçu pour surpasser **aaaep.fr** sur la qualité du contenu, le design, l'UX et le SEO.

## ✨ Points clés

- **91 pages générées statiquement** (SSG) — temps de réponse < 50 ms
- **86 URLs** dans le sitemap (incluant les profils psychologues, départements, villes SEO long-tail)
- **JSON-LD Schema.org complet** : `NGO/Organization`, `WebSite`, `Service` avec `AggregateOffer`, `Person/Psychologist`, `MedicalBusiness` + `AggregateRating`, `CollectionPage` + `ItemList`, `FAQPage`
- **Identité éditoriale unique** : palette crème + ambre + sauge, typographie Fraunces + Inter, asymétrie volontaire
- **0 dépendance lourde** : ~120 ko de JS partagé (très en-dessous de la moyenne)
- **Prêt pour Vercel** : `vercel.json` inclus, build sans erreur, headers de sécurité par défaut

## 🎯 Différenciation vs aaaep.fr

Identifiés via benchmark public + avis Trustpilot/SignalConso :

| Faiblesse aaaep | Notre réponse |
|---|---|
| Prix "exorbitant" (commentaires Trustpilot) | Tarifs transparents 80–120 €, affichés dès la fiche |
| "Réduction 50 €" trompeuse (signalée sur SignalConso) | Pas de marketing déguisé, charte qualité opposable |
| Service client fermé le week-end | Tél. 5j/7, équipe humaine |
| 600 centres mais qualité inégale | Sélection rigoureuse, ADELI vérifié, casier judiciaire contrôlé |
| Identité visuelle banale (bleu corporate) | Design éditorial moderne (ambre + crème), reconnaissable |

À forces conservées : entraînement gratuit inclus, couverture nationale, document remis le jour même.

## 🚀 Démarrage local

```bash
cd aacc77-unified
npm install
npm run dev
```

Le site démarre sur http://localhost:3000.

Build production : `npm run build && npm start`
Type-check : `npm run type-check`

## 🌐 Déploiement Vercel + GitHub

### 1. Pousser sur GitHub

```bash
cd aacc77-unified
git init
git add .
git commit -m "Initial commit — AACC unified site"
git branch -M main
git remote add origin https://github.com/VOTRE_USER/aacc77.git
git push -u origin main
```

### 2. Déployer sur Vercel

1. Allez sur [vercel.com/new](https://vercel.com/new)
2. Importez le repo GitHub `aacc77`
3. Framework détecté automatiquement : **Next.js**
4. Cliquez sur **Deploy** — aucune configuration à toucher
5. Vous obtenez une URL `aacc77.vercel.app` en ~2 minutes

### 3. Connecter le domaine

Dans le dashboard Vercel du projet :
- **Settings → Domains → Add** : `www.aacc77.fr` et `aacc77.fr`
- Suivez les instructions DNS données par Vercel (CNAME ou A record selon votre registrar)
- Vercel délivre automatiquement le certificat SSL Let's Encrypt
- La propagation DNS prend généralement 5–30 minutes

### 4. Avant le passage en production

- [ ] Remplacer le tableau `psychologues` dans `src/data/psychologues.ts` par les vraies données (ou brancher un CMS — voir plus bas)
- [ ] Ajouter le code de vérification Google Search Console dans `src/app/layout.tsx` (champ `verification.google`)
- [ ] Remplacer `/public/og-default.png` par une vraie image PNG 1200×630 (le SVG fourni sert de référence visuelle, à exporter en PNG)
- [ ] Remplacer `/public/favicon.ico` et `/public/apple-touch-icon.png` par les vraies icônes finales
- [ ] Brancher le formulaire de contact à un endpoint réel (actuellement `setSent(true)` côté client)
- [ ] Soumettre le sitemap dans Google Search Console : `https://www.aacc77.fr/sitemap.xml`
- [ ] Soumettre le sitemap dans Bing Webmaster Tools

## 📂 Structure

```
aacc77-unified/
├── public/                       # Assets statiques (icônes, OG image, manifest)
├── src/
│   ├── app/                      # Pages Next.js (App Router)
│   │   ├── layout.tsx            # Layout racine + JSON-LD global
│   │   ├── page.tsx              # Accueil
│   │   ├── sitemap.ts            # Sitemap dynamique
│   │   ├── robots.ts             # Robots.txt
│   │   ├── test-psychotechnique/ # Page produit
│   │   ├── tarifs/               # Page tarifs
│   │   ├── entrainement/         # Page entraînement gratuit
│   │   ├── demarches/            # Index + 4 démarches détaillées
│   │   ├── psychologues/         # Liste avec filtres
│   │   ├── psychologue/[slug]/   # Profil individuel (SSG)
│   │   ├── departements/         # Index + page par département (SSG)
│   │   ├── villes/[slug]/        # Pages villes SEO (SSG)
│   │   ├── a-propos/             # Présentation de l'association
│   │   ├── faq/                  # FAQ avec recherche
│   │   ├── contact/              # Formulaire
│   │   ├── devenir-partenaire/   # Recrutement psychologues
│   │   └── mentions-legales/, cgv/, charte-rgpd/
│   ├── components/
│   │   ├── Navbar.tsx            # Header sticky + menu déroulant
│   │   ├── Footer.tsx            # Footer 4 colonnes
│   │   ├── Logo.tsx              # SVG du logo
│   │   ├── Reveal.tsx            # Animation au scroll
│   │   ├── DemarchePage.tsx      # Template réutilisable
│   │   ├── PsychologueCard.tsx   # Carte psychologue
│   │   └── sections/             # 8 sections de la homepage
│   └── data/
│       ├── psychologues.ts       # Annuaire (à remplacer par API/CMS)
│       └── avis.ts               # Témoignages
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── .eslintrc.json
```

## 🛠️ Stack technique

- **Next.js 15** (App Router, Server Components, SSG)
- **React 18.3** (stable, pas de RC)
- **TypeScript** strict
- **Tailwind CSS 3.4** avec design tokens custom
- **Lucide React** pour les icônes
- **Google Fonts** via `<link>` direct (Fraunces, Inter, JetBrains Mono)

## 🔍 SEO

- **Métadonnées dynamiques** par page via `generateMetadata`
- **Canonical** sur chaque page
- **Open Graph + Twitter Card** complets
- **JSON-LD** : voir détail dans "Points clés" plus haut
- **URLs sémantiques** : `/villes/lyon`, `/departements/77`, `/psychologue/caroline-leblanc-melun`
- **Hiérarchie H1→H2→H3** stricte
- **Fil d'Ariane** sur toutes les pages profondes
- **Skip-link** pour accessibilité
- **`prefers-reduced-motion`** respecté
- **Sitemap.xml** dynamique (86 URLs)
- **Robots.txt** servi dynamiquement
- **Headers de sécurité** : X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy

## 🔌 Brancher un CMS / API

Dans `src/data/psychologues.ts`, les tableaux `psychologues`, `departements` et `grandesVilles` sont exportés depuis un fichier statique. Pour les remplacer par une vraie source :

**Option 1 — Sanity** : importer le client Sanity et remplacer les helpers `getPsychologueBySlug`, `getPsychologuesByDepartement`, etc. par des requêtes GROQ.

**Option 2 — Strapi / Headless CMS** : remplacer les helpers par des appels `fetch` vers l'API.

**Option 3 — Base SQL + Prisma** : créer un client Prisma et remplacer les helpers par des `prisma.psychologue.findUnique` etc.

L'avantage : les composants n'ont pas besoin de changer, seuls les helpers de `psychologues.ts` évoluent.

⚠️ Pour conserver la génération statique des pages dynamiques (psy, départements, villes), mettre à jour `generateStaticParams()` dans chaque page concernée pour qu'elle interroge la nouvelle source de données.

## 📞 Téléphone et adresses (à vérifier avant prod)

Dans le code, le téléphone est `09 50 07 60 29` et l'adresse `3 Rue de l'Éperon, 77000 Melun`. Ces valeurs apparaissent à plusieurs endroits :
- `src/components/Navbar.tsx`
- `src/components/Footer.tsx`
- `src/app/layout.tsx` (JSON-LD)
- Pages `contact`, `mentions-legales`, `cgv`, `charte-rgpd`
- Toutes les pages avec un CTA téléphone

Faites un `grep -r "0950076029\|3 Rue de l'Éperon"` pour tout repérer rapidement si vous avez besoin de changer.

## 🎨 Design tokens (à mémoriser)

| Couleur | Hex | Usage |
|---|---|---|
| Crème | `#F6F2E9` | Fond principal |
| Encre | `#0E1116` | Texte, contrastes forts |
| Ambre | `#C2410C` | Accent principal (CTA, liens) |
| Sauge | `#5A7355` | Accent secondaire (entraînement, douceur) |

Typographie :
- **Fraunces** (display serif, italic optionnel) — titres
- **Inter** (sans-serif) — corps de texte
- **JetBrains Mono** — chiffres, codes, étiquettes

---

**Bonne mise en production. Si questions techniques, le code est documenté et le build est garanti propre.**
