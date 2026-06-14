# Projet : Site vitrine de la CTN Mafia

## Objectif
Site web **one-page** servant de **vitrine / univers** pour la **CTN Mafia** — la marque/collectif naissant de Godson aka Muzvn (musique, art, talents). Le but premier est de poser l'ambiance et l'identité, pas (encore) de vendre ou de streamer. Ambition forte côté **animation** : référence visée = le site **Ciao Kombucha** (primé aux Awwwards : hero immersif, UI vivante, mouvement partout). Le site doit être **piloté par le mouvement** (entrées au scroll, parallaxe, survols, emblème vivant), pas une page statique.

## Identité visuelle
- **Palette** : rouge (`#ec1c24` env.), bleu marine (`#2c43a8` env.), noir et blanc.
- **Logo** : « CTN » en gros, gras (Archivo Black), + « Mafia » en script rouge, au-dessus d'un **emblème spirale-globe** (vortex rouge concentrique + lignes orbitales bleu marine) ceinturé de la **devise** : « FOR MUSIC, FOR ART, FOR TALENT, WHO DIES IN OUR NEIGHBORHOOD · SINCE 2024 · REBIRTH IN MARCH 2026 · TO REACH THE WORLD ».
- **Alternance noir/blanc** : les sections basculent fond noir ↔ fond blanc au fil du scroll, pour rythmer la page.
- **Hero** : emblème **recréé en code** (SVG animé : rotation, pulsation, réaction au scroll et à la souris, recoloration selon la section). Le **MP4 animé Canva** sert d'**intro / preloader** au chargement, et de secours.
- ⚠️ Ce projet n'a **rien à voir** avec le thème de la page link-in-bio (pas de rouge+japonais マフィア ici). Identité 100 % CTN Mafia ci-dessus.

## Stack technique
- HTML / CSS / JS **statique** (pas de framework lourd type React).
- **GSAP + ScrollTrigger** (timelines, animations au scroll) + **Lenis** (smooth scroll). Ce sont des libs **légères**, justifiées par l'ambition d'animation — c'est la seule entorse au « pas de librairie ».
- Chargées via CDN (cdnjs / jsdelivr / unpkg).

## Skills de design (Claude Code)
Plusieurs skills de design sont installées en global. **Pour CE projet, n'utiliser que :**
- **`design-taste-frontend`** (skill principale) — craft frontend + anti-« slop », et surtout ses **squelettes GSAP**. Pousser ses dials : **`MOTION_INTENSITY` au max** (site full-animation), `DESIGN_VARIANCE` élevé, `VISUAL_DENSITY` selon la section.
- **`emil-design-eng`** (Emil Kowalski) — **craft des animations/interactions** : timing, easing, les détails qui font la différence.

**Ignorer les autres skills de design** (`frontend-design`, `ui-ux-pro-max`, `impeccable`, etc.) sur ce projet — pour éviter les consignes contradictoires.

Ces skills servent **uniquement la qualité d'exécution**. En cas de conflit avec la charte CTN (palette, Archivo Black, emblème, liste d'effets verrouillée dans `docs/prototypes/`), **la charte CTN prime**. Au moindre doute → demander à Godson.

## Structure cible (vitrine épurée au départ, on enrichit ensuite)
1. **Hero** — emblème animé + logo + devise + indice de scroll.
2. **Manifeste / Univers** — qui est la CTN Mafia, l'esprit, en quelques lignes (storytelling).
3. **Muzvn** — le visage du projet : courte présentation + visuel.
4. **Réseaux / Contact** — liens sociaux (réutiliser ceux de la page link-in-bio `All_my_links`) + email.

Les sections **New** et **Top promo** de l'ancienne maquette sont reportées à **plus tard** (quand il y aura des sorties à montrer) — pas de sections vides sur une vitrine naissante.

## Règles de travail
- Workflow **Superpowers** : `brainstorming` avant tout code, plan validé par Godson, TDD quand pertinent. Limiter à **2-3 propositions de design** maximum (préférence de Godson).
- **Mobile-first**, performance et accessibilité : contrastes AA, cibles tactiles ≥ 44px, et **`prefers-reduced-motion`** respecté sur **toutes** les animations.
- On **repart au propre** (refonte) : l'ancien `index.html`/`style.css` contenait des bugs (attribut `class` cassé, balise `</a>` parasite, classe `btnon` vs `.btnn`, chemins absolus `/images/...`). Utiliser des **chemins relatifs**.
- **Assets** : récupérer le **logo en SVG vectoriel** auprès de Godson (pour une recréation propre du hero) + les **MP4 animés**. Polices déjà présentes (Archivo Black, Poppins, BBH Sans Hegarty, Monsieur La Doulaise) — **nettoyer les doublons** (`font/` vs `images/font/`) et supprimer `Desktop.ini`.
- **Git** : initialiser un dépôt (le projet n'en a pas), comme pour le link-in-bio, et déployer sur GitHub Pages à la fin.
- Liens et textes personnels faciles à modifier (bloc isolé ou fichier de config).

## Journal — IMPORTANT
Tiens à jour `NOTES.md` à la racine : après chaque étape significative (décision de design, fin de tâche, problème), ajoute une entrée datée et concise. Un autre assistant (Claude Cowork) suit ce projet via ce fichier et laisse des consignes dans la section « Messages pour Claude Code » — **lis-la au début de chaque session.**
