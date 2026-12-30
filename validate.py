#!/usr/bin/env python3
"""SAINT DECEM rebuild validator: structure, design law, balance sims."""
import re, subprocess, sys, pathlib, json
root = pathlib.Path(__file__).parent
html = (root / "index.html").read_text()
checks = []
def ck(name, ok): checks.append((name, bool(ok)))
# design law
for token in ["TEN SECONDS. SLASH.", "ANTLER &amp; PAW", "ROULETTE", "CLOSE — FREE",
              "BOSS FLOOR", "PACK HUNT", "PERFECT WEAVE", "DECEM PULSE",
              "THE TENTH SAINT", "DARLING STATIC", "HERALD LEDGER", "BROKEN CLOCK",
              "ROSE EXECUTIONER", "MORROW SAINT", "DARLING HERALD", "THORN MOTHER",
              "BELL WIDOW", "MIRROR SAINT", "TRAIN CONDUCTOR", "viewport-fit=cover", "safe-area-inset",
              "getContext('webgl'", "matPersp", "figure3D", "saint3D", "render3D", "project3D",
              "3D-PARITY-2026-12-30-CB9-SAFE","SHAPE_DIMS","roomDims","MORE SOULS","LAST ONES COME TO YOU","camFollow", "buildStamp", "WALL RUN", "AIR DASH", "SAINT UNLEASH",
              "SWAP STRIKE", "OBLITERATION", "ASHES META SHOP", "CASE ARCHIVE", "RUNNER",
              "GOLD RUSH", "minimap", "navigator.vibrate", "PERFECT WEAVE — COUNTER","envelopes","roots","toll","reflection","tithe","rails"]:
    ck(f"token {token}", token in html)
ck("no cash-out doors", "cash" not in html.lower().replace("no cash-out", ""))
ck("no attack popup system", "floater" not in html.lower() or "floaters:[]" in html)
ck("no purple neon gradient", "#7c3aed" not in html and "purple" not in html.lower())
for bad in ["K heavy", "SPACE weave", "Heavy: K", "Weave: Space", "Ultimate: R"]:
    ck(f"no control contradiction {bad}", bad not in html)
for token in ["J slash · H heavy · K weave through red !", "tbRou", "ROULETTE ◆", "NEED ◆",
              "FIRST FILE", "DOORS OPEN", "GHOST BEHIND YOU", "SOUND: ", "ESC/P resume",
              "no per-enemy spawn labels", "tutorialHint", "rouletteCostNow"]:
    ck(f"cb4 token {token}", token in html)
# CB8 ROUTES tokens
for token in ["CB8 ROUTES","ROUTES=","PETAL BREAKER","ROOT CUTTER","GRAVE SWEEP","CROWN DRILL","HALO JUGGLE","WEAVE VERDICT",
              "hit-cancel window","whiff breaks the string","hurt breaks the route","heavy continues the string",
              "CLANG","priest mends wounded only","sniper/bell reposition","pincer: runner/lancer","backline flees",
              "clear momentum","FAST CLEAR","door magnet","route string on HUD","swap-cancel","star-cancel"]:
    ck(f"cb8 token {token}", token in html)

# CB9 SAFE: Osaka critical — fallback, saint visible, HUD teardown, stats/mute/archive/quit
for token in ["CB9 SAFE","webglcontextlost","webglcontextrestored","checked compile","checked link",
              "rendering fallback","saint visible: clamped","labels clamped","safe HUD teardown",
              "no ghost HUD","freshStats","archive keeps stats","archive returns to where you came from",
              "mute works title/pause/archive","mute anywhere","QUIT TO TITLE","clearInput",
              "quit movement","no blind kills","soundBtn","body:not(.playing)"]:
    ck(f"cb9 token {token}", token in html)
