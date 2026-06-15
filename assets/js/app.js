(() => {
  "use strict";
  const C = window.CTN;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s = "") => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---- Emblème SVG réutilisable (approche A) ---- */
  window.CTNemblem = (size = 300) => `
<svg class="emblem" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="Emblème CTN Mafia">
  <defs><path id="mottoPath" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" fill="none"/></defs>
  <g class="emblem-motto"><text font-size="7" letter-spacing="1.1" fill="#9fb0ff" font-weight="600">
    <textPath href="#mottoPath">${esc(C.brand.motto)} · </textPath></text></g>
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

  /* ---- Sprite d'icônes sociales (paths simple-icons, 24x24, currentColor) ---- */
  const ICONS = {
    instagram: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
    tiktok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
    youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
    x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
    snapchat: 'M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z',
    whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
    mail: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.5L4 7v11h16V7l-8 5.5ZM5.2 6l6.8 4.7L18.8 6H5.2Z'
  };
  const injectSprite = () => {
    $("#icon-sprite").innerHTML = Object.entries(ICONS)
      .map(([k, p]) => `<symbol id="ic-${k}" viewBox="0 0 24 24" fill="currentColor">${p}</symbol>`).join("");
  };

  /* ---- Helper : remplit toutes les listes [data-socials] ---- */
  window.CTNfillSocials = () => {
    const ico = (name) => `<svg class="ic" width="24" height="24" aria-hidden="true"><use href="#ic-${name}"></use></svg>`;
    document.querySelectorAll("[data-socials]").forEach(list => {
      const set = C.socials[list.dataset.socials] || [];
      list.innerHTML = set.map(s => `<li><a class="soc-link" href="${s.url}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${ico(s.icon)}<span>${esc(s.label)}</span></a></li>`).join("");
    });
  };

  /* ---- Alternance des fonds (noir/blanc) — suit le flux de la spec §6 ---- */
  const BG = { hero:"ink", manifeste:"paper", origine:"ink", piliers:"ink", "piliers-detail":"paper", collectif:"ink", galerie:"paper", rejoindre:"ink", reseaux:"paper" };
  Object.entries(BG).forEach(([id, bg]) => { const n = document.getElementById(id); if (n) n.dataset.bg = bg; });

  /* ---- Rendus de section ---- */
  const R = window.CTNrender = {};

  R.renderHero = ({ C, $ }) => {
    $("#hero").innerHTML = `
      <div class="hero-inner">
        <div class="hero-emblem">${window.CTNemblem(320)}</div>
        <div class="hero-word">
          <span class="hero-ctn">${[..."CTN"].map(c => `<span>${c}</span>`).join("")}</span>
          <span class="hero-mafia">Mafia</span>
        </div>
        <p class="hero-accroche">${C.hero.accroche}</p>
      </div>
      <div class="hero-scroll" aria-hidden="true">↓ SCROLL</div>`;
  };

  R.renderManifeste = ({ C, $ }) => {
    $("#manifeste").innerHTML = `
      <div class="wrap">
        <p class="kicker">${C.manifeste.titre}</p>
        <div class="manif-lines h-display">
          ${C.manifeste.lignes.map(l => `<p class="manif-line"><span>${l}</span></p>`).join("")}
        </div>
        <p class="punch manif-punch">${C.manifeste.punch}</p>
      </div>
      <div class="kinetic" aria-hidden="true"><div class="kinetic-huge">CTN MAFIA — FOR MUSIC FOR ART FOR TALENT — </div></div>`;
  };

  R.renderMarquee = ({ C }) => {
    const seg = `<span class="marquee-seg">${C.marquee.repeat(3)}</span>`;
    document.querySelectorAll("[data-marquee]").forEach(node => {
      node.innerHTML = `<div class="marquee-track">${seg}${seg}</div>`; // 2 segments identiques -> boucle -50% sans couture
    });
  };

  R.renderOrigine = ({ C, $ }) => {
    $("#origine").innerHTML = `
      <div class="wrap">
        <p class="kicker">Origine</p>
        <p class="origine-intro h-display">${C.origine.intro}</p>
        <ol class="timeline">
          ${C.origine.etapes.map(e => `
            <li class="tl-step">
              <span class="tl-an">${e.an}</span>
              <h3 class="tl-t">${e.t}</h3>
              <p class="tl-d">${e.d}</p>
            </li>`).join("")}
        </ol>
        <p class="punch">${C.origine.punch}</p>
      </div>`;
  };

  R.renderPiliers = ({ C, $ }) => {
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

  R.renderPiliersDetail = ({ C, $ }) => {
    $("#piliers-detail").innerHTML = `
      <div class="wrap">
        ${C.piliers.map((p, i) => `
          <div class="pd-row">
            <h3 class="pd-cle h-display"><span class="pd-num">0${i+1}</span> ${p.cle} <em class="pd-sur">— ${p.sur}</em></h3>
            <p class="pd-d">${p.d}</p>
          </div>`).join("")}
      </div>`;
  };

  R.renderCollectif = ({ C, $ }) => {
    const membres = C.collectif.membres || [];
    const m0 = membres[0] || {};
    const socHTML = (m) => ((m.socials && C.socials[m.socials]) || [])
      .map(s => `<li><a class="soc-link" href="${s.url}" target="_blank" rel="noopener" aria-label="${esc(s.label)}"><svg class="ic" width="24" height="24" aria-hidden="true"><use href="#ic-${s.icon}"></use></svg><span>${esc(s.label)}</span></a></li>`).join("");
    const dots = membres.map((m, i) => `<button class="col-dot${i === 0 ? " is-active" : ""}" type="button" data-index="${i}" aria-label="Voir ${esc(m.nom)}"></button>`).join("");
    $("#collectif").innerHTML = `
      <div class="wrap">
        <p class="kicker">${C.collectif.titre}</p>
        <p class="col-intro h-display">${C.collectif.intro}</p>
        <div class="col-stage" id="col-stage">
          <div class="col-lead">
            <figure class="col-portrait${m0.photo ? "" : " is-fallback"}" id="col-portrait">
              <img class="col-img" src="${m0.photo || ""}" alt="${m0.photo ? "Portrait de " + esc(m0.nom) : ""}" loading="lazy">
              <div class="col-fallback" aria-hidden="true">${window.CTNemblem(180)}</div>
              <span class="rgb rgb-r" aria-hidden="true"></span><span class="rgb rgb-b" aria-hidden="true"></span>
            </figure>
            <div class="col-bio">
              <h3 class="col-nom h-display">${esc(m0.nom || "")}</h3>
              <p class="col-role">${esc(m0.role || "")}</p>
              <p class="col-text">${esc(m0.bio || "")}</p>
              <ul class="soc-list">${socHTML(m0)}</ul>
            </div>
          </div>
        </div>
        ${membres.length > 1 ? `
        <div class="col-nav">
          <button class="col-arrow" type="button" data-dir="-1" aria-label="Membre précédent">‹</button>
          <div class="col-dots">${dots}</div>
          <button class="col-arrow" type="button" data-dir="1" aria-label="Membre suivant">›</button>
        </div>` : ""}
      </div>`;
  };

  R.renderRejoindre = ({ C, $ }) => {
    $("#rejoindre").innerHTML = `
      <div class="wrap rejoindre-inner">
        <p class="kicker">Rejoindre</p>
        <h2 class="h-display rej-title">${C.rejoindre.titre}</h2>
        <p class="rej-corps">${C.rejoindre.corps}</p>
        <a class="btn-magnet" href="${C.rejoindre.cta.url}">${C.rejoindre.cta.label}</a>
        <p class="rej-sous">${C.rejoindre.sous}</p>
      </div>`;
  };

  R.renderGalerie = ({ C, $ }) => {
    const g = C.galerie;
    $("#galerie").innerHTML = `
      <div class="wrap galerie-inner">
        <p class="kicker">${g.titre}</p>
        <h2 class="h-display gal-teaser">${g.teaser}</h2>
        <p class="gal-sub">${g.sous}</p>
        <div class="gal-grid">
          ${(g.items && g.items.length
            ? g.items.map(it => `<figure class="gal-item"><img src="${it.src}" alt="${esc(it.alt || "")}" loading="lazy"></figure>`).join("")
            : `<div class="gal-soon" aria-hidden="true"><span>COMING SOON</span></div>`)}
        </div>
      </div>`;
  };

  R.renderReseaux = ({ C, $ }) => {
    $("#reseaux").innerHTML = `
      <div class="wrap reseaux-inner">
        <p class="kicker">Rejoindre la mafia</p>
        <h2 class="h-display">Reste connecté.</h2>
        <ul class="soc-grid" data-socials="ctn"></ul>
        <a class="reseaux-mail" href="mailto:${C.contactEmail}">${C.contactEmail}</a>
      </div>`;
  };

  R.renderFooter = ({ C, $ }) => {
    $("#footer").innerHTML = `
      <div class="wrap footer-inner">
        ${window.CTNemblem(110)}
        <p class="footer-motto">${C.brand.motto}</p>
        <ul class="soc-grid" data-socials="ctn"></ul>
        <p class="footer-copy">© 2026 CTN Mafia — From the neighborhood to the world.</p>
      </div>`;
    window.CTNfillSocials();
  };

  /* ---- Système de mouvement (Phase 2) ---- */
  window.CTNinitMotion = ({ C, $ }) => {
    const pre = $("#preloader"), wipe = $("#wipe");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const desktop = matchMedia("(min-width:768px)").matches;
    const big = desktop && fine;

    if (reduce || !window.gsap) {            // page statique déjà lisible
      if (pre) pre.style.display = "none";
      if (wipe) wipe.style.display = "none";
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    const grain = document.querySelector(".grain"); if (grain) grain.style.display = "block";

    // Lenis smooth scroll
    const lenis = new Lenis({ lerp: .16, wheelMultiplier: 1.3 });
    window.CTNlenis = lenis;                          // exposé pour la navigation du menu
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    // ---- Préloader -> rideau -> hero (timeout/skip anti-blocage) ----
    pre.innerHTML = `<div class="pre-emblem">${window.CTNemblem(120)}</div><p class="pre-lbl">CTN MAFIA</p>`;
    let revealed = false;
    const reveal = () => {
      if (revealed) return; revealed = true;
      lenis.start();                                  // débloque le scroll TOUT DE SUITE
      gsap.timeline()
        .to(pre, { opacity: 0, duration: .4, onComplete: () => pre.style.display = "none" })
        .fromTo(wipe, { scaleY: 1, transformOrigin: "top" }, { scaleY: 0, duration: .8, ease: "power4.inOut" }, "-=.1")
        .from(".hero-emblem", { scale: .6, opacity: 0, duration: .9, ease: "power3.out" }, "-=.5")
        .from(".hero-ctn span", { yPercent: 120, opacity: 0, stagger: .08, duration: .6, ease: "power3.out" }, "-=.6")
        .from(".hero-mafia,.hero-accroche", { opacity: 0, y: 16, stagger: .1 }, "-=.3");
    };
    const timer = setTimeout(reveal, 2500);
    ["click", "wheel", "touchstart", "keydown"].forEach(e =>
      addEventListener(e, () => { clearTimeout(timer); reveal(); }, { once: true, passive: true }));

    // ---- Reveals de texte ----
    gsap.utils.toArray(".manif-line span").forEach(s =>
      gsap.fromTo(s, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 88%" } }));
    gsap.utils.toArray(".origine-intro,.col-intro,.piliers-title,.tl-step,.pd-row").forEach(n =>
      gsap.from(n, { y: 30, opacity: 0, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: n, start: "top 85%" } }));

    // ---- Titre cinétique (contre-sens) ----
    gsap.to(".kinetic-huge", { xPercent: -30, ease: "none",
      scrollTrigger: { trigger: "#manifeste", start: "top bottom", end: "bottom top", scrub: true } });

    // ---- Marquee : défilement de base en CSS (keyframes). Ici, surcouche skew (vélocité Lenis). ----
    document.querySelectorAll(".marquee").forEach(m => {
      gsap.ticker.add(() => {
        m.style.transform = `skewX(${gsap.utils.clamp(-12, 12, (lenis.velocity || 0) * -0.5)}deg)`;
      });
    });

    // ---- Entrées en cascade des icônes ----
    gsap.utils.toArray(".soc-grid").forEach(g =>
      gsap.from(g.children, { y: 24, opacity: 0, stagger: .07, duration: .5, ease: "power3.out",
        scrollTrigger: { trigger: g, start: "top 88%" } }));

    // ---- Desktop (pointeur fin) : hero pin, piliers horizontal, RGB split ----
    if (big) {
      gsap.timeline({ scrollTrigger: { trigger: "#hero", start: "top top", end: "+=100%", pin: true, scrub: true } })
        .to(".hero-emblem", { scale: 1.5, rotate: 90, opacity: .15, ease: "none" }, 0)
        .to(".hero-ctn", { letterSpacing: ".4em", ease: "none" }, 0)
        .to(".hero-word", { yPercent: -30, ease: "none" }, 0)
        .to(".hero-scroll", { opacity: 0, ease: "none" }, 0);
      const heroEl = $("#hero");
      heroEl.addEventListener("mousemove", e =>
        gsap.to(".hero-emblem", { x: (e.clientX / innerWidth - .5) * 30, y: (e.clientY / innerHeight - .5) * 30, duration: .6 }));
      heroEl.addEventListener("mouseleave", () => gsap.to(".hero-emblem", { x: 0, y: 0, duration: .6 }));

      const pil = document.getElementById("piliers");
      pil.classList.add("is-horizontal");
      const track = document.getElementById("piliers-track");
      gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: "none",
        scrollTrigger: { trigger: pil, start: "top top",
          end: () => "+=" + (track.scrollWidth - innerWidth), pin: true, scrub: true, invalidateOnRefresh: true } });

      const wrap = document.getElementById("col-portrait");
      const img = wrap && wrap.querySelector("img");
      if (img) {
        const r = wrap.querySelector(".rgb-r"), b = wrap.querySelector(".rgb-b");
        let active = false;
        const apply = () => {                       // posé UNE fois (filtres statiques)
          const src = img.currentSrc || img.src;
          r.style.backgroundImage = b.style.backgroundImage = `url("${src}")`;
          r.style.filter = "sepia(1) saturate(6) hue-rotate(-20deg)";
          b.style.filter = "sepia(1) saturate(6) hue-rotate(180deg)";
        };
        if (img.complete) apply(); else img.addEventListener("load", apply, { once: true });
        // n'exécute le RGB split QUE quand le Collectif est à l'écran
        ScrollTrigger.create({ trigger: "#collectif", start: "top bottom", end: "bottom top",
          onToggle: s => { active = s.isActive; r.style.opacity = b.style.opacity = active ? ".5" : "0";
            if (!active) { r.style.transform = b.style.transform = img.style.transform = ""; } } });
        gsap.ticker.add(() => {
          if (!active) return;
          const v = gsap.utils.clamp(-60, 60, (lenis.velocity || 0) * 1.6);
          r.style.transform = `translate(${v * .5}px,${v * .3}px)`;
          b.style.transform = `translate(${-v * .5}px,${-v * .3}px)`;
          img.style.transform = `skewY(${v * .05}deg) scale(${1 + Math.abs(v) * .0012})`;
        });
      }
      const sweep = document.getElementById("sweep");
      ScrollTrigger.create({ trigger: "#collectif", start: "top 80%", onEnter: () => {
        gsap.fromTo(sweep, { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: .4, ease: "power2.in",
          onComplete: () => gsap.to(sweep, { scaleX: 0, transformOrigin: "right", duration: .5, ease: "power2.out" }) });
      }});
    } else {
      gsap.from(".hero-emblem", { scale: .9, opacity: .4,
        scrollTrigger: { trigger: "#hero", start: "top top", scrub: true } });
    }

    // ---- Curseur custom + boutons magnétiques (pointeur fin) ----
    if (fine) {
      const cur = document.querySelector(".cursor"), dot = document.querySelector(".cursor-dot");
      cur.style.display = dot.style.display = "block"; document.body.style.cursor = "none";
      let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
      addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
      const loop = () => { cx += (mx - cx) * .18; cy += (my - cy) * .18; cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); };
      loop();
      document.querySelectorAll("a,.soc-link,.btn-magnet").forEach(b => {
        b.addEventListener("mouseenter", () => cur.classList.add("big"));
        b.addEventListener("mouseleave", () => { cur.classList.remove("big"); gsap.to(b, { x: 0, y: 0, duration: .4, ease: "elastic.out(1,.4)" }); });
        b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .4, y: (e.clientY - r.top - r.height / 2) * .4, duration: .3 }); });
      });
    }
  };

  /* ---- Menu de navigation (StaggeredMenu porté vanilla) ---- */
  window.CTNinitMenu = ({ C }) => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const G = !!window.gsap && !reduce;
    const nav = [
      { label: "Home",    target: "#hero" },
      { label: "About",   target: "#origine" },
      { label: "Galerie", target: "#galerie" },
      { label: "Contact", target: "#reseaux" }
    ];
    const socials = (C.socials && C.socials.ctn) || [];

    const wrap = document.createElement("div");
    wrap.className = "staggered-menu-wrapper";
    wrap.dataset.position = "right";
    wrap.style.setProperty("--sm-accent", "#ec1c24");
    wrap.innerHTML = `
      <div class="sm-prelayers" aria-hidden="true">
        <div class="sm-prelayer" style="background:#2c43a8"></div>
        <div class="sm-prelayer" style="background:#070707"></div>
      </div>
      <header class="staggered-menu-header">
        <a class="sm-logo" href="#hero" data-target="#hero" aria-label="CTN Mafia — accueil">
          <img src="assets/img/logo.svg" alt="CTN Mafia" class="sm-logo-img" draggable="false">
        </a>
        <button class="sm-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="staggered-menu-panel">
          <span class="sm-toggle-textWrap" aria-hidden="true"><span class="sm-toggle-textInner"><span class="sm-toggle-line">Menu</span><span class="sm-toggle-line">Close</span></span></span>
          <span class="sm-icon" aria-hidden="true"><span class="sm-icon-line"></span><span class="sm-icon-line sm-icon-line-v"></span></span>
        </button>
      </header>
      <aside id="staggered-menu-panel" class="staggered-menu-panel" aria-hidden="true" inert>
        <nav class="sm-panel-inner" aria-label="Navigation principale">
          <ul class="sm-panel-list" role="list" data-numbering>
            ${nav.map(it => `<li class="sm-panel-itemWrap"><a class="sm-panel-item" href="${it.target}" data-target="${it.target}"><span class="sm-panel-itemLabel">${it.label}</span></a></li>`).join("")}
          </ul>
          <div class="sm-socials">
            <h3 class="sm-socials-title">Réseaux</h3>
            <ul class="sm-socials-list" role="list">
              ${socials.map(s => `<li><a class="sm-socials-link" href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`).join("")}
            </ul>
          </div>
        </nav>
      </aside>`;
    document.body.appendChild(wrap);

    const panel = wrap.querySelector(".staggered-menu-panel");
    const prelayers = [...wrap.querySelectorAll(".sm-prelayer")];
    const toggle = wrap.querySelector(".sm-toggle");
    const icon = wrap.querySelector(".sm-icon");
    const textInner = wrap.querySelector(".sm-toggle-textInner");
    const items = [...wrap.querySelectorAll(".sm-panel-itemLabel")];
    const numbers = [...wrap.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item")];
    const socialLinks = [...wrap.querySelectorAll(".sm-socials-link")];
    let isOpen = false;

    // Slide du panneau + prelayers = CSS (via [data-open], fiable, sans conflit GSAP).
    // GSAP ne gère QUE la mise en scène du contenu (items/numéros/socials + icône/texte).
    const openMenu = () => {
      if (isOpen) return; isOpen = true;
      wrap.dataset.open = ""; panel.removeAttribute("inert"); panel.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true"); toggle.setAttribute("aria-label", "Fermer le menu");
      toggle.style.mixBlendMode = "normal"; toggle.style.color = "#070707"; // visible sur le panneau blanc
      if (G) {
        gsap.killTweensOf([...items, ...numbers, ...socialLinks, icon, textInner]);
        gsap.fromTo(items, { yPercent: 140, rotate: 8 }, { yPercent: 0, rotate: 0, duration: .9, ease: "power4.out", stagger: .08, delay: .15 });
        gsap.fromTo(numbers, { "--sm-num-opacity": 0 }, { "--sm-num-opacity": 1, duration: .6, stagger: .06, delay: .25 });
        gsap.fromTo(socialLinks, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .06, delay: .3 });
        gsap.to(icon, { rotate: 225, duration: .7, ease: "power4.out" });
        gsap.to(textInner, { yPercent: -50, duration: .5, ease: "power3.out" });
      } else {
        icon.style.transform = "rotate(45deg)"; textInner.style.transform = "translateY(-50%)";
      }
    };
    const closeMenu = () => {
      if (!isOpen) return; isOpen = false;
      delete wrap.dataset.open; panel.setAttribute("inert", ""); panel.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Ouvrir le menu");
      toggle.style.mixBlendMode = ""; toggle.style.color = ""; // retour blanc + mix-blend (auto-contraste au scroll)
      if (G) {
        gsap.to(icon, { rotate: 0, duration: .35, ease: "power3.inOut" });
        gsap.to(textInner, { yPercent: 0, duration: .4, ease: "power3.out" });
      } else {
        icon.style.transform = ""; textInner.style.transform = "";
      }
    };

    toggle.addEventListener("click", () => isOpen ? closeMenu() : openMenu());

    // navigation one-page : Lenis si dispo, sinon scroll natif
    const go = target => {
      const el = document.querySelector(target); if (!el) return;
      closeMenu();
      setTimeout(() => {
        if (window.CTNlenis) window.CTNlenis.scrollTo(el, { offset: 0 });
        else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }, G ? 260 : 0);
    };
    wrap.querySelectorAll("[data-target]").forEach(a =>
      a.addEventListener("click", e => { e.preventDefault(); go(a.dataset.target); }));

    // fermeture : clic à l'extérieur + Échap
    document.addEventListener("mousedown", e => {
      if (isOpen && !panel.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && isOpen) { closeMenu(); toggle.focus(); }
    });
  };

  /* ---- Collectif : navigation membre par membre (même layout, fondu) ---- */
  window.CTNinitCollectif = () => {
    const C = window.CTN;
    const root = document.getElementById("collectif");
    const stage = document.getElementById("col-stage");
    if (!root || !stage) return;
    const membres = (C.collectif && C.collectif.membres) || [];
    if (membres.length < 2) return; // pas de navigation s'il n'y a qu'un membre
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fig = stage.querySelector(".col-portrait"), img = stage.querySelector(".col-img");
    const nom = stage.querySelector(".col-nom"), role = stage.querySelector(".col-role"), text = stage.querySelector(".col-text");
    const socList = stage.querySelector(".soc-list"), lead = stage.querySelector(".col-lead");
    const rgb = [...stage.querySelectorAll(".rgb")], dots = [...root.querySelectorAll(".col-dot")];
    const ico = n => `<svg class="ic" width="24" height="24" aria-hidden="true"><use href="#ic-${n}"></use></svg>`;
    let current = 0;

    const fill = i => {
      const m = membres[i];
      if (m.photo) { img.src = m.photo; img.alt = "Portrait de " + m.nom; fig.classList.remove("is-fallback"); rgb.forEach(l => l.style.backgroundImage = `url("${m.photo}")`); }
      else { img.removeAttribute("src"); fig.classList.add("is-fallback"); }
      nom.textContent = m.nom; role.textContent = m.role; text.textContent = m.bio;
      socList.innerHTML = ((m.socials && C.socials[m.socials]) || [])
        .map(s => `<li><a class="soc-link" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${ico(s.icon)}<span>${s.label}</span></a></li>`).join("");
      dots.forEach((d, k) => d.classList.toggle("is-active", k === i));
    };
    const show = i => {
      i = (i + membres.length) % membres.length;
      if (i === current) return;
      if (window.gsap && !reduce) {
        gsap.to(lead, { opacity: 0, y: 12, duration: .22, ease: "power2.in", onComplete: () => {
          current = i; fill(i);
          gsap.fromTo(lead, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, ease: "power2.out" });
        }});
      } else { current = i; fill(i); }
    };

    root.querySelectorAll(".col-arrow").forEach(b => b.addEventListener("click", () => show(current + Number(b.dataset.dir))));
    dots.forEach((d, i) => d.addEventListener("click", () => show(i)));
  };

  /* ---- Boot ---- */
  document.addEventListener("DOMContentLoaded", () => {
    injectSprite();
    [ "Hero","Manifeste","Marquee","Origine","Piliers","PiliersDetail","Collectif","Galerie","Rejoindre","Reseaux","Footer" ]
      .forEach(name => { try { R["render"+name] && R["render"+name]({ C, $, el, esc }); } catch (e) { console.error("render", name, e); } });
    window.CTNinitMotion && window.CTNinitMotion({ C, $ }); // Phase 2
    window.CTNinitMenu && window.CTNinitMenu({ C });        // menu (toujours, même reduced-motion)
    window.CTNinitCollectif && window.CTNinitCollectif();   // navigation membre (collectif)
  });
})();
