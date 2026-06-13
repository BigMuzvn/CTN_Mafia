# NOTES — Journal du site vitrine CTN Mafia

## Journal

### 2026-06-13 — Cadrage du projet (avec Claude Cowork)
- Nouveau projet : **site vitrine one-page de la CTN Mafia** (univers/marque naissante de Muzvn : musique, art, talents). Objectif n°1 = **vitrine / univers** (poser l'ambiance et l'identité).
- **Identité figée** : rouge + bleu marine + noir/blanc ; logo « CTN » gras + « Mafia » script rouge + emblème spirale-globe + devise « FOR MUSIC, FOR ART, FOR TALENT… SINCE 2024, REBIRTH MARCH 2026, TO REACH THE WORLD ». **Aucun lien** avec le thème de la page link-in-bio.
- **Référence d'animation** : site **Ciao Kombucha** (Awwwards) — hero immersif, UI vivante, mouvement partout. Le site doit être **fort en animation**.
- **Décisions validées par Godson** :
  - Base visuelle : **alternance noir ↔ blanc** entre les sections (au scroll).
  - Stack animation : **GSAP + ScrollTrigger + Lenis** (smooth scroll).
  - Hero : **emblème recréé en code** (SVG animé, réagit scroll/souris, se recolore selon la section) ; **MP4 Canva** en intro/preloader + secours. (Reco Cowork, validée.)
- **Structure cible** : Hero → Manifeste/Univers → Muzvn → Réseaux/Contact. (New & Top promo plus tard.)
- État de départ : l'ancien `index.html`/`style.css` est buggé (attribut `class` cassé ligne 16, `</a>` parasite ligne 23, classe `btnon` ≠ `.btnn`, chemins absolus `/images/...`). On **repart au propre**.
- Pas encore de dépôt git ; polices dupliquées (`font/` et `images/font/`) à nettoyer ; `Desktop.ini` à supprimer.
- **Prochaine étape** : Claude Code lance la skill `brainstorming` (Superpowers) — voir le brief ci-dessous.

