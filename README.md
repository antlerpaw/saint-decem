# SAINT DECEM — 10-second arena slasher

Decem means ten. Ten seconds is a religion.
Swipe to slash. Tap to dodge. Ten seconds to live.

Slapjam #4 (theme: 10 Seconds). Portrait mobile browser, single `index.html`, English only, hand-drawn canvas/SVG, zero AI graphics, original everything.

## How to play
- **Swipe / drag** — slash through thorn imps in the swipe direction. Chain kills: x2 at 10 chain, x3 at 25.
- **Tap anywhere / big DODGE button / Space** — dodge. Tap at the last instant (red telegraph) for PERFECT DODGE slow-mo and gold crit slashes.
- Kills burst into essence orbs that vacuum to you.
- **SAINT ROULETTE** (R) — when full: Rose Storm, Time Stop, or Essence Rain. Always good.
- Every case lasts exactly **10.0 seconds**. Survive it, then choose **1 of 3 upgrades** (10 total, they stack) or cash out: CLOSE THE CASE.
- **LEVEL DIE** rises when you clear clean, drops when you are hit. Endless escalation: play 10 seconds or chase SS Tenth Miracle for hours.
- Ranks D Dust, C Thorn, B Petal, A Halo, S Saint Decem, SS Tenth Miracle. Stamps and best persist in localStorage.
- Desktop: drag to slash, arrows/WASD slash, Space dodge, R roulette, 1-3 pick upgrade. Mute button in HUD. Reduced-motion respected.

## Proof
Run `python3 validate.py` — checks branding, mechanics strings, JS syntax, zip root/hash. Zip: `saint-decem.zip` (index.html at root).
Unverified: real-phone portrait playtest, sound on device, 60fps on device.

## v2 (Osaka playtest fixes)
Unmistakable dodge (tap anywhere short, big DODGE button flashes gold "DODGE NOW!" in the perfect window, gold ring on the saint), stamp press animation with name held, "CHOOSE AUGMENT — CONTINUE" draft label, no text selection / touch scrolling, enemies spawn below the HUD, SOUND label unclipped, CASE ARCHIVE evidence locker (stamps + cases closed), chain multiplier tier shown with next tier. Swarm slices: SaintAudio slash pitch ladder (+1 semitone/combo) and 120 BPM 10s loop with master compressor, telegraph budget max 3, shielded acolytes + censer snipers with slashable shots, 30 case-file one-liners.

## v2.1 (Osaka retest fixes)
Stamp earn is never silent: press toast (visible even with reduced motion) + name + "STAMP FILED — THANK YOU" caption, plus a stamp line on the draft/end panels and earn instructions in the archive. Rank thresholds are plain score (S at 10,000, SS at 20,000, ladder on title) and older saves backfill stamps/archive from best score, so a 10,230 run files Rank S. Text selection/callout/context menu blocked. Enemies spawn and stay clear of HUD/caption/buttons. Archive rows show how to earn each stamp; stats separate cases closed (this run / all runs) from highest case reached. Non-perfect dodge gives caption feedback (too early vs clean step). Draft copy is plain ("CHOOSE 1 UPGRADE", exact upgrade effects). Sound button reads SOUND: ON/OFF with aria-pressed. Title fills 390x844 (rank ladder, stamps/best above buttons, small-height shrink).

## itch.io copy
**SAINT DECEM — a 10-second arena slasher.** Decem means ten. Ten seconds is a religion.
Swipe to slash thorn imps. Tap at the last instant to dodge into slow-mo. Kills burst into essence that vacuums to you; chain them for x2/x3, fill the Saint Roulette, and survive the case — every case is exactly ten seconds. Then choose 1 of 3 upgrades, cash out, or open the next case and bleed on schedule. Endless escalation, ranks D to SS Tenth Miracle, case-file dossier between waves. Portrait, one thumb, ten seconds or an hour. Pray fast.
Tags: action, arena, slasher, roguelite, portrait, mobile, score-attack, 10-seconds, visual-kei, roses.
