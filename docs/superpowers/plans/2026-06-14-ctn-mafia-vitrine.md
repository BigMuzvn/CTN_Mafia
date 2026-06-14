# CTN Mafia — Site vitrine — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construire le site vitrine one-page, animation-first, de la CTN Mafia (HTML/CSS/JS statique + GSAP/ScrollTrigger/Lenis), conforme à la spec `docs/superpowers/specs/2026-06-14-ctn-mafia-vitrine-design.md`.

**Architecture:** Une page (`index.html`) dont **tout le contenu vient de `assets/js/config.js`** (textes + liens éditables) injecté par `assets/js/app.js`. Le style vit dans `assets/css/style.css` (tokens CSS + sections). Le mouvement est ajouté par-dessus une page déjà complète et lisible (progressive enhancement) : si JS/anim échouent ou si `prefers-reduced-motion`, le contenu reste accessible. Le **code de mouvement de référence** est `docs/prototypes/motion-system-v2.html` (déjà commité, à adapter, pas à réinventer).

**Tech Stack:** HTML5, CSS3 (variables custom), JS ES vanilla. CDN : GSAP 3.12 + ScrollTrigger + Lenis 1.1.x. Aucun framework, aucun WebGL. Polices locales (`assets/fonts`). Déploiement GitHub Pages.

**Conventions de vérification (site statique animé) :** pas de framework de test. Chaque tâche se vérifie en lançant un serveur local et en observant le résultat.
- Serveur local : `npx --yes serve "b:/Projet perso/CTN mafia" -l 8000` (ou `python -m http.server 8000`). Ouvrir `http://localhost:8000`.
- « Console propre » = aucune erreur rouge dans la console DevTools (F12).
- Tester `prefers-reduced-motion` : DevTools → Rendering → « Emulate CSS media feature prefers-reduced-motion: reduce ».
- Commits fréquents, un par tâche (messages en français, terminés par la ligne `Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>`).

---

## Phase 0 — Fondations

### Task 1: Squelette `index.html` (head, meta/OG, polices, CDN, landmarks vides)

**Files:**
- Create: `index.html`

- [ ] **Step 1: Écrire `index.html`**

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>CTN Mafia — For music, for art, for talent</title>
  <meta name="description" content="CTN Mafia : un collectif né dans le quartier. Musique, art, talent. From the neighborhood to the world.">
  <meta name="theme-color" content="#070707">

  <!-- Open Graph (cf. Task 31 pour og-cover.png) -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="CTN Mafia — For music, for art, for talent">
  <meta property="og:description" content="Un collectif né dans le quartier. Musique, art, talent. From the neighborhood to the world.">
  <meta property="og:image" content="assets/img/og-cover.png">
  <meta property="og:url" content="https://example.github.io/ctn-mafia/">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="CTN Mafia">
  <meta name="twitter:description" content="Un collectif né dans le quartier. Musique, art, talent.">
  <meta name="twitter:image" content="assets/img/og-cover.png">

  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
  <!-- couches globales -->
  <div class="bg-layer" aria-hidden="true"></div>
  <div class="grain" aria-hidden="true"></div>
  <div class="cursor" aria-hidden="true"></div>
  <div class="cursor-dot" aria-hidden="true"></div>
  <div class="preloader" id="preloader" aria-hidden="true"></div>
  <div class="wipe" id="wipe" aria-hidden="true"></div>
  <div class="sweep" id="sweep" aria-hidden="true"></div>

  <main id="app">
    <header id="hero" class="section"></header>
    <section id="manifeste" class="section"></section>
    <div class="marquee" data-marquee></div>
    <section id="origine" class="section"></section>
    <section id="piliers" class="section"></section>
    <section id="piliers-detail" class="section"></section>
    <section id="collectif" class="section"></section>
    <section id="rejoindre" class="section"></section>
    <section id="reseaux" class="section"></section>
  </main>
  <footer id="footer"></footer>

  <!-- sprite d'icônes injecté par app.js (Task 16) -->
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" id="icon-sprite"></svg>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
  <script src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js" defer></script>
  <script src="assets/js/config.js" defer></script>
  <script src="assets/js/app.js" defer></script>
</body>
</html>
```

- [ ] **Step 2: Vérifier le chargement**

Lancer le serveur local, ouvrir `http://localhost:8000`. Attendu : page blanche/noire sans contenu (normal), **console propre** (les 404 sur `favicon.svg`/`og-cover.png`/`config.js`/`app.js`/`style.css` sont attendus tant que ces fichiers n'existent pas — ils disparaîtront aux tâches suivantes).

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: squelette index.html (head, meta/OG, landmarks, CDN)"
```

---

### Task 2: `config.js` — tout le contenu éditable

**Files:**
- Create: `assets/js/config.js`

Contenu : reprendre **mot pour mot** la section « Contenu des sections » de `NOTES.md`, et les liens de l'ancien `links.js` (commit `8847010`, profils `ctn` et `godson`).

- [ ] **Step 1: Écrire `assets/js/config.js`**

```js
/* ============================================================
   CONFIG CTN MAFIA — ÉDITE ICI tous les textes et les liens.
   Les [...] sont à compléter par Godson (bio, membres).
   ============================================================ */
