# Prototypes — référence mouvement

## `motion-system-v2.html` — **référence d'animation VERROUILLÉE** (validée par Godson, 2026-06-13)

Prototype interactif autonome (charge GSAP + ScrollTrigger + Lenis via CDN). C'est la **cible de mouvement** du site : le build final doit reproduire/affiner ces effets.

> Pour le voir : ouvrir le fichier directement dans un navigateur (double-clic), ou via un petit serveur local. Connexion internet requise (CDN). Scroller lentement puis vite, et bouger la souris.

### Effets verrouillés (tous à garder)
**Base (v1) :**
1. Intro / preloader emblème → rideau qui s'ouvre, lettres « CTN » qui montent une à une.
2. Smooth scroll (Lenis) avec inertie.
3. Hero *pinned* + *scrub* : l'emblème grossit/tourne/s'estompe, « CTN » s'écarte au scroll.
4. Fond qui **morphe** noir ↔ blanc entre sections (pas de cut sec).
5. Révélation des textes ligne par ligne à l'entrée.
6. Bandeau-devise (marquee) qui défile + se déforme (skew) selon la vélocité du scroll.
7. Parallaxe du portrait.
8. Boutons/icônes **magnétiques** + entrées en cascade.
9. Emblème qui suit la souris dans le hero.
10. `prefers-reduced-motion` : tout se fige proprement.

**Cran supérieur (v2) :**
11. **Curseur custom** : anneau qui suit avec inertie + point rouge, grossit et s'inverse (mix-blend) sur les éléments cliquables. ⭐ coup de cœur Godson
12. **Section horizontale épinglée** : MUSIC → ART → TALENT défilent latéralement pendant que la page est bloquée. ⭐
13. **Distorsion + RGB split** du portrait selon la vélocité du scroll. ⭐
14. **Titre géant en contour** (text-stroke) qui glisse à contre-sens du scroll. ⭐
15. **Grain de film** permanent + **balayage rouge** qui traverse l'écran à l'entrée de la section Muzvn. ⭐

### Notes pour le build
- Doser l'intensité pour rester fluide (60 fps) et non fatigant ; tout doit être désactivable via `prefers-reduced-motion`.
- La structure des sections n'est **pas finale** : Godson revient avec de nouvelles sections / contenus (page plus longue, plus de matière). Ce prototype montre le *système de mouvement*, pas la liste définitive des sections.
