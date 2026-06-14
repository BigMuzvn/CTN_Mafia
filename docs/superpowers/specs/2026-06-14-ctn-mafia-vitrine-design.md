# Spec — Site vitrine one-page CTN Mafia

> **Statut** : validé par Godson le 2026-06-14 (déroulé, alternance des fonds, Galerie en réserve, textes placeholders conservés). **Revue Cowork intégrée** (4 ajouts : Open Graph, repli mobile horizontale, RGB split CSS, préloader timeout).
> **Sources liées** : `CLAUDE.md` (charte) · `NOTES.md` (journal + **copie canonique des textes**, section « Contenu des sections ») · `docs/prototypes/README.md` + `docs/prototypes/motion-system-v2.html` (**effets de mouvement verrouillés**).

---

## 1. Objectif
Site **one-page**, **vitrine / univers** de la **CTN Mafia** (collectif de Muzvn : musique, art, talent). Le but : **poser l'ambiance et l'identité**, pas vendre/streamer. **Animation-first** (référence Ciao Kombucha) : le site est piloté par le mouvement. **Mobile-first**, léger, accessible.

## 2. Identité — VERROUILLÉE (ne pas rouvrir)
- **Palette** : rouge `#ec1c24`, bleu marine `#2c43a8`, noir `#070707`, blanc franc `#ffffff` (≈ `#f7f6f3` toléré si besoin de chaleur — **pas** le crème `#F4F1EA` qui fait « défaut IA »).
- **Typo** : **Archivo Black** (display « CTN », titres) · **Monsieur La Doulaise** (script « Mafia ») · **Poppins** (corps/UI) · **BBH Sans Hegarty** (accent/labels au besoin).
- **Emblème** : **approche A — recréé en code** (SVG géométrique animé : vortex rouge concentrique, orbites bleu marine, cœur pulsant, anneau de devise tournant). Le `logo.svg` détaillé sert de **preloader + secours + favicon** ; `intro.mp4` = animation de chargement.
- **Devise** : « FOR MUSIC, FOR ART, FOR TALENT, WHO DIES IN OUR NEIGHBORHOOD · SINCE 2024 · REBIRTH IN MARCH 2026 · TO REACH THE WORLD ».

## 3. Stack technique
- **HTML / CSS / JS statique**, chemins **relatifs**. Pas de framework.
- **Libs via CDN** : GSAP 3.12 + ScrollTrigger + **Lenis** (smooth scroll). Rien d'autre — **pas de WebGL** ajouté.
- **Skills de craft** (build) : `design-taste-frontend` (principale, squelettes GSAP, `MOTION_INTENSITY` max) + `emil-design-eng` (timing/easing). `frontend-design` **ignorée** sur ce projet. **Charte CTN > skills** en cas de conflit.

