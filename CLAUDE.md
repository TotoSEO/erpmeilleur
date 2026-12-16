# meilleur-erp.fr — conventions de travail

Site Astro 5 + MDX (`src/content/articles/*.mdx`), déployé automatiquement par Cloudflare Workers depuis la branche `main` (production).

## Flux de travail

- Travailler et committer directement sur `main` (décision de l'éditeur du site, 17 novembre 2026) ; pas de branche ni de pull request, sauf demande explicite.
- Avant chaque push : `npm run build`, puis `python3 scripts/sync-ranking-anchors.py` (resynchronise les ancres des classements à partir du HTML généré) et un second build si des ancres ont changé ; vérifier qu'aucun lien ni ancre interne n'est cassé dans `dist/`.
- Le dépôt est public : ne jamais y committer de notes de travail, d'analyses ni d'échanges ; les garder hors du dépôt.

## Contenu

- Aucune information inventée : chaque chiffre (prix, nombre de clients, date, certification) vient d'une page officielle citée dans « Nos sources » ; sinon écrire « non communiqué » ou « sur devis ».
- Classements : frontmatter `ranking` (name, editor, anchor) et `faq` (réponses identiques dans le corps), composants `RankingList`, `RankCard`, `ProsCons`, `DataTable`, `FeatureColumns`, `Callout` ; `<Transparence />` en toute fin de fichier ; date de vérification explicite ; `updatedDate` à renseigner à chaque modification de fond.
- Grille de notation : chaque classement affiche `<CriteriaGrid id="slug" />` (section « Notre grille de notation »), données dans `src/data/grilles.ts` (critères, poids, règles, notes de 1 à 5). L'ordre du classement suit la note globale (puis note du 1er critère, puis facture électronique, puis ordre alphabétique) ; le build échoue si l'ordre du frontmatter `ranking` diffère. Toute note doit reposer sur une information publiée par l'éditeur et citée dans nos articles ; changer une note impose de réordonner la page (titres, `RankCard`, listes, tableau, FAQ) si l'ordre change.
- Nouvelle page de classement : l'ajouter à `src/data/cocon.ts` (section `CLASSEMENTS`), au hub `meilleurs-erp.mdx` (bloc `FeatureColumns` par taille / secteur / métier) et à `public/llms.txt`, puis la relier depuis les classements voisins.
- Titres : `title` est le H1, `seoTitle` ≤ 60 caractères, `description` ≤ 155 caractères.

## CTA, statistiques et administration

- Liens éditeurs : le même bouton « Visiter le site » (`src/components/VendorButton.astro`) pour tous les logiciels, à trois endroits : chaque ligne de `RankingList`, chaque fiche `RankCard` et la colonne « Site officiel » du tableau comparatif (`<DataTable sites …>`). URLs dans `src/data/vendors.ts` (`VENDOR_SITES` par nom de logiciel, `ALIASES`/`PAGE_ALIASES` pour les noms abrégés, `DIVALTO_PAGES` par classement). Liens en `rel="nofollow noopener"`, sans paramètre UTM, sous `data-nosnippet`, suivis par `data-cta="editeur"` et `data-cta-placement` (liste, fiche, tableau). Pas de bouton ni d'encart réservé à un seul éditeur, et jamais de contenu servi différemment aux robots. Nouveau classement : URL vérifiée de chaque nouveau logiciel dans `VENDOR_SITES`, page Divalto du classement dans `DIVALTO_PAGES`, attribut `sites` sur son tableau comparatif.
- IndexNow (Bing et autres) : après un déploiement qui ajoute ou modifie des pages, `python3 scripts/indexnow.py` (clé publiée dans `public/<clé>.txt`).
- Mesure d'audience sans cookie : `src/components/Tracker.astro` (inclus dans `BaseLayout`) envoie les pages vues à `/api/nav` et les clics sortants à `/api/cta` ; classement des sources dans `src/lib/stats/sources.ts`.
- Stockage : Durable Object SQLite `StatsStore` (`src/lib/stats/store.ts`, liaison `STATS`), exporté par le point d'entrée Worker personnalisé `src/worker.ts`, qui journalise aussi les robots des moteurs et des IA (`assets.run_worker_first` dans `wrangler.jsonc`). Toute nouvelle classe de Durable Object exige une nouvelle entrée `migrations`.
- Administration : `/admin/` (`src/pages/admin/index.astro`). Mot de passe créé à la première visite avec un code d'installation à usage unique (empreinte dans `src/lib/admin/auth.ts`, le code lui-même n'est jamais commité). Réinitialisation : publier l'empreinte d'un nouveau code avec `version` + 1.

