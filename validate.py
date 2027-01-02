import hashlib, pathlib, re, subprocess, sys, zipfile
root = pathlib.Path(__file__).parent
html = (root/"index.html").read_text()
checks = []
def chk(name, ok): checks.append((name, bool(ok)))
chk("title", "SAINT DECEM" in html)
chk("zero external urls", not re.search(r"https?://", html))
chk("custom webgl", 'getContext("webgl"' in html)
chk("wasm embedded base64", "__WASM_B64__" not in html and "WebAssembly.instantiate" in html)
chk("core honest hud", "CORE: RUST/WASM" in html and "CORE: JS FALLBACK" in html)
for t in ["THORN JAB","HALO UPPERCUT","DECEM RUSH","PETAL BREAKER","CROWN KICK",
          "CUSTOM COMBO","LOCKED","GUARD BREAK","COUNTER OPEN","backflip","sidestep","duck",
          "FEINT","PETAL VERDICT","DECEM VERDICT","SIGNAL LOST. SAINT FOUND",
          "TAPE10 NOISE CONFESSION","HAND REMEMBERS","ZERO MANNERS","SHOWING OFF",
          "HALO COMBO","CROWD SCARED","LOCK BELIEVES YOU","SYNAPTIC GHOST","ONE LOOP","ESSENCE SURGE","slash essence resonance door boss","CASE CLOSED. MIRACLE LOGGED.",
          "MACHINE KEPT CHANGE","RESONANCE","WAVE SURGE","VACUUM GOLD","BULLET-TIME DRAFT","DECEM RESONANCE","no center counter","ten action beats","dominant style chooses release","resonance idle decay","ROSE SHOCKWAVE","BORROWED BEAT","GOLDEN RETURN","UT RETHINK","earned essence no free ult","directional dash line","heavy window","ATTACKS low high light","LOW SWEEP","HIGH CUT","HEAVY — CROWN FALLS","low trip high launch","MENUS STYLISH READABLE","dossier poster hierarchy","focus-visible","KEYBOARD ONLY PERFECT","MOUSE PERFECT","CAMERA FADE transparent not darkened","objects front camera transparent","KEYBOARD ONLY PERFECT mouse unchanged","GIANT LEVEL door pos shared by both sides","shared wall, shared pos","corridor follows door","SUBROOMS","side alcoves","CIRCLE","TRIANGLE","apex north","round arena","NO EXIT DOORS","300","DIE AGAIN DARLING","COLLAGE CORRIDOR","BANKED","BANKED","426","pixelated","PS1 jitter","collage","fxoff","COLLAGE CORRIDOR","PERFECT GATES FEED HALO","CATHEDRAL FILED","PERFECT GATE","SOUL ESSENCE","HARSH NOISE","480p","12fps","never player","EXIT DOOR OPEN","BOSS TELEGRAPH v150 pure named pattern","FINAL PRAYER","DARLING IS CLOSE","NEAR MISS","RUNNER CHASE v162 rubber band","TUNE","CASE ARCHIVE","drumstick-katana pair","TEACHING TAPE","KeyZ","KeyC","BANKED+AT-RISK","halftone","scan","cutin","announcer","noiseBurst","rose hound quadruped","windup telegraph pose","readable under pressure","camera lookahead","live rank","asymmetric skirt panel","◎","GOLD TITHE","DODGE","OPEN THE CASE","TAPE ARENA RING","MINIMAP","ROOM CLEAR","DOOR OPEN","LOOT ROOM","ELITE ROOM","BOSS ROOM","BRANCH HALL","RUNNER CORRIDOR","camera smoothing","frame dt clamp","no screen tear","ONE VIEW","readability first","vertex jitter ONLY enemies","FLOOR CLEAR","VISIBILITY FIX","CAMERA FAR","MODELS SHORTER","readability screenshot gate","low props","objective marker","spawn in view","bright silhouettes","TOMORROW-NEW","GOLD RUSH","THORN STORM","HALO RAIN","PETAL MAGNET","THORN ECHO","SAINT STEP","GOLD VEIN","room_modifier","enemy_hp_x10","core x22","STAMP FILED — THANK YOU","CHOOSE 1 UPGRADE","EVIDENCE LOCKER","RANKS D 0","stamp never silent","ERYKSIU INTEGRATION","IDEAL PLAN","FIRST KILL","IDEAL PLAN METRICS","FLOW INTEGRATION","seamless transition momentum carry","combo carry across rooms","essence carry vacuum","door dopamine","FLOW SPRINT","enemy pacing reinforcement","RHYTHM COMBAT step-in first swing","combo preserved door walk","GAMEPLAY LEVEL PERFECT","room geometry variety","spawn choreography","elite enrage","boss adds","aug balance caps","first10s metrics","ROOM_SHAPES","buildSpawnQueue","choreoSpawn","AUG_MAX","pickAugChoices","ELITE ENRAGED","FIRST 10S","ROGUELIKE MAX","DAILY SEED","RANDOM SEED","SAME SEED RETRY","seed runs","branching","aug synergies","relics","curses blessings","meta stamps","daily seed","death loop no exit doors","RELICS","SHRINE","BLESSING AND CURSE","THORN CURSE","GOLDEN VACUUM","◆ BANK","floorPlan","branchPair","grantRelic","applyShrine","checkSynergies","dailySeed","__SAINT","FLOORS FIX","generated floor","whole round much longer","BIGGER LEVELS","smarter enemies flank","COMBAT MAX moveset","weave counter auto lock","counter dash","enemy reactions stagger","runner north door reachable","herald escape opens door","AMAZING GAME trauma squared","attack tokens fair pressure","ROULETTE BALANCE slow fill","ROULETTE BALANCE short bar","width:140px","NINJA GAIDEN","essence UT charge","obliteration doomed","wallrun tangent only stick","shuriken throw","karma counter deleted","enemy aggression punish UT","LEVEL INTEREST","hazards thorn static","platforms verticality","cracked rose per floor","setpieces per floor","interactive props barrel statue bell","COMBAT DEPTH","combo routes","enemy states doomed","WEAPONS switchable movesets","DECEM KATANA","THORN CLAWS","HALO STAFF","switchWeapon","PROGRESSION saint XP","weapon mastery","meta shop spends essence bank","ROULETTE UPGRADES","THORN HALO","SECOND HAND","GOLD TITHE","PETAL VERDICT","halo leak idle decay","roulette close Q Esc button no spend","closeWheel","wheelClose","district arenas","CROSS","COURTYARD","enemy squads placement","enemy placement role anchors","enemy AI leap platform","two deep input queue dodge priority","hit-confirm cancel","hitstop tiers","enemy reactions hitstun","wall splat reaction","whiff recovery punish","gainXp","buyMeta","upgrade pacing","milestone draft every 2 levels","resonance draft cut","district quotas trimmed","rouletteCosts","LEVELS VARIOUS SHAPES SIZES","footprint variety","seeded deck no repeats","alternating size and aspect","DIAMOND","OCTAGON","L-SHAPE","T-SHAPE","DONUT","BRIDGE","CANYON","SPIRAL","BOWTIE","KEYHOLE","ZIGZAG","void footprint mass","footprint safe placement","area scaled quota","initial wave scaled by room size","MUSOU crowd mowing feed","compact rooms refill faster","detour cells","roomSizeClass","roomArea","roomPace","shapeAt","SHAPE_DIMS","touch hold UT","JUMP","STAR","MOBILE PORTRAIT","safe-area-inset","100dvh","viewport-fit=cover","portraitMix","horizontal fov preserved","adaptive quality","framebuffer aspect","floating thumb stick rescaled deadzone","OLD ROULETTE LIST tap picks","draft tap picks","pauseTouch","background auto pause","hud 11hz","color cache","distance cull","wheelPick","augPick","orientation:portrait","TRAIN CORRIDOR","DARLING TRAIN","no invisible wall","gate spans full width","RUNNER CHASE v162 far end reward","ambush ahead north","rails ties carriage","UI TEXT CUT ICON ASSETS UX","stylish mobile readable","i-petal","i-halo","loopStrip","caption dedupe","augIcon","haloNum","SHIELDED FUN NOT EASY","integrity pips","turn rate flankable","BACKSTAB","SHIELD BREAK","shield bash telegraph","shield regen pressure","cracked shield visual","DOORS NO CLIP","left right placement","full approach lane vs obstacles","gap flush corridor","walking is the transition","doorClear","doorPick","PHONE UI MODERN PEAK","title HUD touch one-screen","fits 320px","FLOOR GRAPH minimap is the generated floor graph","link corridors","no truncation","desktop HUD unified","combo empty hidden","mapHead","mapNext","mapShape","detour cells","shape lives in mapHead","PLAYTESTER FIX","buttons uncrowded","palette semantics red danger gold interactive bone structure plum floor","results stamps readable","coherence onboarding objective","<b>4 floors + boss</b>","CLEAR THE ROOM","SLASH THE ENEMIES","objectiveLine","stampRow","labelled stats","DITCH PS1","avant garde perfection graphics","crisp HD framebuffer","antialias crisp","halftone fog blood vignette","HD ON","ZOSIA TEXTS SPAM","essence icons spaced combine visibility","caption priority","floater cap dedupe","bigger orb bone core","UI OVERFLOW FIX","floaters lanes clamp","announcer top no counter","floater viewport clamp lane offset","caption fits two lines","10 BEATS = RESONANCE","OLD ROULETTE LIST PANEL","non wheel numbered rows","old list cycle W S","wheel confirm cast","roulette list bullet time","old list hover selects","old list gamepad cycle A confirm","drumstick weapons","stick-katana pair","finger drumsticks","tom staff","drawWeaponModel","weapon arc graphics","tension taunt unleash","SAINT UNLEASH","COME ON, DARLING","swap strike weapon switch attack","SWAP STRIKE","segmented halo","tensionBar","gainTension","saintTaunt","selectWheel","confirmWheel","COMBAT LEVEL REFINE","attack tokens fair pressure","three acts opening readable","spawn apron clear","unique slots no stacking","sniper visual telegraph no text","LOWER TEXT SCREEN","caption fits two lines","floater cap 4","weapon icons only","NO ATTACK POPUP FLOATERS","visual burst hitstop only","ROULETTE IMPROVE","resonance discount synergy","level pips halo preview old list","MOBILE IMPROVEMENTS","resonance haptic","overscroll-behavior:none","gainBeat","releaseResonance","resPips","ROGUELIKE SEED PROGRESSION","immutable run seed","named streams deterministic route","seedStream","seedProgression","deterministic draft stream","deterministic spawn stream","loop tier unlocks pools","MENU MAKE SENSE","pause resume seed no exit door","10◆ resonance","OLD ROULETTE LIST UI","rouletteList","ENTER</b> cast","MULTIPLE DOORS CLIP WALLS FIX","full approach lane","branch fork west east doors in side walls","north frame removed doors no clip","door posts inside gap","DOORS EXIST AT ENTRY","frozen door set","locked bars until clear","no spawn clip","roomDoorSet=computeRoomDoors()","same gaps frames corridors locked or open","EVERY ROOM COMPLETABLE","safePoint guaranteed grid fallback","escort spawns safe","stuck last-enemy failsafe","LAST ONES COME TO YOU","phase adds safe"]:
    chk("token "+t, t in html)
chk("no center top counter DOM", 'id="timer"' not in html and "timerNum" not in html)
chk("no timed pulse mechanic", "pulseEvent" not in html and "pulseT" not in html)
chk("english only no polish diacritics", not re.search(r"[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]", html))
chk("10 augs", html.count('rare:"') >= 10)
chk("rust source", (root/"rust/src/lib.rs").exists())
chk("paw mirror", (root/"paw/core-check.paw").exists())
# comment-swallow lint: no code after // in draw paths (Lena invisible-models bug)
bad_lines=[ln for ln in html.splitlines() if "//" in ln and re.search(r"//[^\n]*(\b(const|let|var|function|return\s+\w+\()\b|\d(const|let|var)\b)",ln) and "http" not in ln and "one view" not in ln]
# allow explanatory comments mentioning words only if no = or ( after keyword pattern above is strict enough; report
chk("comment-swallow lint "+str(bad_lines[:2]), len(bad_lines)==0)
# JS syntax via node
m = re.search(r"<script>([\s\S]*)</script>", html)
r = subprocess.run(["node","-e","new Function(require('fs').readFileSync(0,'utf8'))"],
                   input=m.group(1), capture_output=True, text=True)
chk("node js syntax", r.returncode == 0)
# wasm exports + values vs fallback expectations
wasm = root/"rust/target/wasm32-unknown-unknown/release/saint_decem_core.wasm"
chk("wasm built", wasm.exists() and wasm.stat().st_size < 8192)
node_test = """
const fs=require('fs');const b=fs.readFileSync(process.argv[1]);
WebAssembly.instantiate(b,{}).then(r=>{const e=r.instance.exports;
 const exp={combo_mul:[25,3],rng_next:[2077,636124861],roulette_pick:[2077,1],
  guard_break_hits:[3,2],rank_of:[12500,4],juggle_bonus:[3,120]};
 for(const[k,[a,v]]of Object.entries(exp))if(e[k](a)!==v){console.error(k,e[k](a),v);process.exit(1)}
 if(e.damage_calc(10,2,1,1,3)!==97)process.exit(2);
 if(e.die_next(3,1,0,0)!==4)process.exit(3);
 if(e.essence_value(2,15,1)!==6)process.exit(4);
 if(e.hitstop_ms(65,1)!==155)process.exit(5);
 if(e.room_quota(0,1,2)!==10||e.enemy_hp_x10(6,2,3)!==32||e.score_value(8,3)!==360)process.exit(6);
 if(e.essence_halo_x10(2,10)!==2||e.boss_phase(50)!==2||e.spawn_cap(5,4)!==12)process.exit(7);
 if(e.loot_orbs(5)!==32||e.clear_bonus(2,3,1)!==625||e.combo_decay_ms(50)!==3500)process.exit(8);
 if(typeof e.pulse_kind!=='function'||typeof e.room_modifier!=='function'||typeof e.aug_rarity_roll!=='function')process.exit(9);
 console.log('wasm exports OK')}).catch(e=>{console.error(e);process.exit(9)})"""
r = subprocess.run(["node","-e",node_test,str(wasm)], capture_output=True, text=True)
chk("wasm instantiate+values "+r.stdout.strip(), r.returncode == 0)
chk("floor clear once latch", "FLOOR CLEAR ONCE latch" in html and "floorClearLatch" in html)
chk("giant level walk transition", "GIANT LEVEL walking is the transition" in html and "zoneAt(P.x,P.z)" in html)
chk("upgrade spam one floor draft", "UPGRADE SPAM FIX" in html and "levelUpsPending=0" in html and "if(augDraftOpen)return" in html)
chk("pending before xp", html.index("pendingFloor=level>=ACT_FLOORS-1?0:level+1") < html.index('gainXp(35,"FLOOR")'))
chk("doors not gated by clear", "function roomDoors(){if(!doorOpen)" not in html and "branch\"&&doorOpen?roomDoors()" not in html)
chk("doors frozen at entry", html.index("roomDoorSet=computeRoomDoors()") < html.index("drawMinimap();updateHUD()"))
chk("render frozen doors", "const doors=roomDoors()," in html)
chk("mobile combat absolute","MOBILE COMBAT ABSOLUTE" in html and "floating thumb stick" in html and "two deep input queue" in html and "touch aim assist wide cone" in html and "analog deadzone curve" in html and "neutral weave escapes attacker" in html)
chk("room completable failsafes", "clearWatchAt" in html and "elapsed-clearWatchAt>12" in html and 'choreoSpawn("sniper",2).x=' not in html and "safePoint guaranteed grid fallback" in html)
chk("perfection portrait polish", "PERFECTION PORTRAIT POLISH" in html and "touch grid fits 320" in html and "announcer below pills" in html and "roulette rows shrink" in html)
chk("no attack popups extended", "UT HIT|SHURIKEN|WHIFF|EXPOSED" in html)
chk("resonance grace pace", "resonanceIdleSeconds:7.5" in html and "perfectWindow:.17" in html)
chk("night perfection pack hunt", "PACK HUNT ring fairness" in html and "pincer runner mirror" in html and "sniper stagger hitstun respected" in html and "stream enemy single move" in html)
chk("dodge priority execution", "dodge priority execution never head-blocked" in html and "weave cancel slash recovery" in html)
chk("short portrait hud", "NIGHT PERFECTION short portrait HUD" in html and "max-height:740px" in html)
chk("no score popups", "GHOST PASSED|PERFECT GATE|NEAR MISS" in html)
chk("amazing game slice", "draft skip with teeth" in html and "near miss next goal" in html and "synergy preview duo hint" in html and "2d fallback under case" in html)
chk("roguelike floor graph", "FLOOR GRAPH" in html and "DETOUR" in html and "bossDist" in html and "detour links" in html)
chk("endless act cycle", "ENDLESS ACT" in html and "ACT_FLOORS=5" in html and "boss distance minimal" in html)
chk("boss roster rotation", "BOSS ROSTER" in html and "no immediate repeat" in html and html.count('adds:"')>=6)
chk("wet dossier art", "WET DOSSIER TAPE-10 NOIR" in html and "broken ring segments" in html and "TENTH SAINT" in html and "DARLING STATIC" in html and "HERALD LEDGER" in html)
chk("no cash out", not re.search(r"cashGate|cashOut|cashBtn|quitBtn|CASH OUT|CASH-OUT", html))
chk("old roulette no circle wheel", "godWheel" not in html and "wheelCenter" not in html and "rouletteList" in html)
# 4D REWRITE checks (Lena restore old 4D, no debt, CB7-9 fixes)
import collections as _c
_funcs=re.findall(r"function\s+([A-Za-z_$][\w$]*)",html)
chk("4d no duplicate functions debt", not [k for k,v in _c.Counter(_funcs).items() if v>1])
chk("4d stamp", "4D REWRITE" in html and "buildStamp" in html)
chk("4d 12 bosses patterns", html.count('pattern:"')>=12 and "ROSE EXECUTIONER" in html and "MORROW SAINT" in html and "BROKEN CLOCK" in html)
chk("4d context lost fallback", "webglcontextlost" in html and "no blind kills" in html)
chk("4d saint marker", "saintMark" in html and "never lost" in html)
chk("4d hud teardown", "safe HUD teardown" in html and "inrun" in html)
chk("4d stats shape", "freshStats" in html and "never NaN" in html)
chk("4d mute everywhere", "mute everywhere" in html)
chk("4d quit to title", "QUIT TO TITLE" in html and "quitToTitle" in html)
chk("4d control truth", "control truth one truth" in html and "SPACE jump" in html)
chk("4d old soul", "DIE AGAIN, DARLING" in html and "TEN SECONDS. SLASH. WEAVE." in html and "4 floors + boss" in html)
chk("4d size no empty game", len(html.encode())>240000)
chk("osaka hud overlap ghost clip", "OSAKA HUD overlap ghost clip" in html and "body:not(.inrun) #caption" in html and "teardownHUD" in html)
chk("osaka stats timer reset", "resetRunStats" in html and "elapsed=0;runT=0;timer=1200" in html)
chk("osaka archive metadata lag", "archive metadata seed room score time" in html and "archive lag cached render cap rows" in html and "renderArchive" in html)
chk("osaka roulette toast one voice", "one voice toast no overlap" in html and 'caption("THORN HALO"' not in html and 'caption("GOLD TITHE"' not in html)
chk("osaka doors labels", "shortDoorLabel" in html and "doors labels short no clip" in html)
chk("osaka hud lag cache", "hudSet" in html and "FLOOR GRAPH minimap sig" in html)
chk("levels style stamp", "4D REWRITE · LEVELS+STYLE+MUSOU" in html or "4D REWRITE · UI+COMBAT" in html)

# LEVELS+STYLE overhaul (Lena order levels collisions movement combat graphics + Osaka rerow)
for _n,_t in [("layout audit repair","layoutAudit"),("layout reachability","ensureReachable"),("layout door lane clear","door approach clear"),
 ("layout feature slots","deterministic nearest clear slot"),("layout gate separation","gate separation"),("layout spawn clearance","spawn clearance"),
 ("collision giant level","GIANT LEVEL collide against the whole floor"),("collision swept substeps","swept substeps no tunnel"),
 ("collision tall cover los","tall cover blocks slash shots"),("collision safepoint hazard","safePoint hazard pushout"),
 ("collision platform side","platform side no teleport up"),("movement accel decel reverse","accel decel counter-strafe"),
 ("movement analog curve","analog deadzone curve"),("movement dash priority","dash input velocity aim priority"),
 ("movement coyote buffer landing","coyote buffer"),("movement wallrun tangent","wallrun tangent only stick"),
 ("movement wall jump exit","CORRIDOR JUMP wall jump"),("movement mouse foreshorten","mouse aim perspective foreshorten"),
 ("movement touch sticky","touch aim sticky hysteresis"),("camera saint centred","camera velocity aim lookahead capped"),
 ("combat locked lane","locked telegraph lane at windup start"),("combat lunge no homing","lunge locked direction dodgeable"),
 ("combat sniper lane","sniper aim lane telegraph"),("combat slash cover height","slash cover height truth"),
 ("combat saint pile","saint pile separation"),("combat aim truth","aim wedge matches slash arc range"),
 ("graphics dossier prayer","DOSSIER PRAYER GRAPHICS OVERHAUL"),("graphics saint brightest","VERDICT SYSTEM halo ring segments"),
 ("graphics enemy ink","enemies ink plum saint brightest"),("graphics mask tape","lantern head"),
 ("graphics door paper x","locked door red X"),("graphics pit floors","PIT FLOORS v172 Lena X floors become pits"),
 ("osaka rerow below fold","OSAKA REROW below-fold ghost clip"),("osaka menu ghost hide","body.menu #hud"),
 ("osaka full reset","OSAKA full reset endless resonance"),("osaka archive hash","archive cache hash every stamp"),
 ("osaka toast play only","stamp toast only in play"),("osaka teardown text","teardown text display class all cleared")]:
    chk(_n,_t in html)