window.CTN = {
  brand: {
    motto: "FOR MUSIC, FOR ART, FOR TALENT, WHO DIES IN OUR NEIGHBORHOOD · SINCE 2024 · REBIRTH IN MARCH 2026 · TO REACH THE WORLD",
    since: "2024", rebirth: "MARCH 2026"
  },
  hero: { accroche: "Le quartier a du talent. On le montre au monde." },
  manifeste: {
    titre: "Le code CTN",
    lignes: [
      "On n'est pas un label. On est une famille.",
      "Née dans le quartier — là où trop de talents brillent une seconde, puis s'éteignent dans l'ombre.",
      "CTN Mafia, c'est le serment : ne laisser personne mourir inconnu.",
      "Pour la musique. Pour l'art. Pour le talent.",
      "On prend ce que le monde n'a pas vu venir — et on le fait exploser."
    ],
    punch: "FOR MUSIC. FOR ART. FOR TALENT."
  },
  origine: {
    intro: "Tout commence dans le quartier.",
    etapes: [
      { an: "2024", t: "La naissance", d: "Une bande, une certitude : le talent d'ici mérite mieux que l'ombre. CTN Mafia est née." },
      { an: "Mars 2026", t: "La renaissance", d: "Plus soudés, plus affamés, plus carrés. On repart propre, version sérieuse : nouvelle identité, nouvelle ambition. Rebirth." },
      { an: "Demain", t: "Le monde", d: "Du bloc à la planète. Ce qu'on bâtit ici, le monde entier va l'entendre." }
    ],
    punch: "Since 2024. To reach the world."
  },
  piliers: [
    { cle: "MUSIC",  sur: "le cœur",     d: "Des sons bruts, sans filtre, qui sentent le vrai. On produit, on sort, on fait vibrer. La musique, c'est notre langue maternelle." },
    { cle: "ART",    sur: "l'identité",  d: "Visuels, clips, pochettes, direction artistique : tout ce qui porte le nom CTN se reconnaît au premier regard. L'image fait partie du son." },
    { cle: "TALENT", sur: "la mission",  d: "Trouver, révéler, élever. Le quartier déborde de talents que personne n'attend. Nous, on les attend." }
  ],
  collectif: {
    titre: "La famille",
    intro: "Derrière CTN Mafia, des têtes, pas des logos.",
    membres: [
      { nom: "Muzvn", role: "Fondateur & visage du collectif", bio: "[Artiste / rappeur / producteur — à préciser]. L'étincelle de CTN. [Bio courte : qui tu es, d'où tu viens, ce que tu portes.]", photo: "assets/img/muzvn.jpeg" },
      { nom: "[Membre 2]", role: "[rôle]", bio: "[une ligne].", photo: "" },
      { nom: "[Membre 3]", role: "[rôle]", bio: "[une ligne].", photo: "" }
    ]
  },
  rejoindre: {
    titre: "Tu as quelque chose à dire ?",
    corps: "Tu rappes, tu produis, tu filmes, tu dessines, tu chantes, tu crées ? Le quartier est plein de talents que personne n'attend. Nous, si. CTN Mafia ouvre ses portes à ceux qui ont la rage et le don.",
    cta: { label: "Montre-nous ce que tu as", url: "mailto:myofficielbooking@gmail.com" },
    sous: "Pas de CV. Juste du talent."
  },
  marquee: "FOR MUSIC ★ FOR ART ★ FOR TALENT ★ CTN MAFIA ★ SINCE 2024 ★ TO REACH THE WORLD ★ ",
  contactEmail: "myofficielbooking@gmail.com",
  socials: {
    ctn: [
      { label: "Instagram", url: "https://www.instagram.com/ctn.mafia", icon: "instagram" },
      { label: "TikTok",    url: "https://www.tiktok.com/@m.y2boug",     icon: "tiktok" },
      { label: "YouTube",   url: "https://youtube.com/@my2boug",         icon: "youtube" },
      { label: "Facebook",  url: "https://www.facebook.com/share/18wzjNc52n/", icon: "facebook" },
      { label: "Email",     url: "mailto:myofficielbooking@gmail.com",   icon: "mail" }
    ],
    muzvn: [
      { label: "Instagram", url: "https://www.instagram.com/iam_muzvn",  icon: "instagram" },
      { label: "YouTube",   url: "https://youtube.com/@my2boug",         icon: "youtube" },
      { label: "TikTok",    url: "https://www.tiktok.com/@muzvn_off",    icon: "tiktok" },
      { label: "X",         url: "https://x.com/iammuzvn",               icon: "x" },
      { label: "Snapchat",  url: "https://snapchat.com/t/3DsfG0nL",      icon: "snapchat" },
      { label: "WhatsApp",  url: "https://wa.me/2290155377463",          icon: "whatsapp" },
      { label: "Facebook",  url: "https://www.facebook.com/share/1b3NYxn1qv/", icon: "facebook" }
    ]
  }
};
```

- [ ] **Step 2: Vérifier**

Recharger la page, taper `window.CTN.brand.motto` dans la console. Attendu : la devise s'affiche. Console propre (hors 404 restants).

- [ ] **Step 3: Commit**

```bash
git add assets/js/config.js
git commit -m "feat: config.js (textes + liens editables)"
```

---

### Task 3: `style.css` — tokens, reset, base typographique

**Files:**
- Create: `assets/css/style.css`

- [ ] **Step 1: Écrire la base de `assets/css/style.css`**

```css
/* ---- Fonts ---- */
@font-face{font-family:"Archivo Black";src:url("../fonts/Archivo_Black/ArchivoBlack-Regular.ttf") format("truetype");font-weight:900;font-display:swap}
@font-face{font-family:"Monsieur";src:url("../fonts/Monsieur_La_Doulaise/MonsieurLaDoulaise-Regular.ttf") format("truetype");font-display:swap}
@font-face{font-family:"Poppins";src:url("../fonts/Poppins/Poppins-Regular.ttf") format("truetype");font-weight:400;font-display:swap}
@font-face{font-family:"Poppins";src:url("../fonts/Poppins/Poppins-Medium.ttf") format("truetype");font-weight:500;font-display:swap}
@font-face{font-family:"Poppins";src:url("../fonts/Poppins/Poppins-SemiBold.ttf") format("truetype");font-weight:600;font-display:swap}
@font-face{font-family:"Poppins";src:url("../fonts/Poppins/Poppins-Bold.ttf") format("truetype");font-weight:700;font-display:swap}

/* ---- Tokens ---- */
:root{
  --red:#ec1c24; --navy:#2c43a8; --ink:#070707; --paper:#ffffff;
  --display:"Archivo Black","Arial Black",system-ui,sans-serif;
  --script:"Monsieur","Brush Script MT",cursive;
  --body:"Poppins",system-ui,sans-serif;
  --pad:clamp(1.5rem,7vw,7rem);
  --maxw:1200px;
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:var(--body);background:var(--ink);color:var(--paper);overflow-x:hidden;line-height:1.5}
img,svg,video{display:block;max-width:100%}
a{color:inherit;text-decoration:none}

/* couches globales (animées plus tard) */
.bg-layer{position:fixed;inset:0;z-index:-2;background:var(--ink)}
.grain,.cursor,.cursor-dot,.preloader,.wipe,.sweep{display:none} /* activées par JS (Phase 2) */

/* sections de base : alternance noir/blanc via data-attr posé par app.js (Task 5) */
.section{position:relative;padding:clamp(4rem,12vh,9rem) var(--pad)}
.section[data-bg="paper"]{color:var(--ink)}
.section[data-bg="ink"]{color:var(--paper)}
.wrap{max-width:var(--maxw);margin-inline:auto}

/* type scale utilitaire */
.kicker{font-weight:700;font-size:.72rem;letter-spacing:.24em;text-transform:uppercase;color:var(--red);margin-bottom:1.25rem}
.h-display{font-family:var(--display);line-height:1.02;letter-spacing:-.01em}
.punch{font-family:var(--display);color:var(--red);letter-spacing:.02em}

/* focus visible (a11y) */
:focus-visible{outline:3px solid var(--red);outline-offset:3px}
```

- [ ] **Step 2: Vérifier**

Recharger. Attendu : fond noir, plus de 404 sur `style.css`, polices chargées (vérifier dans DevTools → Network que les `.ttf` répondent 200). Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/css/style.css
git commit -m "feat: style.css base (tokens, fonts, reset, type scale)"
```

---

### Task 4: `app.js` — bootstrap + rendu data-driven (sans animation)

**Files:**
- Create: `assets/js/app.js`

L'objet de cette tâche : injecter **tout le contenu** depuis `CTN` dans le DOM, poser le fond alterné par section, et garantir une page statique complète et lisible. Les fonctions de rendu par section sont remplies aux tâches 6–15 ; ici on pose le routeur.

- [ ] **Step 1: Écrire le bootstrap de `assets/js/app.js`**

```js
(() => {
  "use strict";
  const C = window.CTN;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s = "") => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // alternance des fonds (noir/blanc) — l'ordre suit le flux de la spec §6
  const BG = { hero:"ink", manifeste:"paper", origine:"ink", piliers:"ink", "piliers-detail":"paper", collectif:"ink", rejoindre:"paper", reseaux:"ink" };
  Object.entries(BG).forEach(([id, bg]) => { const n = document.getElementById(id); if (n) n.dataset.bg = bg; });

  // rendu de chaque section (fonctions définies aux tâches suivantes)
  const R = window.CTNrender = {};
  document.addEventListener("DOMContentLoaded", () => {
    [ "Hero","Manifeste","Marquee","Origine","Piliers","PiliersDetail","Collectif","Rejoindre","Reseaux","Footer" ]
      .forEach(name => { try { R["render"+name] && R["render"+name]({ C, $, el, esc }); } catch (e) { console.error("render", name, e); } });
    window.CTNinitMotion && window.CTNinitMotion({ C, $ }); // Phase 2
  });
})();
```

- [ ] **Step 2: Vérifier**

