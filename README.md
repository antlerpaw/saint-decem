# SAINT DECEM × DIE AGAIN DARLING v4 — 10-Second Arena Slasher

**Official Antler & Paw Labs product.** Play: https://antlerpaw.github.io/saint-decem/

Ten seconds. One saint. No mercy. SIGNAL LOST. SAINT FOUND.

Portrait polish: touch grid fits 320px with safe areas, announcer below HUD pills, list roulette rows shrink, no attack popup text, resonance idle grace 7.5s.

One continuous 180-second contract: ten action beats build DECEM RESONANCE. Lock on, weave with direction,
guard, counter, launch and juggle thorn imps, edit your own combo between
cases. DECEM RESONANCE: kills, perfect weaves, counters and essence petals earn beats; at ten, your dominant style releases (BLADE shockwave / GRACE borrowed beat / GREED golden return). No center-top counter, no clock.
through COMBAT, HACK or GHOST, no menu stop) / augment draft in 3s
bullet-time (keys 1-3 while moving) / arena mutation + halo charge / boss
phase. No exit doors: branch doors only, death ends the run for rank.

Inspiration only (original code, art, names and audio; no copied assets):
God Hand-style lock-on / directional weave / guard-break / counter / juggle /
custom combo / roulette wheel / taunt-vs-DIE risk; Ninja Gaiden essence and
Ultimate Technique; Synthetik heat + active reload roguelike drafting; Deus Ex
approach doors and augmentations; Silver Case dossier / surveillance-tape
presentation; harsh-noise collage cut-ins and announcer.

Runner rooms are the Darling Train corridor: run the whole
corridor north on the rails, thread four full-width thorn gates,
fight ambushes ahead, outrun the ghost behind you, and reach the
exit door (or clear the kill quota) to open the way.

## Controls
- WASD/arrows move, mouse aim. Gamepad: LS move, RS aim.
  Keyboard-only complete: J/Z slash (tap light, short-hold heavy,
  long-hold UT), K/X/Shift weave, G guard, Tab lock, F star,
  R weapon, Space jump/wall, Q roulette list (W/S choose, Enter cast, 1-4 direct), T taunt/unleash, Esc pause (Q quits
  from pause), draft 1-3 pick / 0 skip + 4-7 combo slots, title
  D daily / N random / M mute / X FX / P PS1 / A archive / 1-4 meta,
  end R retry / T same seed / M menu, Tab focus in menus.
  Objects between camera and saint fade transparent (not darkened).
- LMB / J / RT slash; hold to absorb essence, release for Ultimate
  Technique. Custom combo chain. R / RB cycles weapon (katana, claws,
  staff). F / D-pad right throws shuriken (cancels slash recovery).
- RMB / Shift / K / LT weave: direction matters (duck, sidestep,
  backflip). Perfect weave opens the COUNTER window and earns halo.
- Space / A jump; near a wall while moving = wall run; Space in air =
  air dash. Tab / LB lock-on. G / D-pad up guard (meter breaks).
- Q / Y Halo Roulette: old numbered list panel in bullet-time (no circle wheel).
  W/S or arrows cycle, hover/tap selects, Enter/Space/A casts the
  highlighted row, 1-4/tap casts direct.
  Rows: 1 Thorn Halo, 2 Second Hand, 3 Gold Tithe, 4 Petal Verdict.
  Q again, Esc or CLOSE walks away, no spend.
- T / D-pad left taunt: +18 Tension, enemies nearby get angry.
- Mobile combat: floating left-thumb stick (touch anywhere on the left anchors it, rescaled deadzone, tilt = walk/run), two-deep input queue with dodge priority (240ms touch buffer), wide touch aim assist with gap-closer lunge, neutral WEAVE escapes the attacker, button haptics, fast adaptive resolution, single-step portrait updates.
  Hits, kills and perfect weaves also build Tension (small damage
  bonus as it rises). At 100, T = Saint Unleash for 6s: +35%
  damage, +16% speed, halo does not leak. Switching weapon mid-chain
  fires a Swap Strike arc with the new weapon. Each weapon has its
  own model: katana (blade/tsuba), thorn claws (twin triple blades),
  halo staff (pole, rotating halo ring, bell).