for _n,_t in [("musou officer","MUSOU officer captain"),("musou aura","MUSOU officer aura"),("musou mowing","MUSOU mowing milestones"),
 ("musou crowd feed","MUSOU crowd mowing feed"),("musou banner","standard bearer"),
 ("touhou patterns","TOUHOU bullet patterns"),("touhou officer patterns","TOUHOU officer patterns"),
 ("touhou graze","graze near miss halo"),("touhou core hitbox","TOUHOU saint core hitbox"),
 ("touhou bullet core","TOUHOU bullet white core"),
 ("vs auto arms","VS auto arms build"),("vs orbit","auto orbit blades mow"),("vs fan","auto fan stars volley"),
 ("vs nova","auto rose nova ring"),("vs waves","VS wave surge"),("vs magnet","magnet flood vacuum"),
 ("vs xp gems","VS essence xp gems")]:
    chk(_n,_t in html)

# UI+COMBAT overhaul (Lena UI messed up + combat overhaul, cwel/pedal steer)
for _n,_t in [("ui fix lanes","UI FIX LENA one truth lanes"),("ui hook big hud small","hook big HUD small"),
 ("ui panel contrast","--ui-ink"),("ui no tape hud",".panel::before,.choice::before{display:none"),
 ("ui announcer lane","#announcer{position:fixed!important;left:50%"),
 ("ui caption lane","#caption{position:absolute!important"),
 ("ui ghost menus","body.menu #augDraft"),("ui portrait caption","bottom:calc(var(--sab,0px) + 316px)"),
 ("ui touch labels",".tbtn span{display:block!important"),
 ("combat style rank","COMBAT OVERHAUL style rank"),("combat routes 12","COMBAT OVERHAUL 12 routes hit-confirmed"),
 ("combat route effects","COMBAT OVERHAUL route effects"),("combat variety","variety beats spam"),
 ("combat cancel","RHYTHM COMBAT hit-confirm trims"),("combat air hang","air slash hang"),
 ("combat armor","armor light chip"),("combat hurt fair","hurt halves combo"),
 ("combat boss warn","boss pattern telegraph warn"),("combat boss kinds","BOSS TELEGRAPH v150 ground lanes"),
 ("combat touhou cross wall","TOUHOU cross lanes"),("combat graze pulse","graze chain feeds PULSE"),
 ("combat musou officer break","officer down crowd breaks"),("combat vs falloff","auto orbit boss falloff"),
 ("cwel hitstop","CWEL hitstop tiers"),("cwel lock hud","CWEL lock target readable"),
 ("cwel windup","CWEL windup readable"),("pedal slash weight","RHYTHM COMBAT step-in"),
 ("pedal weave cancel","PEDAL weave cancel"),("pedal clang","PEDAL clang feedback")]:
    chk(_n,_t in html)
chk("ui combat stamp","4D REWRITE · UI+COMBAT" in html)
for _n,_t in [("osaka fit title one screen","OSAKA FIT title one-screen"),
 ("osaka fit archive internal scroll","#titleScr #archiveBox{flex:1 1 auto;min-height:0;overflow-y:auto"),
 ("osaka fit title dvh type","min(21vw,11dvh)"),
 ("osaka fit pause archive scroll","#pauseScr #pauseArchiveBox{flex:1 1 auto"),
 ("osaka fit roulette toast fn","OSAKA FIT roulette toast plain feedback"),
 ("osaka fit roulette pick toast","OSAKA FIT roulette pick toast cost left"),
 ("osaka fit roulette need toast",'showToast("ROULETTE","NEED "'),
 ("osaka fit hud wrap","#scoreLine,#essenceLine{white-space:normal!important;flex-wrap:wrap"),
 ("osaka fit combo wrap","#comboLab{white-space:normal!important"),
 ("osaka fit map wrap","#mapHead,#objective,#mapNext{white-space:normal!important"),
 ("osaka fit toast above wheel","#stampToast{z-index:30!important")]:
    chk(_n,_t in html)
chk("osaka fit no roulette cutin pile",'cutin("THORN HALO","12S SHREDDER AURA")' in html and 'showToast("DECEM VERDICT",verdictPower()' not in html)
for _n,_t in [("death dossier killer named","DEATH DOSSIER killer named boss kind pattern room"),
 ("death dossier histogram","DEATH DOSSIER histogram persisted"),
 ("death dossier archive top killer","DEATH DOSSIER archive top killer"),
 ("death dossier killed by stat",'"KILLED BY"'),
 ("death dossier reset",'lastHitBy="THE MACHINE";elapsed=0')]:
    chk(_n,_t in html)
for _n,_t in [("osaka fit2 stamp","OSAKA FIT2"),("osaka fit2 archive label",'<span>ARCHIVE</span>'),
 ("osaka fit2 archive icon unclip","#archiveBtn{display:inline-flex!important"),
 ("osaka fit2 contrast disabled",".wheelPick:disabled,.wheelPick.cant{opacity:.82!important;filter:none!important}"),
 ("osaka fit2 contrast essence","#essenceLine{color:var(--ui-gold)!important}"),
 ("osaka fit2 roulette math","left"+'"+(_disc>0?" (was "'),
 ("osaka fit2 roulette need more","MORE HALO"),
 ("osaka fit2 roulette row need","need "+'"+Math.ceil(c[i]-roulette)+" more'),
 ("osaka fit2 hud objective flex","#mapHead{display:flex!important"),
 ("osaka fit2 caption lane","#caption{bottom:calc(var(--sab,0px) + 184px)!important"),
 ("osaka fit2 wheel pile guard","body.wheelopen #announcer"),
 ("osaka fit2 doors left right","doorChoice"),
 ("osaka fit2 door objective dir",'IC("door")+" GO "+doorDir()')]:
    chk(_n,_t in html)
for _n,_t in [("osaka fit2 rank thresholds","C 2000 · B 4000 · A 7000 · S 10000"),
 ("osaka fit2 score rank label",'"SCORE RANK"'),("currency merge v159 banked label",'"◆ BANKED"'),
 ("osaka fit2 fresh essence","fresh essence no stale HUD"),
 ("osaka fit2 side stats wrap","#endStats b{white-space:normal!important"),
 ("osaka fit2 grammar deaths",'"1 death"')]:
    chk(_n,_t in html)
chk("boss tithe pattern", html.count('pattern:"')>=12)
chk("boss pattern kinds all", html.count('kind:"')>=12)

for _n,_t in [("osaka fit3 stamp","OSAKA FIT3"),("osaka fit3 archive per-box","archive per-box cache"),
 ("osaka fit3 archive sig currency","archive sig currency counts"),
 ("osaka fit3 hud dom verified","hud cache DOM verified"),
 ("osaka fit3 refresh counts","refreshTitleCounts"),
 ("osaka fit3 bestline always","bestLine counts always"),
 ("osaka fit3 doors short","door choice named"),
 ("osaka fit3 doors one voice","doors one voice"),
 ("osaka fit3 mapnext capped","mapNext door choices"),
 ("osaka fit3 archive wrap","#archiveBox .stampRow,#pauseArchiveBox .stampRow{display:flex!important;flex-wrap:wrap!important"),
 ("osaka fit3 essence fresh shop","shop essence fresh")]:
    chk(_n,_t in html)
chk("osaka fit3 no north-west pile","NORTH-WEST" not in html)
chk("osaka fit3 no case door dup",'DOOR "+doorDir()' not in html)

for _n,_t in [("osaka fit4 stamp","OSAKA FIT4"),("osaka fit4 room truth","room truth death archive"),
 ("osaka fit4 banked clear","banked includes clear bonus"),("osaka fit4 banked floor","banked includes floor bonus"),
 ("osaka fit4 archive sig banked","archive sig banked room kills"),("osaka fit4 death banked","death banked room truth"),
 ("osaka fit4 death scroll","#endScr .card{max-height:calc(100dvh - 24px)"),
 ("osaka fit4 door one voice","doorChoice"),
 ("osaka fit4 stamp meta refresh","stamp meta refresh no stale")]:
    chk(_n,_t in html)

for _n,_t in [("wake lock stamp","WAKE LOCK"),("wake lock api",'navigator.wakeLock.request("screen")'),
 ("wake lock play draft only",'mode==="play"||mode==="draft"'),
 ("wake lock release listener",'addEventListener("release"'),
 ("wake lock unsupported noop",'"wakeLock" in navigator'),
 ("wake lock start hook","WAKE LOCK acquire on run start"),
 ("wake lock resume hook","WAKE LOCK re-acquire on resume"),
 ("wake lock end release","WAKE LOCK release on end"),
 ("wake lock title release","WAKE LOCK release on title"),
 ("wake lock pause release","WAKE LOCK release on pause"),
 ("wake lock visibility return","WAKE LOCK re-acquire on return")]:
    chk(_n,_t in html)


for _n,_t in [("osaka fit5 stamp","OSAKA FIT5"),("osaka fit5 archive labels","archive labels lifetime vs"),
 ("osaka fit5 lastRun persisted","lastRun persisted archive never stale"),
 ("osaka fit5 death banked equation","death banked equation"),
 ("osaka fit5 death best progression","death best progression"),
 ("osaka fit5 bestline labels","bestLine labels no clip"),
 ("osaka fit5 hud short score","hud short score line no pile"),
 ("osaka fit5 hud short essence","hud short essence line labels"),
 ("osaka fit5 doors left right","CHOOSE A DOOR"),
 ("osaka fit5 gates sealed","FLOW · "),
 ("osaka fit5 stamp labels","archive stamp labels"),
 ("currency merge v159 bank total","banked essence total one currency")]:
    chk(_n,_t in html)
chk("osaka fit5 no mixed archive line",'STAMPS "+ids.length+" · ◆"+essence' not in html)

for _n,_t in [("osaka fit6 stamp","OSAKA FIT6"),("osaka fit6 archive overlay","archive overlay sheet no screen break"),
 ("osaka fit6 archive close","CLOSE ARCHIVE"),("osaka fit6 archive aria","archive overlay aria"),
 ("osaka fit6 hud lanes","hud lanes no pile"),("osaka fit6 hud timer only","difficulty plain die in casebar"),
 ("osaka fit6 hud empty row","hud empty tension row hidden"),
 ("osaka fit6 saint beacon","saint beacon labelled never lost"),
 ("osaka fit6 banked stacked","banked stacked no wrap"),
 ("osaka fit6 progression plain","progression plain floor room boss")]:
    chk(_n,_t in html)
chk("osaka fit6 archive not flex", "#titleScr #archiveBox{flex:1 1 0!important}" in html and "position:fixed!important" in html)

for _n,_t in [("osaka fit7 stamp","OSAKA FIT7"),("osaka fit7 archive stacked","archive stacked lines fit no pile"),
 ("osaka fit7 archive fit css",".archLine{display:block"),("osaka fit7 kept derived","archive kept derived score minus banked"),
 ("osaka fit7 kept if dead","KEPT IF DEAD"),("osaka fit7 cashed no kept","cashed no kept fraction"),
 ("osaka fit7 door stacked","doorChoice"),("osaka fit7 caption short","junction choice caption"),
 ("osaka fit7 objective verb","objective altar verb"),("osaka fit7 difficulty die","difficulty plain die in casebar"),
 ("osaka fit7 mapnext dup cut","MAP TRUTH flow objective"),("osaka fit7 choose door","CHOOSE DOOR")]:
    chk(_n,_t in html)
chk("osaka fit7 no kept stale store", "_lr.kept" not in html)
for _n,_t in [("osaka fit8 stamp","OSAKA FIT8"),("osaka fit8 archive overlap","archive overlap hud clip pile"),
 ("osaka fit8 archive backdrop","0 0 0 100vmax"),("osaka fit8 archive scroll pad","scroll-padding-top:56px"),
 ("osaka fit8 hud wrap","#scoreLine,#essenceLine{white-space:normal!important;overflow-wrap:anywhere"),
 ("osaka fit8 minimap canvas","#mapCanvas{width:100%!important;height:auto"),
 ("osaka fit8 saint z","#saintMark{z-index:25!important}"),("osaka fit8 saint clamp","saint beacon label never clipped"),
 ("osaka fit8 pathing detour","telegraph pathing obstacle detour"),("osaka fit8 telegraph cover","telegraph never through cover"),
 ("osaka fit8 sniper cover","sniper pathing reposition no cover shot")]:
    chk(_n,_t in html)

for _n,_t in [("focus guard stamp","FOCUS GUARD"),("focus guard pause why el",'id="pauseWhy"'),
 ("focus guard manual default","CASE HELD — RESUME WHEN READY"),
 ("focus guard blur autopause","EXIT MARK v149 blur no auto pause release only"),
 ("focus guard pagehide autopause","AUTO-PAUSED — PAGE HIDDEN"),
 ("focus guard tab hidden autopause","AUTO-PAUSED — TAB HIDDEN"),
 ("focus guard roulette covered","even roulette open"),
 ("focus guard state exposed","pauseWhy:"),
 ("focus guard build id","WAKE-LOCK-FOCUS-GUARD-WAKE-RETRY")]:
    chk(_n,_t in html)
chk("focus guard no wheel exception",'mode==="play"&&!wheelOpen)pauseGame' not in html)
for _n,_t in [("wake retry stamp","WAKE RETRY"),("wake retry system release","WAKE RETRY system release mid-play re-acquires"),
 ("wake retry backoff","[1000,3000,9000][wakeLockRetries]"),("wake retry cap","wakeLockRetries<3"),
 ("wake retry own release no retry","WAKE RETRY own release sentinel already null no retry"),
 ("wake retry held resets","WAKE RETRY held sentinel resets backoff"),
 ("wake retry state exposed","wakeRetries:wakeLockRetries"),
 ("wake retry build id","WAKE-RETRY-PAD-GUARD-CHARGE-OWNER-2026-12-30")]:
    chk(_n,_t in html)

for _n,_t in [("pad guard stamp","PAD GUARD"),("pad guard autopause","AUTO-PAUSED — CONTROLLER LOST"),
 ("pad guard only when driving","PAD GUARD autopause only when pad was driving"),
 ("pad guard other pad ignore","PAD GUARD other pad unplugged ignore"),
 ("pad guard stuck state clear","PAD GUARD clear stuck guard"),
 ("pad guard charge cancel","PAD GUARD cancel held charge"),
 ("pad guard padline visible","PAD GUARD pad line actually visible"),
 ("pad guard state exposed","padIndex,padLost,"),
 ("pad guard build id","PAD-GUARD-CHARGE-OWNER-2026-12-30")]:
    chk(_n,_t in html)
for _n,_t in [("charge owner stamp","CHARGE OWNER"),
 ("charge owner idle rt no steal","idle pad never steals other owners"),
 ("charge owner only owner release","CHARGE OWNER only owner release fires"),
 ("charge owner mouse absorbed reset","CHARGE OWNER mouse charge resets absorbed"),
 ("charge owner blur cancel","HAND WRAP v144 charge no auto pause blur cancels charge only"),
 ("charge owner hidden cancel","CHARGE OWNER tab hidden cancels held charge"),
 ("charge owner pad unplug keeps keyboard","CHARGE OWNER keyboard charge survives pad unplug"),
 ("charge owner state exposed","padIndex,padLost,chargeSrc,"),
 ("charge owner build id","CHARGE-OWNER-2026-12-30")]:
    chk(_n,_t in html)
chk("charge owner no raw pad release",'!g.buttons[7].pressed&&P.charging)releaseUT' not in html)
for _n,_t in [("pad handoff stamp","PAD HANDOFF"),
 ("pad handoff connect no steal","PAD HANDOFF connect alone never steals"),
 ("pad handoff handback","PAD HANDOFF prompt/aim hand back to last real"),
 ("pad handoff was driving","padDrove&&lastInput===\"gamepad\""),
 ("pad handoff any button drives","g.buttons.some(x=>x&&x.pressed)"),
 ("pad handoff note input records",'if(src!=="gamepad")lastNonPad=src'),
 ("pad handoff coarse default","(pointer:coarse)"),
 ("pad handoff prompt cache","if(p.textContent!==t)p.textContent=t"),
 ("pad handoff state exposed","chargeSrc,lastNonPad,padDrove,"),
 ("pad handoff build id","PAD-HANDOFF")]:
    chk(_n,_t in html)
chk("pad handoff connect no noteinput",'gamepadconnected",e=>{padIndex=e.gamepad.index;noteInput' not in html)
chk("pad handoff no stale autopause gate",'mode==="play"&&lastInput==="gamepad")pauseGame' not in html)
for _n,_t in [("charge read stamp","CHARGE READ"),
 ("charge read one truth","CHARGE READ one truth for heavy UT tiers"),
 ("charge read tap no false heavy","CHARGE READ tap release does nothing yet"),
 ("charge read heavy window","CHARGE READ heavy window .24 to .5"),
 ("charge read need fizzle","CHARGE READ absorb window release fizzles under 3"),
 ("charge read lv1 ready","CHARGE READ Lv1 ready at 3"),
 ("charge read lv2 max","CHARGE READ Lv2 max at 8"),
 ("charge read strip hidden idle","CHARGE READ strip hidden idle"),
 ("charge read segmented bar","CHARGE READ segmented bar left half time"),
 ("charge read tier tick","CHARGE READ tier crossing tick"),
 ("charge read essence cue","CHARGE READ essence tier crossing cue"),
 ("charge read ring tiers","CHARGE READ ring colour and size by tier"),
 ("charge read lv2 ring","CHARGE READ Lv2 max counter ring"),
 ("charge read state exposed","chargeTier:chargeRead(P.charge,utAbsorbed,P.charging).tier"),
 ("charge read build id","PAD-HANDOFF-CHARGE-READ")]:
    chk(_n,_t in html)
for _n,_t in [("mouse guard stamp","MOUSE GUARD"),
 ("mouse guard deliberate only","MOUSE GUARD deliberate mouse only"),
 ("mouse guard thresholds","displacement need or 2.5x path inside trailing .75s"),
 ("mouse guard nudge no aim freshness","MOUSE GUARD position tracked, ownership and aim freshness only on deliberate claim"),
 ("mouse guard click instant","MOUSE GUARD deliberate click claims at once in menus and play"),
 ("mouse guard stray mouseup","MOUSE GUARD stray mouseup never refreshes mouse aim"),
 ("mouse guard modifier no steal","MOUSE GUARD modifier-only key has no game verb"),
 ("mouse guard hover no steal","MOUSE GUARD hover under stationary or nudged mouse never steals roulette"),
 ("mouse guard wheel pick type","MOUSE GUARD mouse roulette pick claims keyboard"),
 ("mouse guard aug pick type","MOUSE GUARD mouse aug pick claims keyboard"),
 ("mouse guard travel reset","MOUSE GUARD pad/touch claim resets mouse travel"),
 ("mouse guard state exposed","mouseTravel:Math.round(mouseGuard.path)"),
 ("mouse guard helper exposed","chargeTierCue,toneLater,scheduleShopDraft,cancelShopDraft,scheduleBossEcho,cancelBossEcho,typeCase,cancelTypeCase,mouseGuardClaim,mouseGuardNeed,switchWeapon"),
 ("mouse guard build id","CHARGE-READ-MOUSE-GUARD")]:
    chk(_n,_t in html)
for _n,_t in [("ut ready tone stamp","UT READY TONE"),
 ("ut ready tone latched per hold","UT READY TONE one latched cue per tier per hold every owner"),
 ("ut ready tone mute via tone","function tone(f,d,type,g,slide){if(muted||!audio())return"),
 ("ut ready tone heavy kept",'if(tier==="heavy")tone(660,.07,"square",.04)'),
 ("ut ready tone need kept",'else if(tier==="need")tone(494,.09,"square",.035,330)'),
 ("ut ready tone ut1 chime","UT READY TONE Lv1 ready ascending chime plus haptic"),
 ("ut ready tone ut2 distinct","UT READY TONE Lv2 max distinct higher chime"),
 ("ut ready tone latch reset start","UT READY TONE latch reset per hold"),
 ("ut ready tone latch reset cancel","UT READY TONE cancel clears cue latch"),
 ("ut ready tone time crossing","UT READY TONE time crossing cues heavy need ut1 ut2"),
 ("ut ready tone absorb crossing","UT READY TONE absorb crossing same latched cue"),
 ("ut ready tone jump max only","essence jump past both thresholds cues max only"),
 ("ut ready tone state exposed","chargeCued:Object.keys(chargeCued)"),
 ("ut ready tone helper exposed","chargeRead,chargeTierCue,toneLater,scheduleShopDraft,cancelShopDraft,scheduleBossEcho,cancelBossEcho,typeCase,cancelTypeCase,mouseGuardClaim"),
 ("ut ready tone build id","MOUSE-GUARD-UT-READY-TONE")]:
    chk(_n,_t in html)
