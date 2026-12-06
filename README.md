# Projectile Motion Lab

An interactive lesson on projectile motion: how a launch splits into two independent motions, what sets the range, and how air resistance changes the picture.

**Live site:** [https://poliymnia072013-ops.github.io/homework-senel/](https://poliymnia072013-ops.github.io/homework-senel/)

## What is inside
- **Lab:** drag from the cannon like a slingshot (or use the sliders), 3 worlds (Earth, Moon, Mars), optional air resistance, a target game, zoom and pan, and a built-in verification table.
- **3 connected lessons:** 1) Components → 2) Range, height and best angle → 3) Air resistance. Each has an explanation, where the formula comes from, a worked example, assumptions and a "Try it" button that loads the lab.
- **Quiz:** 3 questions per lesson (9 total). Every option, right or wrong, has an explanation of why.
- **Accessible:** keyboard-friendly controls, reduced-motion support, no horizontal scroll on phones. Page scroll is never trapped (zoom with Ctrl + wheel or pinch).

## Run it
Open `index.html` in a browser. No build step, no internet needed.

Tests: `node tests/run-tests.js` (needs Node.js; results are in NOTES.md).

## Files
- `index.html` – the whole site (HTML, CSS, JS)
- `NOTES.md` – goal, sources, AI decisions, test table, improvements
- `tests/` – physics checks (`physics-core.js` is the physics code copied from `index.html`)