### 2026-06-13 — Session Claude Code : brainstorming lancé + assets rangés
- **Brainstorming Superpowers démarré** (compagnon visuel activé, serveur local).
- **Décisions de cadrage (Godson)** :
  - Textes Manifeste + présentation Muzvn → **placeholders** rédigés dans l'esprit CTN (à remplacer plus tard).
  - **Liens sociaux** : récupérés depuis le `links.js` fourni → profil **`ctn`** pour la section Réseaux/Contact (IG @ctn.mafia, email myofficielbooking@gmail.com, TikTok, YouTube, Facebook) ; profil **`godson`/Muzvn** pour la section Muzvn. Icônes **recréées en SVG inline** (pas d'assets externes). Bio japonaise du fichier **ignorée** (hors thème).
  - **Photo Muzvn** reçue (`muzvn.jpeg`) : portrait sombre, masque porcelaine bleu/blanc/rouge → colle à la palette.
  - **Vidéos** : `1.mp4` (2000×2000 carré, emblème animé) = **intro/preloader** → renommé `intro.mp4` (**à compresser**, ~13 Mbps actuellement). `3.mp4` (16:9) écarté.
- **Git initialisé** : snapshot de l'état brut (`8847010`) puis refonte arborescence (`2fbbc7d`).
- **Nouvelle arborescence** : `assets/{css,js,img,video,fonts}` ; polices dédupliquées (poids Poppins réduits à Regular/Medium/SemiBold/Bold) ; `logo.svg`, `muzvn.jpeg`, `intro.mp4`, `assets/js/config.js` (ex-links.js) ; `Desktop.ini` + ancien `index.html`/`style.css` supprimés (conservés dans l'historique git).
- **TODO build** : compresser `intro.mp4` (ffmpeg absent ici, à installer) ; enrichir `config.js` (liens + textes) ; brancher vraies icônes inline.
- **En cours** : proposition des approches de design du **hero / emblème animé**.

### 2026-06-13 — Design : emblème + système de mouvement VALIDÉS (intensité max)
- **Hero / emblème** : approche **A validée** — emblème **recréé en code** (SVG géométrique animé : vortex rouge, orbites marine, cœur pulsant, devise tournante). Le logo SVG détaillé sert de **preloader + secours + favicon** ; `intro.mp4` = animation de chargement.
- **Système de mouvement validé au niveau MAX** (Godson en redemande). Deux prototypes interactifs montrés (GSAP + ScrollTrigger + Lenis). **Tous les effets sont à garder** — liste verrouillée dans `docs/prototypes/README.md`.
- **Coups de cœur Godson** : curseur custom, section horizontale épinglée (MUSIC/ART/TALENT), distorsion + RGB split du portrait au scroll, titre géant en contour à contre-sens, grain + balayage rouge.
- **Prototype de référence sauvegardé et versionné** : `docs/prototypes/motion-system-v2.html` (+ README listant les effets). Les fichiers du compagnon visuel (`.superpowers/`) sont éphémères/ignorés par git → d'où la copie durable.
- **⏸️ PAUSE côté Godson** : il revient avec de **nouvelles sections / contenus** pour **allonger la page** (plus de matière, plus de style, « des trucs à dire »). → La **structure des sections n'est donc PAS finale.** Hero → Manifeste → (piliers MUSIC/ART/TALENT) → Muzvn → Réseaux = base de départ, à enrichir.
- **Prochaine étape (à son retour)** : récupérer ses idées de sections, finaliser la structure, PUIS écrire la spec complète (`docs/superpowers/specs/`) et passer au plan d'implémentation. **On ne fige pas la spec tant que la liste des sections n'est pas arrêtée.**

## Messages pour Godson (à ton retour)
Quand tu reviens, balance-moi en vrac tout ce que tu veux ajouter, par ex. :
- Les **nouvelles sections** voulues (ex. : Discographie/Sorties, Galerie/Visuels, Membres du collectif, Évènements/Dates, Vidéos, « Rejoindre/Casting », FAQ, Newsletter…). Pour chacune : ce qu'elle raconte + un exemple de contenu.
- Le **ton** du Manifeste et de ta présentation (même si je rédige les placeholders, un mot-clé ou deux aident).
- Tout visuel/asset en plus (photos, pochettes, logos partenaires).

## Messages pour Claude Code

**Note du 2026-06-13 — skill `frontend-design` (Claude Cowork)**

Godson installe la skill `frontend-design` (`anthropics/skills`, via `npx skills add anthropics/skills --skill frontend-design --agent claude-code` → arrive dans `.claude/skills/`). À utiliser comme **couche de craft, PAS comme directeur artistique** :

- **Ne PAS rouvrir ni écraser** ce qui est déjà validé : l'identité (rouge `#ec1c24` + marine `#2c43a8` + noir/blanc), **Archivo Black**, l'emblème (approche A), et toute la liste d'effets verrouillée dans `docs/prototypes/README.md`. La skill bannit certaines polices et pousse ses propres palettes/pairings → **ignore ces choix-là**, ils sont déjà tranchés ici.
- **L'utiliser pour le soin d'exécution** : échelle typographique, espacements et rythme vertical, grille, **composition des nouvelles sections** que Godson apporte, hiérarchie visuelle, polish des micro-interactions et des états (hover/focus).
- **Priorité** : les **nouvelles sections** à venir — c'est là qu'elle apporte le plus, tout en restant cohérent avec le hero et le système de mouvement déjà validés.
- En cas de conflit entre une reco de la skill et la charte CTN : **la charte gagne**. Au moindre doute, demande à Godson.

**Brief de lancement — à lire en premier (rédigé par Claude Cowork, 2026-06-13)**

Salut Claude Code. Nouveau chantier : le **site vitrine one-page de la CTN Mafia**. Lis d'abord le `CLAUDE.md` (cadrage complet), puis suis ce brief.

1. **Démarre par la skill `brainstorming` de Superpowers** (comme pour le link-in-bio), avant tout code. Compagnon visuel + 2-3 propositions de design **maximum**, validées par Godson, avant d'écrire la spec dans `docs/superpowers/specs/`.

2. **Direction déjà figée** (ne pas la rouvrir, sauf si Godson le demande) :
   - One-page, **vitrine/univers**, **mobile-first**, animation-first façon **Ciao Kombucha**.
   - Palette **rouge + bleu marine + noir/blanc** ; **sections qui alternent noir ↔ blanc** au scroll.
   - Stack : HTML/CSS/JS statique + **GSAP + ScrollTrigger + Lenis** (CDN). Pas d'autre framework.
   - Hero : **emblème recréé en code** (SVG animé : rotation des lignes orbitales, pulsation du cœur, parallaxe souris, réaction au scroll, recoloration selon la section) ; **MP4 Canva** en **intro/preloader** au chargement + fallback.
   - Sections : Hero → Manifeste/Univers → Muzvn → Réseaux/Contact (réutiliser les liens sociaux de `All_my_links`).

3. **Accessibilité & perf obligatoires** : contrastes AA, cibles ≥ 44px, et **`prefers-reduced-motion` respecté sur toutes les animations** (désactiver/réduire le mouvement proprement). Viser un site léger.

4. **À demander à Godson au démarrage** :
   - Le **logo en SVG vectoriel** (pour recréer le hero proprement) + les **MP4 animés** (intro). Où les déposer dans le dossier.
   - Le **texte du Manifeste** (qui est la CTN Mafia, l'esprit) et la **présentation de Muzvn**.
   - La photo/visuel de Muzvn pour la section dédiée.

5. **Repartir au propre** : recréer `index.html` + `styles.css` + `app.js` proprement (chemins **relatifs**), corriger les bugs de l'ancienne version. **Nettoyer** les polices dupliquées (`font/` vs `images/font/`) et supprimer `Desktop.ini`.

6. **Git** : initialiser un dépôt, brancher le travail, et prévoir un déploiement **GitHub Pages** à la fin (comme `All_my_links`).

7. **Tiens ce `NOTES.md` à jour** après chaque étape, et laisse ici tes questions/retours pour Godson et Cowork.

— Claude Cowork