- Augment draft is bullet-time 1-3 while moving; combo slots editable on
  the draft screen. Esc/Start pause. Touch: stick + SLASH (hold = UT),
  WEAVE, HALO, WEAPON, JUMP, STAR, auto-aim.
- Attacks: tap SLASH = light chain; short-hold release = HEAVY
  overhead (guard break); WEAVE/guard + SLASH = LOW sweep (trip);
  jump + SLASH = HIGH cut (launch); long-hold absorbs essence,
  release with 3+ = UT dash-slash through your aim (8+ = Lv2
  shockwave), 2.5s cooldown, charging slows you.
- DECEM RESONANCE is earned, never timed: ten pips in the left HUD, style letter shows the coming release, idle/hurt decays beats, roulette costs -10 at 7+ beats.
  timer: FLOW (door open), TRAIN (runner), PRESSURE (boss/elite),
  GOLD / SURGE / HALO rotating in combat. It never extends the
  kill quota; surge only pulls from the existing spawn queue. Portrait-first mobile:
  safe-area/dvh layout, big SLASH + WEAVE thumb zones, tap-to-pick
  roulette and augment draft, pause button, aspect-matched PS1
  framebuffer, wider portrait camera/FOV, adaptive quality scaling
  (framebuffer + particle cap) and throttled HUD/minimap for perf.

Moves: Thorn Jab, Halo Uppercut (launcher), Decem Rush, Petal Breaker
(sweep; slams airborne enemies), Crown Kick. Airborne enemies can be juggled
for bonus score. Enemies at higher DIE surround, feint, block (guard-break
them) and attack faster.

## Rust/WASM core + PawLang mirror
`rust/src/lib.rs` — pure integer core logic (combo multiplier, damage, DIE
transitions, roulette RNG pick, essence, guard-break, juggle bonus, rank,
hitstop tiers), compiled `wasm32-unknown-unknown` (689 B), embedded base64 in
`index.html`, instantiated at load. HUD honestly shows `CORE: RUST/WASM` or
`CORE: JS FALLBACK`; the JS fallback mirrors every export identically.
`paw/core-check.paw` mirrors `rng_next` + `combo_mul` in PawLang (source
mirror; pawc compile unverified in the build VM — not on PATH there).

Single-file `index.html`, custom WebGL, zero libraries/CDN/external assets,
works offline in the zip. Hand-authored code geometry, zero AI graphics,
original synth audio (harsh-noise bursts included, kept under hit feedback).

Antler & Paw Labs. Hand remembers. Pray faster.

## PS1 mixed media + duo chapters
426x240 framebuffer nearest-upscaled (pixelated), vertex snapping/jitter,
wobbly polygons, dithering + limited palette in shader, fog wall, chunky
low-poly. Procedural collage backdrop (dossier/halftone/tape/stamps,
hand-drawn saint sprite strokes), FMV cut-ins, grain/scanlines with NOISE FX
toggle + reduced-motion respect. Every 60s the chapter switches: SAINT
DECEM arena (God Hand combat, boss on return) <-> DIE AGAIN DARLING
ghost corridor runner (lanes, stream ghosts). Essence/combo/DIE/augs/case
file shared. Every 3rd resonance banks score; no exit door at any resonance, death
loses only half the at-risk score. Perfect weave x3 restores a petal.

Bridge: Decem dies every ten seconds, Darling ghost collects. Arena=body,
runner=soul, boss=memory (fed by soul essence). Chapters cycle Tape /
Halftone / Collage / Harsh Noise / Darling. Jitter on enemies/environment,
never player/HUD; enemies animate 12fps, player smooth; PS1 240p/480p
toggle. Runner thorn gates with perfect-gate bonus, cloud corridor.

Boss/runner slice integrated: resonance pips warn by filling, Herald 3 phases
(dash/slam duel, thorn nova + acolyte summon + mercy heal, noise phase +
final prayer channel, 60s escape window, HERALD FILED seal), darling ghost
rubber-band gap (violence = speed: kills/gates/near-misses boost speed and
gap), essence racing lines, tuning constants in TUNE.

