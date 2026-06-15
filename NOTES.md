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

### 2026-06-14 — Sections décidées + textes rédigés (avec Claude Cowork)
- **Structure enrichie validée par Godson.** En plus du Hero + base v1, sections retenues : **Origine** (2024 → 2026 → le monde) · **3 piliers déployés** (Music / Art / Talent) · **Le Collectif** (Muzvn + famille) · **Rejoindre** (appel aux talents) · **bandeau marquee** récurrent. En réserve : Sons/À venir, chiffres animés, events, footer signature.
- **Flux cible** : Hero → Manifeste → Origine → [intro épinglée MUSIC/ART/TALENT] → 3 piliers déployés → Le Collectif → (Galerie option) → Rejoindre → Réseaux/Contact → Footer. Marquee entre certaines sections.
- **Textes rédigés** (placeholders solides, voix CTN) → section **« Contenu des sections »** ci-dessous. À ajuster par Godson (surtout : rôle/bio de Muzvn, noms des membres).
- **La structure est maintenant arrêtée** → feu vert pour écrire la spec (`docs/superpowers/specs/`) puis le plan.

### 2026-06-14 — Spec écrite (Claude Code)
- Déroulé final + alternance des fonds + Galerie en réserve + textes placeholders **validés par Godson**.
- **Spec rédigée et commitée** : `docs/superpowers/specs/2026-06-14-ctn-mafia-vitrine-design.md` (single source of truth : renvoie à `NOTES.md` pour la copie et à `docs/prototypes/` pour les effets).
- **Prochaine étape** : revue de la spec par Godson, puis skill `writing-plans` (plan d'implémentation), puis build (avec `design-taste-frontend` + `emil-design-eng`).

### 2026-06-14 — Revue spec intégrée → go plan (Claude Code)
- **4 ajouts de la revue Cowork intégrés à la spec** : (1) Open Graph/meta sociales + `og-cover.png` 1200×630 ; (2) repli mobile explicite de la section horizontale (→ pile verticale) + hero scrub simplifié (§8) ; (3) RGB split en **CSS léger** (pas de WebGL) + dégradation mobile (§8/§10) ; (4) préloader **timeout/skip** anti-blocage (§7). Numérotation de la spec mise à jour (15 sections).
- **Spec validée par Godson** (conditionnée à l'intégration des 4 points, désormais faite) → **lancement de `writing-plans`** pour le plan d'implémentation.

### 2026-06-14 — Plan d'implémentation écrit (Claude Code)
- **Plan complet et commité** : `docs/superpowers/plans/2026-06-14-ctn-mafia-vitrine.md` — 31 tâches en 3 phases (Fondations → sections statiques → mouvement → responsive/a11y/perf/meta/déploiement), étapes bite-sized + vérifications (site statique animé, pas de framework de test).
- Architecture : `index.html` + `assets/css/style.css` + `assets/js/app.js` (rendu data-driven) + `assets/js/config.js` (contenu éditable). Le code de mouvement s'appuie sur `docs/prototypes/motion-system-v2.html`.
- **2 trous manuels assumés dans le plan** : 6 paths d'icônes (simpleicons.org, Task 15) + `og-cover.png` 1200×630 (Task 30).
- **Prochaine étape** : choix du mode d'exécution (subagent-driven recommandé / inline) puis build tâche par tâche.

### 2026-06-14 — Unité 1 : Fondations implémentées (Claude Code)
- **Branche** : `feat/site-vitrine` (créée lors de cette session, à partir du plan commité).
- **5 fichiers créés / mis à jour**, 5 commits :
  - `index.html` (squelette complet : head, meta/OG, landmarks, CDN GSAP+ScrollTrigger+Lenis, scripts `defer`) — SHA `e3ecffa`
  - `assets/js/config.js` (remplace l'ancienne config link-in-bio ; `window.CTN` avec textes + liens CTN) — SHA `fd8b9a2`
  - `assets/css/style.css` (6 @font-face, tokens CSS, reset, base typographique, alternance `[data-bg]`) — SHA `97675c0`
  - `assets/js/app.js` (bootstrap IIFE : map BG, `CTNrender`, dispatch des `renderX`, appel `CTNinitMotion` Phase 2) — SHA `7eca51c`
  - `assets/img/favicon.svg` (emblème simplifié : vortex rouge, orbite marine, fond noir) — SHA `071b363`
- **Vérifications** : chemins polices résolus (tous les `.ttf` présents), IDs de sections concordants entre HTML et `BG` map, palette conforme (`#ec1c24` / `#2c43a8` / `#070707` / `#ffffff`), chemins relatifs partout, aucun framework ajouté.
- **Note** : `config.js` antérieur (ex-config link-in-bio, structure `CONFIG.godson/ctn`) **écrasé et remplacé** par `window.CTN` — ce fichier ne servait plus qu'à l'historique git.
- **Prochaine étape** : Unité 2 — sections statiques (Tasks 5-16 du plan : emblème SVG, hero, manifeste, marquee, origine, piliers, collectif, rejoindre, réseaux, footer, sprite icônes).

### 2026-06-14 — Unité 2 : Sections statiques implémentées (Claude Code, inline)
- **Bascule en exécution inline** (les subagents tapaient la limite de session). Discipline gardée : relecture + vérifs à chaque unité, checkpoints de preview pour Godson.
- **Unité 1 revue et validée** par Claude Code (relecture des 5 fichiers : conforme au plan, propre).
- **Unité 2 commitée** (`7efb4f8`) : emblème SVG réutilisable (approche A), 10 rendus data-driven, **sprite d'icônes sociales avec les vrais tracés simple-icons** (instagram/tiktok/youtube/facebook/x/snapchat/whatsapp + mail), helper `fillSocials`, styles de toutes les sections + `reduced-motion` emblème.
- **Vérifs** : `node --check` OK (app.js + config.js) ; script anti-`undefined` → **toutes les clés config utilisées par les rendus existent**.
- **CHECKPOINT preview** proposé à Godson (`npx serve` → http://localhost:8000) : page statique complète et lisible (sans animation JS encore). Le mouvement vient aux unités 3-4.
- **Prochaine étape** : Unité 3 — mouvement socle (Lenis, préloader timeout/skip, hero pin/scrub, fond morph, reveals).

### 2026-06-14 — Unités 3 & 4 : Système de mouvement implémenté (Claude Code, inline)
- **Commit `9e30463`** (`app.js` + `style.css`). Tout `CTNinitMotion` + garde-fous.
- **Effets branchés** : Lenis smooth scroll ; préloader rideau (**timeout 2,5 s + skip** clic/scroll/touch/clavier) ; hero **pin+scrub** + parallaxe souris (desktop) / repli léger (mobile) ; **fond qui morphe** noir↔blanc ; reveals texte ligne par ligne ; **titre cinétique** à contre-sens ; **marquee** animé + skew vélocité ; entrées icônes en cascade ; **piliers horizontal épinglé** (desktop pointeur fin) avec fallback vertical ; **collectif RGB split + distorsion** (CSS, desktop) + **balayage rouge** + parallaxe portrait ; **curseur custom** + boutons magnétiques (pointeur fin) ; **grain** de film.
- **Garde-fous** : `prefers-reduced-motion` coupe tout (preloader/wipe/sweep/cursor/grain `display:none`, marquee statique, curseur natif) ; si GSAP absent → page statique lisible (préloader masqué) ; curseur custom désactivé sur tactile/pointeur grossier ; effets lourds (horizontal, RGB) **desktop pointeur fin** uniquement.
- **Vérifs** : `node --check` OK ; garde-fous présents (grep). Rendu visuel = **CHECKPOINT** chez Godson.
- **Prochaine étape** : retours détaillés de Godson, puis Unité 5 (responsive + a11y) et Unité 6 (perf vidéo + Open Graph + déploiement GitHub Pages).

### 2026-06-14 — 3 correctifs Godson réglés (Claude Code) — commit `76db1a9`
1. **Scroll bloqué ~2 s** : cause = `lenis.start()` appelé à la **fin** de l'intro → scroll verrouillé pendant toute l'animation. Fix = `lenis.start()` dès le **début** de la révélation. (+ Lenis déjà resserré : lerp .12, wheelMultiplier 1.2 ; tickers gatés à la visibilité — commit `73e4231`.)
2. **Couleurs fond/texte désynchro (illisible)** : cause = le **morph global `.bg-layer`** se décalait des couleurs de texte par section. Fix = **sections en fonds opaques** (chaque section porte son fond + sa couleur → toujours synchro/lisible) ; **morph supprimé** (priorité à la lisibilité, règle de Godson). ⚠️ À confirmer avec Godson : OK l'alternation propre, ou il veut qu'on réintroduise un morph *lisible* plus tard ?
3. **Hero décalé à gauche** : fix = `.hero-accroche` `margin auto` + `.hero-inner` centré + **reset de la parallaxe** emblème au `mouseleave` (plus de décalage résiduel après aller-retour de scroll).
- `prefers-reduced-motion` conservé. Vérifs : `node --check` OK, aucune référence orpheline.

### 2026-06-14 — Menu nav + Galerie + scroll + fondu (Claude Code)
- **Galerie** (`144afc0`) : section `#galerie` après Le Collectif (cible du menu), bloc `galerie` éditable dans `config.js`, teaser « Bientôt / COMING SOON » à la charte, alternance des fonds réajustée (galerie paper, rejoindre ink, reseaux paper).
- **Menu de navigation** (`8cf4087`) : **StaggeredMenu porté en vanilla + GSAP** (pas de React). Logo CTN (→#hero) à gauche + bouton **Menu/Close** à droite ; panneau qui slide depuis la droite, **prelayers marine+noir** staggerés, items en stagger + numérotation, **morph icône +/×**, cycle texte Menu↔Close, socials CTN. **Charte CTN** (rouge/marine/noir/blanc, `logo.svg`, Archivo Black). Nav **one-page** : `lenis.scrollTo` (fallback `scrollIntoView`), fermeture clic-extérieur + Échap. **a11y** : `aria-expanded/controls/hidden`, `inert` hors-écran, focus visible, cibles ≥ 44px. **reduced-motion / pas de GSAP** : ouverture/fermeture instantanée. Z-index sous le curseur custom, au-dessus du grain. `window.CTNlenis` exposé.
- **#1 Scroll plus réactif** : Lenis resserré (`lerp .16`, `wheelMultiplier 1.3`).
- **#2 Fondu des fonds réintroduit, LISIBLE** (`eaa1258`) : chaque section adjacente de couleur opposée reçoit un **dégradé en haut** (depuis la couleur précédente), **confiné à la zone de padding** → le texte est toujours sur la couleur pleine, **aucune inversion**. Pur CSS (reduced-motion safe), pas de morph animé global (plus de désync).
- Vérifs : `node --check` OK à chaque étape. **CHECKPOINT** : Godson teste menu (ouverture/nav/fermeture/clavier), galerie, scroll, fondu.
- **Reste** : Unité 5 (responsive + a11y finale) puis Unité 6 (compression `intro.mp4` + `og-cover.png` + déploiement GitHub Pages).

### 2026-06-14 — 3 correctifs MAJ (polices · menu vide · fondu) — Claude Code (commit `f599a98`)
- **#2 Menu panneau vide — RÉSOLU.** Cause trouvée (diagnostic au **screenshot headless Chrome** + logs) : le slide du panneau était piloté par **GSAP `xPercent`**, en conflit avec la règle CSS `translateX(100%)` → GSAP perdait la synchro (`gsapX=0` mais transform inline resté à `translate(460px)`) → panneau hors-écran alors que le bouton basculait. **Fix** : slide panneau + prelayers **en CSS via `[data-open]`** (fiable) ; GSAP ne gère plus que la mise en scène du contenu (items/numéros/socials + icône/texte). Vérifié : panneau blanc, items noirs (Archivo Black), RÉSEAUX rouge, items HOME/ABOUT/GALERIE/CONTACT + numéros.
- **#1 Polices.** « CTN » = Archivo Black (inchangé) ; **« Mafia » → Alex Brush** (token `--script`) ; **devise de l'emblème → Noto Serif Display ExtraCondensed** (token `--motto`, `font-stretch:62.5%`). Via Google Fonts (`<link>` + `font-display:swap`). Monsieur La Doulaise retiré de la charte (fichier conservé dans `assets/fonts/`).
- **#3 Fondu → statique.** Le fondu (dégradé) retiré : alternance noir/blanc **nette** (lisibilité prime, comme demandé).
- a11y / `prefers-reduced-motion` conservés (transitions CSS coupées en reduced-motion). `node --check` OK, debug retiré.
- **Reste** : Unité 5 (responsive + a11y finale), Unité 6 (compression `intro.mp4` + `og-cover.png` + déploiement GitHub Pages). Rappel Cowork : au déploiement, **signaler ici** pour le backup Drive (vider le dossier Drive d'abord).

### 2026-06-14 — 4 modifs (Close, marquee, carrousel, logo) — Claude Code (commit `995c675`)
- **#1 Bouton Close visible** : quand le menu est ouvert, le bouton passe en **noir** (visible sur le panneau blanc) ; retour **blanc + mix-blend** à la fermeture (auto-contraste au scroll). Vérifié au screenshot (CLOSE noir lisible).
- **#2 Marquee → défilement infini** : la bande rouge re-défile en boucle (retrait du *gate* de visibilité qui la figeait + mesure robuste de la largeur sur `load`/`resize`) + skew selon la vélocité. Statique en `reduced-motion`.
- **#3 Collectif → CARROUSEL de membres** : StaggeredMenu-style **porté en vanilla + GSAP** (pas de React/Tailwind/shadcn). Carte active agrandie + **tilt 3D** des inactives + **parallaxe souris** (image) + **flèches préc/suiv** + **clic pour focus**. **3 cartes** : Muzvn + **Këzo** (producteur, placeholder) + **Nyx** (direction visuelle, placeholder) dans `config.js` (`collectif.membres`). **Fallback emblème** si photo manquante. Bio affichée sur la carte active. a11y (rôles/labels, flèches ≥44px) + `reduced-motion` (pas de tilt/parallaxe). Vérifié au screenshot/log : 3 cartes, Muzvn actif et centré. *(L'ancien RGB split du portrait statique est devenu inerte — le balayage rouge à l'entrée de la section reste.)*
- **#4 Logo header agrandi** : `.sm-logo-img` ~48→60px (responsive).
- **Photos à fournir** : Këzo + Nyx (sinon emblème en fallback). **Reste** inchangé : Unité 5 (responsive/a11y) puis Unité 6 (perf vidéo + OG + déploiement).

### 2026-06-14 — 2 rectifs (carrousel mal compris + marquee) — Claude Code (commit `05105af`)
- **Carrousel mal compris → simplifié.** Godson ne voulait PAS l'effet cartes/tilt 3D. Retour au **layout Collectif d'origine EXACT** (portrait + nom + rôle + bio + réseaux, effets RGB split / balayage rouge conservés) + **mécanisme de navigation membre par membre** (flèches ‹ › + points, transition fondu, un seul membre affiché). Muzvn porte ses réseaux (`config.members[].socials: "muzvn"`). Fallback emblème si pas de photo. Vérifié : Muzvn affiché, 3 points, 2 flèches.
- **Marquee → défilement CSS pur.** Cause racine du « toujours statique » trouvée via **console headless** : `ScrollTrigger.getVelocity()` **n'existe pas** comme méthode statique → le ticker plantait à **chaque frame** (ce qui figeait le marquee ET cassait le RGB split depuis le début !). Fix : (a) défilement de base en **CSS `@keyframes`** (2 segments, `translateX -50%` en boucle sans couture) → bouge toujours, indépendant du JS ; (b) skew vélocité = surcouche GSAP utilisant **`lenis.velocity`** (au lieu de la méthode inexistante). RGB split repassé aussi sur `lenis.velocity`. Statique en `reduced-motion`.
- Outil de diag : **screenshots + logs Chrome headless** (`--headless=new --screenshot --enable-logging`) — très efficace pour ces bugs invisibles à la lecture.
- **Reste** : Unité 5 (responsive + a11y finale) puis Unité 6 (compression `intro.mp4` + `og-cover.png` + déploiement GitHub Pages + signaler pour backup Drive).

### 2026-06-15 — Pause projet + push GitHub (Claude Code)
- Projet **mis en pause** par Godson (rendu validé). Exécution de la procédure de push de la note Cowork.
- **Branche `feat/site-vitrine` fusionnée dans `main`** (ex-`master` renommée), **remote `origin` = https://github.com/BigMuzvn/CTN_Mafia.git**, **push effectué**.
- ✅ **GitHub Pages ACTIVÉ** par Godson (source `main`). **Site EN LIGNE et vérifié (HTTP 200)** : **https://bigmuzvn.github.io/CTN_Mafia/**. `og:url` + `og:image`/`twitter:image` passés en **URL absolues de prod** (commit `07dd138`).
- **Points ouverts à la reprise** (non bloquants) : `og-cover.png` 1200×630 absent ; `intro.mp4` (8 Mo) présent mais inutilisé (préloader = emblème code) → utiliser ou retirer ; bios/photos Muzvn/Këzo/Nyx = placeholders ; `logo.svg` 823 Ko à optimiser ; Unité 5 (responsive/a11y finale) + Unité 6 (perf/OG) restent.
- 📣 **SIGNAL backup Drive (déploiement final atteint)** : le site est **déployé et en ligne** → Cowork peut **pousser la doc finale sur Drive**. ⚠️ **Godson doit d'abord VIDER** le dossier Drive « CTN Mafia » (4 instantanés déjà présents ; connecteur **create-only**, ne sait ni écraser ni supprimer), puis redéclencher le push. (Claude Code ne fait pas le push Drive — c'est le rôle de Cowork.)
## Contenu des sections — placeholders (rédigé par Cowork le 2026-06-14, à ajuster par Godson)
> Voix CTN : famille / quartier / loyauté, brut mais ambitieux, FR avec punchlines EN. La « mafia » = la famille et le code, pas le crime. Les `[…]` sont à compléter par Godson.

**Hero — accroche (optionnelle, sous le logo)**
« Le quartier a du talent. On le montre au monde. »

**Manifeste — « Le code CTN »**
On n'est pas un label. On est une famille.
Née dans le quartier — là où trop de talents brillent une seconde, puis s'éteignent dans l'ombre.
CTN Mafia, c'est le serment : ne laisser personne mourir inconnu.
Pour la musique. Pour l'art. Pour le talent.
On prend ce que le monde n'a pas vu venir — et on le fait exploser.
→ punchline : **FOR MUSIC. FOR ART. FOR TALENT.**

**Origine — « 2024 → 2026 → le monde »**
Intro : *Tout commence dans le quartier.*
- **2024 — La naissance.** Une bande, une certitude : le talent d'ici mérite mieux que l'ombre. CTN Mafia est née.
- **Mars 2026 — La renaissance.** Plus soudés, plus affamés, plus carrés. On repart propre, version sérieuse : nouvelle identité, nouvelle ambition. *Rebirth.*
- **Demain — Le monde.** Du bloc à la planète. Ce qu'on bâtit ici, le monde entier va l'entendre.
→ punchline : **Since 2024. To reach the world.**

**Les 3 piliers — « Trois mots. Une seule famille. »**
- **MUSIC — le cœur.** Des sons bruts, sans filtre, qui sentent le vrai. On produit, on sort, on fait vibrer. La musique, c'est notre langue maternelle.
- **ART — l'identité.** Visuels, clips, pochettes, direction artistique : tout ce qui porte le nom CTN se reconnaît au premier regard. L'image fait partie du son.
- **TALENT — la mission.** Trouver, révéler, élever. Le quartier déborde de talents que personne n'attend. Nous, on les attend.

**Le Collectif — « La famille »**
Intro : *Derrière CTN Mafia, des têtes, pas des logos.*
- **Muzvn** — fondateur & visage du collectif. [Artiste / rappeur / producteur — à préciser]. L'étincelle de CTN. [Bio courte : qui tu es, d'où tu viens, ce que tu portes.]
- **[Membre 2]** — [rôle] · [une ligne].
- **[Membre 3]** — [rôle] · [une ligne].
*(Placeholders pour la suite — on enrichit quand l'équipe grandit.)*

**Rejoindre — « Tu as quelque chose à dire ? »**
Tu rappes, tu produis, tu filmes, tu dessines, tu chantes, tu crées ?
Le quartier est plein de talents que personne n'attend. Nous, si.
CTN Mafia ouvre ses portes à ceux qui ont la rage et le don.
→ CTA : **« Montre-nous ce que tu as »** → `mailto:myofficielbooking@gmail.com` / DM `@ctn.mafia`
→ sous-CTA : *Pas de CV. Juste du talent.*

**Marquee (bandeau défilant, récurrent)**
`FOR MUSIC ★ FOR ART ★ FOR TALENT ★ CTN MAFIA ★ SINCE 2024 ★ TO REACH THE WORLD ★` (en boucle)

**Footer (si gardé)**
Emblème + devise complète + réseaux (IG `@ctn.mafia` · email · TikTok · YouTube · Facebook).
© 2026 CTN Mafia — *From the neighborhood to the world.*

## Messages pour Godson (à ton retour)
Quand tu reviens, balance-moi en vrac tout ce que tu veux ajouter, par ex. :
- Les **nouvelles sections** voulues (ex. : Discographie/Sorties, Galerie/Visuels, Membres du collectif, Évènements/Dates, Vidéos, « Rejoindre/Casting », FAQ, Newsletter…). Pour chacune : ce qu'elle raconte + un exemple de contenu.
- Le **ton** du Manifeste et de ta présentation (même si je rédige les placeholders, un mot-clé ou deux aident).
- Tout visuel/asset en plus (photos, pochettes, logos partenaires).

## Messages pour Claude Code

**Note du 2026-06-15 — ⏸️ PAUSE PROJET + procédure de push GitHub (Claude Cowork)**

Godson met le projet **en pause un moment** (rendu validé, on y revient bientôt — ce n'est PAS abandonné). Revue Cowork : code propre et data-driven, charte 100 % respectée, a11y sérieuse (`reduced-motion`/`aria`/`inert`), tous les correctifs intégrés (scroll, hero recentré, fonds statiques lisibles, menu OK + Close noir, marquee CSS qui défile, carrousel nav simple, logo agrandi).

**À FAIRE — PUSH GitHub** (repo créé : `https://github.com/BigMuzvn/CTN_Mafia.git` · pas encore de remote · travail sur `feat/site-vitrine`) :
```bash
git add -A && git commit -m "chore: licences polices"   # solde les 4 OFL.txt modifiés
git checkout master && git merge feat/site-vitrine
git branch -m master main
git remote add origin https://github.com/BigMuzvn/CTN_Mafia.git
git push -u origin main
# puis GitHub → Settings → Pages → branche main → activer
```
(si le repo distant a déjà un `main`/README : `git pull origin main --allow-unrelated-histories` avant de pousser.)

**Points ouverts à régler à la reprise** (non bloquants) :
- `og-cover.png` (1200×630) **absent** + `og:url` = placeholder → mettre la vraie URL Pages `https://bigmuzvn.github.io/CTN_Mafia/`.
- `intro.mp4` (8 Mo) présent mais **non utilisé** (préloader = emblème code) → l'utiliser ou le retirer pour alléger.
- Bio **Muzvn** = placeholder ; **Këzo / Nyx** = placeholders sans photo → remplacer par les vrais membres + photos.
- `logo.svg` = 823 Ko → optimiser.
- Au vrai déploiement en ligne → déclencher le **backup doc final sur Drive** (cf. note « backup Drive » plus bas).

**Note du 2026-06-14 — RECTIFS : carrousel (mécanisme seul) + marquee toujours statique (Claude Cowork)** *(corrige le point « carrousel » de la note « 4 modifs » ci-dessous)*

1. **Carrousel « La Famille » — PAS d'effet carte.** Annule l'effet cartes / tilt 3D / image-card du composant React. **Garder la section exactement comme elle est** (même layout : portrait + nom + rôle + bio + réseaux, mêmes effets), et ajouter **uniquement la navigation entre membres** (flèches préc./suiv. ou swipe), **un seul membre affiché à la fois**, dans la même mise en page. Transition simple (slide/fondu) + flèches (+ points indicateurs éventuels). Données = `collectif.membres` (Muzvn → Këzo → Nyx).
2. **Marquee toujours statique** → mettre le défilement de base en **CSS** (`@keyframes` translateX en boucle infinie, contenu **dupliqué** = boucle sans couture) pour que ça bouge **indépendamment de l'init GSAP** ; le skew-selon-vélocité = surcouche GSAP optionnelle ; désactivé en `prefers-reduced-motion` ; **vérifier dans le navigateur** que la bande défile réellement.

**Note du 2026-06-14 — 4 modifs (après 1ère implémentation menu + sections) (Claude Cowork)**

Brief envoyé par Godson. Trace :
1. **Bouton « Close » invisible** : panneau ouvert = blanc, texte « Close » reste blanc → invisible. Menu **ouvert → bouton/icône en noir** (visible), blanc à la fermeture (`openMenuButtonColor` + `changeMenuColorOnOpen`, adaptés charte).
2. **Marquee → défilement infini** : la bande rouge doit boucler en continu (effet v1 #6 : défile + skew vélocité), pas statique. `reduced-motion` → statique.
3. **Collectif → carrousel de membres** : défiler entre membres (Muzvn 1er). Style = carrousel fourni par Godson (slide active agrandie + tilt 3D + parallaxe souris + flèches + clic focus) — **React + Tailwind + shadcn → à PORTER en vanilla + GSAP** (pas d'intégration directe), cartes membre (photo + nom + rôle ; socials/bio sur l'active), thème CTN ; la carte active peut garder RGB split / balayage rouge. Ajouter dans `config.js` (`collectif.membres`) 2 placeholders à remplacer : **Këzo** (producteur/beatmaker), **Nyx** (direction visuelle/clips) ; photos manquantes → fallback emblème/silhouette.
4. **Logo header (haut gauche) trop petit → agrandir** (`.sm-logo-img` ~32px → ~48–56px, responsive gardé).

Toujours : vanilla (pas de React/Tailwind), propre, **testé navigateur**, `prefers-reduced-motion` OK, charte + effets validés intacts.

**Note du 2026-06-14 — 3 CORRECTIFS à jour : polices · menu · fondus (Claude Cowork)** *(consolide / met à jour la note « Menu + 2 ajustements » ci-dessous)*

Brief envoyé par Godson en session. Récap pour la trace :

1. **Polices du logo.** « CTN » → **garder Archivo Black** (actuelle, aucun changement). « Mafia » → **Alex Brush** (Google Fonts, gratuit ; MAJ token `--script`, remplace Monsieur La Doulaise). Devise tournante → **Noto Serif Display ExtraCondensed** (Google Fonts, gratuit). Ajout via Google Fonts (`@font-face` local de préférence), `font-display: swap`. **Aucun fichier à fournir, texte vivant + animations conservés.** `assets/fonts/` = polices perso de Godson, pas la charte ; le reste du site garde ses polices.
2. **Menu — finir le port vanilla (PAS de React).** Le bouton bascule Menu↔Close mais le **panneau reste vide** → port du StaggeredMenu inachevé. À corriger : **construire le DOM du panneau** (4 items : Home→`#hero`, About→`#origine`, Galerie→`#galerie`, Contact→`#reseaux` ; prelayers ; socials), **câbler la timeline d'ouverture** (`.sm-panel-itemLabel` de `yPercent:140,rotate:10` → visibles en stagger), panneau visible (z-index / opacity / pointer-events). Clic item → **`lenis.scrollTo`** + fermeture. a11y + `reduced-motion` (sans gros stagger) + cibles ≥ 44px.
3. **Fondus des fonds → statique par défaut.** Le fondu actuel « mélange » les couleurs (illisible) → **l'enlever, revenir au statique** (net, lisible). Remettre un fondu **uniquement** s'il est vraiment propre (transition douce sans mélange, texte toujours lisible/synchro) ; au moindre doute → statique.

Rappel transverse : Galerie = nouvelle section placeholder « Bientôt » (`#galerie`, bloc `galerie` éditable dans `config.js`). Toujours : proprement, **testé navigateur**, charte + effets validés intacts.

**Note du 2026-06-14 — Menu de navigation + 2 ajustements (brief envoyé à Claude Code par Godson) (Claude Cowork)**

*Trace du brief que Godson envoie directement en session (avec la source React du StaggeredMenu en pièce jointe).*

1. **Scroll** (conditionnel) : réduire la latence ressentie (Lenis plus réactif) **si** ça ne casse pas les scrubs/animations ; sinon garder l'actuel.
2. **Fondu des fonds** (conditionnel) : **remettre le cross-fade** entre couleurs de fond **sans** le bug d'inversion (fond ↔ texte toujours synchro et lisibles pendant toute la transition) ; si pas faisable proprement → garder le statique actuel (lisibilité prime).
3. **Menu (hero, one-page)** : logo CTN + bouton Menu → panneau animé. 4 entrées qui scrollent via **`lenis.scrollTo`** (pas d'ancre native) : Home→`#hero`, About→`#origine`, Galerie→`#galerie`, Contact→`#reseaux`. Animation = **StaggeredMenu (React Bits)** à **PORTER en vanilla + GSAP** (pas de React dans ce projet) : garder le CSS + le comportement (slide, prelayers décalés, stagger, morph Menu↔Close), recoder la logique. **Thème charte CTN** (rouge `#ec1c24` / marine `#2c43a8` / noir `#070707` / blanc ; logo `assets/img/logo.svg`). a11y + `prefers-reduced-motion` (ouverture sans gros stagger) + cibles ≥ 44px ; menu au-dessus de tout sans casser curseur custom/grain.
4. **Nouvelle section `#galerie`** placeholder « Bientôt / Coming soon » (cible du menu), placée dans le flux (ex. après Le Collectif), dans l'alternance noir/blanc, bloc `galerie` éditable dans `config.js`, à remplir plus tard.

Proprement, **testé navigateur**, charte + effets validés intacts, `NOTES.md` tenu à jour.

**Note du 2026-06-14 — 3 CORRECTIFS demandés par Godson (à régler proprement avant la suite)**

Bugs à corriger proprement (pas urgents mais **importants** — rendu nickel attendu). Tous **reproductibles dans le navigateur**, pas besoin de captures.

1. **Scroll qui lag (priorité Godson).** À la molette, **2-3 s de latence** avant que le scroll réagisse — pas fluide, on dirait un bug. *Attendu* : scroll fluide et réactif. *Pistes* : réglage **Lenis** (lerp trop bas ? Task 17), travail trop lourd par frame qui bloque le thread (grain / RGB split / multiples ScrollTriggers / `lagSmoothing`), et vérifier que `lenis.start()` est bien rappelé après le préloader. *Repro* : scroller la page, observer la latence.
2. **Couleurs fond/texte qui s'inversent → texte illisible.** Règle : fond blanc → texte noir, fond noir → texte blanc. Par moments **au scroll ça s'inverse** (clair sur clair / sombre sur sombre) → illisible. *Attendu* : texte toujours lisible, synchro parfaite avec le fond **même pendant la transition**. *Piste* : désynchro entre le fond qui morphe (`.bg-layer`, Task 20) et la couleur de texte par section (`[data-bg]`) ; revoir la logique `onToggle` pour que **fond et texte basculent ensemble**. *Repro* : scroller lentement entre deux sections et observer les bascules.
3. **Hero mal centré (surtout après scroll).** L'accroche « Le quartier a du talent. On le montre au monde. » est décalée à gauche ; et après **scroll jusqu'en bas puis retour en haut**, tout le hero est nettement décalé à gauche. *Attendu* : hero parfaitement centré au repos **et au retour** après un aller-retour de scroll. *Piste* : la parallaxe souris (Task 19) laisse un `x/y` résiduel sur `.hero-emblem` qui ne se réinitialise pas ; vérifier aussi le centrage CSS de `.hero-accroche` (margin auto / `text-align`). *Repro* : scroller en bas, revenir en haut, observer le décalage.

**Consignes** : corriger proprement (pas de rustine), **tester chaque fix dans le navigateur** (dont le cas scroll bas→haut pour le hero), garder **`prefers-reduced-motion`** OK. On **répare** sans retirer la charte ni les effets validés.

**Note du 2026-06-14 — RAPPEL fin de projet : backup Drive (Claude Cowork)**

⏳ À la **livraison** (site fini + déployé) : **Cowork pousse la doc finale sur Google Drive** (dossier « CTN Mafia ») — `CLAUDE.md`, `NOTES.md`, la spec, le **plan**, le README prototypes (+ éventuellement le code zippé). ⚠️ **Vider d'abord** le dossier Drive : 4 instantanés y sont déjà, et le connecteur sait seulement **créer** (ni écraser ni supprimer). → Claude Code : au déploiement final, **signale-le ici** pour que Godson redéclenche le push.

**Note du 2026-06-14 — Revue de spec par Cowork : 4 ajouts AVANT le plan (Claude Cowork)**

Spec `docs/superpowers/specs/2026-06-14-ctn-mafia-vitrine-design.md` revue et **validée par Godson**, avec **4 ajouts à intégrer dans la spec** avant de lancer `writing-plans` :

1. **Meta sociales / Open Graph** (prioritaire) — la page vivra surtout en partage Insta/TikTok/DM. Ajouter au `<head>` : `og:title`, `og:description`, **`og:image`** (emblème ou visuel CTN, 1200×630), `og:url`, `twitter:card` = `summary_large_image`, et `theme-color` `#070707`. Absent de la spec actuelle.
2. **Repli mobile de la section horizontale épinglée** (prioritaire) — définir explicitement : sur mobile/petits écrans, MUSIC → ART → TALENT passe en **pile verticale** (pas de pin horizontal, qui rame au touch) et le scrub du Hero est simplifié. Ne pas se contenter de « doit rester correct ».
3. **Technique du RGB split / distorsion** (Collectif) — préciser : **CSS léger** (filters/blend, pas de WebGL ajouté vu le stack GSAP-only) et **dégradation sur mobile** (perf), pas seulement en `reduced-motion`.
4. **Préloader** — prévoir un **timeout/skip** si `intro.mp4` tarde à charger, pour ne jamais bloquer l'accès au contenu (le fallback emblème SVG est déjà prévu).

Le reste de la spec est nickel (identité, stack, sections, effets, a11y/contrastes, perf, déploiement). Une fois ces 4 points intégrés → **go `writing-plans`**.

**Note du 2026-06-14 — FEU VERT structure + contenu (Claude Cowork)**

Godson est revenu. La **structure est arrêtée** et les **textes sont rédigés** (voir la section « Contenu des sections » plus haut, + le flux cible dans le journal du 2026-06-14). Tu peux donc **finaliser la structure et écrire la spec** (`docs/superpowers/specs/`), puis le plan d'implémentation. Sections à intégrer : **Origine**, **3 piliers déployés**, **Le Collectif**, **Rejoindre**, + **bandeau marquee** récurrent. Conserve la base v1 et les effets verrouillés dans `docs/prototypes/`. Les textes sont des **placeholders à faire valider/ajuster par Godson** (notamment rôle/bio Muzvn et noms des membres).

**Note du 2026-06-14 — skills de design pour ce projet (Claude Cowork)** *(remplace la note précédente sur `frontend-design`)*

Les skills de design sont maintenant installées en global. **Pour CE projet, utiliser uniquement** (détail dans le `CLAUDE.md`, section « Skills de design ») :
- **`design-taste-frontend`** en skill principale — pour ses **squelettes GSAP**, avec le dial **`MOTION_INTENSITY` au max** (site full-animation).
- **`emil-design-eng`** — pour le **craft des animations/interactions** (timing, easing, détails).

**Ignorer** `frontend-design`, `ui-ux-pro-max`, `impeccable` et les autres skills design sur ce projet, pour éviter les consignes contradictoires.

Ces skills servent **la qualité d'exécution uniquement** :
- **Ne PAS rouvrir ni écraser** ce qui est validé : identité (rouge `#ec1c24` + marine `#2c43a8` + noir/blanc), **Archivo Black**, emblème (approche A), liste d'effets verrouillée dans `docs/prototypes/README.md`. Si une skill bannit des polices ou pousse ses palettes → **ignorer ces choix**, ils sont déjà tranchés ici.
- **Les utiliser pour le soin** : rythme/espacements, **composition des nouvelles sections**, hiérarchie visuelle, polish des micro-interactions et des états (hover/focus), timing/easing.
- Conflit skill ↔ charte CTN → **la charte gagne**. Au moindre doute, demande à Godson.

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
