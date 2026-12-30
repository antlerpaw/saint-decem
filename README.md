# SAINT DECEM — 4D REWRITE

Official Antler & Paw Labs product. Portrait roguelike slasher, Slapjam #4.

Play: https://antlerpaw.github.io/saint-decem/?v=4dosaka
Stamp: `4D · BUILD 2026-12-30 · 4D REWRITE · OSAKA`

Lena order 2026-12-30: restore the old good SAINT DECEM 4D, rewrite it from
scratch with no debt, swarm it more awesome. Base truth = archive tag
`archive-pre-rebuild-2026-12-30` (254,350 B). This is NOT the CB9 clean
rebuild direction; CB7-9 fixes that help were folded in (WebGL context-lost
fallback + auto-pause, saint marker, HUD teardown, stats shape, mute
everywhere, quit to title, control truth, combo routes/clang/counterplay).

Kept from old 4D: 3D WebGL arena, big shape-geometry rooms (20 shapes),
floors/rooms/transitions/side doors at entry, case/dossier identity,
DARLING, 10 beats resonance/PULSE, list roulette, slash/dodge/essence,
boss HUD, augs/relics/blessings/curses/synergies, saint levels, weapon
mastery, ashes shop, karma, minimap, archive stamps, pack hunt.

New: dead duplicate functions removed (comboMul/slash/dodge/rouletteSpin/
rank — last live definitions kept), 12 bosses with named patterns
(envelopes/roots/toll/reflection/tithe/rails/petal guillotine/borrowed
tomorrow/broken hour...), 4 floors + boss floor endless cycles, no
cash-out doors.

Controls: WASD move · J/LMB slash · K/RMB weave · SPACE jump · Q roulette ·
R swap · T taunt · M mute. Touch stick + buttons, gamepad.

Osaka CB9 fixes on 4D base: HUD overlap/ghost/clip lanes + teardown, stats/timer full reset (elapsed/runT), archive metadata (seed/room/score/time, legacy stamps) + cached capped render, roulette/stamp toast one-voice (no caption duplicates), short door labels, HUD/minimap write caches.

Proof: validator 531/531, exhaustive sim 4,200 rooms / 5,275 doors /
80,394 spawns / 120 boss picks / 23 shapes / 12 bosses / 0 fails
(`node sim.js index.html`).
