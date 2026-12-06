# Notes

## Goal
Teach projectile motion so that a learner can *predict* what the lab will do, not just watch it. The simulation is the practice area; the lessons and quiz carry the teaching.

## Learning path
1. **Components:** velocity splits into v<sub>x</sub> (constant) and v<sub>y</sub> (changes with g).
2. **Range, height, best angle:** R = v₀² sin 2θ / g, H = (v₀ sin θ)² / 2g, with the derivation from y = 0.
3. **Air resistance:** quadratic drag, terminal speed, why the best angle drops below 45°.

## Assumptions
Point mass, constant g, flat ground, no wind or spin. Drag is quadratic with a constant k/m; other worlds scale k/m by air density (Mars about 1.6%, Moon 0, approximate). The y axis points up, in metres.

## Sources
- OpenStax, *University Physics Volume 1*, §4.3 Projectile Motion
- OpenStax, *University Physics Volume 1*, §6.4 Drag Force and Terminal Speed
- Press et al., *Numerical Recipes*, chapter on ODE integration (Runge-Kutta)

## AI decisions
- AI helped write the code, the lesson text and the quiz. Every number in the worked examples was checked by running the physics code (see tests), not taken from the AI's memory.
- The AI suggested lessons in this order (components → range → drag) because each one needs the one before.
- Rejected: locking lessons until the quiz is passed. It makes the demo harder and does not teach more. Progress is shown instead.
- Fixed after review: page scroll was blocked by the canvas (wheel zoom and touch). Now zoom needs Ctrl/⌘ + wheel or a pinch, and one-finger touch scrolls the page unless it starts on the cannon.

## Test table
Run with `node tests/run-tests.js`. All 14 passed.

| Test | Result | Status |
|---|---|---|
| T1 vacuum 30 m/s, 45°: range = v₀² sin2θ/g = 91.74 m | 91.74 m | PASS |
| T2 same case: max height = vy²/2g = 22.94 m | 22.94 m | PASS |
| T3 same case: flight time = 2vy/g = 4.32 s | 4.325 s | PASS |
| T4 complementary angles 30° and 60°: equal range | 79.452 / 79.452 | PASS |
| T5 RK4 with k=0 matches exact formula | 4.7e-6 m | PASS |
| T6 edge: start height 50 m, exact vs RK4 | 75.71 / 75.71 m | PASS |
| T7 drag (k/m=0.02) shortens range vs vacuum | 41.55 < 91.74 m | PASS |
| T8 drag: halving the time step changes range < 0.01 m | 2.2e-6 m | PASS |
| T9 best angle: 45° in vacuum | 45° | PASS |
| T10 best angle with drag is below 45° | 39° (42.2 m) | PASS |
| T11 edge: 89° shot lands, height > 0 | 26.0 m high, range 1.44 m | PASS |
| T12 edge: slowest, flattest shot (1 m/s, 1°) still terminates | 0.0033 m, T=0.003 s | PASS |
| T13 Moon range is g_earth/g_moon times Earth range | 6.06x | PASS |
| T14 terminal speed sqrt(g/(k/m)) = 22.15 m/s | 22.15 m/s | PASS |

Edge cases in the UI: on the Moon the air-resistance controls are disabled (no atmosphere); the target game re-rolls the target when it would be out of reach.

## Improvements made
- Added 3 connected lessons with derivations, worked examples, assumptions and sources.
- Added a 9-question quiz with an explanation for every option.
- Added this test table and a runnable test script.
- Fixed the scroll trap on phones and mouse wheel.

## Still to do (ideas)
- Wind as an extra slider.
- Save quiz progress between visits.
