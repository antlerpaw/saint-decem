# SAINT DECEM

**TEN SECONDS. SLASH. WEAVE. SURVIVE THE CLOCK.**

Official Antler & Paw Labs product. Endless portrait roguelike slasher, rebuilt from scratch 2026-12-30 — clean architecture, no legacy debt.

Play (cache-busted, never grade stale fallback): https://antlerpaw.github.io/saint-decem/?v=cb9

Build stamp on title/HUD must read `3D · BUILD 2026-12-30 · PARITY · CB9 SAFE`. If it does not, you are on a stale cache — hard-refresh / use the versioned link above.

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
- Slash: J / click · Heavy: H · Weave: K / right-click · Jump: Space · Star: L · Power: Q · Swap: R · Guard: G · Lock: Tab · Taunt: T
- Roulette: E or touch ROULETTE (1–4 pick, Esc close free; HUD shows NEED ◆ when short) · Weapons: 1/2/3 · Pause: Esc/P/button · Mute: M
- Touch: stick + SLASH / WEAVE / HEAVY / JUMP / STAR / WEP / ROULETTE — labels match keyboard truth

## Art
Silver Case dossier prayer meets PS1 blood-red halftone: black tape, bone, blood, sick gold; torn paper, thorn clock, film bars, typewriter stamps. Bone saint brightest. All code-authored, no AI graphics.

## Proof
`python3 validate.py` — design-law checks, no duplicate functions, JS syntax, and a deterministic Node sim: 600 rooms, 120 boss fights, endless cycle transitions, economy coherence, 0 failures.

## 3D parity rebuild (2026-12-30)
Lena caught it: the clean rebuild had lost 3D. Fixed — custom WebGL perspective
arena (zero libraries), 3D saint/enemy/boss models with halos/thorns, side-wall
doors in 3D, district floor/walls, rose window, obstacles/platforms/hazards/props,
occluder shrink so the saint is never hidden. 2D canvas is overlay only
(symbols, telegraphs, minimap); 2D fallback only if WebGL is unavailable.
Visible build stamp `3D-PARITY-2026-12-30` on title/HUD — never grade stale cache.

Parity restored vs archive `archive-pre-rebuild-2026-12-30`: jump/wall-run/air-dash,
guard+break, lock-on, taunt/tension/unleash, swap strike, low/high/heavy, hold-UT,
obliteration, juggle, counter window, combo routes; 10 enemy kinds (lancer, bell),
flank/feint/retreat/backstab, shield pips; 12 bosses with adds/phase 2;
20 room shapes, 5 districts, modifiers, runner corridor, relic node, secret alcove;
saint XP/levels, weapon mastery, karma economy, relics/blessings/curses/synergies,
ashes meta shop + case archive stamps; minimap route strip; mouse aim, floating
stick, two-deep input queue (dodge priority), haptics, fuller gamepad, synth audio
with kill chord/pulse, mute persisted.
Superseded by Lena law (not regressions): PS1 pixelation, cash-out doors,
roulette wheel, attack popups, archive duplicate-function debt.

## Cache-bust + closer to old (CB2)
No-store meta, service-worker/cache kill on boot, versioned play link, 2D fallback hidden unless WebGL unavailable, huge TEN SECONDS. SLASH. hook. Feel pulled back toward the archive: higher/farther camera, Impact title/caption, dark-glass HUD stamps, archive red, katana rate .24, faster move/weave. New law kept: 4 floors + boss, endless, no cash-out, list roulette, no attack popups.

## Big levels (CB3)
Lena: "I don't see any difference, bring back the level feel and size of the old one."
Measured: old archive rooms were shape-sized (SHAPE_DIMS half-extents 15-29 x 15-28,
quota 12-20+ in waves, shape-specific obstacle geometry, camera following the saint
through a level bigger than the screen). CB2 was one fixed 448x610 arena for every
shape, ~6 enemies total, shape was only a name.
CB3 restores it: per-shape arenas 442-986 x 690-1288 px (avg area 2.8x CB2),
shape-specific obstacle layouts (pillars/wallgap/lanes/ring/funnel...), alcoves,
6 props, quota 10-22 souls in reinforcement waves from far gates, scrolling
follow-camera with the saint kept big and the floor extending past the screen
edges, offscreen door arrows, souls quota on HUD/minimap, stuck-last-enemy
failsafe ("LAST ONES COME TO YOU"). New law kept: 4 floors + boss, endless,
no cash-out, list roulette, resonance/pulse, pack hunt, no attack popups.
Stamp: `3D · BUILD 2026-12-30 · PARITY · CB4 OSAKA`.