## 4. Architecture des fichiers
```
index.html
assets/
  css/style.css
  js/app.js          ← logique : injecte le contenu depuis config, câble les animations
  js/config.js       ← SOURCE ÉDITABLE : tous les textes + liens (cf. §5)
  img/logo.svg  img/muzvn.jpeg  img/og-cover.png (1200×630, cf. §11)
  video/intro.mp4    ← à compresser (~1–1,5 Mo)
  fonts/…            ← Archivo Black, Poppins (R/M/SB/B), BBH, Monsieur La Doulaise
docs/…               ← spec, prototypes, journal
```
- **Icônes sociales** : un **sprite SVG inline** (`<symbol id="ic-instagram">…`), recolorable via `currentColor` (pour l'alternance noir/blanc). Pas de fichiers d'icônes externes.

## 5. Modèle de contenu — `assets/js/config.js`
Objet unique éditable par Godson, lu par `app.js`. Structure cible :
```js
window.CTN = {
  brand: { motto: "...", since: "2024", rebirth: "MARCH 2026" },
  hero:  { accroche: "Le quartier a du talent. On le montre au monde." },
  manifeste: { titre: "Le code CTN", lignes: [ "..." ], punch: "FOR MUSIC. FOR ART. FOR TALENT." },
  origine:   { intro: "...", etapes: [ {an:"2024", t:"La naissance", d:"..."}, ... ], punch: "..." },
  piliers:   [ {cle:"MUSIC", sur:"le cœur", d:"..."}, {cle:"ART", ...}, {cle:"TALENT", ...} ],
  collectif: { intro:"...", membres:[ {nom:"Muzvn", role:"...", bio:"...", photo:"assets/img/muzvn.jpeg"}, ... ] },
  rejoindre: { titre:"...", corps:"...", cta:{label:"Montre-nous ce que tu as", url:"mailto:myofficielbooking@gmail.com"}, sous:"Pas de CV. Juste du talent." },
  marquee:  "FOR MUSIC ★ FOR ART ★ FOR TALENT ★ CTN MAFIA ★ SINCE 2024 ★ TO REACH THE WORLD ★",
  socials:  { ctn:[ {label,url,icon} … ], muzvn:[ … ] },   // repris de l'ancien links.js
  contactEmail: "myofficielbooking@gmail.com"
};
```
Textes : reprendre **mot pour mot** la section « Contenu des sections » de `NOTES.md` (canonique). `[…]` = à compléter par Godson (rôle/bio Muzvn, membres).

## 6. Déroulé des sections (flux validé)
Alternance des fonds + effet(s) clé(s). Global partout : Lenis, **curseur custom**, **grain de film**, **fond qui morphe** entre sections (transition de couleur, pas de cut).

| # | Section | Fond | Effets |
|---|---------|------|--------|
| 0 | Intro / preloader | noir | emblème de chargement → **rideau** révèle le hero · **timeout/skip** (cf. §7) |
| 1 | **Hero** | noir | emblème code (A) + logo CTN/Mafia + accroche + anneau devise · *pin+scrub* (emblème grossit/tourne/s'estompe, « CTN » s'écarte) · **parallaxe souris** |
| 2 | **Manifeste — « Le code CTN »** | blanc | reveal **ligne par ligne** · **titre géant contour** à contre-sens · accents rouge/marine · punch |
| — | Marquee | rouge | défile + **skew vélocité** |
| 3 | **Origine — 2024→2026→monde** | noir | **timeline 3 temps** (vraie séquence ⇒ numérotation/années justifiées) · reveals · recoloration emblème |
| 4 | **Piliers — intro + horizontale** | multi | « Trois mots. Une famille. » → **section horizontale épinglée** MUSIC → ART → TALENT (**desktop ≥ 768px ; repli vertical mobile, cf. §8**) |
| 5 | **3 piliers déployés** | blanc | chaque pilier détaillé (cœur/identité/mission) · reveals en cascade |
| 6 | **Le Collectif — « La famille »** | noir | portrait **RGB split + distorsion** au scroll (**CSS léger, cf. §8/§10**) · **balayage rouge** à l'entrée · bio Muzvn + membres + réseaux perso · parallaxe |
| 7 | **Rejoindre** | blanc | **CTA magnétique** « Montre-nous ce que tu as » → mail / DM `@ctn.mafia` · sous-CTA |
| 8 | **Réseaux / Contact** | noir | grille **icônes SVG inline** (set CTN) magnétiques, entrée en cascade · email booking |
| 9 | **Footer** | noir | emblème + devise complète + réseaux + © 2026 — *From the neighborhood to the world.* |

## 7. Système de mouvement — VERROUILLÉ
Référence d'implémentation = `docs/prototypes/motion-system-v2.html`. Tous les effets listés dans `docs/prototypes/README.md` sont à reproduire/affiner (base v1 + cran v2). **Doser pour 60 fps** et un ressenti non fatigant ; **un moment orchestré > effets éparpillés**. Intégration GSAP↔Lenis via le ticker (cf. prototype).

**Préloader robuste (ajout Cowork #4)** : le contenu ne doit **jamais** être bloqué par le chargement.
- **Timeout** : si `intro.mp4` n'est pas prêt rapidement (cible ~2,5 s max), basculer immédiatement sur l'**animation emblème SVG** (fallback déjà prévu) puis révéler le hero.
- **Skip** : l'utilisateur peut passer l'intro (clic / touch / scroll / `Échap`).
- En `reduced-motion` : pas d'intro animée du tout, hero affiché directement.

## 8. Responsive & replis mobiles — PRIORITAIRE (ajout Cowork #2 & #3)
Breakpoints indicatifs : **mobile ≤ 640px**, **tablette 641–1024px**, **desktop > 1024px**. Détection tactile via `(hover:none)`/`(pointer:coarse)`.
- **Section horizontale épinglée (Piliers)** : pin horizontal **uniquement desktop (≥ 768px, pointeur fin)**. Sur mobile/tablette tactile → **pile verticale** classique (chaque pilier l'un sous l'autre, reveals simples). Pas de scroll horizontal forcé (rame au touch).
- **Hero pin+scrub** : **simplifié sur mobile** (pas de pin lourd ; emblème + wordmark en reveal/parallaxe légère). La hauteur 100vh tient compte des barres mobiles (`svh`).
- **RGB split / distorsion du portrait** : **CSS léger uniquement** (`filter`, `mix-blend-mode`, 2 calques teintés décalés pilotés par la vélocité — comme le prototype), **pas de WebGL**. **Dégradé/désactivé sur mobile** pour la perf (au-delà du seul `reduced-motion`).
- **Curseur custom** : désactivé sur tactile/pointeur grossier (curseur natif).
- **Grain** : statique (ou retiré) sur mobile bas de gamme si coût GPU.

## 9. Accessibilité (obligatoire)
- **`prefers-reduced-motion: reduce`** : pas de Lenis, pas de scrub/pin animé, pas de curseur custom (curseur natif restauré), pas de grain animé, pas de RGB split/distorsion, pas de marquee animé (texte statique), pas d'intro animée. Tout le contenu visible et lisible immédiatement.
- **Contrastes AA** : rouge `#ec1c24` réservé aux **gros titres / éléments larges** (sur blanc ≈ 3,9:1 — OK gros texte uniquement) ; corps de texte en noir/blanc ; marine `#2c43a8` OK sur blanc (≈ 8:1), **jamais en petit texte sur noir** (décoratif seulement).
- **Cibles tactiles ≥ 44px**, **focus clavier visibles**, `alt` sur le portrait, structure **sémantique** (`header/main/section/footer`, titres hiérarchisés), `lang="fr"`.

## 10. Performance
- **Compresser `intro.mp4`** (actuellement 2000×2000, ~13 Mbps, 7,9 Mo → cible ~1–1,5 Mo). `ffmpeg` à installer (absent de l'environnement). Vidéo en lazy-load + `preload="none/metadata"`, jamais bloquante (cf. §7).
- **RGB split / effets lourds** : CSS léger, `will-change` parcimonieux, **dégradation mobile** (cf. §8).
- Polices : envisager conversion **woff2** (sous-ensemble) ; sinon `font-display: swap`.
- Nettoyage ScrollTrigger, images dimensionnées. Cible : site léger, fluide mobile, 60 fps.

## 11. Meta & partage social (Open Graph) — PRIORITAIRE (ajout Cowork #1)
La page vivra surtout en partage (Insta / TikTok / DM). Dans le `<head>` :
- `og:title`, `og:description`, **`og:image`** = `assets/img/og-cover.png` (**1200×630**, emblème ou visuel CTN sur fond noir), `og:url`, `og:type=website`.
- `twitter:card=summary_large_image` (+ `twitter:title/description/image`).
- `theme-color` = `#070707`. `<title>` + `<meta name="description">` soignés (voix CTN).
- **À fournir/produire** : `og-cover.png` (peut être généré depuis l'emblème SVG ou un export Canva).

## 12. Déploiement
- **GitHub Pages** en fin de projet : créer le dépôt distant, push, activer Pages. Chemins relatifs déjà garantis. `og:url` à mettre à jour avec l'URL Pages finale.

## 13. Vérification (TDD léger — site statique animé)
- **Smoke manuel** : la page se charge, l'intro se termine (ou timeout/skip) et révèle le hero ; chaque section s'affiche ; aucune erreur console.
- **Préloader** : couper le réseau / ralentir → vérifier le **timeout** (~2,5 s) et le **skip** (clic/scroll/touch/Échap) ; le contenu reste accessible.
- **Responsive** : mobile (≤ 640), tablette, desktop ; **vérifier le repli vertical** des piliers sur tactile et le hero simplifié ; RGB split dégradé sur mobile.
- **Test `reduced-motion`** : tout statique et lisible, curseur natif, pas d'intro animée.
- **Open Graph** : valider les balises (preview Facebook/Twitter ou validateur) ; `og:image` 1200×630 OK.
- **a11y/perf** : passe Lighthouse (a11y + perf), contrastes, navigation clavier, cibles ≥ 44px.
- **Intégrité du contenu** : tous les champs de `config.js` se rendent (pas de `undefined`/section vide).

## 14. Hors périmètre / réserve
- **Galerie** (visuels/clips) : **en réserve** (pas encore d'assets). Hooks de structure prévus mais section non posée en v1.
- Sons/À venir, chiffres animés, events, newsletter : plus tard.
- Anciennes sections « New » / « Top promo » : reportées (pas de sorties à montrer).

## 15. À compléter par Godson (placeholders)
- **Rôle + bio** de Muzvn (artiste / rappeur / producteur ?), d'où il vient, ce qu'il porte.
- **Noms + rôles** des autres membres du collectif.
- Validation finale des textes (voix CTN) repris de `NOTES.md`.
- **`og-cover.png`** (1200×630) et assets éventuels : pochettes, photos collectif, logos partenaires.