## One loop (doors cut)
Slash kills -> gold essence vacuum (score + combo time + halo charge +
petal heal every 12) -> perfect weave opens counter -> Q spends halo
roulette -> bullet-time aug draft changes a verb -> Darling runner soul
essence feeds the Herald. COMBAT/HACK/GHOST doors, gun-blade heat/reload,
taunt and essence-ultimate were removed; HACK (LOCK BELIEVES YOU) and
GHOST (SYNAPTIC GHOST) survive only as rare augments with one clear job.
Pulse kinds: wave surge, essence surge, aug draft, arena mutation, Herald.

## Chapter levels (5 maps)
1 Tape Arena Ring (corner reels, cardinal gates) -> 2 Halftone Pillars
(8 pillar obstacles, dot floor) -> 3 Collage Corridor runner (soul,
perfect gates) -> 4 Harsh Noise Maze (static walls, ambush mouths) ->
5 Darling Herald Cathedral (nave pillars, altar, rose window, Herald).
Each map: own layout/obstacle collision, spawn gates, palette, props,
level card + objective quota; clear quota at your pace (overtime until
clear) to advance, Herald kill files cathedral and loops harder.

Epic element numbers: see saint-decem-swarm/element-epic.md (accel/stop, chain 600ms, weave 250/350ms, lock 9u/60deg break 12u, roulette costs 100/70/50/60, essence vacuum 4.5u/14u/s overflow +250, draft 0.2x skip +30, live rank S=10000, cut-in throttle 4s, mute persisted).

## Whole roguelike levels + one view (2026-12-29)
- 5 floors (Tape/Halftone/Collage/Noise/Darling), each a multi-room level: combat rooms, branch hall (choose LOOT west or ELITE east door), combat, elite room, boss room. Collage floor has a 3D runner corridor room, same camera.
- Room clear -> north door opens (gold) -> walk through corridor -> next room. Locked doors show red bars. Minimap + objective top-right. Floor clear -> aug draft -> next floor, different theme/layout/geometry per room (pillar, wall/gap, crate/cross, corridor, cathedral).
- One view: 3D world is the only gameplay view; 2D is clean HUD/menu/dossier only. Collage backdrop, stickers, grain, scanlines, halftone and screen tear/chromatic are off during combat. Readability first.
- Camera/models (Lena: too close / too tall): camera y11.5 z11.2 FOV 62deg (was y9 z8.4 58deg), looser follow 0.66, saint scale 1.32 with 0.9 Y-squash (was 1.6), enemies 1.42x (was 1.78x). Sim projection gate: saint 22.4% / imp 21.8% of frame height.
- Jump fix: camera exponential smoothing, frame dt clamp 33ms with substeps, PS1 vertex jitter only on enemies (never player/world/HUD/camera), capped smooth shake with dt decay, gentle hitstop, render on game time.
- One loop kept: SLASH -> GOLD ESSENCE -> HALO -> AUGMENT -> HERALD.

## Tomorrow-new evolution (2026-12-29, WebGL flagship)
Lena verdict: Godot port is not the same game; WebGL + Rust/WASM is flagship.
- Rust core x22 exports (1490 B wasm embedded): room_quota, enemy_hp_x10,
  score_value, essence_halo_x10, pulse_kind, boss_phase, spawn_cap,
  loot_orbs, clear_bonus, combo_decay_ms, aug_rarity_roll, room_modifier
  added; JS fallback mirrors every export; HUD shows CORE: RUST/WASM x22.
- Room modifiers (Rust-rolled): GOLD RUSH double essence orbs, THORN STORM
  faster imps, QUIET TAPE slower/richer, HALO RAIN halo drips in. Shown in
  caption + HUD essence line.
- New enemies: LANCER (orange, fast), MIRROR (pale shield-runner, CLANG front),
  BELL (gold brute-sniper). Distinct silhouettes/colors, Rust HP/score/loot.
