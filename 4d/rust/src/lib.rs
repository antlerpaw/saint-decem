//! SAINT DECEM core logic — Rust/WASM supremacy slice.
//! Pure integer math, no deps, deterministic. JS fallback mirrors every export.

/// Combo multiplier tiers: x2@10 x3@25 x4@50.
#[no_mangle]
pub extern "C" fn combo_mul(chain: i32) -> i32 {
    if chain >= 50 { 4 } else if chain >= 25 { 3 } else if chain >= 10 { 2 } else { 1 }
}

/// Deterministic LCG step (same constants as PawLang proof mirror).
#[no_mangle]
pub extern "C" fn rng_next(seed: i32) -> i32 {
    let x = (seed as i64).rem_euclid(1_000_003);
    let y = (x * 1_103_515_245 + 12_345).rem_euclid(2_147_483_647);
    y as i32
}

/// Roulette pick 0..=3 from seed: 0 Rose Storm, 1 Time Stops, 2 Essence Rain, 3 Petal Bomb.
#[no_mangle]
pub extern "C" fn roulette_pick(seed: i32) -> i32 {
    rng_next(seed).rem_euclid(4)
}

/// Move damage x10. move_id: 0 jab, 1 hook, 2 launcher, 3 sweep, 4 roundhouse.
/// crit x3, counter x2 (stacks), DIE adds +4%/level aggression bonus to saint risk pay.
#[no_mangle]
pub extern "C" fn damage_calc(base_x10: i32, move_id: i32, crit: i32, counter: i32, die: i32) -> i32 {
    let move_mul = match move_id { 0 => 80, 1 => 120, 2 => 150, 3 => 110, 4 => 200, _ => 100 };
    let mut dmg = base_x10 as i64 * move_mul as i64 / 100;
    if crit != 0 { dmg *= 3; }
    if counter != 0 { dmg *= 2; }
    dmg = dmg * (100 + (die.clamp(1, 5) - 1) as i64 * 4) / 100;
    dmg as i32
}

/// LEVEL DIE transition: clean room +1, hurt -1, taunt roll may +1. Clamped 1..=5.
#[no_mangle]
pub extern "C" fn die_next(die: i32, clean: i32, hurt: i32, taunt_roll: i32) -> i32 {
    let mut d = die;
    if clean != 0 { d += 1; }
    if hurt != 0 { d -= 1; }
    if taunt_roll != 0 { d += 1; }
    d.clamp(1, 5)
}

/// Essence value: val * mul_x10/10, ghost door doubles. Min 1.
#[no_mangle]
pub extern "C" fn essence_value(val: i32, mul_x10: i32, ghost: i32) -> i32 {
    let mut v = (val as i64 * mul_x10 as i64 / 10) as i32;
    if ghost != 0 { v *= 2; }
    if v < 1 { 1 } else { v }
}

/// Guard break: blocked hits needed falls as DIE rises (aggression cracks guard faster).
#[no_mangle]
pub extern "C" fn guard_break_hits(die: i32) -> i32 {
    (5 - die.clamp(1, 5)).max(2)
}

/// Juggle bonus score for keeping an enemy airborne.
#[no_mangle]
pub extern "C" fn juggle_bonus(air_hits: i32) -> i32 {
    air_hits.max(0) * 40
}

/// Rank index 0 D .. 5 SS from score.
#[no_mangle]
pub extern "C" fn rank_of(score: i32) -> i32 {
    if score >= 20000 { 5 } else if score >= 12000 { 4 } else if score >= 7000 { 3 }
    else if score >= 4000 { 2 } else if score >= 1800 { 1 } else { 0 }
}

/// Hitstop tier ms by damage x10 and kill flag: bigger hits freeze harder.
#[no_mangle]
pub extern "C" fn hitstop_ms(dmg_x10: i32, kill: i32) -> i32 {
    let base = if dmg_x10 >= 60 { 110 } else if dmg_x10 >= 30 { 80 } else if dmg_x10 >= 15 { 55 } else { 35 };
    base + if kill != 0 { 45 } else { 0 }
}