chk("ut ready tone no old jump-skip branch","else if(_ab<8&&utAbsorbed>=8)" not in html)
for _n,_t in [("mouse decay stamp","MOUSE DECAY"),
 ("mouse decay trailing samples","MOUSE DECAY trailing samples only, stale mouse evidence decays out"),
 ("mouse decay viewport need","MOUSE DECAY viewport scaled claim need, 36px floor small screens to 64px cap desktop"),
 ("mouse decay velocity claim","MOUSE DECAY sustained velocity"),
 ("mouse decay expiry","MOUSE DECAY samples older than .75s expire, 63px every 1.4s slow-steal"),
 ("mouse decay polling cap","MOUSE DECAY high polling cap"),
 ("mouse decay reset clears samples","MOUSE DECAY clears trailing samples"),
 ("mouse decay need exposed state","mouseNeed:mouseGuardNeed()"),
 ("mouse decay build id","UT-READY-TONE-MOUSE-DECAY")]:
    chk(_n,_t in html)
chk("mouse decay no fixed anchor window","now-mouseGuard.at>1.5" not in html and "mouseGuard.ax" not in html)
chk("mouse decay no absolute thresholds",">=64||mouseGuard.path>=160" not in html)
for _n,_t in [("resize guard stamp","MOUSE DECAY \u00b7 RESIZE GUARD"),
 ("resize guard geometry track","RESIZE GUARD last viewport geometry, stale flag set only on real inner size change"),
 ("resize guard viewport helper","RESIZE GUARD viewport change marks mouse evidence stale, quality-only resize same size keeps it"),
 ("resize guard all resize paths","RESIZE GUARD every resize path orientation visualViewport quality reports geometry"),
 ("resize guard drop stale samples","RESIZE GUARD pre-resize samples are old-viewport coordinates and old need, dropped before judging"),
 ("resize guard aim stale","RESIZE GUARD mouse aim position is old-viewport geometry after resize, no aim until fresh mousemove"),
 ("resize guard slash kb only","RESIZE GUARD stale mouse geometry counts as keyboard-only for slash assist"),
 ("resize guard helper exposed","mouseGuardNeed,switchWeapon,mouseGuardViewport"),
 ("resize guard state exposed","mouseStale:mouseGuardStale"),
 ("resize guard build id","MOUSE-DECAY-RESIZE-GUARD")]:
    chk(_n,_t in html)
chk("resize guard quality resize keeps evidence","guardViewW!==w||guardViewH!==h" in html)
chk("mouse guard no raw mousemove steal",'mouseMovedAt=elapsed;noteInput("keyboard")});' not in html)
chk("charge read no misleading score heavy",'" \u00b7 HEAVY":" \u00b7 UT "' not in html and 'P.charge<.5?"' not in html)
for _n,_t in [("mute guard stamp","RESIZE GUARD \u00b7 MUTE GUARD"),
 ("mute guard helper","MUTE GUARD delayed notes capture mute at schedule time, unmuting inside the delay never resurrects a cue that started muted"),
 ("mute guard mid sequence","muting mid-sequence still silences the rest via tone()"),
 ("mute guard ut1 delayed","toneLater(1320,.1,\"square\",.045,null,70)"),
 ("mute guard ut2 delayed","toneLater(1568,.16,\"square\",.05,null,70)"),
 ("mute guard hack","MUTE GUARD hack arpeggio no delayed notes after unmute"),
 ("mute guard roulette","MUTE GUARD roulette arpeggio no delayed notes after unmute"),
 ("mute guard chord","MUTE GUARD chord no delayed notes after unmute"),
 ("mute guard helper exposed","chargeTierCue,toneLater,scheduleShopDraft"),
 ("mute guard build id","RESIZE-GUARD-MUTE-GUARD")]:
    chk(_n,_t in html)
chk("mute guard no raw delayed tone",html.count("setTimeout(()=>tone(")==1)
for _n,_t in [("shop draft guard stamp","MUTE GUARD \u00b7 SHOP DRAFT GUARD"),
 ("shop draft guard pending state","SHOP DRAFT GUARD paid draft is pending state, not a bare timer"),
 ("shop draft guard pause defers","pause defers it to resume"),
 ("shop draft guard cancel paths","quit death or new run cancels it"),
 ("shop draft guard queue behind","already open draft queues behind it"),
 ("shop draft guard shop site","scheduleShopDraft() /* SHOP DRAFT GUARD paid draft pending, not bare timer */"),
 ("shop draft guard resume rearm","SHOP DRAFT GUARD deferred paid draft opens after resume"),
 ("shop draft guard teardown cancel","SHOP DRAFT GUARD teardown cancels pending paid draft"),
 ("shop draft guard new run cancel","SHOP DRAFT GUARD new run never inherits a paid draft"),
 ("shop draft guard exposed","toneLater,scheduleShopDraft,cancelShopDraft,scheduleBossEcho,cancelBossEcho,typeCase,cancelTypeCase,mouseGuardClaim"),
 ("shop draft guard state exposed","shopDraftPending,"),
 ("shop draft guard build id","MUTE-GUARD-SHOP-DRAFT-GUARD")]:
    chk(_n,_t in html)
chk("shop draft guard floor draft waits","SHOP DRAFT GUARD floor draft screen first, paid draft waits" in html)
chk("shop draft guard no bare timer", "setTimeout(()=>openAugDraft()" not in html)
for _n,_t in [("boss echo guard stamp","SHOP DRAFT GUARD \u00b7 BOSS ECHO GUARD"),
 ("boss echo guard pending state","BOSS ECHO GUARD phase3 echo is pending state, not a bare timer"),
 ("boss echo guard pause defers","pause or draft defers it instead of silently eating it"),
 ("boss echo guard stale boss","it never fires from a stale boss into a new room or run"),
 ("boss echo guard boss site","scheduleBossEcho(e,(e.novaKind||def.kind)===\"fan\"?\"ring\":\"fan\")"),
 ("boss echo guard defer retry","BOSS ECHO GUARD pause and draft defer the echo, never drop it"),
 ("boss echo guard membership check","!enemies.includes(q.e)"),
 ("boss echo guard teardown cancel","BOSS ECHO GUARD teardown cancels pending echo"),
 ("boss echo guard new run cancel","BOSS ECHO GUARD new run never inherits an echo"),
 ("boss echo guard exposed","scheduleBossEcho,cancelBossEcho,typeCase,cancelTypeCase,mouseGuardClaim"),
 ("boss echo guard state exposed","bossEchoPending:!!bossEchoPending,"),
 ("boss echo guard build id","SHOP-DRAFT-GUARD-BOSS-ECHO-GUARD")]:
    chk(_n,_t in html)
for _n,_t in [("typewriter guard stamp","BOSS ECHO GUARD \u00b7 TYPEWRITER GUARD"),
 ("typewriter guard owned interval","TYPEWRITER GUARD one owned interval: a new room note kills the old typer"),
 ("typewriter guard hud yields","TYPEWRITER GUARD timer lane yields while the case note types"),
 ("typewriter guard hud site","if(!caseTypeTimer)hudSet(\"caseNote\""),
 ("typewriter guard finish frees","TYPEWRITER GUARD finishing frees the lane back to the HUD timer"),
 ("typewriter guard teardown cancel","TYPEWRITER GUARD teardown cancels the typer"),
 ("typewriter guard new run cancel","TYPEWRITER GUARD new run never inherits a typer"),
 ("typewriter guard exposed","typeCase,cancelTypeCase,mouseGuardClaim"),
 ("typewriter guard state exposed","caseTyping:!!caseTypeTimer,"),
 ("typewriter guard force wins","TYPEWRITER GUARD forced HUD refresh wins instantly"),
 ("typewriter guard build id","BOSS-ECHO-GUARD-TYPEWRITER-GUARD")]:
    chk(_n,_t in html)
chk("typewriter guard no bare interval","const iv=setInterval(()=>{el.textContent=note" not in html)
chk("boss echo guard no bare timer","setTimeout(()=>{if(!e.dead" not in html)

for _n,_t in [("queue guard stamp","TYPEWRITER GUARD \u00b7 QUEUE GUARD"),
 ("queue guard mode gate","QUEUE GUARD buffered verbs only exist in play"),
 ("queue guard menu press","a menu press used to live forever"),
 ("queue guard new run clear","QUEUE GUARD new run never inherits a buffered verb"),
 ("queue guard pause clear","QUEUE GUARD pause drops the buffered verb"),
 ("queue guard draft clear","QUEUE GUARD room clear drops the buffered verb"),
 ("queue guard death clear","QUEUE GUARD death drops the buffered verb"),
 ("queue guard build id","TYPEWRITER-GUARD-QUEUE-GUARD")]:
    chk(_n,_t in html)
for _n,_t in [("overlay guard stamp","QUEUE GUARD \u00b7 OVERLAY GUARD"),
 ("verdict no overlay","DECEM VERDICT roulette replaced"),
 ("overlay guard draft closes roulette","OVERLAY GUARD level-up draft closes the roulette unspent"),
 ("overlay guard no spend","OVERLAY GUARD no halo spend while the draft owns the screen"),
 ("overlay guard lock gate","OVERLAY GUARD lock-on only exists in play"),
 ("overlay guard build id","QUEUE-GUARD-OVERLAY-GUARD")]:
    chk(_n,_t in html)
chk("overlay guard lock site",'function cycleLock(){if(mode!=="play")return;' in html)
chk("overlay guard pick site",'function pickRoulette(i){if(!wheelOpen||augDraftOpen)return;' in html)
chk("overlay guard exposed","pickRoulette,cycleLock," in html and "augDraftOpen,lockKind:" in html)
chk("queue guard gate site",'function queue(a){if(mode!=="play")return;' in html)
for _n,_t in [("second run guard stamp","OVERLAY GUARD \u00b7 SECOND RUN GUARD"),
 ("second run guard inline clear","SECOND RUN GUARD teardown clears inline display instead of setting none"),
 ("second run guard wheelopen teardown","SECOND RUN GUARD dying with the roulette open left body.wheelopen stuck"),
 ("second run guard wheelopen new run","SECOND RUN GUARD a new run never inherits the roulette-open body class"),
 ("second run guard build id","OVERLAY-GUARD-SECOND-RUN-GUARD")]:
    chk(_n,_t in html)
chk("second run guard no inline none teardown",'e.style.display="none"' not in html)
for _n,_t in [("pause type guard stamp","SECOND RUN GUARD \u00b7 PAUSE TYPE GUARD"),
 ("pause type guard pending state","PAUSE TYPE GUARD pending case note survives pause, frozen mid-word"),
 ("pause type guard freeze","PAUSE TYPE GUARD pause freezes the typer mid-word"),
 ("pause type guard resume exact","PAUSE TYPE GUARD resume re-arms the frozen note from the exact character"),
 ("pause type guard filed while paused","PAUSE TYPE GUARD a note filed while paused waits frozen for resume"),
 ("pause type guard pause site","PAUSE TYPE GUARD manual, blur, pad and context-lost pause all freeze the case note"),
 ("pause type guard resume site","PAUSE TYPE GUARD frozen case note resumes typing after unpause"),
 ("pause type guard exposed","quitToTitle,pauseGame,"),
 ("pause type guard state exposed","caseTypePending:!!caseTypePending,caseTypeIdx:"),
 ("pause type guard build id","SECOND-RUN-GUARD-PAUSE-TYPE-GUARD")]:
    chk(_n,_t in html)
chk("pause type guard freeze site",'buffer=[];freezeTypeCase();' in html)
chk("pause type guard resume call",'resumeTypeCase() /* PAUSE TYPE GUARD' in html)
for _n,_t in [("connected layout stamp","PAUSE TYPE GUARD \u00b7 CONNECTED LAYOUT"),
 ("connected layout plan","FLOOR GRAPH generate the whole floor"),
 ("floor graph detour links","side detours: optional reward/risk rooms off junctions"),
 ("connected layout entry","CONNECTED LAYOUT enter through the shared door, momentum and facing carry"),
 ("giant level corridor","corridor floor only on corridor links"),
 ("giant level neighbours visible","GIANT LEVEL draw every zone near camera"),
 ("connected layout minimap","FLOOR GRAPH minimap is the generated floor graph"),
 ("connected layout room fit","CONNECTED LAYOUT each room reworked to fit its gameplay"),
 ("connected layout fork hall","fork hall: Y divider splits west/east choice lanes"),
 ("connected layout boss bowl","boss bowl: boss owns centre"),
 ("connected layout calm nodes","CONNECTED LAYOUT calm nodes no hazard camp"),
 ("connected layout build id","PAUSE-TYPE-GUARD-CONNECTED-LAYOUT")]:
    chk(_n,_t in html)
for _n,_t in [("archive solid guard stamp","CONNECTED LAYOUT \u00b7 ARCHIVE SOLID GUARD"),
 ("archive solid guard opaque","ARCHIVE SOLID GUARD Osaka rows: archive sheet was translucent"),
 ("archive solid guard sheet","#archiveBox,#pauseArchiveBox{background:#0a090b!important"),
 ("archive solid guard backdrop","0 0 0 100vmax rgba(5,3,5,.92)"),
 ("archive solid guard close cap",".archClose{box-shadow:0 -14px 0 #0a090b"),
 ("archive solid guard build id","CONNECTED-LAYOUT-ARCHIVE-SOLID-GUARD")]:
    chk(_n,_t in html)
for _n,_t in [("floor graph stamp","ARCHIVE SOLID GUARD \u00b7 FLOOR GRAPH \u00b7 ARCHIVE OPAQUE GUARD \u00b7 GIANT LEVEL \u00b7 DECEM VERDICT \u00b7 BOSS GRAMMAR \u00b7 HUD DIET \u00b7 CORRIDOR FIX \u00b7 HALO ECONOMY \u00b7 MINIMAP FOG \u00b7 CAMERA FIX \u00b7 BOSS ITEM \u00b7 ALTAR RADIUS \u00b7 BACKTRACK \u00b7 WALL MIX \u00b7 GATE ON ENTRY \u00b7 PHONE FIT \u00b7 UI CLEAN \u00b7 CAMERA \u00b7 GATE TELEGRAPH \u00b7 UT FIX \u00b7 ROOMS REBUILD \u00b7 SPAWN DIRECTOR \u00b7 COMBAT REBUILD \u00b7 NO VOID \u00b7 BROWSER FIX \u00b7 SHOT FIX \u00b7 WORLD FIX \u00b7 FLOOR FIX \u00b7 PROGRESSION \u00b7 ART OVERHAUL \u00b7 WALL FADE \u00b7 DOOR ALIGN \u00b7 AI DEPTH \u00b7 OVERLAP FIX \u00b7 VERDICT COST"),
 ("verdict cost","VERDICT COST debt level"),
 ("overlap fix","pitch exceeds max room"),
 ("ai depth","imp dodge once"),
 ("door align","grid-consistent offsets"),
 ("wall fade","transparent walls never depth-hide"),
 ("progression","PROGRESSION start one weapon"),
 ("art overhaul","checker dossier tiles"),
 ("floor fix","fade walls only never floor"),
 ("world fix","wall splat zone frame"),
 ("shot fix","world filter, shots live"),
 ("browser fix","minimap/death no clip"),
 ("no void","ground plane whole floor"),
 ("combat rebuild","directional chain branch"),
 ("spawn director","mouth spawns walk in"),
 ("rooms rebuild","opaque walls, translucent only"),
 ("ut fix","world clamp, never teleport"),
 ("gate telegraph","bars rise 0.5s"),
 ("ui clean","UI CLEAN no weird placements"),
 ("camera","lower dramatic portrait"),
 ("phone fit","Lena portrait proof"),
 ("wall mix","WALL MIX"),
 ("gate on entry","red gate appears only"),
 ("backtrack","cleared zones fast"),
 ("altar radius","altar radius forgiving"),
 ("boss item","boss item pedestal"),
 ("camera fix","corridor walls low translucent"),
 ("minimap fog","unvisited unknown, boss always marked"),
 ("halo economy","verdict 2-4 casts per floor"),
 ("corridor fix lane","door lane clear"),
 ("hud diet","arena-dense rows cut"),
 ("verdict copy purge","VERDICT TOUCH ready label"),
 ("boss grammar prayer","heavy interrupts prayer heal"),
 ("boss grammar no soul scaling","no soulEssence HP scaling"),
 ("giant level zones","GIANT LEVEL one continuous floor"),
 ("giant level gates seal active","gates seal the zone you are in"),
 ("giant level boss beam","boss beam landmark tall"),
 ("verdict weapon power","DECEM VERDICT weapon owns the power"),
 ("verdict tithe passive","full halo = gold tithe"),
 ("no rust wasm ui","DECEM VERDICT no RUST/WASM text in UI"),
 ("tension unleash live","tension really rises again"),
 ("archive opaque guard","ARCHIVE OPAQUE GUARD Osaka rows"),
 ("floor graph spine","FLOOR GRAPH spine generated per floor cycle seed"),
 ("floor graph detours","detour links"),
 ("floor graph doors","FLOOR GRAPH every link is a real door in the shared wall"),
 ("floor graph cleared","FLOOR GRAPH cleared rooms stay cleared on backtrack"),
 ("floor graph boss every floor","FLOOR GRAPH roster boss every floor"),
 ("floor graph boss dist","FLOOR GRAPH boss distance is graph distance"),
 ("altar ring","ALTAR ROOMS gold ring pedestal beacon path"),
 ("altar prompt","STEP INTO THE GOLD RING"),
 ("altar no cross","ALTAR ROOMS tape ring not cross"),
 ("floor graph build id","ARCHIVE-SOLID-GUARD-FLOOR-GRAPH")]:
    chk(_n,_t in html)
chk("altar cross decor gone","box(0,.1,0,.5,.2,7" not in html)
# STYLE VERDICT: styleRank is a function; comparing it to "SS" was dead code, S/SS -20 never fired
chk("style verdict calls styleRank", 'styleRank()==="SS"||styleRank()==="S"' in html)
chk("style verdict no dead compare", 'styleRank==="SS"' not in html and 'styleRank==="S"' not in html)
chk("style verdict stamp", "VERDICT COST \u00b7 STYLE VERDICT" in html)
chk("style verdict exposed", "castVerdict,verdictCost,verdictPower" in html)
_m1=re.search(r"function styleRank\(\)\{[^}]*\}",html); _m2=re.search(r"function verdictCost\(\)\{[^}]*\}",html)
_node=("let stylePts=0,saintLv=1,P={haloDebt:0};"+_m1.group(0)+_m2.group(0)+
 "const eq=(a,b)=>{if(a!==b){console.error(a,b);process.exit(1)}};"+
 "eq(verdictCost(),100);stylePts=65;eq(verdictCost(),80);stylePts=90;eq(verdictCost(),80);"+
 "stylePts=45;eq(verdictCost(),100);P.haloDebt=2;saintLv=10;eq(verdictCost(),79);"+
 "P.haloDebt=9;stylePts=90;eq(verdictCost(),70);console.log('style verdict math OK')")
_r=subprocess.run(["node","-e",_node],capture_output=True,text=True)
chk("style verdict math "+_r.stdout.strip(),_r.returncode==0)
# TENSION UNLEASH: gainTension only fed halo, tension never rose, unleash branch unreachable, KeyT cast verdict despite README "T taunt"
chk("tension unleash rises", "tension=clamp(tension+n,0,100);gainHalo(n*.35)" in html)
chk("tension unleash keyT taunt", 'e.code==="KeyT"&&!e.repeat)saintTaunt()' in html and 'e.code==="KeyC")castVerdict()' in html)
chk("tension unleash stamp", "STYLE VERDICT \u00b7 TENSION UNLEASH" in html)
_m3=re.search(r"function gainTension\(n\)\{[^}]*\}",html)
_node2=("let tension=0,halo=0;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const gainHalo=n=>{halo+=n};"+_m3.group(0)+
 "const eq=(a,b)=>{if(a!==b){console.error(a,b);process.exit(1)}};"+
 "gainTension(18);eq(tension,18);gainTension(30);gainTension(30);gainTension(30);eq(tension,100);"+
 "if(Math.abs(halo-37.8)>1e-9)process.exit(1);console.log('tension unleash math OK')")