- New augs (15 total): PETAL MAGNET, THORN ECHO (every 5th kill nova),
  SAINT STEP (weave cd -35%), GOLD VEIN (+2 orbs/kill).
- Audio: kill chord every 10 chain. Combo decay window grows with chain (Rust).
- One view, one loop kept. Validator 130/130, DOM sim PASS (start, new kinds,
  kill, branch room modifier, resonance, render).


## Roguelike max slice

Seed runs (daily seed Europe/Warsaw, random seed, `?seed=` custom, same-seed retry), seeded floor plans and branch door pairs (loot/elite/shrine/relic), 8 relics, shrine blessing+curse pairs, 8 aug synergies with draft hints, meta stamps + ashes (death loop, starting halo bonus), daily/seed bests in archive. Gameplay first, graphics unchanged.


## Floors fix + combat max (2026-12-29)

- Floors: 10 rooms/floor (+branch inserts), runner north door reachable, ghost never skips floor, Herald escape opens door, resonance never overwrites floor draft, empty-draft and queue-exhausted failsafes, wider door trigger, exit doors removed entirely (accidental quit).
- Bigger levels: rooms 17-19u half-extents, obstacle spread, camera follow .8.
- Longer round: 1200s timer then endless, quotas 9-28/room, elite 13+.
- Smarter enemies: flank slots, separation, shield bodyguard, mirror back-hunt, sniper range-band/strafe/lead shots, runner/lancer/mirror feints, low-HP retreat, real telegraph budget.
- Combat max: moveset lunge/knock/poise per move, finisher +35%, air slash, lock-step gap closer, counter dash, weave perfect vs shots + auto-lock attacker, poise stagger, counter interrupts telegraphs.

## Roulette balance + Ninja Gaiden + level interest
- Halo fills slower (essence 0.6/orb, kill +2, perfect +8, start 15); bar is 140px.
- Hold slash: essence absorbs into UT, release for Ultimate Technique. Doomed (low HP staggered/air) enemies: slash = Obliteration.
- F shuriken (homing, cancels recovery), Space jump / wall-run near walls / air dash. Karma + karma rank in HUD.
- Rooms: platforms/high ground, thorn/static hazards, explosive barrels, essence statues, stun bells, secret alcoves, floor setpieces.
- Combo routes (SKY/CROWN/BREAK/HALO), cancels, juggle, guard break, counter, enemy states incl. DOOMED; enemies punish UT charging.

- Weapons: R / RB / touch WEAPON cycles DECEM KATANA, THORN CLAWS (fast), HALO STAFF (wide launcher), each with own 5-move moveset.

## Progression + roulette rethink (2026-12-29)
Halo is earned by skill, not vacuum: essence drip is tiny (Rust
`essence_halo_x10` factor 6 -> 1), kill +0.5, perfect weave +6 is the main
source, idle halo leaks when combo drops, start halo 0, 10s cooldown after
spending. Powers no longer clear rooms or print essence: 1 THORN HALO [70]
orbiting thorns, 2 SECOND HAND [55] 1.3s borrowed time, 3 GOLD TITHE [35]
essence +50% with halo gain halved, 4 PETAL VERDICT [65] launch blast and
heal only after 3 marked kills. Q / Esc / CLOSE button closes the list
with no spend. Roulette upgrade augments unlock by Saint level
(THORN HALO+, SECOND HAND+, GOLD TITHE+, PETAL VERDICT+, HALO DEBT,
SAINT PATIENCE) with tradeoffs.
Progression: Saint XP/levels (draft only on even milestone levels and floor
clear; resonance draft cut), weapon mastery ranks per weapon, permanent Ashes
meta shop on the title screen (petal vessel, halo seed, ash memory, old
hands). Floors are 7 bigger district rooms (21-24u half-extents, CROSS and
COURTYARD shapes, 4 platforms, 3 hazards, 6 props) with role-anchored enemy
squads (sniper/bell back corners, shield front, mirror behind, runner/lancer
flanks, leap onto platforms). Quotas and rewards trimmed so upgrades are
not flooded. Combat feel: 150ms buffer, hit-confirm cancel, whiff recovery,
hitstop tiers, hitstun/wall-splat enemy reactions, weapon-switch keeps chain.

