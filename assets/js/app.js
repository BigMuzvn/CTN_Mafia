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