/// TOMORROW-NEW evolution core: rooms, enemies, loot, boss, pulses in Rust.
/// Room quota by type: 0 combat 1 branch 2 loot 3 elite 4 boss 5 runner.
#[no_mangle]
pub extern "C" fn room_quota(kind: i32, level: i32, room_idx: i32) -> i32 {
    match kind { 2 => 0, 4 => 1, 3 => 5 + level, 1 => 5 + level, 5 => 8 + level,
        _ => 6 + level * 2 + room_idx }
}
/// Enemy HP x10 by kind: 0 imp 1 runner 2 shield 3 sniper 4 brute 5 boss 6 lancer 7 mirror 8 bell.
#[no_mangle]
pub extern "C" fn enemy_hp_x10(kind: i32, room: i32, die: i32) -> i32 {
    let base = match kind { 1 => 16, 2 => 40, 3 => 20, 4 => 70, 5 => 340,
        6 => 26, 7 => 34, 8 => 90, _ => 14 };
    base + room.max(0) * if kind == 4 || kind == 5 || kind == 8 { 7 } else { 1 } + (die.clamp(1,5)-1) * 2
}
/// Score value by enemy kind and DIE.
#[no_mangle]
pub extern "C" fn score_value(kind: i32, die: i32) -> i32 {
    let base = match kind { 5 => 1500, 4|8 => 300, 3|7 => 200, 6 => 150, _ => 100 };
    base * (100 + (die.clamp(1,5)-1) * 10) / 100
}
/// Halo charge x10 from essence value.
#[no_mangle]
pub extern "C" fn essence_halo_x10(val: i32, rate_x10: i32) -> i32 {
    (val.max(0) * 1 * rate_x10.max(0) / 10).max(0) /* halo drip tiny, skill pays */
}
/// Pulse kind 0..4 deterministic from count+seed (wave, essence, draft, mutation, elite).
#[no_mangle]
pub extern "C" fn pulse_kind(count: i32, seed: i32) -> i32 {
    if count <= 3 { count % 5 } else { rng_next(seed + count * 131).rem_euclid(5) }
}
/// Boss phase 1..3 from hp percent.
#[no_mangle]
pub extern "C" fn boss_phase(hp_pct: i32) -> i32 {
    if hp_pct > 66 { 1 } else if hp_pct > 33 { 2 } else { 3 }
}
/// Spawn cap alive by DIE and floor.
#[no_mangle]
pub extern "C" fn spawn_cap(die: i32, level: i32) -> i32 {
    (4 + die.clamp(1,5) + level.clamp(0,4)).min(12)
}
/// Loot orb count for a kill kind.
#[no_mangle]
pub extern "C" fn loot_orbs(kind: i32) -> i32 {
    match kind { 5 => 32, 4|8 => 11, 7 => 6, 6 => 5, _ => 7 }
}
/// Door / floor clear bonus.
#[no_mangle]
pub extern "C" fn clear_bonus(level: i32, room_idx: i32, clean: i32) -> i32 {
    200 + level.max(0) * 100 + room_idx.max(0) * 25 + if clean != 0 { 150 } else { 0 }
}
/// Combo decay window ms grows with chain (dopamine keeps flowing).
#[no_mangle]
pub extern "C" fn combo_decay_ms(chain: i32) -> i32 {
    (2000 + chain.max(0).min(50) * 30).min(3500)
}
/// Aug draft rarity roll 0 common 1 rare 2 epic from seed.
#[no_mangle]
pub extern "C" fn aug_rarity_roll(seed: i32) -> i32 {
    let r = rng_next(seed).rem_euclid(100);
    if r >= 90 { 2 } else if r >= 60 { 1 } else { 0 }
}
/// Room modifier 0 none 1 gold rush 2 thorn storm 3 quiet tape 4 halo rain.
#[no_mangle]
pub extern "C" fn room_modifier(seed: i32, level: i32, room_idx: i32) -> i32 {
    if room_idx == 0 { 0 } else { rng_next(seed + level * 1009 + room_idx * 77).rem_euclid(5) }
}
