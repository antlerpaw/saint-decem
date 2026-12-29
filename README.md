# SAINT DECEM

**TEN SECONDS. SLASH. WEAVE. SURVIVE THE CLOCK.**

Official Antler & Paw Labs product. Endless portrait roguelike slasher, rebuilt from scratch 2026-12-30 — clean architecture, no legacy debt.

Play: https://antlerpaw.github.io/saint-decem/

## The loop
Slash → essence → resonance → roulette augs → door choice → boss → next cycle.
Four floors, a boss floor, repeat forever with scaling. Every 10 seconds the DECEM PULSE staggers nearby enemies and feeds resonance — the theme is the metronome.

- Doors live in the side walls from the moment you enter, locked until the room is clear. Left/right is a real risk/reward choice: combat, elite, shop, shrine, rest, cache. **No cash-out doors.**
- Roulette is a numbered list, earned with essence, close free. Cost grows each pick.
- Floor upgrade exactly once per floor. Boss reward: aug + heal.
- Pack-hunt enemies: one attacker token, the rest hold a readable ring; runners pincer. Red `!` windups — weave through them for PERFECT WEAVE.
- 3 weapons (Katana, Thorn Claws, Halo Staff), 4 powers, ultimate technique, shuriken, 12 stackable augs.
- 8 enemy kinds, 6 rotating bosses with distinct patterns: The Tenth Saint, Darling Static, Herald Ledger, Broken Clock, Rose Executioner, Morrow Saint.
- Seeded runs (`?seed=YOURSEED`), daily seed by default, best run saved locally.

## Controls
- Move: WASD / arrows / virtual stick / gamepad
- Slash: J / tap · Heavy: K · Weave: Space · Star: L · Power: Q · Ultimate: R
- Roulette: E (1–4 pick, Esc close free) · Weapons: 1/2/3 · Pause: button

## Art
Silver Case dossier prayer meets PS1 blood-red halftone: black tape, bone, blood, sick gold; torn paper, thorn clock, film bars, typewriter stamps. Bone saint brightest. All code-authored, no AI graphics.

## Proof
`python3 validate.py` — design-law checks, no duplicate functions, JS syntax, and a deterministic Node sim: 600 rooms, 120 boss fights, endless cycle transitions, economy coherence, 0 failures.