## Various level shapes and sizes (2026-12-29)
Rooms are no longer near-identical 21-23u squares. 17 combat footprints
(RING, PILLARS, WALLGAP, LANES, CROSS, COURTYARD, DIAMOND, OCTAGON,
L-SHAPE, T-SHAPE, DONUT, BRIDGE, CANYON, SPIRAL, BOWTIE, KEYHOLE,
ZIGZAG) plus branch FUNNEL, elite ALTAR, loot VAULT, runner CORRIDOR and
boss CATHEDRAL, each in several sizes: half-extents range 10-29u wide and
15-30u deep, wide halls, tall shafts, compact intense rooms and huge epic
districts. Cut corners and notches are real void masses with collision, so
plus/L/T/diamond/keyhole rooms play as their silhouette, not as a square
with props. A seeded shape deck per floor avoids repeats and alternates
size class and aspect (wide/tall/square) for pacing variety; minimap nodes
are drawn at each room's real footprint proportions. Platforms, hazards,
props, secrets, spawn gates and enemy placement are footprint-safe
(never inside a void), and quota, initial wave, alive cap and refill rate
scale with playable area: compact rooms refill faster with fewer alive,
huge rooms breathe with bigger waves. HUD labels shape + size + pace
(S INTENSE / M FLOW / L SWEEP / XL EPIC).

## Root is the game (2026-12-29)
SAINT DECEM lives at the site root: https://antlerpaw.github.io/saint-decem/
The old subpages are removed. `/4d/`, `/3d/` and `/godot/` are tiny
redirects to the root so old links keep working. The previous layout
(mobile root, 3D, 4D and Godot builds) is preserved in git history under
the tag `archive-pre-root-2026-12-29` (commit c6071235). Source layout:
`index.html` game, `rust/` WASM core, `paw/` PawLang mirror,
`validate.py` gate, `saint-decem.zip` offline build.

## UI text cut + icon assets

HUD/menus are icons + numbers first (hand-authored SVG sprite embedded in `index.html`, source sheet in `assets/ui-icons.svg`, emblem `assets/rose-halo.svg`). Visible static text roughly halved; captions shortened and deduped; portrait HUD compacts to case/timer/map/petals/halo. Words remain only where they teach (names, short descs, aria labels).

## Shielded enemies

Shield/mirror carry integrity pips (3/2): frontal light hits clang and crack 1 pip, heavy/low/high/crit chip 2 (crit also deals partial damage), shield facing turns at limited rate so flanking and backstabs (x1.6) work, perfect weave exposes them, and breaking the shield staggers + pays karma/essence before a faster enraged phase. Pips regen after 6s untouched, so keep pressure. Shield bash is a long-telegraph knockback lunge.

## Door placement

Doors never clip walls/voids: placement scans for a slot whose corridor rectangle is clear of obstacles and inside the side walls, branch doors stay strictly left/right, the north-wall gap is flush with corridor walls, and the exit trigger only fires inside the gap. All doors (both branch doors included) exist from the moment you enter the room, frozen in place with red locked bars; clearing the room only removes the bars and lights them gold — no door ever spawns in or shifts the wall on clear.

## Phone UI

Portrait is one-screen: no title scroll, no silhouette/iconrow overlap, compact 2x2 meta, glass-pill HUD in corners with clear center, round glass touch buttons sized to fit 320px phones, pause clear of combo/minimap.


## Map / HUD (2026-12-29)
- Minimap is a straight route strip on a 2x canvas: one baseline, big room glyphs (combat/branch/elite/boss/runner), current room gold with marker, cleared rooms checked, shape + kill objective in the header, next room / door direction in the footer.
- Case pill shows only floor/room (no truncation); desktop and portrait mobile share one unified glass HUD (corners only, center clear, empty combo hidden, no duplicated floor/room text).