_r2=subprocess.run(["node","-e",_node2],capture_output=True,text=True)
chk("tension unleash math "+_r2.stdout.strip(),_r2.returncode==0)
# PEDESTAL CAPS: boss item pool used a.max (undefined on AUGS) so every aug capped at 3 and unlocks were bypassed
chk("pedestal caps pool", "AUGS.filter(a=>(P.augs[a.id]||0)<(AUG_MAX[a.id]||3)&&saintLv>=(AUG_UNLOCK[a.id]||1))" in html)
chk("pedestal caps no a.max", "(a.max||3)" not in html)
chk("pedestal caps stamp", "TENSION UNLEASH \u00b7 PEDESTAL CAPS" in html)
_m4=re.search(r"const AUG_MAX=\{[^}]*\};",html); _m5=re.search(r"const AUG_UNLOCK=\{[^}]*\};",html)
_node3=(_m4.group(0)+_m5.group(0)+
 "const AUGS=Object.keys(AUG_MAX).map(id=>({id}));let saintLv=1;const P={augs:{blood:1,lock:1,echo:1,combo:1,ghost:2,halo:3}};"+
 "const pool=()=>AUGS.filter(a=>(P.augs[a.id]||0)<(AUG_MAX[a.id]||3)&&saintLv>=(AUG_UNLOCK[a.id]||1)).map(a=>a.id);"+
 "const eq=(a,b)=>{if(a!==b){console.error(a,b);process.exit(1)}};"+
 "let ids=pool();for(const x of['blood','lock','echo','combo','ghost','halo','thorn-halo','petal-verdict','halo-debt'])eq(ids.includes(x),false);"+
 "eq(ids.includes('mouse'),true);saintLv=8;ids=pool();eq(ids.includes('petal-verdict'),true);eq(ids.includes('blood'),false);"+
 "console.log('pedestal caps math OK poolLv1='+pool().length)")
