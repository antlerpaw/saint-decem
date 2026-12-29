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