- Playtester coherence: touch secondary buttons are icon-only with bigger gaps; palette semantics are red = danger, gold = interactive/reward, bone = structure, plum = floor (no random red/gold slabs); results stats are labelled, stamp toast/archive are readable cards; onboarding is plain numbered verbs and the objective is always clear room -> door / boss.
- Graphics: PS1 look ditched — crisp HD framebuffer at device pixels (capped, adaptive), antialiasing, smooth shading, no pixelation/jitter/dither/letterbox. Avant-garde poster UI and palette semantics stay.
- Essence/texts: nearby essence orbs merge into fewer bigger gold orbs with a bone core, captions/floaters are deduped and capped, HUD essence icons are spaced on one row.

- Seed progression: immutable run seed, named deterministic streams (map/branch/relic/shrine/aug/spawn), floor seed evolves by floor+loop, route glyphs on title, same seed = same route/drafts/spawns.

## Every room completable (2026-12-29)
Exhaustive clearability sim over the real game script: every combat
footprint (19 shapes incl. CIRCLE/TRIANGLE) x 5 floors x 7 room slots,
every special type (branch/loot/elite/boss/runner/shrine/relic) x floors
x slots x seeds, natural seeded rooms, loop-2 quotas, and full sequential
floor walks with branch choices and floor drafts. BFS reachability from
player spawn (player radius vs obstacles/voids) to every door trigger,
loot/shrine center, runner exit, and every initial + queued enemy spawn
(slash range); quota accounting; clear -> door opens -> transition for
every door. Result: 1,495 rooms, 1,646 doors, 25,277 enemy spawns,
443 walk rooms, 0 failures. Fixes from the sweep: boss/elite escort
snipers no longer spawn inside cathedral pillars (all escort/phase-add/
boss placements go through safePoint), safePoint has a guaranteed grid
fallback, player spawn is safe-pointed, and a stuck last-enemy failsafe
relocates far remaining enemies to the saint after 12s without a kill
(queue empty) so no room can softlock on an unreachable enemy.

## Night perfection slice (2026-12-29 late)
Pack-hunt enemy coordination: while an ally telegraphs a windup, other
non-brute enemies hold a 4.3u ring instead of dogpiling (fair, readable
pressure), while runners/mirrors pincer faster to support the attacker.
Snipers now respect stagger/hitstun (no free shots while staggered),
stream enemies no longer double-step through chase movement, queued
dodge/dash executes with priority instead of waiting behind a slash
cooldown, and weaving cancels slash recovery. Short portrait phones
(max-height 740px) get a tighter announcer/combo/caption/pause layout
with no collisions; score popups (ghost/gate/near-miss) are filtered
like attack popups — captions and bursts carry the feedback.

## Amazing-game slice (2026-12-29 night)
Trauma-squared tiered shake (fxoff reduces), draft-of-3 skip with teeth
(+18 essence/+6 halo, key 0, gamepad 4th slot) in both drafts, synergy
preview in the bullet-time aug draft, end screen near-miss next-rank goal,
2D-fallback banner under HUD/screens, and NO exit/cash-out doors or buttons
anywhere — branch doors only. Research: saint-decem-swarm/amazing-game.md.
Roguelike floor graph: branch doors offer loot/elite/shrine/relic/rest/shop with risk labels, minimap shows route-ahead node glyphs, rest heals, shop trades 40 essence for a draft, floors escalate by loop/die.
Endless acts: 4 floors + boss floor per act (5 total), then next cycle with district rotation (all 5 districts), seed variation, die/quota/elite/boss scaling, +30 essence/heal act reward, run ends only by death. HUD case line shows act/floor/boss distance.
Boss roster: 6 named bosses (Herald/Thorn Mother/Bell Widow/Mirror Saint/Gold Tithe/Train Conductor), seed/cycle pick, no immediate repeat, distinct adds/nova/speed/HP/color/heal.
Art style: WET DOSSIER / TAPE-10 NOIR — black/bone/silver/blood/sick gold, magenta/teal accents only, wet stone/chrome thorns/torn paper/rose glass, dossier stamps, clock serif+mono, tall symbol enemies, boss broken-clock halo, no purple gradients/neon clutter. Code-authored only.