Recharger. Attendu : aucune erreur console (les sections restent vides car les `renderX` n'existent pas encore — c'est normal, le `&&` court-circuite). `main` contient bien les `data-bg` (inspecter le DOM).

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js
git commit -m "feat: app.js bootstrap (rendu data-driven + alternance des fonds)"
```

---

## Phase 1 — Sections statiques (contenu lisible, sans mouvement)

> Chaque tâche ajoute une fonction `CTNrender.renderXxx` dans `assets/js/app.js` (avant la dernière `})();`) **et** ses styles dans `style.css`. Toutes restent lisibles sans JS d'animation.

### Task 5: Emblème SVG réutilisable (approche A)

**Files:**
- Modify: `assets/js/app.js` (ajouter `buildEmblem()`)
- Modify: `assets/css/style.css`

- [ ] **Step 1: Ajouter la fabrique d'emblème dans `app.js`** (dans l'IIFE, après `esc`)

```js
window.CTNemblem = (size = 300) => `
<svg class="emblem" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="Emblème CTN Mafia">
  <defs><path id="mottoPath" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" fill="none"/></defs>
  <g class="emblem-motto"><text font-size="7" letter-spacing="1.1" fill="#9fb0ff" font-weight="600">
    <textPath href="#mottoPath">${esc(window.CTN.brand.motto)} · </textPath></text></g>
  <g class="emblem-orbits">
    <ellipse cx="100" cy="100" rx="72" ry="28" fill="none" stroke="var(--navy)" stroke-width="1.6"/>
    <ellipse cx="100" cy="100" rx="72" ry="28" fill="none" stroke="var(--navy)" stroke-width="1.6" transform="rotate(60 100 100)"/>
    <ellipse cx="100" cy="100" rx="72" ry="28" fill="none" stroke="#3a55c8" stroke-width="1.6" transform="rotate(120 100 100)"/>
  </g>
  <g class="emblem-vortex">
    <circle cx="100" cy="100" r="58" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-dasharray="150 60"/>
    <circle cx="100" cy="100" r="46" fill="none" stroke="var(--red)" stroke-width="2.2" stroke-dasharray="120 50"/>
    <circle cx="100" cy="100" r="34" fill="none" stroke="#ff3b42" stroke-width="2.4" stroke-dasharray="90 40"/>
  </g>
  <circle class="emblem-core" cx="100" cy="100" r="13" fill="var(--red)"/>
</svg>`;
```
> Le `esc` est dans la portée de l'IIFE ; exposer `CTNemblem` comme ci-dessus (assigné dans l'IIFE) permet aux fonctions de rendu d'y accéder.

- [ ] **Step 2: Ajouter les styles + animation de base dans `style.css`**

```css
.emblem{overflow:visible}
.emblem-orbits{transform-origin:100px 100px;animation:spin 34s linear infinite}
.emblem-vortex{transform-origin:100px 100px;animation:spin 24s linear infinite reverse}
.emblem-motto{transform-origin:100px 100px;animation:spin 60s linear infinite}
.emblem-core{transform-origin:100px 100px;animation:pulse 2.6s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{50%{transform:scale(1.18);opacity:.72}}
@media (prefers-reduced-motion: reduce){
  .emblem-orbits,.emblem-vortex,.emblem-motto,.emblem-core{animation:none}
}
```

- [ ] **Step 3: Vérifier (temporaire)**

Dans la console : `document.body.insertAdjacentHTML('beforeend', CTNemblem(200))`. Attendu : l'emblème apparaît et tourne ; en `reduced-motion` il est figé. Retirer ensuite l'élément test (`document.querySelector('body > .emblem').remove()`).

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: embleme SVG anime reutilisable (approche A)"
```

---

### Task 6: Section Hero (statique)

**Files:**
- Modify: `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: Ajouter `renderHero` dans `app.js`** (`window.CTNrender.renderHero = ...`)

```js
window.CTNrender.renderHero = ({ C, $ }) => {
  $("#hero").innerHTML = `
    <div class="hero-inner">
      <div class="hero-emblem">${window.CTNemblem(320)}</div>
      <div class="hero-word">
        <span class="hero-ctn">${[..."CTN"].map(c=>`<span>${c}</span>`).join("")}</span>
        <span class="hero-mafia">Mafia</span>
      </div>
      <p class="hero-accroche">${C.hero.accroche}</p>
    </div>
    <div class="hero-scroll" aria-hidden="true">↓ SCROLL</div>`;
};
```

- [ ] **Step 2: Styles Hero dans `style.css`**

```css
#hero{min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden}
.hero-emblem{margin-bottom:-1rem}
.hero-ctn{display:flex;justify-content:center;gap:.02em;font-family:var(--display);font-size:clamp(3rem,15vw,9rem);line-height:.85}
.hero-mafia{display:block;font-family:var(--script);color:var(--red);font-size:clamp(1.8rem,7vw,3.6rem);margin-top:-.35em}
.hero-accroche{margin-top:1.25rem;max-width:24ch;font-size:clamp(1rem,2.4vw,1.25rem);opacity:.85}
.hero-scroll{position:absolute;bottom:1.6rem;left:0;right:0;font-size:.62rem;letter-spacing:.25em;opacity:.55}
```

- [ ] **Step 3: Vérifier**

Recharger. Attendu : hero plein écran, emblème animé centré, « CTN » (Archivo Black) + « Mafia » (script rouge) + accroche + indice de scroll. Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: section hero (statique)"
```

---

### Task 7: Section Manifeste (statique)

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: `renderManifeste` dans `app.js`**

```js
window.CTNrender.renderManifeste = ({ C, $ }) => {
  $("#manifeste").innerHTML = `
    <div class="wrap">
      <p class="kicker">${C.manifeste.titre}</p>
      <div class="manif-lines h-display">
        ${C.manifeste.lignes.map(l => `<p class="manif-line"><span>${l}</span></p>`).join("")}
      </div>
      <p class="punch manif-punch">${C.manifeste.punch}</p>
    </div>`;
};
```

- [ ] **Step 2: Styles**

```css
.manif-lines{font-size:clamp(1.4rem,4.5vw,3rem);font-weight:900}
.manif-line{overflow:hidden}
.manif-line span{display:block}
.manif-punch{margin-top:1.5rem;font-size:clamp(1.2rem,3.5vw,2rem)}
```

- [ ] **Step 3: Vérifier** — Recharger ; section Manifeste sur fond blanc (texte noir), lignes + punchline rouge. Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: section manifeste (statique)"
```

---

### Task 8: Marquee (statique, contenu dupliqué pour boucle)

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: `renderMarquee` dans `app.js`** (cible tous les `[data-marquee]`)

```js
window.CTNrender.renderMarquee = ({ C }) => {
  document.querySelectorAll("[data-marquee]").forEach(node => {
    node.innerHTML = `<div class="marquee-row"><span>${C.marquee.repeat(4)}</span></div>`;
  });
};
```

- [ ] **Step 2: Styles**

```css
.marquee{background:var(--red);color:#fff;overflow:hidden;white-space:nowrap;padding:0}
.marquee-row{display:inline-block;will-change:transform}
.marquee-row span{display:inline-block;padding:1rem 0;font-family:var(--display);font-size:clamp(1.4rem,4vw,2.6rem)}
```

- [ ] **Step 3: Vérifier** — bandeau rouge avec la devise répétée (statique pour l'instant). Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: marquee (statique)"
```

---

### Task 9: Section Origine (timeline 3 temps)

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: `renderOrigine` dans `app.js`**

```js
window.CTNrender.renderOrigine = ({ C, $ }) => {
  $("#origine").innerHTML = `
    <div class="wrap">
      <p class="kicker">Origine</p>
      <p class="origine-intro h-display">${C.origine.intro}</p>
      <ol class="timeline">
        ${C.origine.etapes.map((e, i) => `
          <li class="tl-step">
            <span class="tl-an">${e.an}</span>
            <h3 class="tl-t">${e.t}</h3>
            <p class="tl-d">${e.d}</p>
          </li>`).join("")}
      </ol>
      <p class="punch">${C.origine.punch}</p>
    </div>`;
};
```

- [ ] **Step 2: Styles**

```css
.origine-intro{font-size:clamp(1.3rem,4vw,2.2rem);margin-bottom:2.5rem}
.timeline{list-style:none;display:grid;gap:2rem;margin-bottom:2rem}
@media(min-width:768px){.timeline{grid-template-columns:repeat(3,1fr)}}
.tl-step{border-top:2px solid var(--red);padding-top:1rem}
.tl-an{font-family:var(--display);color:var(--red);font-size:clamp(1.4rem,4vw,2rem)}
.tl-t{font-family:var(--display);font-size:1.2rem;margin:.4rem 0}
.tl-d{opacity:.8}
```

- [ ] **Step 3: Vérifier** — 3 étapes (2024 / Mars 2026 / Demain) en colonnes (desktop) ou empilées (mobile), punchline. Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: section origine (timeline)"
```

---

### Task 10: Piliers — intro + 3 panneaux (layout vertical par défaut)

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

> Layout **vertical** d'abord (= repli mobile de la spec §8). Le pin horizontal desktop sera ajouté en Phase 2 (Task 25) par-dessus, sans casser ce fallback.

- [ ] **Step 1: `renderPiliers` (intro + track) dans `app.js`**

```js
window.CTNrender.renderPiliers = ({ C, $ }) => {
  $("#piliers").innerHTML = `
    <div class="wrap piliers-intro">
      <p class="kicker">Les 3 piliers</p>
      <h2 class="h-display piliers-title">Trois mots. Une seule famille.</h2>
    </div>
    <div class="piliers-track" id="piliers-track">
      ${C.piliers.map((p, i) => `
        <article class="pilier-panel pilier-${i+1}">
          <span class="pilier-num">0${i+1}</span>
          <h3 class="pilier-cle h-display">${p.cle}</h3>
          <p class="pilier-sur">${p.sur}</p>
        </article>`).join("")}
    </div>`;
};
```

- [ ] **Step 2: Styles (vertical par défaut)**

```css
.piliers-title{font-size:clamp(1.6rem,5vw,3.4rem);margin-bottom:2rem}
.piliers-track{display:flex;flex-direction:column}
.pilier-panel{min-height:60vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;text-align:center}
.pilier-1{background:var(--ink);color:#fff}.pilier-1 .pilier-cle{color:var(--red)}
.pilier-2{background:var(--paper);color:var(--ink)}
.pilier-3{background:var(--navy);color:#fff}
.pilier-num{font-family:var(--display);opacity:.4;letter-spacing:.2em}
.pilier-cle{font-size:clamp(3rem,16vw,9rem);line-height:.9}
.pilier-sur{text-transform:uppercase;letter-spacing:.2em;opacity:.8}
#piliers{padding-bottom:0}
```

- [ ] **Step 3: Vérifier** — intro « Trois mots… » puis 3 panneaux empilés (MUSIC rouge/noir, ART blanc, TALENT marine). Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: section piliers (intro + panneaux verticaux)"
```

---

### Task 11: Piliers déployés (détail des 3 piliers)

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: `renderPiliersDetail` dans `app.js`**

```js
window.CTNrender.renderPiliersDetail = ({ C, $ }) => {
  $("#piliers-detail").innerHTML = `
    <div class="wrap">
      ${C.piliers.map((p, i) => `
        <div class="pd-row">
          <h3 class="pd-cle h-display"><span class="pd-num">0${i+1}</span> ${p.cle} <em class="pd-sur">— ${p.sur}</em></h3>
          <p class="pd-d">${p.d}</p>
        </div>`).join("")}
    </div>`;
};
```

- [ ] **Step 2: Styles**

```css
.pd-row{padding:2rem 0;border-bottom:1px solid color-mix(in srgb, currentColor 18%, transparent)}
.pd-cle{font-size:clamp(1.6rem,5vw,3rem)}
.pd-num{color:var(--red)}
.pd-sur{font-family:var(--body);font-style:normal;font-weight:600;opacity:.6;font-size:.5em}
.pd-d{margin-top:.75rem;max-width:60ch;opacity:.85}
```

- [ ] **Step 3: Vérifier** — 3 lignes détaillées (cœur / identité / mission) sur fond blanc. Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: section piliers deployes (detail)"
```

---

### Task 12: Section Collectif (portrait + bio + membres)

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: `renderCollectif` dans `app.js`**

```js
window.CTNrender.renderCollectif = ({ C, $ }) => {
  const [lead, ...rest] = C.collectif.membres;
  $("#collectif").innerHTML = `
    <div class="wrap">
      <p class="kicker">${C.collectif.titre}</p>
      <p class="col-intro h-display">${C.collectif.intro}</p>
      <div class="col-lead">
        <figure class="col-portrait" id="col-portrait">
          ${lead.photo ? `<img src="${lead.photo}" alt="Portrait de ${lead.nom}" loading="lazy" width="800" height="1000">` : ""}
        </figure>
        <div class="col-bio">
          <h3 class="col-nom h-display">${lead.nom}</h3>
          <p class="col-role">${lead.role}</p>
          <p class="col-text">${lead.bio}</p>
          <ul class="soc-list" data-socials="muzvn"></ul>
        </div>
      </div>
      <ul class="col-members">
        ${rest.map(m => `<li><strong>${m.nom}</strong> — ${m.role} · ${m.bio}</li>`).join("")}
      </ul>
    </div>`;
};
```
> `data-socials="muzvn"` est rempli par `renderReseaux`/le helper d'icônes (Task 14/16).

- [ ] **Step 2: Styles**

```css
.col-intro{font-size:clamp(1.3rem,4vw,2.2rem);margin-bottom:2.5rem}
.col-lead{display:grid;gap:2rem;align-items:center}
@media(min-width:768px){.col-lead{grid-template-columns:minmax(0,42%) 1fr}}
.col-portrait{position:relative;border-radius:14px;overflow:hidden;aspect-ratio:4/5;background:#0c1326}
.col-portrait img{width:100%;height:100%;object-fit:cover}
.col-nom{font-size:clamp(2rem,7vw,3.5rem)}
.col-role{color:var(--red);font-weight:600;margin:.25rem 0 1rem}
.col-text{opacity:.85;max-width:46ch}
.col-members{list-style:none;margin-top:2rem;display:grid;gap:.5rem;opacity:.8}
```

- [ ] **Step 3: Vérifier** — portrait `muzvn.jpeg` à gauche, bio Muzvn + membres à droite (empilé sur mobile). Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: section collectif (portrait + bio + membres)"
```

---

### Task 13: Section Rejoindre (CTA)

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: `renderRejoindre` dans `app.js`**

```js
window.CTNrender.renderRejoindre = ({ C, $ }) => {
  $("#rejoindre").innerHTML = `
    <div class="wrap rejoindre-inner">
      <p class="kicker">Rejoindre</p>
      <h2 class="h-display rej-title">${C.rejoindre.titre}</h2>
      <p class="rej-corps">${C.rejoindre.corps}</p>
      <a class="btn-magnet" href="${C.rejoindre.cta.url}">${C.rejoindre.cta.label}</a>
      <p class="rej-sous">${C.rejoindre.sous}</p>
    </div>`;
};
```

- [ ] **Step 2: Styles** (bouton ≥ 44px, focus visible déjà global)

```css
.rejoindre-inner{text-align:center}
.rej-title{font-size:clamp(1.8rem,6vw,4rem);margin-bottom:1rem}
.rej-corps{max-width:55ch;margin:0 auto 2rem;opacity:.85}
.btn-magnet{display:inline-block;min-height:44px;padding:1rem 2rem;background:var(--red);color:#fff;font-weight:700;border-radius:12px;will-change:transform}
.rej-sous{margin-top:1rem;font-style:italic;opacity:.7}
```

- [ ] **Step 3: Vérifier** — CTA cliquable ouvrant le mail, sous-texte. Cible ≥ 44px (inspecter). Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: section rejoindre (CTA)"
```

---

### Task 14: Section Réseaux + Footer + helper d'icônes sociales

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: Helper `fillSocials` + `renderReseaux` + `renderFooter` dans `app.js`**

```js
window.CTNfillSocials = () => {
  const ico = (name) => `<svg class="ic" width="24" height="24" aria-hidden="true"><use href="#ic-${name}"></use></svg>`;
  document.querySelectorAll("[data-socials]").forEach(list => {
    const set = window.CTN.socials[list.dataset.socials] || [];
    list.innerHTML = set.map(s => `<li><a class="soc-link" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${ico(s.icon)}<span>${s.label}</span></a></li>`).join("");
  });
};
window.CTNrender.renderReseaux = ({ C, $ }) => {
  $("#reseaux").innerHTML = `
    <div class="wrap reseaux-inner">
      <p class="kicker">Rejoindre la mafia</p>
      <h2 class="h-display">Reste connecté.</h2>
      <ul class="soc-grid" data-socials="ctn"></ul>
      <a class="reseaux-mail" href="mailto:${C.contactEmail}">${C.contactEmail}</a>
    </div>`;
};
window.CTNrender.renderFooter = ({ C, $ }) => {
  $("#footer").innerHTML = `
    <div class="wrap footer-inner">
      ${window.CTNemblem(110)}
      <p class="footer-motto">${C.brand.motto}</p>
      <ul class="soc-grid" data-socials="ctn"></ul>
      <p class="footer-copy">© 2026 CTN Mafia — From the neighborhood to the world.</p>
    </div>`;
  window.CTNfillSocials(); // remplit tous les [data-socials] une fois le sprite injecté (Task 16)
};
```

- [ ] **Step 2: Styles**

```css
.reseaux-inner{text-align:center}
.soc-grid{list-style:none;display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;margin:2rem 0}
.soc-link{display:flex;flex-direction:column;align-items:center;gap:.4rem;min-width:64px;min-height:64px;justify-content:center;padding:.5rem;border-radius:14px;background:color-mix(in srgb, currentColor 8%, transparent);font-size:.7rem;will-change:transform}
.ic{width:26px;height:26px;fill:currentColor}
.reseaux-mail{display:inline-block;font-weight:700;border-bottom:3px solid var(--red);padding-bottom:3px}
#footer{background:var(--ink);color:#fff;padding:clamp(3rem,8vh,6rem) var(--pad);text-align:center}
.footer-inner{display:flex;flex-direction:column;align-items:center;gap:1rem}
.footer-motto{max-width:50ch;font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;opacity:.6}
.soc-list{list-style:none;display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1rem}
.soc-list .soc-link{flex-direction:row;min-width:44px;min-height:44px}
.footer-copy{font-size:.7rem;opacity:.5}
```

- [ ] **Step 3: Vérifier** — section Réseaux + footer présents ; les icônes seront vides tant que le sprite n'existe pas (Task 16) — les **libellés** doivent s'afficher, et les liens être corrects (survol → URL). Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: sections reseaux + footer + helper icones sociales"
```

---

### Task 15: Sprite d'icônes sociales (SVG inline)

**Files:** Modify `assets/js/app.js`

- [ ] **Step 1: Injecter le sprite dans `#icon-sprite` (au début du DOMContentLoaded, avant les renders)**

Ajouter dans `app.js` une constante `ICONS` (symboles `viewBox="0 0 24 24"`, `fill="currentColor"`) pour : `instagram, tiktok, youtube, facebook, x, snapchat, whatsapp, mail`. Utiliser des chemins d'icônes de marque simples (style « simple-icons »). Exemple minimal à compléter avec les 8 :

```js
const ICONS = {
  instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.7.8.9 1.4.17.4.36 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2a3.9 3.9 0 0 1-.9 1.4c-.4.4-.8.7-1.4.9-.4.17-1 .36-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.22-.6.48-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.07-.9.04-1.4.2-1.7.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.12.3-.28.8-.32 1.7C3.46 8.5 3.46 8.9 3.46 12s0 3.5.07 4.7c.04.9.2 1.4.32 1.7.17.43.37.74.69 1.06.32.32.63.52 1.06.69.3.12.8.28 1.7.32 1.2.07 1.6.07 4.7.07s3.5 0 4.7-.07c.9-.04 1.4-.2 1.7-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.12-.3.28-.8.32-1.7.07-1.2.07-1.6.07-4.7s0-3.5-.07-4.7c-.04-.9-.2-1.4-.32-1.7a2.9 2.9 0 0 0-.69-1.06 2.9 2.9 0 0 0-1.06-.69c-.3-.12-.8-.28-1.7-.32-1.2-.07-1.6-.07-4.7-.07Zm0 3.06A4.94 4.94 0 1 1 12 17.06 4.94 4.94 0 0 1 12 7.06Zm0 1.8A3.14 3.14 0 1 0 12 15.2 3.14 3.14 0 0 0 12 8.86Zm5.14-3.2a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"/>',
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.5L4 7v11h16V7l-8 5.5ZM5.2 6l6.8 4.7L18.8 6H5.2Z"/>',
  // tiktok, youtube, facebook, x, snapchat, whatsapp : compléter avec des paths simple-icons (24x24, currentColor)
};
const sprite = Object.entries(ICONS).map(([k,p]) =>
  `<symbol id="ic-${k}" viewBox="0 0 24 24" fill="currentColor">${p}</symbol>`).join("");
document.getElementById("icon-sprite").innerHTML = sprite;
```
> **Action concrète** : compléter les 6 paths manquants à partir de https://simpleicons.org (copier le `<path d="...">` de chaque marque). Ne pas laisser de symbole vide.

- [ ] **Step 2: Vérifier** — les icônes apparaissent dans Réseaux, Footer et la bio Muzvn ; recolorées selon le fond (blanc sur noir, noir sur blanc). Aucune icône manquante. Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js
git commit -m "feat: sprite d'icones sociales SVG inline"
```

---

### Task 16: Favicon + jalon « site statique complet »

**Files:** Create `assets/img/favicon.svg`

- [ ] **Step 1: Créer `assets/img/favicon.svg`** (emblème simplifié)

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <rect width="200" height="200" fill="#070707"/>
  <circle cx="100" cy="100" r="58" fill="none" stroke="#ec1c24" stroke-width="8" stroke-dasharray="150 60"/>
  <circle cx="100" cy="100" r="34" fill="none" stroke="#ff3b42" stroke-width="8" stroke-dasharray="90 40"/>
  <circle cx="100" cy="100" r="13" fill="#ec1c24"/>
  <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="#2c43a8" stroke-width="5"/>
</svg>
```

- [ ] **Step 2: Vérifier (jalon)** — Recharger : page **complète et lisible de bout en bout** sans aucune animation JS (toutes sections remplies, favicon dans l'onglet, console propre). Tester avec JS désactivé : le contenu HTML statique injecté n'apparaît pas (rendu data-driven) — **noter** que le contenu dépend de JS ; c'est acceptable (anim-first), mais la page reste lisible dès que JS basique tourne, sans GSAP. Désactiver GSAP (couper le réseau CDN) → la page doit rester lisible (les `CTNinitMotion` échouent proprement, cf. Task 17).

- [ ] **Step 3: Commit**

```bash
git add assets/img/favicon.svg
git commit -m "feat: favicon + jalon site statique complet"
```

---

## Phase 2 — Système de mouvement

> Référence de code : `docs/prototypes/motion-system-v2.html` (déjà commité). Adapter ses blocs ; **ne pas** réinventer. Tout passe par une seule fonction `window.CTNinitMotion` ajoutée dans un nouveau fichier ou à la fin de `app.js`. **Garde-fou obligatoire en tête.**

### Task 17: Socle mouvement — Lenis + ScrollTrigger + garde-fou reduced-motion

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: Activer les couches globales + définir `CTNinitMotion` (socle)**

Dans `style.css`, retirer `display:none` des couches et les styler (curseur, grain, wipe, sweep, preloader) — reprendre les styles correspondants de `docs/prototypes/motion-system-v2.html` (`.grain`, `.cur`/`.curdot` → `.cursor`/`.cursor-dot`, `.wipe`, `.sweep`, `#intro` → `.preloader`). Les laisser **masqués sur tactile** :

```css
@media (hover:none),(pointer:coarse){ .cursor,.cursor-dot{display:none!important} body{cursor:auto} }
```

Dans `app.js` :

```js
window.CTNinitMotion = ({ C, $ }) => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const desktop = matchMedia("(min-width:768px)").matches;
  if (reduce || !window.gsap) return; // page statique déjà lisible
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({ lerp: .09 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.CTNmotion = { lenis, fine, desktop }; // partagé avec les tâches suivantes
};
```

- [ ] **Step 2: Vérifier** — scroll fluide (inertie Lenis) ; en `reduced-motion`, scroll natif et zéro init. Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: socle mouvement (Lenis + ScrollTrigger + garde-fou reduced-motion)"
```

---

### Task 18: Préloader + rideau (avec timeout/skip)

**Files:** Modify `assets/js/app.js`

> Spec §7 : ne jamais bloquer. Timeout ~2,5 s, skip clic/scroll/touch/Échap, fallback emblème SVG si `intro.mp4` lent.

- [ ] **Step 1: Remplir `.preloader` + logique dans `CTNinitMotion`** (après le socle Lenis)

```js
const pre = $("#preloader"), wipe = $("#wipe");
pre.innerHTML = `<div class="pre-emblem">${window.CTNemblem(120)}</div>`;
lenis.stop();
let done = false;
const reveal = () => {
  if (done) return; done = true;
  gsap.timeline()
    .to(pre, { opacity: 0, duration: .4, onComplete: () => pre.style.display = "none" })
    .fromTo(wipe, { scaleY: 1, transformOrigin: "top" }, { scaleY: 0, duration: .8, ease: "power4.inOut" }, "-=.1")
    .from(".hero-emblem", { scale: .6, opacity: 0, duration: .9, ease: "power3.out" }, "-=.5")
    .from(".hero-ctn span", { yPercent: 120, opacity: 0, stagger: .08, duration: .6, ease: "power3.out" }, "-=.6")
    .from(".hero-mafia,.hero-accroche", { opacity: 0, y: 16, stagger: .1 }, "-=.3")
    .add(() => lenis.start());
};
const timer = setTimeout(reveal, 2500);            // timeout anti-blocage
["click","wheel","touchstart","keydown"].forEach(e => addEventListener(e, () => { clearTimeout(timer); reveal(); }, { once: true, passive: true }));
```

- [ ] **Step 2: Vérifier** — au chargement : emblème de chargement → rideau → hero animé. Tester skip (cliquer pendant l'intro) et timeout (ralentir le réseau : DevTools → Network → throttling) → l'intro ne bloque jamais > ~2,5 s. Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js
git commit -m "feat: preloader + rideau (timeout/skip anti-blocage)"
```

---

### Task 19: Hero pin+scrub + parallaxe souris (desktop) / simplifié (mobile)

**Files:** Modify `assets/js/app.js`

- [ ] **Step 1: Ajouter au `CTNinitMotion`**

```js
if (desktop) {
  gsap.timeline({ scrollTrigger: { trigger: "#hero", start: "top top", end: "+=100%", pin: true, scrub: true } })
    .to(".hero-emblem", { scale: 1.5, rotate: 90, opacity: .15, ease: "none" }, 0)
    .to(".hero-ctn", { letterSpacing: ".4em", ease: "none" }, 0)
    .to(".hero-word", { yPercent: -30, ease: "none" }, 0)
    .to(".hero-scroll", { opacity: 0, ease: "none" }, 0);
  if (fine) $("#hero").addEventListener("mousemove", e => {
    gsap.to(".hero-emblem", { x: (e.clientX/innerWidth-.5)*30, y: (e.clientY/innerHeight-.5)*30, duration: .6 });
  });
} else {
  gsap.from(".hero-emblem", { scale: .9, opacity: .4, scrollTrigger: { trigger: "#hero", start: "top top", scrub: true } });
}
```

- [ ] **Step 2: Vérifier** — desktop : le hero « tient » puis se transforme au scroll, emblème suit la souris. Réduire la fenêtre < 768px (recharger) : pas de pin lourd. Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js
git commit -m "feat: hero pin+scrub + parallaxe souris (repli mobile simplifie)"
```

---

### Task 20: Fond qui morphe noir↔blanc entre sections

**Files:** Modify `assets/js/app.js`

- [ ] **Step 1: Ajouter au `CTNinitMotion`**

```js
const bg = document.querySelector(".bg-layer");
const COL = { ink: "#070707", paper: "#ffffff" };
document.querySelectorAll(".section[data-bg]").forEach((sec, i, all) => {
  ScrollTrigger.create({
    trigger: sec, start: "top 55%", end: "bottom 45%",
    onToggle: self => {
      const target = self.isActive ? COL[sec.dataset.bg]
        : COL[(all[i-1]?.dataset.bg) || "ink"];
      gsap.to(bg, { backgroundColor: target, duration: .8, ease: "power2.out" });
    }
  });
});
```

- [ ] **Step 2: Vérifier** — en scrollant, le fond global glisse en douceur entre noir et blanc, synchronisé avec les sections (pas de cut sec). Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js
git commit -m "feat: fond qui morphe entre sections"
```

---

### Task 21: Reveals de texte (manifeste + intros)

**Files:** Modify `assets/js/app.js`

- [ ] **Step 1: Ajouter au `CTNinitMotion`**

```js
gsap.utils.toArray(".manif-line span").forEach(s =>
  gsap.fromTo(s, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: s, start: "top 88%" } }));
gsap.utils.toArray(".origine-intro,.col-intro,.piliers-title,.tl-step,.pd-row").forEach(n =>
  gsap.from(n, { y: 30, opacity: 0, duration: .8, ease: "power3.out",
    scrollTrigger: { trigger: n, start: "top 85%" } }));
```
> Important : initialiser ces éléments en `opacity` pleine via CSS pour qu'ils restent visibles si JS off (déjà le cas) ; GSAP `from` gère le reset.

- [ ] **Step 2: Vérifier** — les lignes du manifeste montent une à une ; les intros/étapes apparaissent à l'entrée. En `reduced-motion`, tout est visible d'emblée. Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js
git commit -m "feat: reveals de texte au scroll"
```

---

### Task 22: Marquee animé + skew vélocité

**Files:** Modify `assets/js/app.js`

- [ ] **Step 1: Ajouter au `CTNinitMotion`** (adapter le bloc marquee du prototype)

```js
document.querySelectorAll(".marquee-row").forEach(row => {
  let x = 0;
  gsap.ticker.add(() => {
    const v = ScrollTrigger.getVelocity() || 0;
    x -= 1.2 + Math.abs(v)/220;
    if (x < -row.scrollWidth/2) x = 0;
    const sk = gsap.utils.clamp(-14, 14, v/-200);
    row.style.transform = `translateX(${x}px) skewX(${sk}deg)`;
  });
});
```

- [ ] **Step 2: Vérifier** — le bandeau défile en continu et se penche selon la vitesse de scroll. Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js
git commit -m "feat: marquee anime + skew velocite"
```

---

### Task 23: Titre géant cinétique (contre-sens)

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: Injecter un titre contour dans le manifeste (`renderManifeste`) + style**

Ajouter à la fin du HTML de `renderManifeste` (avant la fermeture `</div>`):
```js
// dans renderManifeste, après la punchline :
`<div class="kinetic" aria-hidden="true"><div class="kinetic-huge">CTN MAFIA — FOR MUSIC FOR ART FOR TALENT — </div></div>`
```
CSS :
```css
.kinetic{overflow:hidden;margin-top:3rem}
.kinetic-huge{white-space:nowrap;font-family:var(--display);font-size:clamp(3rem,14vw,12rem);color:transparent;-webkit-text-stroke:2px currentColor}
```

- [ ] **Step 2: Animer dans `CTNinitMotion`**

```js
gsap.to(".kinetic-huge", { xPercent: -30, ease: "none",
  scrollTrigger: { trigger: "#manifeste", start: "top bottom", end: "bottom top", scrub: true } });
```

- [ ] **Step 3: Vérifier** — grand titre en contour qui glisse horizontalement au scroll. Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: titre geant cinetique a contre-sens"
```

---

### Task 24: Piliers — pin horizontal (desktop) avec fallback vertical intact

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

- [ ] **Step 1: CSS desktop pour la piste horizontale**

```css
@media(min-width:768px) and (hover:hover){
  #piliers.is-horizontal{overflow:hidden}
  #piliers.is-horizontal .piliers-track{flex-direction:row;width:300vw;height:100vh}
  #piliers.is-horizontal .pilier-panel{width:100vw;height:100vh;min-height:0}
}
```

- [ ] **Step 2: Activer le pin dans `CTNinitMotion`** (uniquement desktop)

```js
if (desktop) {
  const sec = document.getElementById("piliers");
  sec.classList.add("is-horizontal");
  const track = document.getElementById("piliers-track");
  gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: "none",
    scrollTrigger: { trigger: sec, start: "top top",
      end: () => "+=" + (track.scrollWidth - innerWidth), pin: true, scrub: true,
      invalidateOnRefresh: true } });
}
```

- [ ] **Step 3: Vérifier** — desktop : MUSIC→ART→TALENT défilent latéralement pendant que la section est épinglée. < 768px (recharger) : empilés verticalement, **aucun** scroll horizontal. `reduced-motion` : vertical. Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: piliers pin horizontal desktop (fallback vertical mobile)"
```

---

### Task 25: Collectif — portrait RGB split + distorsion (CSS) + balayage rouge

**Files:** Modify `assets/js/app.js`, `assets/css/style.css`

> Spec §8/§10 : CSS léger (mix-blend + filter + calques décalés), **dégradé/désactivé sur mobile**.

- [ ] **Step 1: Calques RGB dans `renderCollectif`** — modifier `#col-portrait` pour inclure deux calques teintés au-dessus de l'image :

```js
// dans renderCollectif, à l'intérieur de .col-portrait, après l'<img> :
`<span class="rgb rgb-r" aria-hidden="true"></span><span class="rgb rgb-b" aria-hidden="true"></span>`
```
CSS :
```css
.col-portrait .rgb{position:absolute;inset:0;background-size:cover;background-position:center;mix-blend-mode:screen;opacity:0;pointer-events:none}
@media(min-width:768px){ .col-portrait .rgb{opacity:.5} } /* effet desktop uniquement */
.col-portrait .rgb-r{filter:url(#none);background:linear-gradient(transparent,transparent)} /* placeholder, défini en JS */
```
> En JS on copie l'image de fond dans les calques et on les teinte ; sur mobile (`opacity:0`) l'effet est neutralisé (perf).

- [ ] **Step 2: Piloter le décalage + le balayage dans `CTNinitMotion`** (desktop only)

```js
if (desktop) {
  const wrap = document.getElementById("col-portrait");
  const img = wrap?.querySelector("img");
  if (img) {
    wrap.querySelectorAll(".rgb").forEach(l => { l.style.background = `url("${img.currentSrc||img.src}") center/cover`; });
    const r = wrap.querySelector(".rgb-r"), b = wrap.querySelector(".rgb-b");
    r.style.mixBlendMode = b.style.mixBlendMode = "screen";
    gsap.ticker.add(() => {
      const v = gsap.utils.clamp(-60, 60, (ScrollTrigger.getVelocity()||0)/40);
      r.style.transform = `translate(${v*.5}px,${v*.3}px)`; r.style.filter = "sepia(1) saturate(6) hue-rotate(-20deg)";
      b.style.transform = `translate(${-v*.5}px,${-v*.3}px)`; b.style.filter = "sepia(1) saturate(6) hue-rotate(180deg)";
      img.style.transform = `skewY(${v*.05}deg) scale(${1+Math.abs(v)*.0012})`;
    });
  }
  // balayage rouge à l'entrée
  const sweep = document.getElementById("sweep");
  ScrollTrigger.create({ trigger: "#collectif", start: "top 80%", onEnter: () => {
    gsap.fromTo(sweep, { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: .4, ease: "power2.in",
      onComplete: () => gsap.to(sweep, { scaleX: 0, transformOrigin: "right", duration: .5, ease: "power2.out" }) });
  }});
  // parallaxe portrait
  gsap.fromTo("#col-portrait", { yPercent: 10 }, { yPercent: -10, ease: "none",
    scrollTrigger: { trigger: "#collectif", start: "top bottom", end: "bottom top", scrub: true } });
}
```

- [ ] **Step 3: Vérifier** — desktop : en scrollant vite, le portrait se dédouble rouge/bleu et se déforme légèrement ; un balayage rouge traverse à l'entrée. Mobile (< 768px) : portrait net, pas de RGB split. `reduced-motion` : neutre. Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/js/app.js assets/css/style.css
git commit -m "feat: collectif RGB split (CSS, desktop) + balayage rouge + parallaxe"
```

---

### Task 26: Curseur custom + grain + boutons magnétiques

**Files:** Modify `assets/js/app.js`

- [ ] **Step 1: Activer le grain + curseur + magnétisme dans `CTNinitMotion`** (curseur/magnétisme `fine` only)

```js
document.querySelector(".grain").style.display = "block"; // styles déjà en CSS (Task 17)
if (fine) {
  const cur = document.querySelector(".cursor"), dot = document.querySelector(".cursor-dot");
  cur.style.display = dot.style.display = "block"; document.body.style.cursor = "none";
  let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
  addEventListener("mousemove", e => { mx=e.clientX; my=e.clientY; dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`; });
  const loop = () => { cx+=(mx-cx)*.18; cy+=(my-cy)*.18; cur.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); }; loop();
  document.querySelectorAll("a,.soc-link,.btn-magnet").forEach(b => {
    b.addEventListener("mouseenter", () => cur.classList.add("big"));
    b.addEventListener("mouseleave", () => cur.classList.remove("big"));
    b.addEventListener("mousemove", e => { const r=b.getBoundingClientRect();
      gsap.to(b, { x:(e.clientX-r.left-r.width/2)*.4, y:(e.clientY-r.top-r.height/2)*.4, duration:.3 }); });
    b.addEventListener("mouseleave", () => gsap.to(b, { x:0, y:0, duration:.4, ease:"elastic.out(1,.4)" }));
  });
}
// entrées en cascade des icônes
gsap.utils.toArray(".soc-grid").forEach(g => gsap.from(g.children, { y:24, opacity:0, stagger:.07, duration:.5, ease:"power3.out",
  scrollTrigger:{ trigger:g, start:"top 88%" } }));
```

- [ ] **Step 2: Vérifier** — grain visible partout ; curseur custom suit avec inertie et grossit sur les liens (desktop) ; icônes/CTA suivent le curseur ; icônes entrent en cascade. Tactile : curseur natif, pas de magnétisme. Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/js/app.js
git commit -m "feat: curseur custom + grain + boutons magnetiques"
```

---

## Phase 3 — Responsive, accessibilité, perf, meta, déploiement

### Task 27: Passe responsive complète

**Files:** Modify `assets/css/style.css`

- [ ] **Step 1: Vérifier/ajuster les breakpoints** sur 3 largeurs (375, 768, 1280). Ajouter les correctifs nécessaires (paddings, tailles de titres, le footer/grilles). Points de contrôle obligatoires (spec §8) :
  - Piliers : vertical < 768px, horizontal pin ≥ 768px.
  - Hero : pas de pin lourd < 768px ; `100svh` respecté.
  - Collectif : RGB split absent < 768px.
  - Curseur custom absent sur tactile.

- [ ] **Step 2: Vérifier** — passer DevTools en mode mobile (iPhone SE 375px) et tablette : aucune scrollbar horizontale parasite, tout lisible, cibles ≥ 44px. Console propre.

- [ ] **Step 3: Commit**

```bash
git add assets/css/style.css
git commit -m "fix: passe responsive (mobile/tablette/desktop)"
```

---

### Task 28: Passe accessibilité

**Files:** Modify `assets/css/style.css`, `assets/js/app.js`

- [ ] **Step 1: Vérifications + correctifs**
  - `reduced-motion` : confirmer que **rien** ne bouge (intro, Lenis, scrubs, curseur, grain animé, RGB split, marquee). Ajouter au besoin une règle CSS `@media (prefers-reduced-motion: reduce){ .grain{animation:none} .marquee-row{transform:none!important} }`.
  - Contrastes : vérifier que le rouge n'est utilisé qu'en gros titres/éléments larges ; corps de texte en noir/blanc.
  - Focus clavier visible sur tous les liens/CTA (déjà global, vérifier sur fond rouge → ajuster `outline-color` si besoin).
  - `alt` du portrait présent ; hiérarchie de titres correcte (un seul `h1` logique — le hero ; sinon ajouter un `h1` visuellement caché dans le hero).
  - Navigation clavier : tabuler du début à la fin, tous les liens atteignables.

- [ ] **Step 2: Ajouter un `h1` accessible dans le hero** (si absent) — modifier `renderHero` pour envelopper le wordmark dans un `h1` ou ajouter `<h1 class="sr-only">CTN Mafia</h1>` + classe `.sr-only` :

```css
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
```

- [ ] **Step 3: Vérifier** — Lighthouse (DevTools → Lighthouse → Accessibility) ≥ 90 ; navigation clavier OK ; `reduced-motion` totalement statique. Console propre.

- [ ] **Step 4: Commit**

```bash
git add assets/css/style.css assets/js/app.js
git commit -m "fix: passe accessibilite (reduced-motion, focus, h1, contrastes)"
```

---

### Task 29: Compression vidéo + perf

**Files:** Modify `assets/video/intro.mp4` (remplacement), `assets/js/app.js`

- [ ] **Step 1: Installer ffmpeg** (si absent) : `winget install --id Gyan.FFmpeg -e` (ou télécharger un binaire). Vérifier : `ffmpeg -version`.

- [ ] **Step 2: Compresser `intro.mp4`** (cible ~1–1,5 Mo, garder le carré 2000² ou réduire à 1080²)

```bash
ffmpeg -i assets/video/intro.mp4 -vf "scale=1080:1080" -c:v libx264 -crf 30 -preset slow -an -movflags +faststart assets/video/intro.min.mp4
# vérifier le poids, puis remplacer :
mv assets/video/intro.min.mp4 assets/video/intro.mp4
```

- [ ] **Step 3: (Optionnel) Brancher la vidéo dans le préloader** si on veut l'intro vidéo plutôt que l'emblème SVG : modifier `renderHero`/préloader pour insérer `<video src="assets/video/intro.mp4" muted playsinline preload="none">` avec fallback emblème si `error`/timeout (cf. Task 18). Sinon laisser l'emblème SVG (plus léger).

- [ ] **Step 4: Vérifier** — `intro.mp4` ≤ ~1,5 Mo ; Lighthouse Performance ≥ 85 (mobile) ; pas de blocage au chargement. Console propre.

- [ ] **Step 5: Commit**

```bash
git add assets/video/intro.mp4 assets/js/app.js
git commit -m "perf: compression intro.mp4 + reglages perf"
```

---

### Task 30: Open Graph cover + finalisation meta

**Files:** Create `assets/img/og-cover.png`, Modify `index.html`

- [ ] **Step 1: Produire `assets/img/og-cover.png`** (1200×630, fond noir + emblème + « CTN MAFIA » + devise courte). Méthode : export Canva, **ou** capture du hero, **ou** rendu d'un SVG 1200×630 converti en PNG. Placer dans `assets/img/`.

- [ ] **Step 2: Vérifier les balises** — confirmer dans `index.html` que `og:image`/`twitter:image` pointent vers `assets/img/og-cover.png` (chemin relatif). Tester l'aperçu via un validateur OG (ex. opengraph.xyz) une fois déployé, ou localement vérifier que l'image se charge.

- [ ] **Step 3: Commit**

```bash
git add assets/img/og-cover.png index.html
git commit -m "feat: og-cover.png + finalisation meta sociales"
```

---

### Task 31: Déploiement GitHub Pages

**Files:** (config dépôt distant)

- [ ] **Step 1: Créer le dépôt distant et pousser** (demander à Godson le nom du dépôt et son accord avant tout push)

```bash
gh repo create ctn-mafia --public --source=. --remote=origin --push
```
(ou créer manuellement sur GitHub puis `git remote add origin … && git push -u origin master`)

- [ ] **Step 2: Activer GitHub Pages** — Settings → Pages → Source = branche `master` (ou `main`) / dossier `/ (root)`. Récupérer l'URL publique.

- [ ] **Step 3: Mettre à jour `og:url`** dans `index.html` avec l'URL Pages réelle, commit, push.

- [ ] **Step 4: Vérifier** — ouvrir l'URL Pages : le site se charge, animations OK, OG preview correct (validateur). Tester sur mobile réel.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "chore: og:url de production + deploiement GitHub Pages"
```

---

## Self-Review (rempli par l'auteur du plan)

- **Couverture spec** : §2 identité → Tasks 1,3,5 ; §3 stack → Task 1 ; §4 arborescence → Tasks 1–4,16,30 ; §5 config → Task 2 ; §6 sections → Tasks 6–14 ; §7 mouvement → Tasks 17–26 ; §8 responsive/replis → Tasks 10,19,24,25,27 ; §9 a11y → Tasks 17,28 ; §10 perf → Tasks 18,25,29 ; §11 OG → Tasks 1,30 ; §12 déploiement → Task 31 ; §13 vérif → étapes « Vérifier » de chaque tâche ; §14 réserve (Galerie) → non implémentée (volontaire) ; §15 placeholders → Task 2 (marqués `[...]`).
- **Cohérence des noms** : `window.CTN` (config), `window.CTNrender.*` (rendus), `window.CTNemblem`, `window.CTNfillSocials`, `window.CTNinitMotion`, `window.CTNmotion` — utilisés de façon cohérente d'une tâche à l'autre. `data-bg` (Task 4) consommé par Task 20. `data-socials` (Tasks 12,14) consommé par `CTNfillSocials` (Task 14) + sprite (Task 15).
- **Placeholders de contenu** assumés (`[Membre 2/3]`, bio Muzvn) = trous de contenu à remplir par Godson, pas des trous de plan. Le seul élément à compléter manuellement côté code : les **6 paths d'icônes** (Task 15, source indiquée : simpleicons.org) et l'**og-cover.png** (Task 30, méthode indiquée).
```