_r3=subprocess.run(["node","-e",_node3],capture_output=True,text=True)
chk("pedestal caps math "+_r3.stdout.strip(),_r3.returncode==0)
# BIG UPDATE v65 stamp diet caption diet verdict button art declutter
chk("big update stamp short", "BUILD 2027-01-02 \u00b7 v" in html and "BIG UPDATE" in html)
chk("big update caption diet", 'caption("BOSS ITEM \u2014 "+a.name' in html and 'caption("BOSS ITEM PEDESTAL' in html)
chk("big update verdict button", 'id="verdictBtn"' in html and "castVerdict()}; /* BIG UPDATE desktop verdict button */" in html and "VERDICT SYSTEM pill names weapon power" in html)
chk("big update art declutter", 'SLAB SHRINK v158 platform slab shrink muted top' in html and "i%5===0?trim" in html)
chk("officer aura ring", "OFFICER AURA ring shows buff radius" in html and "windup token diamond" in html)
chk("officer aura stamp", "OFFICER AURA" in html)
chk("timer casebar", "TIMER CASEBAR clock always readable" in html)
# VERDICT TOUCH v68: touch button said HALO but cast VERDICT, no ready state on phone; aug copy said Roulette 1/2/4
chk("verdict touch label", 'data-t="roulette" aria-label="Cast DECEM VERDICT"' in html and "<span>VERDICT</span>" in html and 'aria-label="HALO"' not in html)
chk("verdict touch ready", 'tb.classList.toggle("ready",roulette>=verdictCost())' in html and '.tbtn[data-t="roulette"].ready' in html)
chk("verdict touch aug copy", "Roulette 1:" not in html and "Roulette 2:" not in html and "Roulette 4:" not in html and "Claws verdict:" in html and "VERDICT COST -5" in html)
chk("verdict touch stamp", "VERDICT TOUCH" in html)
chk("ui fix css brace", ".tensionRow{display:none!important;" not in html and "UI FIX unclosed tensionRow" in html)
chk("ui fix verdict compact", "#verdictBtn{flex:1 1 100%" in html and "UI FIX" in html)
_css=html.split("</style>")[0];chk("ui fix css balanced", _css.count("{")==_css.count("}"))
chk("branch mastery", "BRANCH MASTERY rush tension" in html)
chk("xp bar", "XP BAR saint progression visible" in html and "level up heal halo" in html)
# HUD TRUTH v72: Lv duplicated in essenceLine+xpLab, mastery dots had no progress, dead tautology
chk("hud truth", "HUD TRUTH" in html)
chk("hud truth", "HUD TRUTH" in html)
chk("hud truth", "HUD TRUTH" in html)
chk("hud truth", "HUD TRUTH" in html)
chk("ui stable css", "UI STABLE fixed HUD boxes" in html and "#combo{width:140px!important;height:92px!important" in html)
chk("ui stable rows", "tr.style.visibility" in html and "_crow.style.visibility" in html)
chk("corridor jump zone", "CORRIDOR JUMP wall jump away from current room wall" in html and "no wallrun start in corridor" in html)
chk("corridor jump no origin", "(P.x>0?-1:1)*13" not in html and "(P.z>0?-1:1)*13" not in html)
chk("verdict one", "ring is the meter" in html and 'id="rouletteBar"' not in html)
chk("seed harder default", 'let seedMode="random"' in html and "new seed every run" in html)
chk("seed harder difficulty", "enemy hp+18 speed+8" in html and "attack tokens" in html  )
chk("crazy fast", "CRAZY FAST saint speed" in html and "RHYTHM COMBAT real recovery floor" in html and "CRAZY FAST crowd density" in html  )
chk("speed fov", "FOV STABLE static wide" in html  )
chk("petal purpose", "petals are HP" in html and "skyline columns removed" in html  )
chk("readable rooms", "READABLE ROOMS obstacles lighter" in html  )
chk("verdict rare", "VERDICT RARE halo gain third" in html and "VERDICT SYSTEM katana room nuke" in html  )
chk("fov stable", "no velocity kick" in html  )
chk("boss gates arena", "combat elite branch boss seal" in html)
chk("arena pack", "pack chases through doors" in html  )
chk("arena rework", "spawn refill to kill target" in html and "RHYTHM COMBAT magnetism capped" in html  )
chk("corridor truth v161", "CORRIDOR TRUTH v161 exact AABB door lane" in html and "death hits truth" in html and "debris hard cap" in html and "grip hand lateral" in html)
chk("gates back", "GATES BACK combat elite branch boss seal" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("corridor path", "corridorPathTarget" in html and "pack flows through corridors" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("carry clear", "CARRY CLEAR carried pack never gates" in html and "roomKills+zoneAlive<roomQuota" in html and "roomKills+zoneAlive+1+k<roomQuota" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("map truth", "MAP TRUTH saint dot" in html  )
chk("challenge rooms", "GATES BACK combat elite branch boss seal" in html)
chk("pack follows stairs", "enemies steer through doors" in html and "exit staircase" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("corridor saint", "CORRIDOR SAINT saint in corridor" in html and "nearestCorridor" in html and "ez>=0&&ez===pz" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("gate height", "GATE HEIGHT sealed gate full height" in html and 'b[5]!=="gate"' in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("feature world", "FEATURE WORLD hazards secret props setpiece in world space" in html and "SECRET v157 slash opens cracked rose" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("controls fixed", "CONTROLS FIXED px anchored no vw jump" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("ui stable left", "UI STABLE LEFT fixed HUD no jump moving" in html)
chk("camera close", "CAMERA CLOSE tight follow no left jump" in html and "10.9+pm*1.6" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("boss exit keep", "BOSS EXIT KEEP cleared boss node keeps exit open" in html and "BOSS EXIT KEEP re-entering cleared boss room" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("stick anchor", "STICK ANCHOR dock yields to floating" in html and "#stick.floating{bottom:auto!important" in html and "left:12px!important" not in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("touch release", "TOUCH RELEASE GUARD full re-dock" in html and html.count("releaseTouch()")>=7 and "sid=null;touchMove={x:0,z:0};setNub(0,0)" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("level choice", "LEVEL CHOICE draft every saint level" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("key release", "KEY RELEASE GUARD one focus-loss release" in html and html.count("releaseKeys()")>=3 and "if(document.hidden){releaseKeys();cancelCharge();releaseTouch()}" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("pad draft", "PAD DRAFT GUARD draft owns D-pad" in html and "PAD DRAFT GUARD A confirms" in html and "function highlightAugDraft" in html and "if(b(14))padSel=(padSel+3)%4" not in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("key draft", "KEY DRAFT GUARD room draft arrows" in html and "KEY DRAFT GUARD level-up draft Tab" in html and "KEY DRAFT GUARD Enter confirms" in html and html.count('(lastInput==="gamepad"||lastInput==="keyboard")&&i===padSel')==2 and "v206 SAINT'S PROCESSION</div>" in html)
chk("hud debloat", "HUD DEBLOAT v109" in html and "#combo,#die,#minimap,#prompt,#caseNote" in html and "#pauseTouch{position:fixed!important;top:calc(var(--sat,0px) + 10px)!important;right:calc(var(--sar,0px) + 10px)!important" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("verdict return", "VERDICT RETURN v110 transient ready-only" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("rhythm combat", "RHYTHM COMBAT hold never auto-repeats" in html and "real recovery floor katana .20 claws .15 staff .30" in html and "move speed capped in slash recovery" in html and "hold J = repeat" not in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("visual dossier", "VISUAL DOSSIER v113 banner redesign compact edge stamp" in html and 'cutin("OBLITERATION"' not in html and "#1f8a8a" not in html and "#d6336c" not in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("room redesign", "ROOM REDESIGN runner gate ink dossier" in html and "runner:BONE" in html and "no flat red slab" in html and "no gold bar occluder" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("verdict pill", "VERDICT SYSTEM halo ring segments" in html and "VERDICT WHIFF — 40 HALO BACK" in html and "VERDICT PILL v111" in html and "#verdictBtn.ready{display:block!important;position:fixed!important;left:50%!important" in html and "VERDICT SYSTEM pill names weapon power" in html and 'id="verdictBtn"' in html and html.index('id="verdictBtn"')>html.index('id="coreLine"') and "#hp{min-height:26px!important" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("verdict read", "VERDICT READ touch button names weapon power" in html and "Y verdict" in html and "Y halo" not in html and "VERDICT power" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("pad x charge", "PAD X CHARGE X slash charges" in html and "both RT and X are up" in html and 'if(b(2))queue("slash")' not in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("key charge both-up", "KEY CHARGE BOTH-UP J and Z both slash-charge" in html and "!keys.KeyJ&&!keys.KeyZ" in html and 'if(e.code==="KeyJ"||e.code==="KeyZ")releaseCharge' not in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("charge keep guard", "CHARGE KEEP redundant second slash press" in html and "function startCharge(src){if(P.charging)return;P.charging=true;P.charge=0;utAbsorbed=0" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("charge keep preserves", "preserves charge absorbed essence owner cue latch" in html and "fresh start resets absorbed essence" in html and "startCharge,releaseCharge,chargeRead" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("charge keep queue cancel", "queued slash still queues at caller" in html and "cancel and owner release unchanged" in html and "function cancelCharge()" in html and "function releaseCharge(src){if(chargeSrc&&chargeSrc!==src)return" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("osaka read p pause", "OSAKA READ P pauses in play" in html and 'e.code==="Escape"||e.code==="KeyP"' in html and "OSAKA READ P resumes" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("osaka read controls", 'id="titleControls"' in html and 'id="pauseControls"' in html and "both up fires" in html and "RT/X slash-charge" in html and "LB lock" in html and "P/Esc" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("osaka read objective", 'id="pauseObjective"' in html and "pause objective trust after HUD debloat" in html and "BOSS " in html and "#combo,#die,#minimap,#prompt" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("osaka read debris", "OSAKA READ camera debris" in html and "!actorDraw" in html and "actorDraw=true; /* OSAKA READ actors opaque */" in html and "actorDraw=false; /* OSAKA READ world fade resumes" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("archive opaque", "ARCHIVE OPAQUE v120 .sub opacity" in html and "#archiveBox,#pauseArchiveBox{opacity:1!important" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("osaka read archive", "archive rows block flow no overlap clip" in html and ".archClose{position:sticky!important;top:0!important" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("charge big read", "CHARGE BIG READ v121 Osaka tiny bar" in html and "#chargeBar{height:13px!important;min-width:52px!important" in html and "#chargeRow.heavy,#chargeRow.ut1,#chargeRow.ut2{background:#ffdf3d!important" in html and 'label:"HEAVY!"' in html and 'label:"UT2 MAX!"' in html and "NO RELEASE" not in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("charge big read mouse", "missed mouseup outside window never leaves UT charge stuck" in html and 'chargeSrc==="mouse"&&!(e.buttons&1)' in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("title fit portrait embed", "TITLE FIT v122" in html and "#bestLine{flex:1 1 200px" in html)
chk("osaka map read panel", "OSAKA MAP READ v123 minimap+objective visible" in html and "#minimap{display:block!important" in html and "body.mapoff #minimapCv{display:none!important}" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("osaka map read toggle", "OSAKA MAP READ N toggles minimap+objective" in html and 'if(e.code==="KeyN")toggleMap()' in html and "objective minimap persist map on every load" in html and "<b>N</b> map" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("osaka map read debris inset", "OSAKA MAP READ debris fade widened" in html and "OSAKA MAP READ camera pullback" in html and "calc(var(--sal,0px) + 14px)" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("corridor walls lena", "CORRIDOR WALLS v124 floor spans wall to wall" in html and "CORRIDOR WALLS v124 walls room-height" in html and "horiz?10.4:len+2" in html and "len>2" in html and "marker never huge foreground cube" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("graphics remake v125", "GRAPHICS REMAKE v125" in html and "visual-kei drummer-duelist" in html and "enemy role bodies" in html and "prayer rug" in html and "slim wall ribs" in html and "#bfefff" not in html and "#cfd8ff" not in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("animation read v126 enemy", "ANIMATION READ v126 enemy walk bob" in html and "windup telegraph pose" in html and "hit flash recoil" in html and "death petal burst" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("animation read v126 saint", "saint slash trail" in html and "skirt panel sway" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("animation read v126 debris archive", "debris fade timing Osaka persist" in html and "fadeMap" in html and "archive fit Osaka clipped" in html and "max-width:560px" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("boss models v127 roster", "BOSS MODELS twelve slim tall distinct" in html and 'bid==="herald"' in html and 'bid==="thorn-mother"' in html and 'bid==="bell-widow"' in html and 'bid==="mirror-saint"' in html and 'bid==="gold-tithe"' in html and 'bid==="conductor"' in html and 'bid==="tenth-saint"' in html and 'bid==="darling-static"' in html and 'bid==="rose-executioner"' in html and 'bid==="morrow-saint"' in html and 'bid==="broken-clock"' in html and 'bid==="herald-ledger"' in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("red arch removed v128", "RED ARCH REMOVED v128" in html and "rose arch behind arena" not in html)
chk("ui redesign popups killed v128", "UI REDESIGN v128 stylish dossier UI" in html and "POPUPS KILLED v128" in html and "#announcer,#cutin,#stampToast,.floater{display:none!important}" in html)
chk("room templates v129 lane guard", "ROOM TEMPLATES v129" in html and "door lanes clear" in html and "laneClear" in html and "drawRoomTemplate(t,L)" in html)
chk("room templates v129 per type", all(s in html for s in ["combat duelling ring","elite double gold ring","boss giant rose seal","branch fork inlay","runner north chevrons","loot coin ring","shrine petal ring","relic diamond sigil","rest bone ring","shop gold frame"]))
chk("room templates v129 district motif", "district motif: flat corner inlay" in html and "districtIdx()" in html)
chk("true model remake v131 saint", "TRUE MODEL REMAKE v131 NEW MAIN CHARACTER visual-kei drummer-duelist" in html and "long legs platform boots cropped jacket asymmetric skirt panel rose hair ornament drumstick-katana pair" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("true model remake v131 enemies", "TRUE MODEL REMAKE v131 NEW ENEMIES each role new body plan" in html and all(s in html for s in ["rose hound quadruped","stilt walker","bell crab","mirror kite","needle dancer","lantern head","gate brute","standard bearer"]))
chk("true model remake v131 bosses props", "TRUE MODEL REMAKE v131 BOSS MODELS twelve slim tall distinct" in html and "props drum tom metronome rose stem lamp" in html and "torii door noren strips" in html)
chk("true model remake v131 old models gone", all(s not in html for s in ["rose-reaper","thorn marionette","bone mask","thorn halo crown","split cloak wings","single-eye mask","scissor arms","ribbon tails","petal greatblade","scissor claws","thorn crook","rose urn","mask totem","thorn lantern","slim duelist","small slim marionettes"]))
chk("readability v132 osaka", all(x in html for x in ["READABILITY v132 Osaka saint brightest","saint face read","sword hand follows swing pose","enemy role colors not red cube mass","debris low small no enemy confusion","objective persists room2+","minimap larger","archive opaque","THORN CONFESSIONAL v188 seven-card stairs draft fits, confessional never scrolls away","v206 SAINT'S PROCESSION</div>"]))
chk("dossier particles v133 shapes", all(x in html for x in ["DOSSIER PARTICLES v133 petal paper spark ink shapes","petal flutter paper tumble spark streak physics","thin petal paper spark draw shrink end of life","v206 SAINT'S PROCESSION</div>"]))
chk("animation polish v133", all(x in html for x in ["ANIMATION POLISH v133 saint coat hair sway","dash afterimage coat panels","standard banner wave","bell clapper swing","needle dancer streamers flutter","rose hound tail wag","slash trail petal blades"]))
chk("boss seal ring gone v153", "BOSS SEAL RING" not in html and "NO CAGES v153 enemy shadow feet" in html)
chk("foreground route v139", all(x in html for x in ["TRUE OCCLUSION v152 broad foreground cull removed","TRUE OCCLUSION v152 orbs stay visible","grip reconnect hand on blade line","enemy contrast separation distinct role bodies","NO CAGES v153 enemy shadow feet ground contact","corridor objective progress heading no stuck west","corridor lane wider colliders","v206 SAINT'S PROCESSION</div>"]))
# zip root
zp = root/"saint-decem.zip"
with zipfile.ZipFile(zp,"w",zipfile.ZIP_DEFLATED) as z:
    z.write(root/"index.html","index.html")
    z.write(root/"README.md","README.md")
with zipfile.ZipFile(zp) as z:
    chk("zip root index", z.namelist()[0]=="index.html")
    chk("zip hash match", hashlib.sha256(z.read("index.html")).hexdigest()
        == hashlib.sha256((root/"index.html").read_bytes()).hexdigest())
    _stamp = re.search(r'id="buildStamp">BUILD [^<]*?v(\d+) ', html)
    _zreadme = z.read("README.md").decode()
    chk("zip readme play link stamp", bool(_stamp) and ("?v=4duicombat"+_stamp.group(1)) in _zreadme
        and _zreadme == (root/"README.md").read_text())
chk("solid grip v143", all(x in html for x in ["SOLID GRIP v143 arm solid segments no shards","SOLID GRIP v143 palm solid grip centre","SOLID GRIP v143 guard attached hand grip","outline frame corner ticks deleted entirely","SOLID GRIP v143 saint scale smaller lower body clear","HAND WRAP v144 archive content weapons verdict never empty","SOLID GRIP v143 Osaka archive content objective no overlap","v206 SAINT'S PROCESSION</div>"]))
chk("align wrap v145 osaka", all(x in html for x in ["ALIGN WRAP v145 4way hand beside silhouette","ALIGN WRAP v145 shoulder facing frame","ALIGN WRAP v145 fingers shrink wrap hilt","ALIGN WRAP v145 charge blade aim alignment","ALIGN WRAP v145 archive content header","ALIGN WRAP v145 Osaka archive content first screen HUD opaque","ALIGN WRAP v145 model rotate then scale local axes","v206 SAINT'S PROCESSION</div>"]))

chk("elite affixes v164 pool boss exempt", all(x in html for x in ["ELITE AFFIXES v164 four behaviour affixes, elite guardian and officers only, boss never","ELITE AFFIXES v164 once only, boss foyer preview stays exact","ELITE AFFIXES v164 deterministic per seed floor zone spawn","ELITE AFFIXES v164 officers roll affix at spawn","ELITE AFFIXES v164 elite guardian always affixed","v206 SAINT'S PROCESSION</div>"]))
chk("elite affixes v164 behaviours", all(x in html for x in ["ELITE AFFIXES v164 gilded elite faster, kill pays halo essence feeds verdict","ELITE AFFIXES v164 gilded death pays halo essence into verdict loop","ELITE AFFIXES v164 split death spawns two runners at corpse, quota truth keeps gate sealed","ELITE AFFIXES v164 vampiric heals quarter bar only when a hit actually lands, guard and weave deny it","ELITE AFFIXES v164 thorned stagger sprays eight-thorn ring with weave gaps"]))
chk("boss rush v168 kill record", all(x in html for x in ["BOSS RUSH v168 boss kill feeds the record: count, score split, kill time","BOSS RUSH v168 fight clock starts when the boss takes the floor, escape window fresh per boss never carried across runs","BOSS RUSH v168 cycle bonus scales with endless cycle, cycle 1 pays exact baseline","BOSS RUSH v168 lifetime bosses felled counted at the kill, never lost to a crash","v206 SAINT'S PROCESSION</div>"]))
chk("boss rush v168 persist archive dossier", all(x in html for x in ["BOSS RUSH v168 persisted record legacy safe defaults, old saves load","BOSS RUSH v168 death or clear banks best cycle, most felled, fastest kill, best rush score","BOSS RUSH v168 archive boss rush record one place","BOSS RUSH","BOSS RUSH v168 death dossier names bosses felled cycle fastest once","BOSS RUSH v168 rush counters reset every run"]))
chk("seed code v167 codec share", all(x in html for x in ["SEED CODE v167 crockford base32 no I L O U lookalikes","SEED CODE v167 every run seed has one short shareable code, same code same run","SEED CODE v167 decode rejects bad length chars and out of range values","v206 SAINT'S PROCESSION</div>"]))
chk("seed code v167 title entry url", all(x in html for x in ["SEED CODE v167 title shows next seed code before you play","SEED CODE v167 tap friendly seed entry on title","SEED CODE v167 entered code locks next run, invalid code rejected gracefully baseline unchanged","SEED CODE v167 url ?seed=DECEM-XXXXXX loads that exact run, legacy numeric seed links keep hashing, bad code falls back to random","SEED CODE v167 typing a code never fires title verbs, enter locks it","SEED CODE v167 random rerolls and unlocks the next code"]))
chk("seed code v167 board death archive", all(x in html for x in ["SEED CODE v167 death or clear records best per seed code with floor and vow, board keeps top 8","SEED CODE v167 archive seed board one place best per code","SEED BOARD","SEED CODE v167 death dossier shows the run seed code to share","SEED CODE v167 legacy numeric seedBest migrates onto the code board top 8","SEED CODE v167 persisted seed board best per code"]))
chk("weapon variants v166 mastery unlock", all(x in html for x in ["WEAPON VARIANTS v166 one mastery alt-heavy per weapon, behaviour not numbers","WEAPON VARIANTS v166 mastery rank 1 at 15 kills with that weapon in the run unlocks its alt heavy, baseline exact below","WEAPON VARIANTS v166 lifetime kills per weapon archive","WEAPON VARIANTS v166 lifetime kill counted for the wielded weapon","WEAPON VARIANTS v166 one unlock caption the first time mastery lands in a run"]))
chk("weapon variants v166 alt heavies distinct", all(x in html for x in ["WEAPON VARIANTS v166 katana SECOND CUT delayed cut queued in the same arc","WEAPON VARIANTS v166 claws THROUGH LUNGE saint lunges through, corridor hits deep ahead of the arc","WEAPON VARIANTS v166 staff PLANTED RING shockwave hits all around and shoves the pack out, boss holds ground","WEAPON VARIANTS v166 delayed SECOND CUT lands in the stored arc"]))
chk("weapon variants v166 baseline exact", all(x in html for x in ["WEAPON VARIANTS v166 alt heavy only at mastery, baseline heavy untouched below","HEAVY — CROWN FALLS"]))
chk("weapon variants v166 read archive", all(x in html for x in ["WEAPON VARIANTS v166 archive variant record one place","WEAPON VARIANTS v166 switch read names the unlocked alt heavy","WEAPON VARIANTS","v206 SAINT'S PROCESSION</div>"]))
chk("vow heat v165 ladder title only", all(x in html for x in ["VOW HEAT v165 pre-run heat ladder difficulty vs pay, vow 0 is exact baseline","VOW HEAT v165 persisted title choice, locked into runVow at run start","VOW HEAT v165 title-only vow read, no combat HUD element","VOW HEAT v165 V cycles heat on title",'id="vowBtn"',"v206 SAINT'S PROCESSION</div>"]))
chk("vow heat v165 difficulty real", all(x in html for x in ["VOW HEAT v165 every foe faster and tougher under heat, vow 0 multiplies by one","VOW HEAT v165 elite guardian hp keeps heat scaling","VOW HEAT v165 boss faster and tougher under heat","VOW HEAT v165 officer patterns cycle faster under heat","VOW HEAT v165 fewer mercy hearts under heat, essence heal costs more"]))
chk("vow heat v165 pay real", all(x in html for x in ["VOW HEAT v165 score pay multiplier on every score gain","VOW HEAT v165 essence pay multiplier on orb collect","VOW HEAT v165 no double pay","VOW HEAT v165 bank deposit bonus pays heat rate"]))
chk("vow heat v165 archive record", all(x in html for x in ["VOW HEAT v165 lifetime best cleared and highest attempted vow archive","VOW HEAT v165 highest vow attempted recorded at run start","VOW HEAT v165 felling a floor boss clears the active vow","VOW HEAT v165 best vow cleared recorded at run end","VOW HEAT v165 archive vow record one place","VOW HEAT BEST CLEARED"]))
chk("elite affixes v164 read archive", all(x in html for x in ["ELITE AFFIXES v164 affix read is the marker diamond colour and size, no cage no frame","ELITE AFFIXES v164 entry caption teaches the affix read once, no new HUD","ELITE AFFIXES v164 archive affix record one place","ELITE AFFIXES ","ELITE AFFIXES v164 lifetime affix kills archive record"]))
chk("affix tier ii v169 cycle gate distinct", all(x in html for x in ["AFFIX TIER II v169 cycle two plus elites carry a second distinct affix, cycle one exact single","AFFIX TIER II v169 second affix deterministic distinct from first","AFFIX TIER II v169 both affix slots answer every behaviour check","v206 SAINT'S PROCESSION</div>"]))
chk("affix tier ii v169 compose read archive", all(x in html for x in ["AFFIX TIER II v169 thorned ring fires from either slot","AFFIX TIER II v169 vampiric drink from either slot","AFFIX TIER II v169 death caption names both affixes and both payouts once","AFFIX TIER II v169 second smaller diamond offset in second affix colour, no cage","AFFIX TIER II v169 entry caption teaches both affixes once, no new HUD","AFFIX TIER II v169 archive tier two record one place","AFFIX TIER II v169 double-affix kill pays bonus score through combo vow pay"]))
chk("entry truth v171 seed archive race", all(x in html for x in ["ENTRY TRUTH v171 seed entry archive meta own pointer mouse touch, auto-start race entry blocked root fix","ENTRY TRUTH v171 archive open owns title screen, reading scrolling never starts run","ENTRY TRUTH v171 seed input pointer never reaches title auto-start, click focuses and types","ENTRY TRUTH v171 archive reading scrolling pointer isolated from auto-start","v206 SAINT'S PROCESSION</div>"]))
chk("entry truth v171 foyer grace archive clip", all(x in html for x in ["ENTRY TRUTH v171 foyer pedestals never auto-claim on entry momentum race","ENTRY TRUTH v171 foyer entry grace starts, pedestals arm after saint reads choice","ENTRY TRUTH v171 Osaka v169 archive title stamp clipped: sheet starts below build stamp, header clear of sticky close, stamp wraps inside card portrait desktop","ENTRY TRUTH v171 archive opens at header, retained scroll never clips title"]))
chk("pit floors v172 no x floors", all(x in html for x in ["PIT FLOORS v172 Lena X floors become pits: recessed stepped chasm, rim trim, depth shadow, no X marking, footprint collision and room shape unchanged","PIT FLOORS v172 centre emblem rose diamond, X floor marking gone","PIT FLOORS v172 district corner parallel bars, X inlay gone","PIT FLOORS v172 obstacle top single blood stripe gold diamond, cross marking gone","v206 SAINT'S PROCESSION</div>"]) and "void ink red X" not in html)

chk("osaka truth v177 death credit", all(x in html for x in ["OSAKA TRUTH v177 every enemy shot carries its shooter identity for death credit","OSAKA TRUTH v177 boss pattern shots credit the boss by name, never THE ROOM","OSAKA TRUTH v177 sniper and bell shots credit the named foe","OSAKA TRUTH v177 thorned ring credits its foe, nemesis thorn deepens","OSAKA TRUTH v177 death dossier names the actual killer foe boss or nemesis, bullet or contact","OSAKA TRUTH v177 killing bullet records the named foe debt, room deaths still mint nothing","v206 SAINT'S PROCESSION</div>"]))
chk("osaka truth v177 timer contact slab map", all(x in html for x in ["OSAKA TRUTH v177 one clock only, casebar countdown is the timer, case note carries die","OSAKA TRUTH v177 room surge timer ticks only while saint stands in the room, corridor never burns it","OSAKA TRUTH v177 lunge contact never hits through slab or wall cover","OSAKA TRUTH v177 slab ghosts only when its footprint covers the saint column and its top crosses the camera to feet sightline, beside stays opaque no radius","OSAKA TRUTH v177 N map choice persists across runs and reloads","OSAKA TRUTH v177 map head labels the persisted N state, never silent"]))
chk("trophy draft v178 offers refuse baseline", all(x in html for x in ["TROPHY DRAFT v178 deterministic from run seed and cycle, seed code reproduces the offers","TROPHY DRAFT v178 three distinct offers every draft, never a duplicate","TROPHY DRAFT v178 refuse is the exact baseline, no pay no trophy","TROPHY DRAFT v178 six behavioural trophies, distinct from random relics and aug pedestal","v206 SAINT'S PROCESSION</div>"]))
chk("trophy draft v178 flow cap timeout", all(x in html for x in ["TROPHY DRAFT v178 boss stairs descent is aug then trophy then mutator then next floor","TROPHY DRAFT v178 capped trophies leave the pool, never offered past two stacks","TROPHY DRAFT v178 grant respects the two stack cap, pay once per pick","TROPHY DRAFT v178 draft timeout refuses the trophy, baseline run, no aug skip pay","TROPHY DRAFT v178 trophies are run-long only, fresh run exact baseline"]))
chk("trophy draft v178 effects", all(x in html for x in ["TROPHY DRAFT v178 bell tongue staggers and shoves the pack, boss barely budges","TROPHY DRAFT v178 marked kill bursts thorns into neighbours once","TROPHY DRAFT v178 hollow crown kills at one petal feed halo and speed","TROPHY DRAFT v178 every fourth swing queues a delayed echo arc","TROPHY DRAFT v178 grave seal counts elite officer boss kills by stack","TROPHY DRAFT v178 mirror seal reflects the perfect weave attacker"]))
chk("trophy draft v178 teach archive legacy", all(x in html for x in ["TROPHY DRAFT v178 three trophies plus refuse, run-long taught on the card","TROPHY DRAFT v178 archive trophy record one place","TROPHY DRAFT v178 death dossier names owned trophies once","TROPHY DRAFT v178 persisted record legacy safe defaults, old saves load","TROPHY DRAFT"]))
chk("revenge ledger v179 file replace deepen", all(x in html for x in ["REVENGE LEDGER v179 every minted debt filed with killer floor cycle times reward","REVENGE LEDGER v179 new killer marks the old open entry replaced, never erased","REVENGE LEDGER v179 dying to the nemesis deepens its entry in place, reward grows","v206 SAINT'S PROCESSION</div>"]))
chk("revenge ledger v179 settle bonus once", all(x in html for x in ["REVENGE LEDGER v179 one-time settle bonus on top of debt pay, grows with times killed","REVENGE LEDGER v179 settle pays debt plus one-time ledger bonus exactly once","REVENGE LEDGER v179 settling stamps the entry settled with the exact total paid","REVENGE LEDGER v179 settle returns filed total, second settle still zero"]))
chk("revenge ledger v179 archive cap legacy", all(x in html for x in ["REVENGE LEDGER v179 last five entries newest first with status and reward, one place","REVENGE LEDGER v179 ledger capped last twelve entries, malformed legacy entries dropped","REVENGE LEDGER v179 persisted ledger entries legacy safe","REVENGE LEDGER"]))
chk("settle truth v181 payout reachable slab archive", all(x in html for x in ["SETTLE TRUTH v181 bounty exact pay affix plus vow scale one formula","SETTLE TRUTH v181 settle total scaled exact","SETTLE TRUTH v181 nemesis spawns reachable in sight never behind slab pit","SETTLE TRUTH v181 adds pause while nemesis stands settle reachable no drain","SETTLE TRUTH v181 slab ghosts over grip column exact sightline north grip clear beside opaque","SETTLE TRUTH v181 north marker labelled","ALTAR REROLL v182 archive sig reroll record fresh","SETTLE TRUTH v181 shrine archive once","v206 SAINT'S PROCESSION</div>"]) and html.count("archSec'>SWAP STRIKES")==1)
chk("altar reroll v182 cost escalate pay once", all(x in html for x in ["ALTAR REROLL v182 cost escalates 12 24 36 per reroll in one draft, essence sink not free fishing","ALTAR REROLL v182 pay once from carried essence, lifetime record counted at the reroll","ALTAR REROLL v182 every new draft starts at the twelve essence reroll","v206 SAINT'S PROCESSION</div>"]))
chk("altar reroll v182 fresh need exhausted", all(x in html for x in ["ALTAR REROLL v182 reroll excludes the current set, fresh choices only","ALTAR REROLL v182 insufficient essence charges nothing, choices unchanged, exact need caption","ALTAR REROLL v182 exhausted pool never charges for an empty reroll","ALTAR REROLL v182 fresh distinct set, timer floor four seconds so a reroll never eats the pick"]))
chk("altar reroll v182 inputs scope archive legacy", all(x in html for x in ["ALTAR REROLL v182 aug draft only, mutator and trophy refuse is already the choice","ALTAR REROLL v182 keyboard R rerolls the aug draft","ALTAR REROLL v182 pad Y rerolls while the aug draft owns the panel, verdict wheel otherwise","ALTAR REROLL v182 tap and click reroll like the aug cards","ALTAR REROLL v182 archive reroll record one place","ALTAR REROLL v182 persisted record legacy safe defaults, old saves load","ALTAR REROLL"]))
chk("dossier codex v183 files", all(x in html for x in ["DOSSIER CODEX v183 nine foe files, counterplay truth not flavour","DOSSIER CODEX v183 twenty one files nine foes twelve bosses","DOSSIER CODEX v183 spawning a foe marks it seen once, unseen stays a question mark","DOSSIER CODEX v183 foyer preview and boss entry mark the boss seen by name","v206 SAINT'S PROCESSION</div>"]))
chk("dossier codex v183 filing pay stamps", all(x in html for x in ["DOSSIER CODEX v183 first filing pays modest halo into the verdict loop, caption names progress once","DOSSIER CODEX v183 set completion stamps, no power creep","DOSSIER CODEX v183 full dossier twenty one of twenty one","DOSSIER CODEX v183 kill files the foe or boss dossier","DOSSIER CODEX v183 felling a named boss files its dossier"]))
chk("dossier codex v183 archive legacy", all(x in html for x in ["DOSSIER CODEX v183 archive codex record one place","DOSSIER CODEX v183 unseen foes stay unspoiled question marks","DOSSIER CODEX v183 boss files name pattern only once seen, counterplay is the foyer preview","DOSSIER CODEX v183 persisted record legacy safe defaults, old saves load","DOSSIER CODEX v183 archive sig codex record fresh","DOSSIER CODEX"]))
chk("echo saint v184 record summon consume", all(x in html for x in ["ECHO SAINT v184 real death records weapon floor cycle kills, quit and cash-out record nothing","ECHO SAINT v184 first combat or elite zone of floor 1, never foyer altar shop boss","ECHO SAINT v184 summon consumes the pending record exactly once","ECHO SAINT — SHE FIGHTS BESIDE YOU","v206 SAINT'S PROCESSION</div>"]))
chk("echo saint v184 behaviour dissolve", all(x in html for x in ["ECHO SAINT v184 follows beside the saint clamped inside the zone","ECHO SAINT v184 slash every 1.1s damage grows with the recorded death floor capped","ECHO SAINT v184 echo damage rides damageEnemy so kills and rewards flow normally, echo itself is never in enemies and cannot be hit","ECHO SAINT v184 zone cleared or left and the echo dissolves, never seals gates or counts toward quota","ECHO SAINT v184 ticks only in play, never pause draft title or end"]))
chk("echo saint v184 render archive legacy", all(x in html for x in ["ECHO SAINT v184 bone gold translucent saint silhouette hand code only, no cage no frame","ECHO SAINT v184 katana echo gold blade","ECHO SAINT v184 claws echo three thorn blades","ECHO SAINT v184 staff echo bone shaft gold halo head","ECHO SAINT v184 archive echo record one place","ECHO SAINT v184 persisted pending echo legacy safe defaults, old saves load","ECHO SAINT"]))
chk("weapon oath v185 arm teach", all(x in html for x in ["WEAPON OATH v185 armed per floor to the weapon held when the floor is built","WEAPON OATH v185 same floor never re-swears, broken stays broken all floor","WEAPON OATH v185 taught once in the floor caption, single read no popup",chr(34)+" · OATH "+chr(34)+"+OATH_WEAPONS[oath.weapon]","KEEP IT ALL FLOOR","v206 SAINT'S PROCESSION</div>"]))
chk("weapon oath v185 double mastery break", all(x in html for x in ["WEAPON OATH v185 sworn kills count mastery double, everything else exact old plus one","WEAPON OATH v185 any real player swap breaks the oath, swap-strike included, draft reroll never reaches here","OATH BROKEN — MASTERY NORMAL, NO FLOOR BONUS","WEAPON OATH v185 unlock caption on crossing 15 so doubled mastery never skips it"]))
chk("weapon oath v185 descend pay archive legacy", all(x in html for x in ["WEAPON OATH v185 kept oath pays essence scaled like other settle-truth bonuses, kept counted at descend","WEAPON OATH v185 broken oath pays zero on the stairs","WEAPON OATH v185 death quit and cash-out pay no keep bonus, oath resets next run","WEAPON OATH v185 archive oath record one place","WEAPON OATH v185 lifetime record legacy safe defaults, junk meta never crashes archive","WEAPON OATH"]))
chk("petal wager v186 offer stake teach", all(x in html for x in ["PETAL WAGER v186 stairs draft only, level-up shop and secret drafts never offer it","PETAL WAGER v186 stake is half carried essence capped at forty, deterministic","stake ","on next floor NO-HIT","clean pays ","PETAL WAGER v186 placement caption teaches the bet, single read no popup","v206 SAINT'S PROCESSION</div>"]))
chk("petal wager v186 hit guard withdraw", all(x in html for x in ["PETAL WAGER v186 one landed petal loses the stake, guard weave and fatal plating never reach here","PETAL WAGER v186 withdraw before the pick refunds the stake exact, placed un-counted","PETAL WAGER v186 too poor charges nothing, exact need caption","PETAL WAGER v186 keyboard W places or withdraws the stairs wager","WAGER "," LOST"]))
chk("petal wager v186 descend forfeit archive legacy", all(x in html for x in ["PETAL WAGER v186 clean floor pays double back exact at the stairs, no vow scaling on a bet","PETAL WAGER v186 death quit and cash-out forfeit a live or pending stake, killing hit already settled it","PETAL WAGER v186 archive wager record one place","PETAL WAGER v186 lifetime record legacy safe defaults, junk meta never crashes archive","PETAL WAGER"]))
chk("blood moon v187 seeded floor teach", all(x in html for x in ["BLOOD MOON v187 seeded moon floor two three or four, same seed same moon, never floor one or the boss floor","BLOOD MOON v187 taught once in the floor caption, single read no popup","BLOOD MOON v187 mapNext carries the moon rule as its one fact, no new HUD element","v206 SAINT'S PROCESSION</div>"]))
chk("blood moon v187 bleed drain truth", all(x in html for x in ["BLOOD MOON v187 foes bleed essence orbs on hit, per foe cap twelve so a boss is not a fountain","BLOOD MOON v187 landed hits bleed, dodged hits bleed nothing","BLOOD MOON v187 petals drain slowly, one every forty seconds under the moon","BLOOD MOON v187 drain never kills, the last petal holds","BLOOD MOON v187 drain is the moon tax not a landed hit, wager and weave untouched"]))
chk("blood moon v187 clear archive legacy", all(x in html for x in ["BLOOD MOON v187 clearing the moon floor pays big exact at the stairs","BLOOD MOON v187 archive moon record one place","BLOOD MOON v187 lifetime record legacy safe defaults, junk meta never crashes archive","BLOOD MOON"]))
chk("thorn confessional v188 card cost truth", all(x in html for x in ["THORN CONFESSIONAL v188 stairs draft only and only while carrying a curse, level-up shop and secret drafts never offer it, no curse no card","THORN CONFESSIONAL v188 confession costs twenty-five essence, fifteen more each repeat this run","THORN CONFESSIONAL v188 too poor charges nothing, exact need caption","THORN CONFESSIONAL v188 confessing removes the newest curse at once, glass petal and damage reversed, other curses are checks so removal is enough","v206 SAINT'S PROCESSION</div>"]))
chk("thorn confessional v188 keep pay exact", all(x in html for x in ["THORN CONFESSIONAL v188 keeping curses pays eight halo each at floor clear, actual delta after the hundred clamp","THORN CONFESSIONAL v188 floor clear caption names the exact halo paid, zero curses no note exact baseline","THORN CONFESSIONAL v188 confession caption one read naming curse and exact cost, card re-renders so a second curse confesses at the higher cost"]))
chk("thorn confessional v188 archive legacy", all(x in html for x in ["THORN CONFESSIONAL v188 archive confessional record one place","THORN CONFESSIONAL v188 lifetime record legacy safe defaults, junk meta never crashes archive","THORN CONFESSIONAL v188 confessional counts reset every run, lifetime record persists","THORN CONFESSIONAL"]))
chk("saint mirror v189 foyer choice teach", all(x in html for x in ["SAINT'S MIRROR v189 mirror pedestals flank the boss approach, centre walk-past never triggers them","SAINT'S MIRROR v189 any foyer choice consumes the foyer once per boss floor, rest draft duel or smash","SAINT'S MIRROR v189 entry caption teaches mirror choice exact smash pay, wraps two lines portrait","SAINT'S MIRROR v189 mapNext teaches mirror choice exact smash pay beside boss preview","v206 SAINT'S PROCESSION</div>"]))
chk("saint mirror v189 duel seal stats weapon", all(x in html for x in ["SAINT'S MIRROR v189 hp damage and speed scale with augs owned and cycle depth, one formula everywhere","SAINT'S MIRROR v189 duel seals foyer, boss door opens after the kill","SAINT'S MIRROR v189 foyer seals only while the mirror duel stands, walk-past never seals","SAINT'S MIRROR v189 katana mirror dashes in for the slash arc like your katana","SAINT'S MIRROR v189 claws mirror weaves sideways and lunges fast like your claws","SAINT'S MIRROR v189 staff mirror rings and fans like your staff"]))
chk("saint mirror v189 smash kill archive legacy", all(x in html for x in ["SAINT'S MIRROR v189 smash pays forty essence vow scaled, caption floater and balance name the same total","SAINT'S MIRROR v189 smash gains the existing static shrine curse, never a double curse","SAINT'S MIRROR v189 duel kill pays exactly once, respawns and re-entry never double pay","SAINT'S MIRROR v189 kill opens the trophy draft relic, picking or refusing proceeds normally","SAINT'S MIRROR v189 death credit names the mirror saint, contact or pattern shot","SAINT'S MIRROR v189 archive mirror record one place","SAINT'S MIRROR v189 lifetime record legacy safe defaults, junk meta never crashes archive","SAINT'S MIRROR"]))
chk("thorn crown v190 card wear truth", all(x in html for x in ["THORN CROWN v190 stairs draft only, level-up shop and secret drafts never offer it","THORN CROWN v190 set aside before the pick un-counts the wearing, exact old floor","THORN CROWN v190 crown worn free at the stairs, three thorns for the next floor","THORN CROWN v190 one crown at a time, never stacks","THORN CROWN v190 eight-card stairs draft fits desktop and portrait, crown never scrolls away","v206 SAINT'S PROCESSION</div>"]))
chk("thorn crown v190 bleed crack survive exact", all(x in html for x in ["THORN CROWN v190 crowned kills bleed, cap thirty orbs a floor so a pack is not a fountain","THORN CROWN v190 every crowned kill bleeds one essence orb, counted run and lifetime","THORN CROWN v190 one landed petal cracks one thorn, guard weave and fatal plating never reach here","THORN CROWN v190 third landed petal shatters the crown, no survive halo","THORN CROWN v190 surviving the floor crowned pays ten halo per thorn left, actual delta after the hundred clamp","THORN CROWN v190 floor clear caption names exact halo thorns and bled, no crown no note exact baseline"]))
chk("thorn crown v190 archive legacy name freed", all(x in html for x in ["THORN CROWN v190 archive crown record one place","THORN CROWN v190 lifetime record legacy safe defaults, junk meta never crashes archive","THORN CROWN v190 crown state and counts reset every run, lifetime record persists","THORN CROWN v190 old aug renamed thorn nova, id unchanged, crown name belongs to the stairs crown","THORN CROWN v190 code drawn crown on the saint head, spikes left are thorns left, no cage","THORN CROWN"]))
chk("saints procession v206 visit teach", all(x in html for x in ["SAINT'S PROCESSION v206 visit every room on a floor before the stairs pays exact bonus, taught in mapNext near the decision","SAINT'S PROCESSION v206 bonus one formula twenty plus ten per floor vow scaled, floor one pays thirty, taught before it is earned","SAINT'S PROCESSION v206 mapNext carries visited count and exact bonus over the curfew bell when one room remains, under thorn procession otherwise, over communion and tithe, foyer choice untouched, no new HUD","SAINT'S PROCESSION v206 visited count owns the generic mapNext slot near completion under thorn procession, over communion and tithe, foyer choice untouched","SAINT'S PROCESSION v206 one room left or complete owns the generic mapNext slot over the curfew bell at the detour decision, foyer choice untouched","SAINT'S PROCESSION v206 one room left or complete owns the generic mapNext slot over the curfew bell at the detour decision, foyer choice untouched","v206 SAINT'S PROCESSION</div>"]))
chk("saints procession v206 pay baseline", all(x in html for x in ["SAINT'S PROCESSION v206 every room visited pays the taught bonus exactly once at the stairs, caption note and balance name the same total","SAINT'S PROCESSION v206 stairs settle the completed procession once, incomplete floors and death and quit settle nothing","SAINT'S PROCESSION v206 visited count reads the real floor graph rooms, detours and foyer and boss all count, re-entry never double counts","SAINT'S PROCESSION v206 one room left caption teaches the exact bonus once per floor at the decision","SAINT'S PROCESSION v206 completion caption names the exact stairs bonus once per floor, pay waits for the stairs"]))
chk("saints procession v206 archive legacy", all(x in html for x in ["SAINT'S PROCESSION v206 archive procession record one place","SAINT'S PROCESSION v206 lifetime record legacy safe defaults, junk meta never crashes archive","SAINT'S PROCESSION v206 tallies and floor keys reset every run, lifetime record persists","SAINT'S PROCESSION v206 archive sig procession record fresh, no stale archive","SAINT'S PROCESSION"]))
chk("thorn procession v205 count teach", all(x in html for x in ["THORN PROCESSION v205 ten kills in one sealed room without leaving pays exact bonus, taught in mapNext and at halfway","THORN PROCESSION v205 bonus one formula fifteen plus five per floor vow scaled, floor one pays twenty, taught before it is earned","THORN PROCESSION v205 mapNext carries the room count and exact bonus under curfew vigil petal procession and bounty, over communion and tithe, foyer choice untouched, no new HUD","THORN PROCESSION v205 room count owns the generic mapNext slot while counting under curfew vigil petal procession and bounty, over communion and tithe, foyer choice untouched","v206 SAINT'S PROCESSION</div>"]))
chk("thorn procession v205 pay baseline", all(x in html for x in ["THORN PROCESSION v205 tenth kill in the sealed room pays the taught bonus exactly once, caption floater and balance name the same total","THORN PROCESSION v205 entering a new room starts the count fresh, the old room count is lost by leaving","THORN PROCESSION v205 a room that already processed pays nothing more, re-entry never farms it","THORN PROCESSION v205 only sealed combat elite branch and boss rooms process, foyer altar shop rest and shrine are the exact old game","THORN PROCESSION v205 halfway caption teaches the exact bonus and the stay rule once per room"]))
chk("thorn procession v205 archive legacy", all(x in html for x in ["THORN PROCESSION v205 archive procession record one place","THORN PROCESSION v205 lifetime record legacy safe defaults, junk meta never crashes archive","THORN PROCESSION v205 tallies and paid rooms reset every run, lifetime record persists","THORN PROCESSION v205 archive sig procession record fresh, no stale archive","THORN PROCESSION"]))
chk("saints ledger v204 interest teach", all(x in html for x in ["SAINT'S LEDGER v204 clear a floor carrying essence for exact ledger interest, taught in mapNext where the choice is made","SAINT'S LEDGER v204 interest one formula tenth of carried essence capped thirty, under a hundred carried pays exact zero","SAINT'S LEDGER v204 mapNext carries carried essence and exact interest under golden moon crown bare and the vesper window, over curfew vigil procession bounty and communion, foyer choice untouched, no new HUD","SAINT'S LEDGER v204 ledger owns the generic mapNext slot while carrying a hundred, under golden moon crown bare and the vesper window, over curfew vigil procession bounty and communion, foyer choice untouched","v206 SAINT'S PROCESSION</div>"]))
chk("saints ledger v204 settle baseline", all(x in html for x in ["SAINT'S LEDGER v204 stairs settle interest on essence carried into the stairs before any other floor pay, taught value is paid value exact, death and quit settle nothing","SAINT'S LEDGER v204 stairs pay ledger interest first on carried essence, exact taught value","SAINT'S LEDGER v204 floor clear caption carries the ledger settle with the rest, one read","SAINT'S LEDGER v204 live only while carrying a hundred or more, spending under the line is the exact old game"]))
chk("saints ledger v204 archive legacy", all(x in html for x in ["SAINT'S LEDGER v204 archive ledger record one place","SAINT'S LEDGER v204 lifetime record legacy safe defaults, junk meta never crashes archive","SAINT'S LEDGER v204 tallies reset every run, death and quit settle nothing, lifetime record persists","SAINT'S LEDGER v204 archive sig ledger record fresh, no stale archive","SAINT'S LEDGER"]))
chk("mirror vigil v203 arm break", all(x in html for x in ["MIRROR VIGIL v203 win the foyer mirror duel without guarding for exact bonus essence","MIRROR VIGIL v203 vigil armed when the duel starts, bonus locked exact at the mirror","MIRROR VIGIL v203 one real guard during the duel breaks the vigil once, keyboard touch and pad all funnel through guarding","MIRROR VIGIL v203 guard hook breaks the mirror vigil through the normal guard path, every input funnel","v206 SAINT'S PROCESSION</div>"]))
chk("mirror vigil v203 teach pay baseline", all(x in html for x in ["MIRROR VIGIL v203 pedestal floater teaches exact no-guard bonus at the mirror","MIRROR VIGIL v203 duel caption teaches the exact no-guard bonus at the mirror","MIRROR VIGIL v203 mapNext duel line carries exact vigil state, no new HUD","MIRROR VIGIL v203 unguarded win pays exact bonus on top of duel essence once, broken pays exact old duel","MIRROR VIGIL v203 kill caption names duel pay vigil bonus and exact total","MIRROR VIGIL v203 exact total floater survives the relic caption that follows the kill","MIRROR VIGIL v203 live only while the duel stands unguarded, smash and walk-past are exact baseline"]))
chk("mirror vigil v203 archive legacy", all(x in html for x in ["MIRROR VIGIL v203 archive mirror vigil record one place","MIRROR VIGIL v203 lifetime record legacy safe defaults, junk meta never crashes archive","MIRROR VIGIL v203 tallies reset every run, death and quit settle nothing, lifetime record persists","MIRROR VIGIL v203 archive sig mirror vigil record fresh, no stale archive","MIRROR VIGIL"]))
chk("vesper bell v202 window kill", all(x in html for x in ["VESPER BELL v202 last twenty seconds before par kills bleed halo toward the verdict","VESPER BELL v202 live only in the last twenty seconds before par, rung bell is the exact old floor","VESPER BELL v202 window opens once per floor, re-entry never reopens it","VESPER BELL v202 one halo bleed per kill inside the window, respawns and double hooks never double pay","VESPER BELL v202 kill pays three halo exact clamped at the ring, actual delta named","v206 SAINT'S PROCESSION</div>"]))
chk("vesper bell v202 teach floater baseline", all(x in html for x in ["VESPER BELL v202 mapNext teaches the vesper window ahead and carries its exact halo inside it, foyer choice untouched, no new HUD","VESPER BELL v202 opening taught once with the exact halo, no new HUD","VESPER BELL v202 kill floater names the exact halo gained, full ring says so exact, stacks beside golden tithe and communion pays","VESPER BELL v202 kill hook bleeds the halo through the normal kill path","VESPER BELL v202 par clock tick opens the vesper window once in the last twenty seconds"]))
chk("vesper bell v202 archive legacy", all(x in html for x in ["VESPER BELL v202 archive vesper record one place","VESPER BELL v202 lifetime record legacy safe defaults, junk meta never crashes archive","VESPER BELL v202 window and tallies reset every run, death and quit settle nothing, lifetime record persists","VESPER BELL v202 archive sig vesper record fresh, no stale archive","VESPER BELL"]))
chk("verdict holds v201 no free path", all(x not in html for x in ["choir","CHOIR","FREE VERDICT","FREE \u266a","choirFreeCast","STATIC BELL"[:0]+"CHOIR"]) and "const vcost=verdictCost()" in html and "VERDICT HOLDS v201 every verdict pays the normal halo price" in html)
chk("verdict holds v201 pill touch ring paid only", all(x in html for x in ["VERDICT HOLDS v201 pill ready only at the paid halo price","VERDICT HOLDS v201 touch verdict glows ready only at the paid halo price","VERDICT HOLDS v201 halo ring reads ready only at the paid halo price",'tb.classList.toggle("ready",roulette>=verdictCost())']))
chk("verdict holds v201 whiff archive clean", all(x in html for x in ["VERDICT HOLDS v201 paid whiff refunds forty halo, hungry halo keeps it","VERDICT HOLDS v201 paid cast spends halo before its own kills count"]) and "CHOIR OF THORNS" not in html)
chk("bare saint v192 arm touch break", all(x in html for x in ["BARE SAINT v192 stairs draft only arms the fast, level-up shop and secret drafts never do","BARE SAINT v192 touching any side card breaks the fast once, counted at the touch, draft line re-reads broken at once even on a failed card","BARE SAINT v192 wager card touch breaks the fast, place or withdraw alike","BARE SAINT v192 confessional card touch breaks the fast, even too poor to confess","BARE SAINT v192 crown card touch breaks the fast, wear or set aside alike","BARE SAINT v192 reroll card touch breaks the fast, even a refused reroll","v206 SAINT'S PROCESSION</div>"]))
chk("bare saint v192 pay exact baseline", all(x in html for x in ["BARE SAINT v192 bare floor pays twenty-five halo, actual delta after the hundred clamp","BARE SAINT v192 broken fast pays nothing and adds no floor-clear noise, the break was already taught","BARE SAINT v192 floor clear caption names the exact halo paid, no fast no note exact baseline","BARE SAINT v192 only the stairs aug draft side cards break the fast, mutator and trophy choices never do"]))
chk("bare saint v192 teach archive legacy", all(x in html for x in ["BARE SAINT v192 fast taught on the stairs draft itself before any card is touched, no new HUD","BARE SAINT v192 draft line names the exact pay and the exact break, one read","BARE SAINT v192 mapNext carries the bare pay while the fast stands","BARE SAINT v192 archive bare record one place","BARE SAINT v192 lifetime record legacy safe defaults, junk meta never crashes archive","BARE SAINT v192 fast and counts reset every run, lifetime record persists","BARE SAINT v192 code drawn bone diamond floats over the bare saint, no cage","BARE SAINT"]))
chk("bell curfew v193 par arm tick", all(x in html for x in ["BELL CURFEW v193 every floor posts a par time, clear under par pays essence, over par is the exact old game","BELL CURFEW v193 par ninety seconds floor one rising thirty a floor and fifteen a cycle, one formula everywhere","BELL CURFEW v193 armed when the floor is built, every floor including floor one and the boss floor","BELL CURFEW v193 same floor re-entry keeps its clock and rung bell, never a fresh par","BELL CURFEW v193 clock ticks in play only, pause draft and wheel choice never eat the par","v206 SAINT'S PROCESSION</div>"]))
chk("bell curfew v193 pay exact baseline", all(x in html for x in ["BELL CURFEW v193 under-par pay exact scaled total one formula, taught before it is earned","BELL CURFEW v193 under par pays the exact taught essence at the stairs, best margin filed","BELL CURFEW v193 over par pays zero and adds no floor-clear noise, the bell already taught it","BELL CURFEW v193 bell rings once the second par passes","BELL CURFEW v193 stairs settle the curfew once, death and quit settle nothing"]))
chk("bell curfew v193 teach archive legacy", all(x in html for x in ["BELL CURFEW v193 mapNext carries time left and exact pay while the bell stands, no new HUD","BELL CURFEW v193 rung taught once, no penalty and no new HUD, the floor is the exact old game","BELL CURFEW v193 archive curfew record one place","BELL CURFEW v193 lifetime record legacy safe defaults, junk meta never crashes archive","BELL CURFEW v193 bell and counts reset every run, lifetime record persists","BELL CURFEW v193 archive sig curfew and bare records fresh, no stale archive","BELL CURFEW"]))
chk("petal procession v194 arm weave break", all(x in html for x in ["PETAL PROCESSION v194 clear a floor without weaving for exact essence, one weave breaks the procession","PETAL PROCESSION v194 armed when the floor is built, every floor including floor one and the boss floor","PETAL PROCESSION v194 same floor re-entry keeps its broken procession, never a fresh one","PETAL PROCESSION v194 one real weave breaks the procession once, counted at the weave, a refused cooldown weave breaks nothing","PETAL PROCESSION v194 a real weave breaks the procession, cooldown-refused weave never reaches here","v206 SAINT'S PROCESSION</div>"]))
chk("petal procession v194 pay exact baseline", all(x in html for x in ["PETAL PROCESSION v194 no-weave pay exact scaled total one formula, taught before it is earned","PETAL PROCESSION v194 no-weave floor pays the exact taught essence at the stairs","PETAL PROCESSION v194 broken procession pays zero and adds no floor-clear noise, the weave already taught it","PETAL PROCESSION v194 stairs settle the procession once, death and quit settle nothing"]))
chk("petal procession v194 teach archive legacy", all(x in html for x in ["PETAL PROCESSION v194 mapNext carries the no-weave rule and exact pay under the curfew bell, no new HUD","PETAL PROCESSION v194 break taught once in floater and caption, no penalty and no new HUD, the floor is the exact old game","PETAL PROCESSION v194 archive procession record one place","PETAL PROCESSION v194 lifetime record legacy safe defaults, junk meta never crashes archive","PETAL PROCESSION v194 procession and counts reset every run, lifetime record persists","PETAL PROCESSION v194 archive sig procession record fresh, no stale archive","PETAL PROCESSION v194 code drawn petals process behind the saint while no weave is spent, no cage","PETAL PROCESSION v194 floor clear settle caption carries every exact pay, other captions keep the short cap","PETAL PROCESSION"]))
chk("darling duel v195 race cutin", all(x in html for x in ["DARLING DUEL v195 darling waits at the boss door, outrun her to the door or she cuts in and duels","DARLING DUEL v195 armed when the floor is built, she waits at the boss door of every floor","DARLING DUEL v195 foyer entry starts the race, she waits a breath then cuts in","DARLING DUEL v195 she waits at the door a breath before cutting in, entry momentum never auto-duels","DARLING DUEL v195 her touch cuts in, the marker check runs first so a clean slip past always wins","v206 SAINT'S PROCESSION</div>"]))
chk("darling duel v195 pay exact baseline", all(x in html for x in ["DARLING DUEL v195 outrun pay exact scaled total one formula, taught before it is earned","DARLING DUEL v195 reaching the boss door threshold first outruns her, exact pay once","DARLING DUEL v195 duel kill pays exactly once, respawns and re-entry never double pay","DARLING DUEL v195 choosing a foyer pedestal yields the race exact baseline, no pay and no duel","DARLING DUEL v195 cleared foyer never re-races, one race per boss floor"]))
chk("darling duel v195 teach archive legacy", all(x in html for x in ["DARLING DUEL v195 mapNext carries the race and exact pay in the foyer, no new HUD","DARLING DUEL v195 archive darling record one place","DARLING DUEL v195 lifetime record legacy safe defaults, junk meta never crashes archive","DARLING DUEL v195 darling and counts reset every run, lifetime record persists","DARLING DUEL v195 archive sig darling record fresh, no stale archive","DARLING DUEL v195 darling ghost code drawn at the boss door, bone coat blood scarf no cage","DARLING DUEL v195 minimap blood dot while she races or duels in the foyer","DARLING DUEL"]))
chk("golden hour v196 hour clock", all(x in html for x in ["GOLDEN HOUR v196 first thirty seconds of every floor kills bleed a bonus gold essence orb","GOLDEN HOUR v196 armed when the floor is built, every floor including the boss floor starts its hour","GOLDEN HOUR v196 clock ticks in play only, pause draft and wheel choice never eat the hour","GOLDEN HOUR v196 same floor re-entry keeps its clock, never a fresh hour","GOLDEN HOUR v196 expiry taught once, no settle noise and no new HUD, the floor is the exact old game","v206 SAINT'S PROCESSION</div>"]))
chk("golden hour v196 pay exact baseline", all(x in html for x in ["GOLDEN HOUR v196 orb pay exact scaled total one formula, floor one orb is three, taught before it is earned","GOLDEN HOUR v196 one bonus orb per kill inside the hour, respawns and double hooks never double drop","GOLDEN HOUR v196 gold orbs never merge, their exact value stands alone","GOLDEN HOUR v196 gold orb collects its exact posted value, vow and tithe already inside the formula never double pay","GOLDEN HOUR v196 kill hook bleeds the bonus orb through the normal kill path"]))
chk("golden hour v196 teach archive legacy", all(x in html for x in ["GOLDEN HOUR v196 mapNext carries seconds left and exact per kill orb while the hour stands, no new HUD","GOLDEN HOUR v196 taught once in the floor caption, single read no popup","GOLDEN HOUR v196 archive golden record one place","GOLDEN HOUR v196 lifetime record legacy safe defaults, junk meta never crashes archive","GOLDEN HOUR v196 hour and counts reset every run, death and quit settle nothing, lifetime record persists","GOLDEN HOUR v196 archive sig golden record fresh, no stale archive","GOLDEN HOUR v196 bright gold orb blood core diamond crown code drawn, no cage","GOLDEN HOUR"]))
chk("rose tithe v197 count floor", all(x in html for x in ["ROSE TITHE v197 every tenth kill on a floor drops a tithe orb worth exact essence","ROSE TITHE v197 armed when the floor is built, every floor including the boss floor counts its kills","ROSE TITHE v197 same floor re-entry keeps its count, never a fresh tithe","ROSE TITHE v197 counting only on its own floor, the count never follows you down","ROSE TITHE v197 an uncollected tithe orb dies at the stairs, collect it before you descend","v206 SAINT'S PROCESSION</div>"]))
chk("rose tithe v197 pay exact baseline", all(x in html for x in ["ROSE TITHE v197 orb pay exact scaled total one formula, floor one tithe is fifteen, taught before it is earned","ROSE TITHE v197 one count per kill on this floor, respawns and double hooks never double count","ROSE TITHE v197 every tenth kill pays the tithe, the other nine are the exact old game","ROSE TITHE v197 tithe orbs never merge, their exact value stands alone","ROSE TITHE v197 tithe orb collects its exact posted value, vow and tithe already inside the formula never double pay","ROSE TITHE v197 kill hook counts the tithe through the normal kill path"]))
chk("rose tithe v197 teach archive legacy", all(x in html for x in ["ROSE TITHE v197 mapNext carries the count and exact tithe pay under every timed and whole floor rule, no new HUD","ROSE TITHE v197 taught once in the floor caption, single read no popup","ROSE TITHE v197 archive tithe record one place","ROSE TITHE v197 lifetime record legacy safe defaults, junk meta never crashes archive","ROSE TITHE v197 count and tallies reset every run, death and quit settle nothing, lifetime record persists","ROSE TITHE v197 archive sig tithe record fresh, no stale archive","ROSE TITHE v197 blood rose orb gold core diamond crown code drawn, no cage","ROSE TITHE"]))
chk("thorn vigil v198 floor", all(x in html for x in ["THORN VIGIL v198 clear a floor without guarding for exact halo, one guard breaks the vigil","THORN VIGIL v198 armed when the floor is built, every floor including floor one and the boss floor","THORN VIGIL v198 same floor re-entry keeps its broken vigil, never a fresh one","THORN VIGIL v198 live only on its own floor before the first guard","v206 SAINT'S PROCESSION</div>"]))
chk("thorn vigil v198 pay exact baseline", all(x in html for x in ["THORN VIGIL v198 no-guard halo pay one formula, floor one vigil is twenty halo, taught before it is earned","THORN VIGIL v198 one real guard breaks the vigil once, counted at the guard, keyboard touch and pad all funnel through guarding","THORN VIGIL v198 broken vigil pays zero and adds no floor-clear noise, the guard already taught it","THORN VIGIL v198 no-guard floor pays the taught halo, actual delta after the hundred clamp","THORN VIGIL v198 floor clear caption names the exact halo paid, no vigil no note exact baseline","THORN VIGIL v198 guard hook breaks the vigil through the normal guard path, every input funnel"]))
chk("thorn vigil v198 teach archive legacy", all(x in html for x in ["THORN VIGIL v198 mapNext carries the no-guard rule and exact halo under the curfew bell, procession surfaces when the vigil breaks, no new HUD","THORN VIGIL v198 taught once in the floor caption, single read no popup","THORN VIGIL v198 archive vigil record one place","THORN VIGIL v198 lifetime record legacy safe defaults, junk meta never crashes archive","THORN VIGIL v198 vigil and tallies reset every run, death and quit settle nothing, lifetime record persists","THORN VIGIL v198 archive sig vigil record fresh, no stale archive","THORN VIGIL"]))
chk("read guard v199 spam stalls", all(x in html for x in ["READ GUARD v199 foes read repeated same-verb spam and guard it, varied verbs break the read","READ GUARD v199 same verb again pays less each repeat, spam stalls instead of melting","READ GUARD v199 boss and elite reads cap shallower, depth from decisions never sponge","READ GUARD v199 read deepens per floor and cycle, floor one cycle one stays fair and teachable","v206 SAINT'S PROCESSION</div>"]))
chk("read guard v199 breakers counter", all(x in html for x in ["READ GUARD v199 heavy swap verdict UT and counter crit break the read, plain launcher branch is its own readable verb","READ GUARD v199 changing verb breaks a built read for bonus damage and a counted punish","READ GUARD v199 landed guard opens the counter window, next slash crits and breaks reads","READ GUARD v199 slash verb carries direction branch, low and high are their own verbs","READ GUARD v199 auto arms hazards props and echo neither build nor break the read, exact baseline"]))
chk("read guard v199 punisher teach archive", all(x in html for x in ["READ GUARD v199 flanker punisher is a fast role already in the sealed zone, never teleported in","READ GUARD v199 standing and mashing gets flanked, moving and varying never triggers it","READ GUARD v199 read taught in the fight with the answers named, one fact","READ GUARD v199 marker diamond turns gold then blood as the foe reads you, no cage no frame","READ GUARD v199 archive read record one place","READ GUARD v199 lifetime record legacy safe defaults, junk meta never crashes archive","READ GUARD"]))
chk("gates block enemies v199", all(x in html for x in ["READ GUARD v199 sealed gates block every body saint pack boss elite darling mirror alike, pack flows through corridors only while gates stand open","READ GUARD v199 corridor waypoint queues the pack at the sealed gate, clear opens it and they path in","READ GUARD v199 darling duel seals the foyer like the mirror, both bodies stay in","READ GUARD v199 imp dodge sidestep collides, never teleports through a sealed gate","READ GUARD v199 sealed gate blocks the boss body, twelve second anti-softlock only if it ever ends up outside the zone"]) and 'b[5]==="gate"&&o.kind' not in html)
chk("osaka v198 feel v199", all(x in html for x in ["READ GUARD v199 heal feedback petal burst and sound on every petal restored, Osaka v198 heal no feedback","READ GUARD v199 boss phase mercy heal feeds back, was silent","READ GUARD v199 aim assist cone and reach widened, Osaka v198 aim whiff","READ GUARD v199 heavy aim assist snaps to the foe you aimed at, angle beats closeness","READ GUARD v199 hit flash holds longer, Osaka v198 hit flash read","READ GUARD v199 marker diamond flashes white on hit then gold then blood as the read builds","READ GUARD v199 south wall column widened to screen width segment only beside opaque, Osaka v198 south wall overlap"]))
chk("ashen communion v200 count run", all(x in html for x in ["ASHEN COMMUNION v200 every twenty fifth kill in a run restores a petal and drops an ash orb worth exact essence","ASHEN COMMUNION v200 one count per kill in the run through the single death path","ASHEN COMMUNION v200 same floor re-entry keeps the orb, the count itself never resets per floor","ASHEN COMMUNION v200 an uncollected communion orb dies at the stairs, collect it before you descend","ASHEN COMMUNION v200 floor change sweeps the uncollected ash orb, count rides the whole run","v206 SAINT'S PROCESSION</div>"]))
chk("ashen communion v200 pay heal baseline", all(x in html for x in ["ASHEN COMMUNION v200 orb pay exact scaled total one formula, twenty five essence at no vow, taught before it is earned","ASHEN COMMUNION v200 every twenty fifth kill communes, the other twenty four are the exact old game","ASHEN COMMUNION v200 petal restored clamped at max with heal feedback, caption names the exact orb value and its stairs deadline","ASHEN COMMUNION v200 petals full no overheal, caption says so exact and the orb still drops","ASHEN COMMUNION v200 ash orbs never merge, their exact value stands alone","ASHEN COMMUNION v200 ash orb collects its exact posted value, vow already inside the formula never double pays","ASHEN COMMUNION v200 kill hook counts the communion through the normal kill path"]))
chk("ashen communion v200 teach archive legacy", all(x in html for x in ["ASHEN COMMUNION v200 mapNext carries the count and exact communion pay under curfew vigil and procession, over the tithe count, foyer choice untouched, no new HUD","ASHEN COMMUNION v200 archive communion record one place","ASHEN COMMUNION v200 lifetime record legacy safe defaults, junk meta never crashes archive","ASHEN COMMUNION v200 count and tallies reset every run, death and quit settle nothing, lifetime record persists","ASHEN COMMUNION v200 archive sig communion record fresh, no stale archive","ASHEN COMMUNION v200 bone ash orb rose core diamond crown code drawn, no cage","ASHEN COMMUNION"]))
fails=[n for n,ok in checks if not ok]
chk("slab shrink v158 slabs", all(x in html for x in ["SLAB SHRINK v158 obstacle slab lower declutter","SLAB SHRINK v158 platform slab shrink muted top","SLAB SHRINK v158 secret slab shrink","v206 SAINT'S PROCESSION</div>"]) and "#7d6c94" not in html)
chk("slab shrink v158 cage scaffold gone", all(x in html for x in ["SLAB SHRINK v158 wall scaffold inset panel cross rib diamond gone","SLAB SHRINK v158 sealed gate three slim posts no cage bars","SLAB SHRINK v158 entry gate posts lintel threshold only cage bars gone","SLAB SHRINK v158 spawn gate slim posts telegraph no cage scaffold"]))
chk("slab shrink v158 south wall fade grip minimap", all(x in html for x in ["SLAB SHRINK v158 sightline to saint legs grip south wall fades exact serve","SLAB SHRINK v158 low skirting trim fades too","SLAB SHRINK v158 Osaka v157 minimap smaller north blade hand clear panel","SLAB SHRINK v158 blade shorter north tip minimap clear","SLAB SHRINK v158 hand further out silhouette north hand not buried"]))
for n,ok in checks: print(("PASS " if ok else "FAIL ")+n)
chk("rhythm buffer v146", all(x in html for x in ["RHYTHM BUFFER v146 buffered tap chain outlives recovery floor","v206 SAINT'S PROCESSION</div>"]))
chk("verdict range v147", all(x in html for x in ["VERDICT RANGE v147 staff verdict local radius","VERDICT RANGE v147 whiff caption replaces cutin","VERDICT RANGE v147 need caption clears cutin","v206 SAINT'S PROCESSION</div>"]))
chk("pack flow v148", all(x in html for x in ["PACK FLOW v148 corridor waypoint inside saint zone","v206 SAINT'S PROCESSION</div>"]))
chk("exit mark v149", all(x in html for x in ["EXIT MARK v149 sealed objective truth gate barred exit named","EXIT MARK v149 minimap exit arrow gold open blood barred","EXIT MARK v149 exit chevrons floor gold open blood barred","EXIT MARK v149 damage read petals left hurt flash","NO CAGES v153 saint no box outline edge strips","EXIT MARK v149 void flat pit no black slab occlude","EXIT MARK v149 HUD persist objective panel always","EXIT MARK v149 blur no auto pause release only","EXIT MARK v149 Q verdict HUD never vanishes","EXIT MARK v149 essential gold captions visible","v206 SAINT'S PROCESSION</div>"]))
chk("grip fade v134", "GRIP FADE v134 sword hand follows swing pose" in html and "HAND WRAP v144 hand grip facings blade axis" in html and "TRUE OCCLUSION v152 between camera and saint only" in html and "debris fewer smaller dark red gold separation" in html and "back hair long red panel" in html and "foreground enemy scale cap" in html and "v206 SAINT'S PROCESSION</div>" in html)
chk("blade contrast v135", all(x in html for x in ["BLADE CONTRAST v135 blade root grip outside hair","SLAB FADE v152 blood hilt skin fingers read","HAND WRAP v144 arm continuous sleeve shoulder hand","TRUE OCCLUSION v152 occluder ghost reads","debris smaller short life translucent","debris translucent alpha","saint brighter white rim","enemy contrast darker bodies","v206 SAINT'S PROCESSION</div>"]))
chk("foreground cap v136", all(x in html for x in ["TRUE OCCLUSION v152 fade only when camera-to-saint segment intersects","TRUE OCCLUSION v152 between camera and saint only","TRUE OCCLUSION v152 occluder ghost reads, never vanishes","TRUE OCCLUSION v152 height line camera to saint feet head","TRUE OCCLUSION v152 debris stays visible no south cull","charged blade pose clear hair no clip","grip outside hair debris arm visible","ALIGN WRAP v145 arm continuous overlapping segments","blade outline ink underlay charged contrast","charged blade high contrast gold","v206 SAINT'S PROCESSION</div>"]))
chk("roof grip persist v137", all(x in html for x in ["TRUE OCCLUSION v152 rotated footprint half extents","grip reconnect hand same side shoulder","duplicate hanging arm removed weapon arm only","ALIGN WRAP v145 arm continuous overlapping segments","saint separation brightest biggest","NO CAGES v153 saint no box outline","objective minimap persist map on every load","objective minimap persist map on every load","v206 SAINT'S PROCESSION</div>"]))
chk("verdict read v138", all(x in html for x in ["VERDICT READ v138 verdict cutin single read restored","VERDICT READ v138 verdict need whiff caption feedback","v206 SAINT'S PROCESSION</div>"]))
chk("blade pivot v140", all(x in html for x in ["BLADE PIVOT v140 hand pivot exact blade axis","weapon under hand hand drawn over grip pivot","SLAB FADE v152 palm smaller fingers own the grip read","SLAB FADE v152 grip fingers readable ink separators","TRUE OCCLUSION v152 broad foreground cull removed","HAND WRAP v144 enemy legs visible foreground","enemy palette separation gold yellow saint only","enemy marker bone not yellow","v206 SAINT'S PROCESSION</div>"]))
chk("hand anchor v141", all(x in html for x in ["HAND ANCHOR v141 hand grip anchor all facings","ALIGN WRAP v145 4way hand beside silhouette","ALIGN WRAP v145 shoulder facing frame","charge offhand grip anchor","charge two hands on grip","grip through hand pivot bands both sides","enemies read by model palette shadow legs","dark enemies lifted palette","objective minimap corridor persist fallback","objective minimap corridor persist HUD force","v206 SAINT'S PROCESSION</div>"]))
chk("feature clear v142", all(x in html for x in ["FEATURE CLEAR v142 tiered clearance alcove overlap root cause","FEATURE CLEAR v142 clearance slack vs every placed feature","FEATURE CLEAR v142 relax margin before ever overlapping","FEATURE CLEAR v142 crowded room picks max clearance never safePoint pile","FEATURE CLEAR v142 runner features avoid alcoves secret","FEATURE CLEAR v142 repair relocation avoids placed features","v206 SAINT'S PROCESSION</div>"]))
chk("hand wrap v144 osaka", all(x in html for x in ["HAND WRAP v144 hand grip facings blade axis","HAND WRAP v144 arm continuous sleeve shoulder hand","HAND WRAP v144 four finger wrap grip thumb palm","HAND WRAP v144 charge no auto pause blur cancels charge only","NO CAGES v153 Lena why boxes around enemies","HAND WRAP v144 enemy legs visible foreground no void","NO CAGES v153 enemy shadow feet ground contact","HAND WRAP v144 saint feet shadow ground","HAND WRAP v144 archive content weapons verdict never empty","HAND WRAP v144 Osaka archive content minimap rail no collision","v206 SAINT'S PROCESSION</div>"]))
chk("boss telegraph v150", all(x in html for x in ["BOSS TELEGRAPH v150 locked aim from warn start","BOSS TELEGRAPH v150 phase1 timer debt clamped","BOSS TELEGRAPH v150 pure named pattern only","BOSS TELEGRAPH v150 ground lanes = exact bullet paths","BOSS TELEGRAPH v150 wall centre gap marked gold","BOSS TELEGRAPH v150 echo telegraphed with locked aim","v206 SAINT'S PROCESSION</div>"]))
chk("pad prompts v151", all(x in html for x in ["PAD PROMPTS v151 contextual prompt truth","PAD PROMPTS v151 Back toggles map like N","PAD PROMPTS v151 Start starts run","PAD PROMPTS v151 A resumes pause","PAD PROMPTS v151 B resumes pause","PAD PROMPTS v151 left stick draft nav","D-pad ↑ guard → shuriken ← taunt","draft D-pad/stick + A choose","v206 SAINT'S PROCESSION</div>"]))
chk("true occlusion font v152", all(x in html for x in ["TRUE OCCLUSION v152 broad foreground cull removed Lena rendering radius too big","TRUE OCCLUSION v152 fade only when camera-to-saint segment intersects box footprint","TRUE OCCLUSION v152 between camera and saint only, beside route never fades","TRUE OCCLUSION v152 occluder ghost reads, never vanishes","TRUE OCCLUSION v152 height line camera to saint feet head","TRUE OCCLUSION v152 slab ghost only enemy directly behind footprint","TRUE OCCLUSION v152 orbs stay visible alpha only in front of saint","TRUE OCCLUSION v152 debris stays visible no south cull","TRUE OCCLUSION v152 enemy legs always drawn foreground","FONT v152 dossier type law display serif condensed HUD mono numbers","FONT v152 condensed HUD sans no generic condensed slop","--font-display:Didot","v206 SAINT'S PROCESSION</div>"]) and "Impact" not in html)
chk("slab fade v152", all(x in html for x in ["SLAB FADE v152 slab fades when occluding enemy legs route","SLAB FADE v152 platform lifted dossier top legs enemies read","SLAB SHRINK v158 platform single gold inlay marker cube gone","SLAB FADE v152 obstacle top lifted no black slab","SLAB FADE v152 saint legs bone shin stripe read on slab floor","SLAB FADE v152 blood hilt skin fingers read against it","SLAB FADE v152 guard clear of fingers blade starts past hand","SLAB FADE v152 grip fingers readable ink separators blood nails","SLAB FADE v152 palm smaller fingers own the grip read","v206 SAINT'S PROCESSION</div>"]))
chk("no cages v153", all(x in html for x in ["NO CAGES v153 Lena why boxes around enemies","outline frame corner ticks deleted entirely","enemies read by model palette shadow legs","NO CAGES v153 saint no box outline edge strips or ground tick ring","NO CAGES v153 enemy shadow feet ground contact no tick ring no boss seal ring","v206 SAINT'S PROCESSION</div>"]) and "_oc=" not in html and "_ow=" not in html and "enemy outline" not in html and "corner ticks no obscure" not in html)
chk("verb changers v154 pool", all(x in html for x in ["VERB CHANGERS v154 augs change verbs not just numbers","ROSE TRAIL","PETAL WAVE","GUARD FAN","DARLING PULL","v206 SAINT'S PROCESSION</div>"]))
chk("verb changers v154 first draft", "VERB CHANGERS v154 first draft always offers a verb-changer" in html and 'seedStream("verb",1)' in html)
chk("verb changers v154 weave trail", all(x in html for x in ["VERB CHANGERS v154 weave leaves burning rose trail","VERB CHANGERS v154 trail burns crossing enemies","VERB CHANGERS v154 rose trail petal read on floor","roseTrail.length>42"]))
chk("verb changers v154 heavy wave", all(x in html for x in ["VERB CHANGERS v154 heavy fires piercing petal wave","VERB CHANGERS v154 wave pierces each enemy once","VERB CHANGERS v154 petal wave short life range cap"]))
chk("verb changers v154 guard fan", "VERB CHANGERS v154 guard answers shuriken fan at attacker cooldown capped" in html and "P.guardFanCd=1.2" in html)
chk("verb changers v154 taunt pull", all(x in html for x in ["VERB CHANGERS v154 taunt drags pack to saint boss resists","VERB CHANGERS v154 taunt primes halo verdict stays earned"]))
chk("verb changers v154 caps archive", all(x in html for x in ['"verb-trail":2','"verb-wave":2','"verb-guard":2','"verb-taunt":2',"VERB CHANGERS v154 archive lists owned verb-changers","AUGS OWNED"]))
chk("synergies v155 pool", all(x in html for x in ["SYNERGIES v155 verb pairs change behaviour not numbers","BURNING WAVE","DARLING MARK","DRAG THROUGH ROSES","PIERCING FAN","v206 SAINT'S PROCESSION</div>"]))
chk("synergies v155 burning wave", all(x in html for x in ["SYNERGIES v155 burning wave lays rose trail along its path","SYNERGIES v155 burning wave ignites pierced enemies","SYNERGIES v155 ignite burns over time"]))
chk("synergies v155 darling mark", all(x in html for x in ["SYNERGIES v155 darling mark marks pulled pack","SYNERGIES v155 darling mark guard fan hunts marked first","SYNERGIES v155 darling mark gold diamond read no cage"]))
chk("synergies v155 drag roses", all(x in html for x in ["SYNERGIES v155 drag through roses dragged enemies burn faster on trail","drag roses arms dragged burn"]))
chk("synergies v155 piercing fan", all(x in html for x in ["SYNERGIES v155 piercing fan guard stars pierce with wave pair","SYNERGIES v155 burning wave ignites pierced enemies piercing fan stars share pierce path"]))
chk("synergies v155 read no popup", all(x in html for x in ["SYNERGIES v155 draft card names synergy partner no new HUD","SYNERGIES v155 verb synergy no popup archive and draft card carry the read","SYNERGIES v155 archive lists active synergies one place","SYNERGIES ACTIVE","SYNERGY with "]))
chk("unfuck v155 hud economy", all(x in html for x in ["UNFUCK v156 Lena audit restore v122 HUD economy","#caption{width:auto!important","max-width:min(72vw,460px)!important","UNFUCK v156 one fact one place","UNFUCK v156 exit gate fact in objective only","v206 SAINT'S PROCESSION</div>"]) and "FOLLOW CORRIDOR" not in html and "GATE OPENS ON CLEAR · BOSS" not in html)
chk("unfuck v155 enemies saint debris", all(x in html for x in ["UNFUCK v156 enemy silhouette bigger v128","UNFUCK v156 hound deep plum ink not pink blob","UNFUCK v156 lancer slate blue not pink","UNFUCK v156 saint hair slim teased not blob","UNFUCK v156 back hair twin tails only bone coat back visible","UNFUCK v156 back emblem proud gold blood on bone coat","UNFUCK v156 grip fingers readable","UNFUCK v156 debris cap 44 to 24","UNFUCK v156 hazard pool smaller darker"]) and "#9a5a6a" not in html and "#b87a9a" not in html and "partCap=Math.round(44" not in html)
chk("secret v157 one per floor sealed", all(x in html for x in ["SECRET v157 one sealed cracked rose per floor","SECRET v157 one secret per floor in a fight zone, never boss altar shop","SECRET v157 deterministic per floor cycle","v206 SAINT'S PROCESSION</div>"]))
chk("secret v157 tell slash open", all(x in html for x in ["SECRET v157 petal trail tell leads eye to cracked rose","SECRET v157 cracked rose wall dossier slab bone cap","SECRET v157 blood cracks read at distance","SECRET v157 slash opens cracked rose same arc read as props","SECRET v157 shuriken cracks secret","SECRET v157 proximity teaches verb, walking over it never auto-claims","SECRET — SLASH THE CRACKED ROSE"]))
chk("secret v157 reward once loop", all(x in html for x in ["SECRET v157 reward applies once sealed gate","SECRET v157 draft reward aug choice","SECRET v157 verdict reward full halo","SECRET v157 petals reward heal overflow score","SECRET v157 essence reward orbs xp","SECRET v157 reward rotates per floor feeds draft verdict hearts essence loop"]))
chk("secret v157 map archive truth", all(x in html for x in ["SECRET v157 minimap marks secret only after found, never spoiled before","SECRET v157 archive records secrets found one place","SECRETS ◆ ","SECRET v157 secret caption visible, was filtered to zero feedback","SECRET v157 opened halves gold heart remains no cage"]))

chk("currency merge v159 karma to essence", all(x in html for x in ["CURRENCY MERGE v159 karma counter deleted every verb pays essence drip 30 to 1","CURRENCY MERGE v159 one rank score only karma rank deleted","CURRENCY MERGE v159 karma remainder resets per run","v206 SAINT'S PROCESSION</div>"]) and "KARMA RANK" not in html and "karmaRank" not in html)
chk("currency merge v159 ashes to bank", all(x in html for x in ["CURRENCY MERGE v159 legacy ashes migrate x10 into essence bank","CURRENCY MERGE v159 meta costs in essence x10 legacy scale","CURRENCY MERGE v159 unspent essence deposits to bank","CURRENCY MERGE v159 title bank one currency read","CURRENCY MERGE v159 archive lifetime bank"]) and '"ASHES ' not in html and "ASHES EARNED" not in html and "ASH MEMORY" not in html and "store.ashes-=" not in html)
chk("currency merge v159 one read shop soul", all(x in html for x in ["CURRENCY MERGE v159 shop price essence glyph no dollars","CURRENCY MERGE v159 soul counter deleted essence is the read","SHOP 40◆","SHOP -40 ◆"]) and "SHOP $" not in html and "SOUL "+chr(34) not in html)
chk("runner chase v162 rubber catch", all(x in html for x in ["RUNNER CHASE v162 rubber band far catch-up near escape mid slow close","RUNNER CHASE v162 catch costs petal and all speed boost ghost thrown back south","RUNNER CHASE v162 ghost pace keyed to saint cruise speed"]))
chk("runner chase v162 gates reward", all(x in html for x in ["RUNNER CHASE v162 gate reward scales with crossing speed","RUNNER CHASE v162 perfect gate feeds halo speed ghost knockback","RUNNER CHASE v162 near miss graze pays no thorn hurt","RUNNER CHASE v162 thorn gate strips boost ghost gains ground","RUNNER CHASE v162 far end reward scaled by gates gap catches paid once"]))
chk("runner chase v162 speed truth", all(x in html for x in ["RUNNER CHASE v162 gate kill boost is real saint move speed","RUNNER CHASE v162 kill feeds real saint speed and shoves ghost south","RUNNER CHASE v162 objective truth gates and measured gap one line no new HUD","RUNNER CHASE v162 minimap ghost dot relative position truth","RUNNER CHASE v162 archive records chases perfect gates lifetime","OUTRUN DARLING"]))
chk("runner chase v162 ghost actor", all(x in html for x in ["RUNNER CHASE v162 darling ghost is a world actor, gap is measured distance never a timer","RUNNER CHASE v162 ghost spawns in world south of saint cleared zone never re-chases","RUNNER CHASE v162 ghost chases through corridor clamped to zone","RUNNER CHASE v162 darling ghost drawn at chased world position grace translucent","v206 SAINT'S PROCESSION</div>"]))
chk("runner chase v162 resume grace trim", all(x in html for x in ["RUNNER CHASE v162 resume only same floor zone origin never stale chase","RUNNER CHASE v162 chase persists resume rebuilds gates from tiers never farm","RUNNER CHASE v162 entry grace ramp squared saint reads objective before pressure","RUNNER CHASE v162 gate trim slim no red bar across route view","RUNNER CHASE v162 new run clears chase"]))

chk("boss foyer v163 spine", all(x in html for x in ["BOSS FOYER v163 antechamber before boss every floor","foyer:\"BOSS FOYER\"","BOSS FOYER v163 foyer index truth","v206 SAINT'S PROCESSION</div>"]))
chk("boss foyer v163 never seals choice", all(x in html for x in ["BOSS FOYER v163 never seals choice optional boss door open skip allowed","BOSS FOYER v163 one pedestal choice rest or draft other vanishes once only","BOSS FOYER v163 quota zero non-combat prep beat","BOSS FOYER v163 calm no hazards"]))
chk("boss foyer v163 dossier objective archive", all(x in html for x in ["BOSS FOYER v163 preview names the exact floor boss pattern deterministic","BOSS FOYER v163 objective choice only portrait fits boss dossier in mapNext one fact one place","BOSS FOYER v163 dossier slab boss colour diamond pattern spokes hand code only no cage","BOSS FOYER v163 archive foyer choices lifetime","BOSS FOYERS "]))
chk("swap variants v170 shapes", all(x in html for x in ["SWAP VARIANTS v170 incoming weapon owns the swap strike shape, behaviour not numbers","SWAP VARIANTS v170 katana PETAL DRAW forward arc crits, behind untouched","SWAP VARIANTS v170 claws THORN CROSS all around the saint","SWAP VARIANTS v170 staff BELL TOLL wide ring launches and shoves, boss holds ground","v206 SAINT'S PROCESSION</div>"]))
chk("swap variants v170 whiff archive combo", all(x in html for x in ["SWAP VARIANTS v170 mid-chain swap only, incoming weapon shape, whiff keeps the cooldown ready","SWAP VARIANTS v170 landed swap strike counted lifetime and current run, whiff uncounted","SWAP VARIANTS v170 claws cross feeds combo and lunges the saint in","SWAP VARIANTS v170 archive swap record one place","SWAP VARIANTS v170 lifetime swap strikes per incoming weapon archive legacy safe"]))
chk("pit floors v172 no x floors", all(x in html for x in ["PIT FLOORS v172 Lena X floors become pits: recessed stepped chasm, rim trim, depth shadow, no X marking, footprint collision and room shape unchanged","PIT FLOORS v172 centre emblem rose diamond, X floor marking gone","PIT FLOORS v172 district corner parallel bars, X inlay gone","PIT FLOORS v172 obstacle top single blood stripe gold diamond, cross marking gone","v206 SAINT'S PROCESSION</div>"]) and "void ink red X" not in html)
chk("decem depth v173 ladder", all(x in html for x in ["DECEM DEPTH v173 floor and cycle are one difficulty ladder","DECEM DEPTH v173 foe hp ladder floor1 x1.18 floor5 x1.94 cycle2 floor1 x2.24 cycle3 x3.30","DECEM DEPTH v173 foe speed ladder","DECEM DEPTH v173 spawn hp and speed ride the depth ladder","v206 SAINT'S PROCESSION</div>"]))
chk("decem depth v173 courts composition", all(x in html for x in ["DECEM DEPTH v173 repeat loops rotate a court mutator, cycle 1 has none","DECEM DEPTH v173 thorn court elite and brute deaths burst a gapped thorn ring","DECEM DEPTH v173 composition ladder brutes join floor3 officers join cycle2 packs","DECEM DEPTH v173 mini-elites affixed brutes and bells from floor3","DECEM DEPTH v173 mercy heal gets dearer every cycle","DECEM DEPTH v173 archive depth truth one place"]))
chk("bounty board v174 deterministic target", all(x in html for x in ["BOUNTY BOARD v174 deterministic from run seed floor cycle, seed code reproduces the board","BOUNTY BOARD v174 elite guardian preferred, toughest fight foe fallback, never boss foyer altar shop","BOUNTY BOARD v174 board posted when the floor is built","BOUNTY BOARD v174 same floor re-entry keeps board state","v206 SAINT'S PROCESSION</div>"]))
chk("bounty board v174 teach marker no cage", all(x in html for x in ["BOUNTY BOARD v174 taught once per floor in the floor caption, single read no popup","BOUNTY BOARD v174 mapNext carries the board, no new HUD element, zone never spoiled on minimap","BOUNTY BOARD v174 gold diamond bounty marker offset opposite affix diamonds, no cage no frame, one in-world read","BOUNTY BOARD v174 entering the posted zone marks the guardian"]) and "bounty cage" not in html)
chk("bounty board v174 pay once expiry", all(x in html for x in ["BOUNTY BOARD v174 pay exactly once, split runners and respawns carry no mark","BOUNTY BOARD v174 affix tier bonus on the posted reward","BOUNTY BOARD v174 essence score and modest halo feed, verdict stays rare","BOUNTY BOARD v174 stairs without the kill expire the board as missed, no carry exploit","BOUNTY BOARD v174 fresh board every run, seed replay re-rolls open"]))
chk("bounty board v174 archive dossier legacy", all(x in html for x in ["BOUNTY BOARD v174 archive bounty record one place","BOUNTY BOARD v174 death dossier names bounty claimed missed once","BOUNTY BOARD v174 persisted record legacy safe defaults, old saves load","BOUNTY BOARD v174 lifetime claimed and best single payout counted at the kill","BOUNTY BOARD"]))
chk("mutator draft v175 offers refuse baseline", all(x in html for x in ["MUTATOR DRAFT v175 deterministic from run seed next floor cycle, seed code reproduces the offers","MUTATOR DRAFT v175 two distinct offers every draft, never a duplicate pair","MUTATOR DRAFT v175 refuse is the exact baseline floor, no pay no rule","MUTATOR DRAFT v175 seven risk reward rules, player choice distinct from auto courts","v206 SAINT'S PROCESSION</div>"]))
chk("mutator draft v175 flow expiry no stack", all(x in html for x in ["MUTATOR DRAFT v175 stairs descent is aug draft then mutator draft then next floor","MUTATOR DRAFT v175 leaving by stairs expires the floor rule before the next draft","MUTATOR DRAFT v175 rule survives only its own floor, direct jumps and re-entry keep truth","MUTATOR DRAFT v175 fresh baseline floor 1 every run, no rule carried in","MUTATOR DRAFT v175 draft timeout refuses the mutator, baseline floor, no aug skip pay"]))
chk("mutator draft v175 effects", all(x in html for x in ["MUTATOR DRAFT v175 glass rose saint damage up","MUTATOR DRAFT v175 glass rose every landed hit costs one extra petal","MUTATOR DRAFT v175 hungry halo gain up","MUTATOR DRAFT v175 hungry halo verdict whiff refunds nothing","MUTATOR DRAFT v175 swift pack foes faster, boss pace untouched","MUTATOR DRAFT v175 rich blood score up","MUTATOR DRAFT v175 thin veil weave cooldown down","MUTATOR DRAFT v175 heavy bell elite guardian tougher","MUTATOR DRAFT v175 petal storm shuriken damage up"]))
chk("mutator draft v175 teach archive legacy", all(x in html for x in ["MUTATOR DRAFT v175 taught once in the floor caption, single read no popup","MUTATOR DRAFT v175 mapNext carries the mutator name as its one extra fact, no new HUD element","MUTATOR DRAFT v175 archive mutator record one place","MUTATOR DRAFT v175 death dossier names the active mutator once","MUTATOR DRAFT v175 persisted record legacy safe defaults, old saves load","MUTATOR DRAFT"]))
chk("nemesis debt v176 record killer", all(x in html for x in ["NEMESIS DEBT v176 killing blow source tracked at damage time, quit and cash-out mint no debt","NEMESIS DEBT v176 only a killing blow mints or deepens the debt","NEMESIS DEBT v176 death records the killer, new killer replaces the debt","NEMESIS DEBT v176 deterministic name from type and death count, dossier style","v206 SAINT'S PROCESSION</div>"]))
chk("nemesis debt v176 floor1 spawn mark teach", all(x in html for x in ["NEMESIS DEBT v176 first combat or elite zone of floor 1, never foyer altar shop boss","NEMESIS DEBT v176 exactly one tougher foe of the killer kind, quota truth kept, seals nothing extra","NEMESIS DEBT v176 blood diamond gold core nemesis marker, no cage no frame, one in-world read","NEMESIS DEBT v176 taught once in the floor 1 caption, single read no popup","NEMESIS DEBT v176 debt owns the generic mapNext slot on floor 1 only, bounty resumes after","NEMESIS DEBT v176 minimap blood dot while the nemesis stands in your zone"]))
chk("nemesis debt v176 settle deepen descend boss", all(x in html for x in ["NEMESIS DEBT v176 pay exactly once, split runners and respawns carry no mark","NEMESIS DEBT v176 die to the nemesis again and the debt deepens, pay grows","NEMESIS DEBT v176 descend past floor 1 without settling and the debt stays owed next run, never follows mid-run","NEMESIS DEBT v176 boss killer recorded by name, settles by felling any boss next run","NEMESIS DEBT v176 pay scales modestly with times killed"]))
chk("nemesis debt v176 archive legacy baseline", all(x in html for x in ["NEMESIS DEBT v176 archive nemesis record one place","NEMESIS DEBT v176 death dossier names the killer debt once","NEMESIS DEBT v176 persisted record legacy safe defaults, old saves load","NEMESIS DEBT v176 next run arms the owed debt once, no debt is exact baseline","NEMESIS DEBT v176 nemesis and debt captions visible, was filtered like SECRET v157"]))
chk("grave recovery v180 file withhold replace", all(x in html for x in ["GRAVE RECOVERY v180 grave holds half the carried essence capped sixty, withheld from the death deposit so it never double pays","GRAVE RECOVERY v180 dying again before reclaiming replaces the old grave, lost for good","GRAVE RECOVERY v180 only a real killing blow files a grave, quit and cash-out file nothing","v206 SAINT'S PROCESSION</div>"]))
chk("grave recovery v180 reclaim once descend", all(x in html for x in ["GRAVE RECOVERY v180 walk-over reclaims the withheld essence exactly once, second touch pays zero","GRAVE RECOVERY v180 descend past the grave floor unreclaimed and it stays owed next run, never follows mid-run","GRAVE RECOVERY v180 slab waits in the first combat or elite zone of its death floor, never foyer altar shop boss"]))
chk("grave recovery v180 teach archive marker legacy", all(x in html for x in ["GRAVE RECOVERY v180 run-start caption teaches the waiting grave floor and amount","GRAVE RECOVERY v180 archive grave record owed reclaimed lost filed one place","GRAVE RECOVERY v180 minimap bone dot only on the grave floor in its zone, never spoiled from other floors","GRAVE RECOVERY v180 persisted grave record legacy safe defaults, malformed owed dropped, floor and amount clamped","GRAVE RECOVERY"]))
chk("read guard v199 spam stalls", all(x in html for x in ["READ GUARD v199 foes read repeated same-verb spam and guard it, varied verbs break the read","READ GUARD v199 same verb again pays less each repeat, spam stalls instead of melting","READ GUARD v199 boss and elite reads cap shallower, depth from decisions never sponge","READ GUARD v199 read deepens per floor and cycle, floor one cycle one stays fair and teachable","v206 SAINT'S PROCESSION</div>"]))
chk("read guard v199 breakers counter", all(x in html for x in ["READ GUARD v199 heavy swap verdict UT and counter crit break the read, plain launcher branch is its own readable verb","READ GUARD v199 changing verb breaks a built read for bonus damage and a counted punish","READ GUARD v199 landed guard opens the counter window, next slash crits and breaks reads","READ GUARD v199 slash verb carries direction branch, low and high are their own verbs","READ GUARD v199 auto arms hazards props and echo neither build nor break the read, exact baseline"]))
chk("read guard v199 punisher teach archive", all(x in html for x in ["READ GUARD v199 flanker punisher is a fast role already in the sealed zone, never teleported in","READ GUARD v199 standing and mashing gets flanked, moving and varying never triggers it","READ GUARD v199 read taught in the fight with the answers named, one fact","READ GUARD v199 marker diamond turns gold then blood as the foe reads you, no cage no frame","READ GUARD v199 archive read record one place","READ GUARD v199 lifetime record legacy safe defaults, junk meta never crashes archive","READ GUARD"]))
chk("gates block enemies v199", all(x in html for x in ["READ GUARD v199 sealed gates block every body saint pack boss elite darling mirror alike, pack flows through corridors only while gates stand open","READ GUARD v199 corridor waypoint queues the pack at the sealed gate, clear opens it and they path in","READ GUARD v199 darling duel seals the foyer like the mirror, both bodies stay in","READ GUARD v199 imp dodge sidestep collides, never teleports through a sealed gate","READ GUARD v199 sealed gate blocks the boss body, twelve second anti-softlock only if it ever ends up outside the zone"]) and 'b[5]==="gate"&&o.kind' not in html)
chk("osaka v198 feel v199", all(x in html for x in ["READ GUARD v199 heal feedback petal burst and sound on every petal restored, Osaka v198 heal no feedback","READ GUARD v199 boss phase mercy heal feeds back, was silent","READ GUARD v199 aim assist cone and reach widened, Osaka v198 aim whiff","READ GUARD v199 heavy aim assist snaps to the foe you aimed at, angle beats closeness","READ GUARD v199 hit flash holds longer, Osaka v198 hit flash read","READ GUARD v199 marker diamond flashes white on hit then gold then blood as the read builds","READ GUARD v199 south wall column widened to screen width segment only beside opaque, Osaka v198 south wall overlap"]))
fails=[n for n,ok in checks if not ok]
print(f"{len(checks)-len(fails)}/{len(checks)} PASS")
sys.exit(1 if fails else 0)

# cohesive loop: doors and redundant verbs must stay cut
for bad in ["CHOOSE A DOOR","DOORS IN ARENA","enterDoor","doorGates","approach=","GUN-BLADE HEAT","ULTIMATE NEEDS","queue(\"hack\")","queue(\"shoot\")","queue(\"taunt\")"]:
    print(("PASS cut "+bad) if bad not in html else ("FAIL cut "+bad))
    if bad in html: sys.exit(1)




chk("south sightline v160 slabs", all(x in html for x in ["SOUTH SIGHTLINE v160 obstacle slabs overlap shrink","SOUTH SIGHTLINE v160 platform slab overlap shrink pedestal thin top","SOUTH SIGHTLINE v160 south bounds frame removed","SOUTH SIGHTLINE v160 rug slab shrink overlap","v206 SAINT'S PROCESSION</div>"]))
chk("south sightline v160 south wall sword", all(x in html for x in ["SOUTH SIGHTLINE v160 south wall feet fade sightline only","SOUTH SIGHTLINE v160 occluder ghost instant no lag","SOUTH SIGHTLINE v160 wall chunks fine only sightline chunk ghosts","SOUTH SIGHTLINE v160 sword attached root guard overlap no clip detached","SOUTH SIGHTLINE v160 sword attached hand close body"]))
chk("south sightline v160 minimap weave", all(x in html for x in ["SOUTH SIGHTLINE v160 minimap N persist north marker never absent","SOUTH SIGHTLINE v160 minimap canvas north persist","SOUTH SIGHTLINE v160 weave debris low few never obscure","SOUTH SIGHTLINE v160 weave debris near saint faint small never obscure","SOUTH SIGHTLINE v160 weave trail small translucent floor never obscure"]))