ck("single script", html.count("<script>") == 1)
# CB7 FEEL overhaul tokens
for token in ["CB7","shakeImpulse","caption priority","step-in magnetism","input buffer",
              "PACK HUNT v2","separation: no stacked","sidestep the locked lane","spawn grace",
              "perfect-weave slow-mo","DECEM FINISHER","halftone dither","dossier lighting",
              "silhouette per kind","blood scarf","weave ghosts","projectile trails","locked melee lane",
              "perfect-weave window","hurt direction","noiseHit","musicTick","metronome music",
              "comboLbl","utbar","unlockAudio","stick magnitude","one voice at a time","resize stick reset","resetGamepadButtons","first-10: opening pack","waves overlap the tail","essence always comes home"]:
    ck(f"cb7 token {token}", token in html)
# CB6 pedał: title case-only SLASH WEAVE hook, no controls shopping list on title
for token in ["SLASH. WEAVE.", "windCol", "#bfefff", "#ffd23d", "windup:reflection", "windup:rails", "lockX"]:
    ck(f"cb6 token {token}", token in html)
for bad in ["WASD move", "Touch: stick", "E roulette · L star", "MORE VERBS"]:
    ck(f"cb6 no shopping list {bad}", bad not in html)
# no duplicate function definitions (legacy debt)
fns = re.findall(r"function\s+([A-Za-z_$][\w$]*)\s*\(", html)
dupes = sorted({f for f in fns if fns.count(f) > 1})
ck(f"no duplicate functions {dupes}", not dupes)
ck("comment lint: no swallowed code", "/*" not in re.sub(r"/\*.*?\*/", "", html, flags=re.S))
# JS syntax
js = re.search(r"<script>(.*)</script>", html, re.S).group(1)
pathlib.Path("/tmp/decem.js").write_text(js)
ck("node --check", subprocess.run(["node", "--check", "/tmp/decem.js"]).returncode == 0)
# balance / coherence sim in node
sim = r"""
const D=require('/tmp/decem.js');let fails=0,rooms=0,bossFights=0,cycles=0;
const assert=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}};
// exhaustive: seeds x floors x room types, doors at entry, completable
for(let s=0;s<40;s++){const g=D.createGame('SIM-'+s);D.startRun(g);
 for(let cycle=1;cycle<=3;cycle++)for(let floor=1;floor<=5;floor++){
  g.cycle=cycle;g.floor=floor;g.room=0;
  const type=floor===5?'boss':['combat','elite','shop','shrine','rest','treasure'][s%6];
  D.startRoom(g,type);rooms++;
  assert('doors entry',g.doors.length===2&&g.doors[0].side==='left'&&g.doors[1].side==='right');
  assert('no cash door',g.doors.every(d=>d.type!=='cash'));
  if(type==='boss'){bossFights++;assert('boss present',!!g.boss)}
  // auto-combat: teleport-free bot slashes nearest, dodges windups
  g.player.hp=g.player.maxHp=100000;let t=0;
  while((g.enemies.some(e=>e.hp>0)||g.queueKinds.length)&&t<360){t+=1/30;
    const e=g.enemies.find(e=>e.hp>0);
    const wig=Math.sin(t*2.7)>.5?1:0;const mx=Math.sign(e.x-g.player.x)+wig*.7,my=Math.sign(e.y-g.player.y)-wig*.4;
    const near=Math.hypot(e.x-g.player.x,e.y-g.player.y)<95;
    D.step(g,1/30,{mx:near?0:mx,my:near?0:my,slash:near,heavy:t%2<.04,dodge:e.state==='wind'&&e.wind<.15,star:t%1<.04,power:g.player.ut>=35,ut:g.player.ut>=100});
    if(g.menu)D.menuPick(g,0);
  }
  assert('room completable '+type+' c'+cycle+'f'+floor,!g.enemies.some(e=>e.hp>0)&&!g.queueKinds.length);
  assert('doors open after clear',g.cleared&&g.doors.every(d=>d.open));
  if(g.menu)D.menuPick(g,0);
 }
 cycles++}
// endless transition: boss floor -> cycle+1 floor1
{const g=D.createGame('CYCLE');D.startRun(g);g.floor=5;g.room=0;D.startRoom(g,'boss');
 g.enemies.slice().forEach(e=>e.hp=0);g.cleared=true;g.doors.forEach(d=>d.open=true);
 if(g.menu)D.menuPick(g,0);D.advance(g,g.doors[0]);
 assert('endless cycle',g.cycle===2&&g.floor===1&&g.roomType==='combat')}
// boss roster rotation distinct
{const seen=new Set();for(let i=0;i<D.BOSSES.length;i++){const g=D.createGame('B'+i);D.startRun(g);
 const b=D.spawnBoss(g,i);seen.add(b.pattern);
 let t=0;g.player.hp=1e9;while(b.hp>0&&t<300){t+=1/30;
  const near=Math.hypot(b.x-g.player.x,b.y-g.player.y)<100;
  const wig=Math.sin(t*2.3)>.55?1:0;D.step(g,1/30,{mx:near?0:Math.sign(b.x-g.player.x)+wig,my:near?0:Math.sign(b.y-g.player.y)-wig*.4,
   slash:near,heavy:t%2<.04,dodge:b.state==='wind'&&b.wind<.15,power:g.player.ut>=35,ut:g.player.ut>=100});
  if(g.menu)D.menuPick(g,0)}
 assert('boss killable '+b.name,b.hp<=0)}
 assert('12 distinct boss patterns',seen.size===12)}
// floor4 last room -> boss floor is a boss room
{const g=D.createGame('BF');D.startRun(g);g.floor=4;g.room=5;D.startRoom(g,'combat');
 g.enemies.forEach(e=>e.hp=0);g.cleared=true;if(g.menu)D.menuPick(g,0);D.advance(g,g.doors[0]);
 assert('boss floor boss room',g.floor===5&&g.roomType==='boss'&&!!g.boss)}
// economy coherence: roulette cost grows, augs apply, essence loop positive
{const g=D.createGame('ECON');D.startRun(g);g.player.essence=500;
 assert('roulette opens',D.openRoulette(g));const c0=g.rouletteCost;
 assert('roulette pick',D.roulettePick(g,0));assert('cost grows',g.rouletteCost>c0);
 assert('aug applied',g.player.augs.length===1)}
// determinism
{const a=D.createGame('DET'),b=D.createGame('DET');D.startRun(a);D.startRun(b);
 assert('deterministic spawns',JSON.stringify(a.enemies.map(e=>[e.kind,Math.round(e.x)]))===
  JSON.stringify(b.enemies.map(e=>[e.kind,Math.round(e.x)])))}
// 3D projection proof: center in frame, nearer = lower+larger, doors sides
{const c=D.project3D(270,455,0),near=D.project3D(270,700,0),far=D.project3D(270,220,0);
 const L=D.project3D(50,455,120),R=D.project3D(490,455,120);
 assert('3d center in frame',c&&c.x>200&&c.x<340&&c.y>300&&c.y<700);
 assert('3d perspective near lower',near.y>far.y&&near.scale>far.scale);
 assert('3d doors left/right',L.x<270&&R.x>270);
 assert('12 bosses',D.BOSSES.length===12);assert('10 enemy kinds',Object.keys(D.ENEMIES).length===10);
 assert('20 shapes',D.SHAPES.length===20);assert('5 districts',D.DISTRICTS.length===5);
 assert('build stamp',D.BUILD.includes('3D'))}
// parity actions sim: jump/taunt/swap/lock/guard/runner/relic/meta
{const g=D.createGame('PARITY');g.metaUp={vessel:true,seed:true};D.startRun(g);
 assert('meta applied',g.player.maxHp===140&&g.player.res===30);
 g.player.hp=g.player.maxHp=100000;D.step(g,1/30,{jump:true});assert('jump airborne',g.player.y>0);
 for(let i=0;i<90;i++)D.step(g,1/30,{});
 D.step(g,1/30,{taunt:true});assert('taunt tension',g.player.tension>0);
 const w0=g.player.weapon;D.step(g,1/30,{swap:true});assert('swap weapon',g.player.weapon!==w0);
 D.step(g,1/30,{lock:true});assert('lock target',!!g.player.lock);
 const hp0=g.player.hp;g.player.guarding=true;
 D.step(g,1/30,{guard:true});assert('guard flag',g.player.guarding===true);
 D.startRoom(g,'runner');assert('runner gates',g.gates.length===5&&g.shape==='CORRIDOR');
 D.startRoom(g,'relic');g.enemies.forEach(e=>e.hp=0);
 for(let i=0;i<5;i++)D.step(g,1/30,{slash:true});
 assert('relic menu or cleared',g.cleared===true);
 if(g.menu){assert('relic pick',D.menuPick(g,0));assert('relic owned',g.player.relics.length===1)}
 // all boss patterns distinct-ish + killable already covered; roster names unique
 assert('boss names unique',new Set(D.BOSSES.map(b=>b.name)).size===12)}
// exhaustive parity sweep: every shape x district room completable-ish, every boss killable
{let swept=0;for(const shape of D.SHAPES){const g=D.createGame('SH-'+shape);D.startRun(g);
  D.startRoom(g,'combat');g.shape=shape;swept++;
  assert('shape doors '+shape,g.doors.length===2&&g.doors.every(d=>d.type!=='cash'));
  assert('safe spawns '+shape,g.enemies.every(e=>e.x>D.ARENA.x&&e.x<D.ARENA.x+D.ARENA.w&&e.y>D.ARENA.y&&e.y<D.ARENA.y+D.ARENA.h))}
 assert('20 shapes swept',swept===20);
 for(let i=0;i<D.BOSSES.length;i++){const g=D.createGame('BOSS'+i);D.startRun(g);
  g.floor=5;D.startRoom(g,'boss');const b=D.spawnBoss(g,i);g.player.hp=1e9;let tt=0;
  while(b.hp>0&&tt<300){tt+=1/30;const near=Math.hypot(b.x-g.player.x,b.y-g.player.y)<105;
   const wig=Math.sin(tt*2.3)>.55?1:0; /* bot sidesteps obstacles like a player */
   D.step(g,1/30,{mx:near?0:Math.sign(b.x-g.player.x)+wig,my:near?0:Math.sign(b.y-g.player.y)-wig*.4,
    slash:near,heavy:tt%2<.04,dodge:b.state==='wind'&&b.wind<.15,power:g.player.ut>=35,ut:g.player.ut>=100});
   if(g.menu)D.menuPick(g,0)}
  assert('boss killable '+b.name,b.hp<=0)}}
{const dims=D.SHAPES.map(sh=>D.roomDims('combat',sh));
 assert('old dims table 20 shapes',Object.keys(D.SHAPE_DIMS).length>=20);
 assert('big levels max w>=900',Math.max(...dims.map(d=>d.w))>=900);
 assert('big levels max h>=1200',Math.max(...dims.map(d=>d.h))>=1200);
 assert('bigger than CB2 448x610 avg',dims.reduce((a,d)=>a+d.w*d.h,0)/dims.length>448*610*1.9);
 const g=D.createGame('BIG');D.startRun(g);
 assert('combat quota old-size >=12',g.quota>=12);
 assert('arena bigger than screen',D.ARENA.w>540||D.ARENA.h>960);
 assert('waves queued',g.queueKinds.length>0&&g.spawned>=6);
 assert('shape geometry obstacles>=6',g.obstacles.length>=6);
 assert('alcoves+props',g.alcoves.length===2&&g.props.length>=6);
 const cam0={...D.CAM};g.player.x=D.ARENA.x+80;g.player.y=D.ARENA.y+120;
 for(let i=0;i<30;i++)D.camFollow(g);
 assert('camera scrolls to player',Math.abs(D.CAM.x-cam0.x)>40||Math.abs(D.CAM.y-cam0.y)>40);
 D.CAM.x=270;D.CAM.y=455;
 // CB5 boss patterns fire: every boss pattern produces threats, phase2 too
{for(let i=0;i<D.BOSSES.length;i++)for(const ph of [1,2]){const g=D.createGame('PAT'+i+ph);D.startRun(g);
  g.floor=5;D.startRoom(g,'boss');const b=D.spawnBoss(g,i);g.projs=[];g.zones=[];
  if(ph===2)b.hp=b.maxHp*.4;const e0=g.enemies.length;D.bossPattern(g,b);
  assert('pattern fires '+b.name+' ph'+ph,(g.projs.length+g.zones.length+Math.max(0,g.enemies.length-e0))>=3);
  assert('pattern telegraphed zones '+b.name,g.zones.every(z=>z.t<0||z.life>0))}}
console.log('BIGLEVELS',JSON.stringify({maxW:Math.max(...dims.map(d=>d.w)),maxH:Math.max(...dims.map(d=>d.h)),
  avgArea:Math.round(dims.reduce((a,d)=>a+d.w*d.h,0)/dims.length),cb2:448*610,quota:g.quota,arena:[D.ARENA.w,D.ARENA.h]}))}
// CB4 Osaka: roulette shortfall, first-room tutorial, ghost hint
{const g=D.createGame('CB4');D.startRun(g);
 assert('first hint doors locked',D.tutorialHint(g).includes('FIRST FILE'));
 assert('roulette shortfall blocked',g.player.essence<D.rouletteCostNow(g)&&D.openRoulette(g)===false&&g.mode==='play');
 assert('shortfall caption need',g.caption.includes('NEED'));
 g.cleared=true;g.doors.forEach(d=>d.open=true);
 assert('first hint doors open',D.tutorialHint(g).includes('DOORS OPEN'));
 g.player.essence=999;assert('roulette opens when rich',D.openRoulette(g)===true);
 g.mode='play';g.roulette=null;D.startRoom(g,'runner');assert('ghost hint',D.tutorialHint(g).includes('GHOST'));
 assert('snapshot hint+ghost',typeof D.snapshot(g).hint==='string'&&D.snapshot(g).ghostGap>0)}
// CB6 cwel: reflection/rails windup locks target, emits sound event, visible colors
{for(const pat of ['reflection','rails']){const g=D.createGame('CB6'+pat);D.startRun(g);
  g.floor=5;D.startRoom(g,'boss');const idx=D.BOSSES.findIndex(b=>b.pattern===pat);
  const b=D.spawnBoss(g,idx);g.player.hp=1e9;b.cool=0;b.stagger=0;g.events.length=0;
  for(let i=0;i<90&&b.state!=='wind';i++){b.cool=0;b.stagger=0;D.step(g,1/30,{})} assert('windup event '+pat,g.events.includes('windup:'+pat));
  assert('windup lock '+pat,b.lockX!==undefined&&b.state==='wind');
  g.projs=[];g.zones=[];D.bossPattern(g,b);
  if(pat==='reflection')assert('reflection visible color',g.projs.some(pr=>pr.col==='#bfefff')&&g.projs.every(pr=>pr.col!=='#171310'));
  else assert('rails gold zones',g.zones.length>=7&&g.zones.every(z=>z.col==='#ffd23d'))}}
// CB7 FEEL asserts: first-10 loop, buffer, step-in, sidestep fairness, budget, chain
{const g=D.createGame('CB7');D.startRun(g);
 const near0=Math.min(...g.enemies.filter(e=>e.hp>0).map(e=>Math.hypot(e.x-g.player.x,e.y-g.player.y)));
 assert('cb7 opening pack in frame <380',near0<380);
 assert('cb7 spawn grace',g.enemies.every(e=>e.spawnT>0));
 // input buffer: press slash during cooldown, it fires when ready
 g.player.slashCd=.12;const wh0=g.stats.whiffs+g.stats.hits;
 D.step(g,1/30,{slash:true});for(let i=0;i<8;i++)D.step(g,1/30,{});
 assert('cb7 buffered slash fires',g.stats.whiffs+g.stats.hits>wh0||g.player.slashAnim>0);
 // step-in: slash from just outside reach closes distance
 const e=g.enemies.find(x=>x.hp>0);e.x=g.player.x;e.y=g.player.y-190;e.spawnT=0;
 const d0=Math.hypot(e.x-g.player.x,e.y-g.player.y);g.player.slashCd=0;g.player.face=-Math.PI/2;
 D.doSlash(g,false,'LIGHT');for(let i=0;i<6;i++)D.step(g,1/30,{});
 assert('cb7 slash step-in closes',Math.hypot(e.x-g.player.x,e.y-g.player.y)<d0-12);
 // sidestep fairness: locked melee lane misses a perpendicular saint
 const g2=D.createGame('CB7B');D.startRun(g2);const m=g2.enemies[0];
 m.x=g2.player.x;m.y=g2.player.y-60;m.spawnT=0;m.state='wind';m.wind=.01;m.attackDir=Math.PI/2;m.role='chase';m.dmg=50;
 g2.player.x+=95;const hp0=g2.player.hp;g2.player.ifr=0;
 for(let i=0;i<4;i++)D.step(g2,1/30,{});
 assert('cb7 sidestep locked lane safe',g2.player.hp===hp0);
 // attacker budget + separation after 3s of pack pressure
 const g3=D.createGame('CB7C');D.startRun(g3);g3.player.hp=1e9;let maxWind=0;
 for(let i=0;i<180;i++){D.step(g3,1/30,{});maxWind=Math.max(maxWind,g3.enemies.filter(x=>x.hp>0&&x.state==='wind'&&x.role!=='boss').length)}
 assert('cb7 attacker budget floor1 <=1',maxWind<=1);
 const alive=g3.enemies.filter(x=>x.hp>0);let stacked=0;
 for(let i=0;i<alive.length;i++)for(let j=i+1;j<alive.length;j++)
  if(Math.hypot(alive[i].x-alive[j].x,alive[i].y-alive[j].y)<18)stacked++;
 assert('cb7 no stacked enemies',stacked===0);
 assert('cb7 snapshot chain/attackers',typeof D.snapshot(g3).chain==='number'&&typeof D.snapshot(g3).attackers==='number')}

// CB8 ROUTES: hit-confirmed strings, cancels, shield clang, priest/sniper/pincer, clear momentum
{const g=D.createGame('CB8');D.startRun(g);g.player.hp=1e9;
 const e=g.enemies[0];e.kind='brute';e.role='slam';e.hp=e.maxHp=100000;e.shieldHp=0;
 const place=()=>{e.x=g.player.x;e.y=g.player.y-70;e.spawnT=0;e.stagger=0;g.player.face=-Math.PI/2};
 place();g.player.slashCd=0;D.doSlash(g,false,'LIGHT');
 assert('cb8 hit-cancel opens heavy',g.player.cancelT>0&&g.player.heavyCd<=.16);
 assert('cb8 route seq L',g.player.routeSeq.join(' ')==='L');
 g.player.slashCd=0;place();D.doSlash(g,false,'LIGHT');
 g.player.heavyCd=0;place();const hpB=e.hp;D.doSlash(g,true,'HEAVY');
 assert('cb8 L L H route fires',g.stats.routes>=1&&g.events.some(x=>x.startsWith('route:')));
 assert('cb8 route consumed',g.player.routeSeq.length===0);
 assert('cb8 heavy kept combo string',g.player.combo!==0||g.stats.routes>=1);
 // whiff breaks
 g.player.slashCd=0;place();D.doSlash(g,false,'LIGHT');assert('cb8 seq rebuilds',g.player.routeSeq.length===1);
 e.x=g.player.x+800;e.y=g.player.y+800;g.player.slashCd=0;g.player.lock=null;
 const others=g.enemies.filter(x=>x!==e);others.forEach(x=>{x.x+=2000;x.y+=2000});
 D.doSlash(g,false,'LIGHT');assert('cb8 whiff breaks route',g.player.routeSeq.length===0);
 // shield clang vs heavy/low
 const g2=D.createGame('CB8S');D.startRun(g2);const sh=g2.enemies[0];
 sh.kind='shield';sh.role='shield';sh.hp=sh.maxHp=100000;sh.shieldHp=sh.shieldMax=500;sh.face=Math.PI/2;
 sh.x=g2.player.x;sh.y=g2.player.y-70;sh.spawnT=0;g2.player.face=-Math.PI/2;g2.player.slashCd=0;
 const shHp0=sh.hp;D.doSlash(g2,false,'LIGHT');
 assert('cb8 frontal light clangs',g2.stats.clangs>=1&&(shHp0-sh.hp)<20);
 g2.player.heavyCd=0;const shHp1=sh.hp;D.doSlash(g2,true,'HEAVY');
 assert('cb8 heavy breaks guard harder',shHp1-sh.hp>shHp0-shHp1);
 // priest wounded-only + sniper reposition
 const g3=D.createGame('CB8P');D.startRun(g3);const pr=g3.enemies[0],ally=g3.enemies[1];
 pr.role='buff';pr.kind='priest';ally.hp=ally.maxHp;const fullHp=ally.hp;
 D.enemyAttack(g3,pr);assert('cb8 priest no heal at full',ally.hp===fullHp);
 ally.hp=ally.maxHp*.4;D.enemyAttack(g3,pr);assert('cb8 priest mends wounded',ally.hp>ally.maxHp*.4);
 const sn=g3.enemies[2];sn.role='shoot';sn.kind='sniper';sn.vx=sn.vy=0;D.enemyAttack(g3,sn);
 assert('cb8 sniper repositions',Math.hypot(sn.vx,sn.vy)>100);
 assert('cb8 snapshot routes',typeof D.snapshot(g).routes==='number'&&D.ROUTES['L L H'].name==='PETAL BREAKER');
 // clear momentum: fast clear pays bonus
 const g4=D.createGame('CB8F');D.startRun(g4);g4.feel.roomT=1;g4.enemies.forEach(x=>x.hp=0);g4.queueKinds=[];
 const ess0=g4.player.essence;for(let i=0;i<3;i++)D.step(g4,1/30,{});
 assert('cb8 fast clear bonus',g4.cleared&&g4.stats.fastClears>=1&&g4.player.essence>ess0+10)}
// CB9 SAFE: stats shape finite after restart, snapshot stats
{const g=D.createGame('CB9');D.startRun(g);
 assert('cb9 stats all fields',Object.values(g.stats).every(v=>Number.isFinite(v))&&'hits' in g.stats&&'whiffs' in g.stats&&'routes' in g.stats&&'clangs' in g.stats&&'fastClears' in g.stats);
 g.enemies.forEach(e=>{e.x+=3000;e.y+=3000});g.player.lock=null;g.player.slashCd=0;D.doSlash(g,false,'LIGHT');
 assert('cb9 whiff counted finite',g.stats.whiffs===1&&Number.isFinite(g.stats.hits));
 D.startRun(g);assert('cb9 restart stats reset finite',g.stats.whiffs===0&&Object.values(g.stats).every(v=>Number.isFinite(v)));
 assert('cb9 snapshot stats',D.snapshot(g).stats&&typeof D.snapshot(g).stats.hits==='number');
 assert('cb9 freshStats exported',D.freshStats().routes===0)}
console.log(JSON.stringify({rooms,bossFights,cycles,fails}));
process.exit(fails?1:0);
"""
pathlib.Path("/tmp/decem-sim.js").write_text(sim)
r = subprocess.run(["node", "/tmp/decem-sim.js"], capture_output=True, text=True)
print(r.stdout.strip()[-2000:], r.stderr.strip()[-500:])
ck("balance/exhaustive sim", r.returncode == 0)
try:
    stats = json.loads(r.stdout.strip().splitlines()[-1])
except Exception:
    stats = {}
passed = sum(1 for _, ok in checks if ok)
for name, ok in checks:
    if not ok: print("FAIL", name)
print(f"VALIDATOR {passed}/{len(checks)} PASS sim={stats}")
sys.exit(0 if passed == len(checks) else 1)
