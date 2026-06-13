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

## Messages pour Claude Code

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