## Osaka CB4 (control truth + declutter)
Osaka CB3 rows fixed: HOW/title/README/touch now say one truth (J slash, H heavy,
K weave, Space jump — was K heavy / Space weave in HOW). Touch cluster rebuilt
inside the stage with a ROULETTE button; focused buttons blur so Space stays jump.
Pause is Esc/P/button, mute is M, pause menu shows SOUND state and stays paused
on toggle. Runner ghost is visible (label + hint), not a hidden timer.
HUD decluttered: no per-enemy spawn labels (boss/elite/windup `!` only), no top
text line, no duplicate quota line, stamps carry HP/resonance/essence only.
First room teaches itself: hint bar counts souls to door-unlock, then names both
doors; roulette shortfall is explicit (`NEED ◆X`, press E while short explains
instead of opening a disabled list). Stamp: `CB4 OSAKA`, link `?v=cb9`.

## Boss patterns (CB5)
All 12 bosses now own a distinct pattern (was 6 shared): petals, static,
stamps, hands, thorns, summon + envelopes (Darling Herald mail trail),
roots (Thorn Mother cross), toll (Bell Widow ring + bolt), reflection
(Mirror Saint mirrored fan), tithe (Gold Tithe coin rain), rails (Train
Conductor lanes + charge). Validator proves 12 distinct patterns, each
firing telegraphed threats in phase 1 and 2, every boss killable.
Stamp: `CB5 BOSSES`, link `?v=cb9`.

## CB6 — case-only hook + windup color/sound
Title is case-only: TEN SECONDS. SLASH. WEAVE. — no controls shopping list
(controls live inside HOW TO BLEED). Mirror Saint reflection windup is
silver-blue (#bfefff, was near-black) with a glass-chime cue and a locked
mirror-point preview; Train Conductor rails windup is gold (#ffd23d) lanes
previewed at the locked player lane with a train-horn cue. Windup target is
snapshotted at windup start, so the preview is exactly what fires.
Stamp: `CB6`, link `?v=cb9`.

## CB7 FEEL — major gameplay overhaul (Lena + DAO steer)
First-10-seconds loop first (pedał): opening pack spawns in frame ahead of the
saint, spawn-grace rings, waves overlap the tail at hunt distance, clear pays
◆ + resonance and DOORS OPEN, post-clear speed. Combat (cwel): slash step-in
magnetism, combo finisher, hitstop tiers, directional screenshake, hit
streaks, input buffer (presses never eaten), weave cancels recovery,
perfect-weave slow-mo + gold window, locked melee lanes (sidestep = safe).
Enemy AI: pack-hunt v2 — attacker budget (1, then 2 from floor 3), ring
slots, separation, obstacle steering, role unlocks + caps, shield/boss slow
turn, poise breaks, hunt speed. Graphics: dossier shader lighting + halftone
dither + rose glow, per-kind silhouettes (brute shoulders, sniper gun, priest
mitre, bell body, runner scarf, hound), saint blood scarf + weave ghosts,
banners, floor cracks, projectile trails. Audio: noise hits, pitch-ladder
slash, kill/hurt/perfect/clear cues, metronome music (bass/hat/resonance arp).
HUD: chain counter, UT bar, souls + weapon, low-HP/clock warning states,
hurt-direction arc, caption priority. Bosses +45% HP — a fight, not a bump.
Bot metrics vs CB6: first room clear 8.57s -> 6.45s, damage taken 5 -> 1.8,
essence 59.8 -> 67; floor4 clear 16.8s -> 11.5s. Validator 116/116,
sim 600 rooms / 120 boss fights / 40 cycles / 0 fails.
Stamp: `CB9 SAFE`, link `?v=cb9`.

## CB9 SAFE — combo routes + role counterplay (2026-12-30)
Hit-confirmed 3-move route strings (L light · H heavy · W low · A air · C counter): L·L·H PETAL BREAKER, L·W·H ROOT CUTTER, W·L·H GRAVE SWEEP, H·L·L CROWN DRILL, L·A·L HALO JUGGLE, C·L·H WEAVE VERDICT. Whiff or hurt breaks the string; landing a hit opens a cancel window (next verb early, star/swap cancel); heavy continues the string instead of resetting it. Shield frontal light CLANGS — heavy, low, counter, route or flank breaks it. Priest mends wounded only (max 3, in range), sniper/bell reposition after firing, runner/lancer pincer your blind side, backline flees a close saint, ranged telegraphs count toward the attacker budget. Fast clears pay momentum essence and vacuum orbs; door magnet keeps flow. Route string shows on HUD. Stamp `CB9 SAFE`, link `?v=cb9`.

## CB9 SAFE (Osaka critical fix)
WebGL compile/link/context-loss checked: any GL failure falls back to full 2D saint-visible arena and auto-pauses (no black arena, no blind kills). Saint ring/mark and all labels clamped on-screen. HUD torn down on title/quit (no ghost HUD/clip). Stats one shape (never NaN), archived with runs. Mute works title/pause/archive. Pause gains CASE ARCHIVE + QUIT TO TITLE (records run, clears stuck input).
