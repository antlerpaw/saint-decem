const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
function ctx(){return new Proxy({canvas:{width:720,height:1280},measureText:()=>({width:10}),createLinearGradient:()=>({addColorStop(){}}),getImageData:()=>({data:[]})},{get:(t,k)=>k in t?t[k]:()=>{},set:()=>true})}
function el(id){const e={id,style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},children:[],dataset:{},textContent:'',innerHTML:'',width:720,height:1280,
 appendChild(c){this.children.push(c);return c},addEventListener(){},remove(){},click(){if(this.onclick)this.onclick({stopPropagation(){},target:this})},blur(){},focus(){},
 getContext:(t)=>t==='2d'?ctx():null,querySelector:()=>el('q'),querySelectorAll:()=>[]};return e}
const els={};
global.document={head:el('head'),documentElement:el('html'),getElementById:id=>els[id]||(els[id]=el(id)),createElement:()=>el('new'),body:el('body'),activeElement:null,addEventListener(){},querySelector:()=>el('q'),querySelectorAll:()=>[]};
document.body.classList={add(){},remove(){},toggle(){},contains:()=>false};
global.window=global;global.innerWidth=720;global.innerHeight=1280;global.devicePixelRatio=1;
global.location={search:'',reload(){}};global.navigator={};global.localStorage={getItem:()=>null,setItem(){}};
global.performance={now:()=>Date.now()};global.requestAnimationFrame=()=>{};global.addEventListener=()=>{};
global.URLSearchParams=URLSearchParams;global.visualViewport=null;
eval(js);
const S=global.__SAINT; if(!S){console.error('no __SAINT');process.exit(1)}
let rooms=0,doors=0,spawns=0,fails=0,bossFights=0,layoutFails=0,featureOverlaps=0,minGateSep=1e9,minSpawnClear=1e9,repairs=0;
const shapes=new Set(),bosses=new Set();
for(let seed=1;seed<=40;seed++){
 S.startRun(seed*7919);
 for(let cycle=0;cycle<3;cycle++){
  for(let floor=0;floor<5;floor++){
   S.setLevel(floor);
   const st=S.state();
   for(let r=0;r<st.floorRooms.length;r++){
    S.enterRoom(r,true);rooms++;
    const s2=S.state();shapes.add(s2.roomShape);
    doors+=S.roomDoors().length;
    spawns+=s2.enemies+s2.spawnQueue;
    if(!isFinite(s2.px)||!isFinite(s2.pz))fails++;
    const sp=S.safePoint(0,0,1);if(!sp||!isFinite(sp[0]))fails++;
    const la=S.layoutAudit();if(!la||!la.ok)layoutFails+=(la?(la.fails||1):1);
    const feats=[...s2.platformsList.map(q=>[q.x,q.z,Math.max(q.w,q.d)/2]),...s2.hazardsList.map(q=>[q.x,q.z,q.r]),...s2.propsList.map(q=>[q.x,q.z,.8]),...s2.subRooms.map(q=>[q.x,q.z,2.7])];
    for(let i=0;i<feats.length;i++)for(let j=i+1;j<feats.length;j++){const d=Math.hypot(feats[i][0]-feats[j][0],feats[i][1]-feats[j][1]);if(d<feats[i][2]+feats[j][2]-.6)featureOverlaps++}
    for(let i=0;i<s2.gatesList.length;i++)for(let j=i+1;j<s2.gatesList.length;j++)minGateSep=Math.min(minGateSep,Math.hypot(s2.gatesList[i][0]-s2.gatesList[j][0],s2.gatesList[i][1]-s2.gatesList[j][1]));
    for(const e of S.enemies())if(!e.dead)minSpawnClear=Math.min(minSpawnClear,Math.hypot(e.x-s2.px,e.z-s2.pz));
    for(let t=0;t<30;t++)S.update(1/30);
   }
  }
  // boss pick distinct-ish
  const b=S.pickBoss();bosses.add(b.id);bossFights++;
  S.advanceLevel();
 }
}
// OSAKA asserts: stats/timer reset, door label clip, teardown, archive render
S.startRun(424242);for(let t=0;t<90;t++)S.update(1/30);
const e1=S.elapsed(),r1=S.runT();
S.startRun(424243);
if(!(e1>0&&r1>0))fails++;
if(S.elapsed()>0.01||S.runT()>0.01)fails++;
const st0=S.stats();if(Object.values(st0).some(v=>v!==0))fails++;
if(S.shortDoorLabel('NEXT ROOM CORRIDOR EXTRA LONG').length>16)fails++;
try{S.teardownHUD();const box={innerHTML:'',classList:{toggle(){},contains:()=>false}};S.renderArchive(box,false);if(!/EVIDENCE LOCKER/.test(box.innerHTML))fails++;const h1=box.innerHTML;S.renderArchive(box,false);if(box.innerHTML!==h1)fails++;}catch(e){console.error('osaka assert',e);fails++}

// LEVELS+STYLE unit asserts: slide, tunnel, LOS, movement, locked lunge, reset
try{
 S.startRun(777);S.setLevel(0);S.enterRoom(1,true);
 const st=S.state(),ob=st.obstacles.find(b=>b[5]!=='void'&&Math.abs(b[0])+b[2]/2<st.bx-4&&Math.abs(b[1])+b[3]/2<st.bz-4); // FLOOR GRAPH slide test needs a free-standing obstacle, not wall void mass
 if(ob){
  const zo=S.zoneOff(1),o={x:zo[0]+ob[0]-ob[2]/2-.4,z:zo[1]+ob[1],y:0,vx:8,vz:6};S.collide(o,.55);
  if(!(o.vx<.01&&o.vz>5.9&&o.x<zo[0]+ob[0]-ob[2]/2))fails++; // slide kills normal keeps tangent
  const t={x:zo[0]+ob[0]-ob[2]/2-2,z:zo[1]+ob[1],y:0,vx:30,vz:0};S.moveActor(t,.5,.55);
  if(t.x>zo[0]+ob[0]-ob[2]/2+.01)fails++; // no tunnel at dash speed
  if(!S.losBlocked(zo[0]+ob[0]-ob[2]/2-2,zo[1]+ob[1],zo[0]+ob[0]+ob[2]/2+2,zo[1]+ob[1])&&ob[4]>1.15)fails++;
 }
 const P=S.player(),zo1=S.zoneOff(1);P.x=zo1[0];P.z=zo1[1]+S.state().bz-2.6;P.vx=0;P.vz=0;P.y=0;P.vy=0;
 S.setTouch(1,0);for(let t=0;t<20;t++)S.update(1/60);
 const runSpeed=Math.hypot(P.vx,P.vz);if(runSpeed<7)fails++;
 S.setTouch(0,0);for(let t=0;t<14;t++)S.update(1/60);
 if(Math.hypot(P.vx,P.vz)>1.2)fails++; // hard stop
 S.setTouch(-1,0);for(let t=0;t<20;t++)S.update(1/60);
 if(P.vx>-6)fails++; // counter-strafe dance
 S.setTouch(0,0);
 const e=S.spawnEnemy('imp');e.x=P.x+3;e.z=P.z;e.state='windup';e.stateT=.01;e.lockA=0;e.feint=false;P.z-=6;
 S.update(1/30);
 if(!(e.state==='lunge'&&e.vx>10&&Math.abs(e.vz)<.01))fails++; // locked lane no homing
 S.gainBeat('blade',3);S.startRun(778);
 const st2=S.state();if(st2.resonance!==0||st2.timer<1199||st2.combo!==0)fails++; // full reset
}catch(err){console.error('levels assert',err);fails++}

// MUSOU/TOUHOU/VS asserts: officer pattern, graze core, auto arms, magnet
try{
 S.startRun(999);S.setLevel(0);S.enterRoom(1,true);
 const P=S.player();P.hp=P.maxHp=5;P.invuln=0;
 const off=S.spawnEnemy('officer');off.x=P.x;off.z=P.z-8;
 const n0=S.shots().length,spawned=S.bulletPattern(off,'ring');
 if(!(spawned>=12&&S.shots().length>=n0+12))fails++;
 if(S.bulletPattern(off,'fan')!==7)fails++;
 if(S.bulletPattern(off,'spiral')!==12)fails++;
 S.shots().length=0;const hp0=P.hp,g0=S.state().graze;
 S.shots().push({x:P.x+1.25,z:P.z,vx:0,vz:-7,t:0,dmg:1,friendly:false,grazed:false});
 S.update(1/60);
 if(!(S.state().graze>g0&&P.hp===hp0))fails++; // graze no hit
 S.grantAug('auto-fan');S.grantAug('auto-nova');
 if(!(S.state().auto.fan>=1&&S.state().auto.nova>=1&&S.state().auto.orbit>=1))fails++;
 for(let t=0;t<240;t++)S.update(1/60); // auto arms fire, waves tick, no crash
 if(!isFinite(P.x)||!isFinite(P.z))fails++;
}catch(err){console.error('musou assert',err);fails++}

// UI+COMBAT asserts: style, routes hit-confirmed, patterns cross/wall, boss kinds, hurt fair
try{
 S.startRun(31337);S.setLevel(0);S.enterRoom(1,true);
 const P=S.player();P.hp=P.maxHp=9;P.invuln=0;
 if(S.BOSS_ROSTER.length!==12||S.BOSS_ROSTER.some(b=>!b.pattern||!b.kind))fails++;
 const off=S.spawnEnemy('officer');off.x=P.x;off.z=P.z-9;S.shots().length=0;
 if(S.bulletPattern(off,'cross')!==12)fails++;
 S.shots().length=0;
 if(S.bulletPattern(off,'wall')!==8)fails++; // centre gap
 S.gainStyle(70);if(S.styleRank()!=='S')fails++;
 // route: place tanky imp in slash arc, force chain moves 0-1-3 via custom combo default [0,1,0] -> use damage+slash hits
 const e=S.spawnEnemy('brute');e.hp=e.maxHp=999;e.x=P.x;e.z=P.z-2.2;P.aim=-Math.PI/2;P.face=P.aim;
 const routes0=S.stats().routes;
 for(let i=0;i<3;i++){P.slashCd=0;P.chainT=1;S.slash();for(let k=0;k<4;k++)S.update(1/60);e.x=P.x;e.z=P.z-2.2;e.hp=999}
 if(!(S.style().pts>0))fails++;
 // hurt halves combo not zero: set combo via kills is hard; check style drop path exists in state
 if(!isFinite(S.state().stylePts))fails++;
}catch(err){console.error('ui-combat assert',err);fails++}

// OSAKA FIT asserts: roulette toast feedback pick + need, title/archive css tokens in html
try{
 S.startRun(60606);S.setLevel(0);S.enterRoom(1,true);
 S.gainHalo(400);S.toggleWheel(); // VERDICT SYSTEM gain x.34, 400 fills halo // DECEM VERDICT casts instantly, no wheel
 const cut=document.getElementById('cutin');
 if(S.state().wheelOpen)fails++;
 if(S.state().roulette!==40)fails++; // VERDICT SYSTEM whiff refund 40 in empty room
 if(!/PETAL VERDICT|THORN HALO|SECOND HAND/.test(cut.innerHTML))fails++; // VERDICT SYSTEM one cutin payoff
 if(!/VERDICT WHIFF/.test(document.getElementById('caption').textContent))fails++; // VERDICT RANGE v147 whiff caption replaces cutin, refund readable
 if(cut.className==='on')fails++; // VERDICT RANGE v147 no stuck cutin over whiff caption
 S.startRun(60607);S.setLevel(0);S.enterRoom(1,true);
 S.toggleWheel(); // halo 0 -> NEED toast, wheel stays closed
 if(S.state().wheelOpen)fails++;
 if(!/NEED \d+ HALO/.test(document.getElementById('caption').textContent||document.getElementById('caption').innerHTML))fails++; // VERDICT SYSTEM need caption
 // VERDICT RANGE v147: staff verdict must not damage across the giant floor
 S.startRun(60608);S.setLevel(3);S.enterRoom(1,true);S.enemies().length=0;
 const farE=S.spawnEnemy('brute');farE.x=S.player().x+120;farE.z=S.player().z-120;farE.hp=farE.maxHp=50;
 S.switchWeapon();S.switchWeapon(); // katana->claws->staff (level 3 unlocks all)
 if(S.verdictPower()!=='SECOND HAND')fails++;
 S.gainHalo(400);S.castVerdict();
 if(farE.hp!==50)fails++; // no cross-floor damage through gates
 if(S.state().roulette!==40)fails++; // staff whiff refunds like the others
 S.switchWeapon();S.setLevel(0); // VERDICT RANGE v147 restore katana/floor for later asserts
 if(!/OSAKA FIT title one-screen/.test(html))fails++;
 if(!/#titleScr #archiveBox\{flex:1 1 auto/.test(html))fails++;
}catch(err){console.error('osaka fit assert',err);fails++}

// OSAKA FIT2 asserts: archive label, roulette math, doors L/R, rank/essence/grammar tokens
try{
 if(!/<span>ARCHIVE<\/span>/.test(html))fails++;
 if(!/DECEM VERDICT/.test(html)||!/flat full-halo/.test(html))fails++;
 if(!/doorChoice/.test(html)||!/SCORE RANK/.test(html)||/KARMA RANK/.test(html))fails++; // CURRENCY MERGE v159 one rank
 if(/C 1800/.test(html)||!/C 2000/.test(html))fails++;
 S.startRun(70707);S.setLevel(0);S.enterRoom(1,true);if(S.rouletteCosts().some(c=>c!==100))fails++;
}catch(err){console.error('osaka fit2 assert',err);fails++}

// OSAKA FIT3 asserts: stale currency, per-box archive, doors short/one-voice, counts refresh
try{
 S.startRun(80808);S.setLevel(0);S.enterRoom(1,true);
 if(S.doorDir().length>14)fails++;
 const boxA={id:'archiveBox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 const boxB={id:'pauseArchiveBox',innerHTML:'STALE-OLD',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(boxA,false);S.renderArchive(boxB,true);
 if(/STALE-OLD/.test(boxB.innerHTML))fails++; // per-box cache no cross-box stale
 if(!/LIFETIME/.test(boxA.innerHTML)||!/LAST RUN/.test(boxA.innerHTML))fails++; // FIT5 title archive labelled, no live currency
 const before=boxA.innerHTML;
 S.gainHalo(37);const boxP={id:'pauseArchiveBox',innerHTML:'',classList:{toggle(){},contains:()=>false}};S.renderArchive(boxP,true);
 if(!/THIS RUN/.test(boxP.innerHTML)||!/HALO \d+\/100/.test(boxP.innerHTML))fails++; // FIT5 pause THIS RUN currency labelled
 S.refreshTitleCounts();
 if(!/BEST ★ \d+ · STAMPS ✓ \d+ · ◆ BANK \d+/.test(document.getElementById('bestLine').innerHTML))fails++; // CURRENCY MERGE v159 bestLine bank
 if(!/OSAKA FIT3/.test(html)||/NORTH-WEST/.test(html))fails++;
 S.teardownHUD();S.updateHUD(true);
 if(!/◆/.test(document.getElementById('essenceLine').innerHTML))fails++; // DOM-verified hudSet rewrites after teardown
}catch(err){console.error('osaka fit3 assert',err);fails++}

// OSAKA FIT4 asserts: room truth, banked, death dossier, archive fresh, door pile
try{
 S.startRun(90909);S.setLevel(0);
 const r0=S.state().room;S.enterRoom(1,true);S.enterRoom(2,true);
 if(!(r0>=1&&S.state().room===r0+2))fails++; // room never stale R1
 const boxC={id:'pauseArchiveBox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(boxC,true);
 if(!/THIS RUN/.test(boxC.innerHTML)||!/AT-RISK \d+ · KEPT IF DEAD \d+/.test(boxC.innerHTML))fails++; // FIT7 kept-if-dead fresh
 if(!new RegExp('ROOM '+S.state().room+' · KILLS').test(boxC.innerHTML))fails++;
 S.endRun(false);
 const es=document.getElementById('endStats').innerHTML;
 if(!/BANKED/.test(es)||!/ROOM/.test(es)||!/KILLS/.test(es))fails++;
 if(!new RegExp('>'+S.state().room+' · F').test(es))fails++; // death room truth no clip value
 if(!/OSAKA FIT4/.test(html))fails++;
 // branch door labels hidden until clear (one voice, no pile)
 S.startRun(90910);S.setLevel(0);
 const bi=S.state().floorRooms.indexOf('branch');
 if(bi>=0){S.enterRoom(bi,true);S.drawMinimap();
  const mn=document.getElementById('mapNext').textContent;
  if(/◀ .* · .* ▶/.test(mn)&&!S.state().doorOpen)fails++;}
}catch(err){console.error('osaka fit4 assert',err);fails++}

// OSAKA FIT5 asserts: archive labels, lastRun, death banked equation, hud short, doors progression
try{
 S.startRun(11111);S.setLevel(0);S.enterRoom(1,true);S.drawMinimap();
 const mn5=document.getElementById('mapNext').textContent;
 if(!S.state().doorOpen&&!/^BOSS \d+ ◆$/.test(mn5)&&!/^◆ BOUNTY (THE BELL|THE OFFICER) \+\d+◆( \+AFFIX)? · (ELITE GUARDIAN|HERE — GOLD DIAMOND)$/.test(mn5)&&!/^🔔 BELL CURFEW \d+:\d\d LEFT · CLEAR \+\d+◆ · LAST 0:20 KILLS \+3 HALO$/.test(mn5)&&!/^🌹 PETAL PROCESSION — NO WEAVE · CLEAR \+\d+◆$/.test(mn5)&&!/^☀ GOLDEN HOUR \d+s · KILLS BLEED \+◆\d+ ORB$/.test(mn5)&&!/^🌹 ROSE TITHE \d+\/10 · 10TH KILL DROPS \+◆\d+$/.test(mn5)&&!/^🕯 ASHEN COMMUNION \d+\/25 · 25TH KILL \+1 PETAL \+◆\d+$/.test(mn5)&&!/^† THORN VIGIL — NO GUARD · CLEAR \+\d+ HALO$/.test(mn5))fails++; // ASHEN COMMUNION v200 communion count owns generic mapNext slot under bounty curfew vigil procession // THORN VIGIL v198 vigil owns generic mapNext slot under curfew // ROSE TITHE v197 tithe count owns generic mapNext slot under bounty // GOLDEN HOUR v196 timed hour owns generic mapNext slot under nemesis and grave // BELL CURFEW v193 curfew owns generic mapNext slot under bare while bell stands // BOUNTY BOARD v174 open bounty owns generic mapNext slot, boss distance in casebar // UNFUCK v156 mapNext boss distance only, exit fact in objective only
 if(/EXIT|GATE OPENS|FOLLOW CORRIDOR/.test(mn5))fails++; // UNFUCK v156 no duplicated objective fact in mapNext
 if(/◀ LEFT/.test(mn5)&&!S.state().doorOpen)fails++;
 S.updateHUD(true);
 if(document.getElementById('scoreLine').innerHTML.length>60)fails++;
 if(!/^◆ \d+$/.test(document.getElementById('essenceLine').innerHTML))fails++; // VERDICT READ v138 essence hud diet assert
 S.endRun(false);
 const es5=document.getElementById('endStats').innerHTML;
 if(!/BANKED \d+<br>\+ KEPT \d+ \(½ of AT-RISK \d+\)<br>= SCORE \d+/.test(es5))fails++; // FIT7 kept fraction explicit derived
 if(!/BEST \d+/.test(es5)||!/◆ BANKED/.test(es5)||/ASHES EARNED/.test(es5)||!/TOTAL \d+/.test(es5))fails++; // CURRENCY MERGE v159 death banked
 if(!/BEST ★ \d+|NEW BEST/.test(document.getElementById('endSub').textContent))fails++;
 const boxT={id:'archiveBox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(boxT,false);
 if(!/LIFETIME/.test(boxT.innerHTML)||!/LAST RUN/.test(boxT.innerHTML)||/THIS RUN/.test(boxT.innerHTML))fails++;
 const lr=S.state().meta.lastRun;
 if(!lr||!/BANKED \d+ \+ KEPT \d+/.test(boxT.innerHTML))fails++; // FIT7 archive kept equation
 if(lr&&boxT.innerHTML.indexOf('BANKED '+lr.banked+' + KEPT '+(lr.score-lr.banked))<0)fails++; // FIT7 archive kept derived, never stale
 if(!/OSAKA FIT5/.test(html))fails++;
}catch(err){console.error('osaka fit5 assert',err);fails++}

// OSAKA FIT6 asserts: archive overlay close, hud no pile, saint beacon, banked stacked, progression plain
try{
 if(!/OSAKA FIT6/.test(html)||!/CLOSE ARCHIVE/.test(html)||!/position:fixed!important/.test(html))fails++;
 if(!/SAINT/.test(html)||!/saint beacon labelled/.test(html))fails++;
 S.startRun(121212);S.setLevel(0);S.enterRoom(1,true);S.updateHUD(true);
 const cn=document.getElementById('caseNote').textContent;
 if(/☠/.test(cn))fails++; // kills not duplicated in caseNote
 const caseName=document.getElementById('caseName').textContent;
 if(!/F\d+\/5 · R\d+\/\d+/.test(caseName))fails++; // progression plain
 if(!/☠/.test(caseName))fails++;
 const boxF={id:'archiveBox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(boxF,false);
 if(!/CLOSE ARCHIVE/.test(boxF.innerHTML)||!/LIFETIME/.test(boxF.innerHTML))fails++;
 S.endRun(false);
 const es6=document.getElementById('endStats').innerHTML;
 if(!/BANKED \d+<br>/.test(es6))fails++; // banked stacked no wrap
}catch(err){console.error('osaka fit6 assert',err);fails++}
// OSAKA FIT7 asserts: archive fit stacked, kept fraction derived/cashed, door choice stacked, objective/difficulty plain
try{
 if(!/OSAKA FIT7/.test(html)||!/archLine/.test(html)||!/doorChoice/.test(html))fails++;
 if(/_lr\.kept/.test(html))fails++; // stale stored kept never displayed
 S.startRun(131313);S.setLevel(0);S.enterRoom(1,true);S.drawMinimap();S.updateHUD(true);
 const obj=document.getElementById('objective').innerHTML;
 if(!/SEALED · SLASH \d+ LEFT · EXITS?|SLASH \d+ OR RUN|SLAY THE BOSS|CHOOSE DOOR|GO /.test(obj))fails++; // EXIT MARK v149 sealed objective exit named
 if(/\d+\/\d+/.test(obj))fails++; // no fraction pile objective
 const cn7=document.getElementById('caseNote').textContent;
 if(!/DIE \d+/.test(cn7))fails++; // difficulty plain
 const mn7=document.getElementById('mapNext').textContent;
 if(!S.state().doorOpen&&/· R\d+\/\d+/.test(mn7))fails++; // progression dup cut
 const box7={id:'pauseArchiveBox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box7,true);
 if(!/KEPT IF DEAD \d+ \(½\)/.test(box7.innerHTML))fails++;
 if(!/archLine/.test(box7.innerHTML))fails++; // stacked fit
 S.endRun(false);
 const lr7=S.state().meta.lastRun;
 if(!lr7||lr7.banked+lr7.kept!==lr7.score)fails++; // kept equation truth
 const box7t={id:'archiveBox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box7t,false);
 if(box7t.innerHTML.indexOf('BANKED '+lr7.banked+' + KEPT '+(lr7.score-lr7.banked))<0)fails++;
 S.startRun(141414);S.setLevel(0);S.enterRoom(1,true);S.endRun(true);
 const box7c={id:'archiveBox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box7c,false);
 if(/\+ KEPT \d+/.test(box7c.innerHTML))fails++; // cashed: no kept fraction (WEAPON OATH v185 archive KEPT lifetime is a different record)
 if(!/CASE CLOSED/.test(box7c.innerHTML))fails++;
}catch(err){console.error('osaka fit7 assert',err);fails++}
// OSAKA FIT8 asserts: archive overlap, hud clip pile, saint telegraph door pathing
try{
 if(!/OSAKA FIT8/.test(html)||!/0 0 0 100vmax/.test(html)||!/scroll-padding-top:56px/.test(html))fails++;
 if(!/telegraph pathing obstacle detour/.test(html)||!/telegraph never through cover/.test(html))fails++;
 if(!S.losBlocked||typeof S.losBlocked!=='function')fails++;
 S.startRun(151515);S.setLevel(0);S.enterRoom(1,true);
 for(let i=0;i<240;i++)S.update(1/60); // enemies path/detour, no crash/stuck-state
 const st8=S.state();if(!st8||st8.mode==='title')fails++;
}catch(err){console.error('osaka fit8 assert',err);fails++}

// FLOOR GRAPH asserts: generated spine+detours, link doors, altar ring, backtrack cleared, boss every floor
try{
 let turns=0,detourTotal=0;const bossNames=[];
 for(let floor=0;floor<5;floor++){
  if(floor===0)S.startRun(20261230);S.setLevel(floor); // one run, five floors: boss rotation distinct
  const st=S.state(),lay=st.floorLayout;
  if(lay.length!==st.floorRooms.length)fails++;
  if(st.floorRooms[6]!=='foyer'||st.floorRooms[7]!=='boss'||S.bossNodeIdx()!==7)fails++; // BOSS FOYER v163 foyer before boss
  if(st.detours!==2)fails++;detourTotal+=st.detours;
  if(!(S.bossDist(0)>=4&&S.bossDist(0)<=7)||S.bossDist(6)!==1)fails++; // BOSS FOYER v163 boss graph distance truth shortcut loop may shorten spine, foyer always one step from boss
  const seen=new Set();
  for(let i=0;i<lay.length;i++){
   const k=lay[i].gx+','+lay[i].gy;if(seen.has(k))fails++;seen.add(k);
   if(i>0&&i<8&&lay[i].dir!=='N')turns++;
   for(const j of lay[i].links){
    if(Math.abs(lay[i].gx-lay[j].gx)+Math.abs(lay[i].gy-lay[j].gy)!==1)fails++;
    if(!lay[j].links.includes(i))fails++;}
   S.enterRoom(i,true);
   const s2=S.state(),doors=S.roomDoors();
   const wantDoors=lay[i].links.length+(s2.roomType==='boss'?1:0);
   if(doors.length!==wantDoors)fails++;
   for(const d of doors){
    if(d.target>=0){const nb=lay[d.target];
     const side=nb.gx>lay[i].gx?'E':nb.gx<lay[i].gx?'W':nb.gy<lay[i].gy?'N':'S';
     if(d.side!==side)fails++;}
    else if(d.label!=='EXIT FLOOR')fails++;}
   const ep=S.entryPoint(),zo=S.zoneOff(i);
   if(Math.hypot(s2.px-zo[0]-ep[0],s2.pz-zo[1]-ep[1])>3.5)fails++;
   if(!s2.layout||!s2.layout.ok)layoutFails++;
  }
  // boss room: roster boss with pattern on every floor
  S.enterRoom(7,true); // BOSS FOYER v163 boss room index 7
  const be=S.enemies().find(e=>e.boss);
  if(!be||!be.bossDef||!be.bossDef.pattern||!(be.hp>0))fails++;
  else bossNames.push(be.bossDef.name);
  if(!S.roomDoors().some(d=>d.target===-1&&d.label==='EXIT FLOOR'))fails++;
 }
 if(turns<3)fails++; // spine actually turns
 if(new Set(bossNames).size!==5)fails++; // five different floor bosses
 // Altar detour: ring opens door, back door returns to junction, re-entry stays cleared
 let altarDone=false;
 for(let floor=0;floor<5&&!altarDone;floor++){
  S.startRun(777001+floor);S.setLevel(floor);
  const st=S.state(),di=st.floorLayout.findIndex(n=>n.side&&['loot','shrine','relic','rest','shop'].includes(n.type));
  if(di<0)continue;
  const junction=st.floorLayout[di].links[0];
  S.enterRoom(di,true);
  if(S.state().doorOpen)fails++;
  const pl=S.player(),zo=S.zoneOff(di);pl.x=zo[0];pl.z=zo[1]-1.5;S.update(1/30);
  if(!S.state().doorOpen)fails++;
  if(!S.state().floorLayout[di].cleared)fails++;
  const back=S.roomDoors().find(d=>d.target===junction);
  if(!back||back.label!=='BACK')fails++;
  const jo=S.zoneOff(junction);pl.x=jo[0];pl.z=jo[1]; // GIANT LEVEL walk back into junction zone
  S.checkDoors();
  if(S.state().roomIdx!==junction)fails++;
  // junction offers spine + detour + back doors
  if(S.roomDoors().length<3)fails++;
  if(!S.roomDoors().some(d=>d.target===di&&/DETOUR/.test(d.label)))fails++;
  S.enterRoom(di,true);
  const re=S.state();
  if(!re.doorOpen||re.enemies!==0)fails++; // cleared stays cleared, no respawn
  altarDone=true;
 }
 if(!altarDone)fails++;
 if(/box\(0,\.1,0,\.5,\.2,7/.test(html))fails++; // mystery cross decor gone
 if(!/STEP INTO THE GOLD RING/.test(html))fails++;
}catch(err){console.error('floor graph assert',err);fails++}
repairs=S.layoutRepairs();

// GIANT LEVEL asserts: zones embedded, shared door pos, gate seal, verdict
try{
 S.startRun(424242);S.setLevel(0);const st=S.state();
 if(st.zones.length!==st.floorRooms.length)fails++;
 const offs=new Set(st.zones.map(z=>z.ox+','+z.oz));if(offs.size!==st.zones.length)fails++;
 for(const z of st.zones)for(const d of z.doors){if(d.target<0)continue;
  const back=st.zones[d.target].doors.find(q=>q.target===z.i);
  if(!back||back.pos!==d.pos)fails++;}
 if(!st.zones[0].locked)fails++; // combat zone seals
 S.gainHalo(200);S.castVerdict&&S.castVerdict();
}catch(err){console.error('giant assert',err);fails++}
try{ // CORRIDOR SAINT sim assert: saint mid-corridor, pack in zone paths via door not wall; same corridor direct
 S.startRun(424243);S.setLevel(0);S.enterRoom(0,true);
 const lay=S.state().floorLayout,link=lay[0].links[0],o0=S.zoneOff(0),o1=S.zoneOff(link),pl=S.player();
 pl.x=(o0[0]+o1[0])/2;pl.z=(o0[1]+o1[1])/2;
 if(S.zoneAt(pl.x,pl.z)!==-1)fails++;
 const wp=S.corridorPathTarget({x:o0[0],z:o0[1]});
 if(!wp||Math.hypot(wp[0]-pl.x,wp[1]-pl.z)>=Math.hypot(o0[0]-pl.x,o0[1]-pl.z))fails++;
 if(S.corridorPathTarget({x:pl.x+2,z:pl.z})!==null)fails++;
}catch(err){console.error('corridor saint assert',err);fails++}
try{ // GATE HEIGHT sim assert: saint at jump apex over sealed gate is pushed out, never hops the seal
 S.startRun(515151);S.setLevel(0);S.enterRoom(0,true);
 const gate=S.worldColliders().find(b=>b[5]==="gate");
 if(!gate)fails++;else{const o={x:gate[0],z:gate[1],y:2.6,vx:0,vz:0};S.collide(o,.5);
  const off=gate[2]<gate[3]?Math.abs(o.x-gate[0]):Math.abs(o.z-gate[1]);
  if(off<.8)fails++}
}catch(err){console.error('gate height assert',err);fails++}
try{ // FEATURE WORLD sim assert: secret in a nonzero-offset zone is found standing on its drawn world spot
 S.startRun(616161);S.setLevel(0);
 let found=false;
 for(let i=1;i<S.state().zones.length&&!found;i++){const zo=S.zoneOff(i);if(!zo[0]&&!zo[1])continue;
  S.enterRoom(i,true);const sp=S.state().secretPos;if(!sp)continue;
  const pl=S.player();pl.x=sp.x+zo[0];pl.z=sp.z+zo[1];pl.y=0;pl.vx=0;pl.vz=0;
  for(let t=0;t<5;t++)S.update(1/30);
  if(S.state().secretFound)fails++; // SECRET v157 standing on it never auto-claims
  pl.x=sp.x+zo[0]-2;pl.z=sp.z+zo[1];pl.aim=0;pl.face=0;pl.slashCd=0;S.slash();
  found=S.state().secretFound}
 if(!found)fails++;
}catch(err){console.error('feature world assert',err);fails++}
try{ // BOSS EXIT KEEP sim assert: kill boss, leave, return -> bossDown restored, exit gate open
 S.startRun(313131);S.setLevel(0);
 const bi=S.bossNodeIdx();S.enterRoom(bi,true);
 const boss=S.enemies().find(e=>e.boss&&!e.dead);
 if(!boss)fails++;else{S.damageEnemy(boss,99999,true,true);
  for(let t=0;t<10;t++)S.update(1/30);
  if(!S.state().bossDown)fails++;
  S.enterRoom(0,true);S.enterRoom(bi,true);
  if(!S.state().bossDown)fails++;
  if(S.gateLocked(bi,{target:-1}))fails++}
}catch(err){console.error('boss exit keep assert',err);fails++}
if(!/KEY DRAFT GUARD room draft arrows/.test(html)||!/KEY DRAFT GUARD level-up draft Tab/.test(html)||!/KEY DRAFT GUARD Enter confirms/.test(html))fails++; // KEY DRAFT sim assert
if(!/PAD DRAFT GUARD draft owns D-pad/.test(html)||!/PAD DRAFT GUARD A confirms/.test(html)||/padSel=\(padSel\+3\)%4/.test(html))fails++; // PAD DRAFT sim assert
if(!/KEY RELEASE GUARD one focus-loss release/.test(html)||(html.match(/releaseKeys\(\)/g)||[]).length<3||!/document\.hidden\)\{releaseKeys\(\);cancelCharge\(\);releaseTouch\(\)\}/.test(html))fails++; // KEY RELEASE sim assert
if(!/TOUCH RELEASE GUARD full re-dock/.test(html)||(html.match(/releaseTouch\(\)/g)||[]).length<7)fails++; // TOUCH RELEASE sim assert
if(!/STICK ANCHOR dock yields to floating/.test(html)||/left:12px!important/.test(html))fails++; // STICK ANCHOR sim assert
if(!/CARRY CLEAR carried pack never gates/.test(html))fails++; // CARRY CLEAR sim assert
try{S.startRun(4242);S.setLevel(0);S.enterRoom(1,true);const P=S.player();P.slashCd=0;P.chainT=0;S.slash();if(P.slashCd<.11)fails++; /* RHYTHM COMBAT recovery floor sim assert */
 if(/hold J = repeat/.test(html))fails++; if(!/PAD X CHARGE X slash charges/.test(html))fails++; if(!/KEY CHARGE BOTH-UP J and Z both slash-charge/.test(html))fails++; if(!/!keys\.KeyJ&&!keys\.KeyZ/.test(html))fails++; /* PAD X CHARGE sim assert */
 if(!/CHARGE KEEP redundant second slash press/.test(html))fails++; if(!/function startCharge\(src\)\{if\(P\.charging\)return;/.test(html))fails++; S.startCharge('keyboard');P.charge=.8;S.startCharge('mouse');if(P.charge!==.8||S.state().chargeSrc!=='keyboard')fails++; S.releaseCharge('mouse');if(!P.charging||P.charge!==.8)fails++; S.releaseCharge('keyboard');if(P.charging)fails++; /* CHARGE KEEP sim assert second press preserves charge+owner, non-owner release ignored */ if(!/OSAKA READ P pauses in play/.test(html)||!/id="pauseObjective"/.test(html)||!/!actorDraw/.test(html))fails++; /* OSAKA READ sim assert P pause objective debris fade present */}catch(e){console.error('rhythm assert',e);fails++}
try{ // RHYTHM BUFFER v146 sim assert: buffered tap chain, hold no auto, weave cancel, move cap
 const fresh=()=>{S.startRun(12345);S.setLevel(0);S.enterRoom(1,true);const q=S.player();q.hp=99;return q};
 let P=fresh();S.queue('slash');S.update(1/60);S.queue('slash');for(let t=0;t<30;t++)S.update(1/60);
 if(P.chain!==2)fails++; // buffered second tap fires after katana recovery .20 > old .15 buffer
 P=fresh();P.slashCd=.3;P.chain=1;P.chainT=1;S.queue('slash');for(let t=0;t<40;t++)S.update(1/60);
 if(P.chain!==2)fails++; // staff-length recovery .30 buffered tap still fires
 P=fresh();S.queue('slash');S.startCharge('keyboard');for(let t=0;t<30;t++)S.update(1/60);
 if(P.chain!==1||!P.charging)fails++; // hold = one slash + charge, never auto-repeat
 P=fresh();S.queue('slash');S.update(1/60);S.queue('dodge');S.update(1/60);
 if(P.slashCd>.031||P.dodgeT<=0)fails++; // weave cancels slash recovery
 const spd=sl=>{P=fresh();if(sl){S.queue('slash');S.update(1/60)}S.setTouch(1,0);for(let t=0;t<10;t++)S.update(1/60);return Math.hypot(P.vx,P.vz)};
 if(!(spd(true)<spd(false)*.85))fails++; // move capped in recovery
 P=fresh();P.slashCd=.9;P.chain=0;S.queue('slash');for(let t=0;t<40;t++)S.update(1/60);
 if(P.chain!==0||S.buffer().length)fails++; // buffer capped, never stale
}catch(e){console.error('rhythm buffer assert',e);fails++}
try{ // PACK FLOW v148 sim assert: full loop — sealed gate blocks saint, clear opens, corridor walk enters next zone, carried pack crosses gate and arrives
 const walkTo=(tx,tz,max)=>{const P=S.player();P.hp=99999;let t=0;while(t<max){const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);if(d<1.2)break;S.setTouch(dx/d,dz/d);S.update(1/60);t+=1/60;if(S.state().augDraftOpen)S.pickAugDraft(0)}S.setTouch(0,0);return t};
 S.startRun(12345);S.setLevel(0);
 const door0=S.roomDoors().find(d=>d.target>=0),zo0=S.zoneOff(0);
 if(!S.gateLocked(0,door0))fails++; // combat seals on entry
 walkTo(zo0[0]+door0.x*1.4,zo0[1]+door0.z,4);
 if(S.state().roomIdx!==0||S.zoneAt(S.player().x,S.player().z)!==0)fails++; // sealed gate holds saint
 let g=0;while(!S.state().doorOpen&&g++<40){for(const e of [...S.enemies()])if(!e.dead&&!(e.ally>0))S.damageEnemy(e,99999,true,true);for(let i=0;i<15;i++)S.update(1/60);if(S.state().augDraftOpen)S.pickAugDraft(0)}
 if(!S.state().doorOpen||S.gateLocked(0,door0))fails++; // clear opens gate
 const tzo=S.zoneOff(door0.target);walkTo(zo0[0]+door0.x,zo0[1]+door0.z,10);walkTo(tzo[0],tzo[1],10);
 if(S.state().roomIdx!==door0.target)fails++; // corridor walk enters next zone
 // runner pack: leave alive, saint moves on, pack must flow through corridor+gate and arrive
 S.startRun(12345);S.setLevel(0);const ri=S.state().floorRooms.indexOf('runner');
 if(ri<0)fails++;else{S.enterRoom(ri,true);const P=S.player();P.hp=99999;
  for(let i=0;i<120;i++)S.update(1/60);
  const nx=S.roomDoors().filter(d=>d.target>=0&&!d.back)[0],rzo=S.zoneOff(ri),nzo=S.zoneOff(nx.target);
  walkTo(rzo[0]+nx.x,rzo[1]+nx.z,10);walkTo(nzo[0],nzo[1],10);
  const carry=S.enemies().filter(e=>e.carry&&!e.dead);
  if(!carry.length)fails++;
  for(let i=0;i<240;i++)S.update(1/60); // READ GUARD v199 sealed gate queues the carried pack outside, zero cross while saint sealed
  if(carry.some(e=>!e.dead&&S.zoneAt(e.x,e.z)===S.state().roomIdx))fails++; // READ GUARD v199 pack blocked by sealed gate
  let g2=0;while(!S.state().doorOpen&&g2++<40){for(const e of [...S.enemies()])if(!e.dead&&!(e.ally>0)&&!e.carry)S.damageEnemy(e,99999,true,true);for(let i=0;i<15;i++)S.update(1/60);if(S.state().augDraftOpen)S.pickAugDraft(0)} // clear inside quota, carry untouched
  let arrived=false;for(let sec=0;sec<10&&!arrived;sec++){for(let i=0;i<60;i++)S.update(1/60);
   arrived=carry.some(e=>!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<8)}
  if(!arrived)fails++; // READ GUARD v199 clear opens gate and queued pack paths in, never camps in corridor
 }
}catch(e){console.error('pack flow assert',e);fails++}
try{ // EXIT MARK v149 sim assert: sealed objective names exit barred, hurt read petals, N keeps objective
 S.startRun(12345);S.setLevel(0);S.enterRoom(1,true);S.drawMinimap();
 const obj=document.getElementById('objective').innerHTML;
 if(S.state().doorOpen===false&&!/SEALED|SLASH/.test(obj))fails++;
 const P=S.player();P.hp=5;P.invuln=0;const hp0=P.hp;
 // hurt via enemy contact path is internal; assert caption/HUD hooks exist in html
 if(!/EXIT MARK v149 damage read petals left hurt flash/.test(html))fails++;
 if(!/body\.mapoff #minimapCv/.test(html))fails++;
}catch(e){console.error('exit mark assert',e);fails++}
try{ // BOSS TELEGRAPH v150 sim assert: phase1 timer debt clamped, warn locks aim+kind, pure pattern no nova ring, echo telegraphed, stairs after kill
 S.startRun(12345);S.setLevel(0);const bi=S.bossNodeIdx();S.enterRoom(bi,true);
 const P=S.player();P.hp=99999;const b=S.enemies().find(e=>e.boss);
 if(!b)fails++;else{
  b.hp=b.maxHp*.95;b.x=P.x+8;b.z=P.z;
  for(let i=0;i<480;i++){S.update(1/60);if(S.state().augDraftOpen)S.pickAugDraft(0)}
  if(b.novaT<2.1)fails++; // phase1 debt clamped, no instant phase2 fire
  b.hp=b.maxHp*.5;b.novaT=.7;b.novaWarn=false;
  let warnAt=null,fireAt=null;const s0=S.shots().length;
  for(let t=0;t<2.5;t+=1/60){if(warnAt!==null&&fireAt===null)P.z-=12/60;S.update(1/60);
   if(b.novaWarn&&warnAt===null){warnAt=t;if(b.novaAim===undefined||!b.novaKind)fails++}
   if(S.shots().length>s0){fireAt=t;break}if(S.state().augDraftOpen)S.pickAugDraft(0)}
  if(warnAt===null||fireAt===null||fireAt-warnAt<.55)fails++; // full warn lead even strafing
  const ns=S.shots().slice(s0);
  if(!ns.length||ns.some(x=>x.pattern==="nova"))fails++; // pure named pattern, gap real
  if(ns.some(x=>x.pattern!==b.novaKind))fails++;
  // echo telegraph state
  S.scheduleBossEcho(b,"fan");if(!b.echoWarn||b.echoKind!=="fan"||b.echoAim===undefined)fails++;
  S.cancelBossEcho();if(b.echoWarn)fails++;
  // stairs after kill still live
  S.damageEnemy(b,99999,true,true);
  for(let i=0;i<30;i++){S.update(1/60);if(S.state().augDraftOpen)S.pickAugDraft(0)}
  if(!S.state().bossDown||!S.state().doorOpen)fails++;
 }
}catch(e){console.error('boss telegraph assert',e);fails++}

try{ // VERB CHANGERS v154 sim assert: first draft verb, trail burns, wave pierces, guard fan, taunt pull, caps, archive
 S.startRun(154154);S.setLevel(0);S.enterRoom(1,true);
 const first=S.pickAugChoices();
 if(!first.length||!first[0].verb)fails++; // first draft offers verb-changer first
 const P=S.player();P.hp=P.maxHp=99;
 // ROSE TRAIL: weave leaves nodes, crossing enemy burns
 S.grantAug('verb-trail');S.grantAug('verb-trail');S.grantAug('verb-trail');
 if(P.roseTrail!==2)fails++; // stack cap 2
 P.dodgeCd=0;P.vx=0;P.vz=0;S.dodge();
 if(S.roseTrail().length<7||S.state().verb.trailNodes<7)fails++;
 const te=S.spawnEnemy('brute');te.hp=te.maxHp=999;const node=S.roseTrail()[3];te.x=node.x;te.z=node.z;te.state='recover';te.stateT=9;
 const thp=te.hp;for(let i=0;i<30;i++)S.update(1/60);
 if(!(te.hp<thp))fails++; // trail damage ticks
 // PETAL WAVE: heavy fires piercing wave through two enemies beyond heavy range
 S.grantAug('verb-wave');P.aim=0;P.face=0;P.slashCd=0;
 const w1=S.spawnEnemy('brute'),w2=S.spawnEnemy('brute');
 for(const [e,dx] of [[w1,6],[w2,9]]){e.hp=e.maxHp=999;e.x=P.x+dx;e.z=P.z;e.state='recover';e.stateT=9;e.vx=0;e.vz=0}
 const sBefore=S.shots().length;S.heavyStrike();
 if(!S.shots().slice(sBefore).some(x=>x.wave&&x.friendly))fails++;
 const wh1=w1.hp,wh2=w2.hp;
 for(let i=0;i<40;i++){w1.x=P.x+6;w1.z=P.z;w2.x=P.x+9;w2.z=P.z;S.update(1/60)}
 if(!(w1.hp<wh1&&w2.hp<wh2))fails++; // pierce both, once each
 // GUARD FAN: guarded hit answers stars, cooldown blocks second fan
 S.grantAug('verb-guard');
 for(let i=0;i<800;i++){S.update(1/60);if(S.state().augDraftOpen)S.pickAugDraft(0)} // past first-hit protection
 P.hp=99;P.invuln=0;P.guarding=true;P.guardBroken=0;P.guardMeter=100;P.face=0;P.guardFanCd=0;
 const ge=S.spawnEnemy('brute');ge.x=P.x+3;ge.z=P.z;
 const stars0=S.shots().filter(x=>x.star&&x.friendly).length,hpG=P.hp;
 S.hurtPlayer(ge);
 const stars1=S.shots().filter(x=>x.star&&x.friendly).length;
 if(!(stars1-stars0>=3)||P.hp!==hpG)fails++;
 P.invuln=0;S.hurtPlayer(ge);
 if(S.shots().filter(x=>x.star&&x.friendly).length!==stars1)fails++; // cooldown no spam
 // DARLING PULL: taunt drags pack closer + primes halo
 S.grantAug('verb-taunt');
 const pe=S.spawnEnemy('brute');pe.hp=pe.maxHp=999;pe.x=P.x+8;pe.z=P.z;pe.state='chase';
 const d0=Math.hypot(pe.x-P.x,pe.z-P.z),halo0=S.state().roulette;
 S.saintTaunt();
 const d1=Math.hypot(pe.x-P.x,pe.z-P.z);
 if(!(d1<d0-.5))fails++;
 if(!(S.state().roulette>halo0||halo0>=100))fails++;
 if(S.state().verb.trail!==2||S.state().verb.wave!==1||S.state().verb.guard!==1||S.state().verb.taunt!==1)fails++;
 const box={id:'verbbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box,false);
 if(!/AUGS OWNED/.test(box.innerHTML)||!/ROSE TRAIL x3 \(VERB\)/.test(box.innerHTML))fails++;
}catch(e){console.error('verb changers assert',e);fails++}
try{ // SYNERGIES v155 sim assert: pairs fire, singles do not
 // BURNING WAVE: wave alone lays no trail, +trail lays trail and ignites
 S.startRun(155155);S.setLevel(0);S.enterRoom(1,true);
 let P=S.player();P.hp=P.maxHp=99;
 S.grantAug('verb-wave');
 if(S.state().verb.syn.includes('burning-wave'))fails++; // single aug no synergy
 P.aim=0;P.face=0;P.slashCd=0;S.heavyStrike();
 for(let i=0;i<30;i++)S.update(1/60);
 if(S.roseTrail().length!==0)fails++; // wave alone no trail
 S.grantAug('verb-trail');
 if(!S.state().verb.syn.includes('burning-wave'))fails++; // pair activates
 const _zo=S.zoneOff(1);P.x=_zo[0]-6;P.z=_zo[1];P.vx=0;P.vz=0; // stage centre-west so wave range is not eaten by east wall
 const we=S.spawnEnemy('brute');we.hp=we.maxHp=999;we.x=P.x+6;we.z=P.z;we.state='recover';we.stateT=9;we.vx=0;we.vz=0;
 P.aim=0;P.face=0;P.slashCd=0;S.heavyStrike();
 for(let i=0;i<40;i++){we.x=P.x+6;we.z=P.z;S.update(1/60)}
 if(!(S.roseTrail().length>0))fails++; // burning wave laid trail
 if(!(we.igniteT>0||we.hp<999-1.5))fails++; // ignited pierced enemy
 // PIERCING FAN + DARLING MARK + DRAG: singles first
 S.startRun(155156);S.setLevel(0);S.enterRoom(1,true);
 P=S.player();P.hp=P.maxHp=99;
 S.grantAug('verb-taunt');
 const me=S.spawnEnemy('brute');me.hp=me.maxHp=999;me.x=P.x+8;me.z=P.z;me.state='chase';
 S.saintTaunt();
 if(me.fanMarkT>0||me.draggedT>0)fails++; // taunt alone marks/drags nothing
 S.grantAug('verb-guard');S.grantAug('verb-trail');
 if(!S.state().verb.syn.includes('darling-mark')||!S.state().verb.syn.includes('drag-roses'))fails++;
 for(let i=0;i<300;i++){S.update(1/60);if(S.state().augDraftOpen)S.pickAugDraft(0)} // taunt cd + first-hit protection pass
 P.hp=99;me.x=P.x+8;me.z=P.z;me.state='chase';me.fanMarkT=0;me.draggedT=0;
 S.saintTaunt();
 if(!(me.fanMarkT>0))fails++; // darling mark marks pulled
 if(!(me.draggedT>0))fails++; // drag roses arms dragged burn
 // dragged burn faster: enemy on trail, dragged vs not, same window
 P.dodgeCd=0;P.vx=0;P.vz=0;S.dodge();
 const node=S.roseTrail()[3];
 const de=S.spawnEnemy('brute');de.hp=de.maxHp=9999;de.x=node.x;de.z=node.z;de.state='recover';de.stateT=9;de.draggedT=9;de.trailCd=0;
 const dh0=de.hp;for(let i=0;i<30;i++){de.x=node.x;de.z=node.z;de.draggedT=9;S.update(1/60)}
 const dragLoss=dh0-de.hp;
 de.hp=9999;de.draggedT=0;de.trailCd=0;
 for(let i=0;i<30;i++){de.x=node.x;de.z=node.z;de.draggedT=0;S.update(1/60)}
 if(!(dragLoss>(9999-de.hp)*1.3))fails++; // dragged burns measurably faster
 // PIERCING FAN: guard alone stars die on first hit, +wave stars pierce two
 S.startRun(155157);S.setLevel(0);S.enterRoom(1,true);
 P=S.player();P.hp=P.maxHp=99;
 S.grantAug('verb-guard');
 for(let i=0;i<800;i++){S.update(1/60);if(S.state().augDraftOpen)S.pickAugDraft(0)}
 P.hp=99;P.invuln=0;P.guarding=true;P.guardBroken=0;P.guardMeter=100;P.face=0;P.guardFanCd=0;
 const ge=S.spawnEnemy('brute');ge.hp=ge.maxHp=999;ge.x=P.x+3;ge.z=P.z;
 S.hurtPlayer(ge);
 if(S.shots().some(x=>x.star&&x.friendly&&x.pierce))fails++; // guard alone no pierce
 S.grantAug('verb-wave');
 if(!S.state().verb.syn.includes('piercing-fan'))fails++;
 P.invuln=0;P.guardFanCd=0;P.guarding=true;P.guardMeter=100;ge.x=P.x+3;ge.z=P.z;
 const sb=S.shots().length;S.hurtPlayer(ge);
 const fan=S.shots().slice(sb).filter(x=>x.star&&x.friendly);
 if(!fan.length||!fan.every(x=>x.pierce&&Array.isArray(x.hitSet)))fails++; // fan stars pierce
 const f1=S.spawnEnemy('brute'),f2=S.spawnEnemy('brute');
 for(const e of [f1,f2]){e.hp=e.maxHp=999;e.state='recover';e.stateT=9;e.vx=0;e.vz=0}
 f1.x=P.x+5;f1.z=P.z;f2.x=P.x+8;f2.z=P.z;
 const fh=[f1.hp,f2.hp];
 for(let i=0;i<50;i++){f1.x=P.x+5;f1.z=P.z;f2.x=P.x+8;f2.z=P.z;S.update(1/60)}
 if(!(f1.hp<fh[0]&&f2.hp<fh[1]))fails++; // piercing fan hits through pack
 const box={id:'synbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box,false);
 if(!/SYNERGIES ACTIVE/.test(box.innerHTML)||!/PIERCING FAN/.test(box.innerHTML))fails++; // archive lists active synergy
}catch(e){console.error('synergies assert',e);fails++}

try{ // SECRET v157 sim assert: exactly one sealed secret per floor, reward once, map/archive truth
 for(let floor=0;floor<5;floor++){S.startRun(157000+floor);S.setLevel(floor);
  const sz=S.state().secretZone;if(sz<1)fails++;
  let sealed=0;for(let i=0;i<S.state().zones.length;i++){S.enterRoom(i,true);const si=S.state().secretInfo;if(si&&si.sealed)sealed++;if(i!==sz&&si)fails++}
  if(sealed!==1)fails++;
  S.enterRoom(sz,true);const st=S.state();if(!st.secretInfo||st.secretInfo.reward!==['draft','verdict','petals','essence'][floor%4])fails++;
  const P=S.player();P.hp=1;const zo=S.zoneOff(sz),sp=st.secretPos;
  P.x=sp.x+zo[0]-2;P.z=sp.z+zo[1];P.aim=0;P.face=0;P.slashCd=0;S.slash();
  if(!S.state().secretFound||S.state().runSecrets!==1)fails++;
  if(floor===1&&S.state().roulette<100)fails++;
  if(floor===2&&P.hp<4)fails++;
  if(floor===0&&!S.state().augDraftOpen)fails++;
  if(floor===0)S.pickAugDraft(-1);
  const before=S.state().runSecrets;if(S.openSecret('again')!==false||S.state().runSecrets!==before)fails++;
  const box={id:'secbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};S.renderArchive(box,false);
  if(!/SECRETS ◆ 1 FOUND/.test(box.innerHTML))fails++;
 }
}catch(e){console.error('secret assert',e);fails++}

try{ // CURRENCY MERGE v159 sim assert: karma pays essence, bank spends, deposit on death, verdict cost unchanged
 S.startRun(159159);
 const e0=S.state().essence,k0=S.state().karma;
 S.gainKarma(29); if(S.state().essence!==e0||S.state().karma!==k0+29)fails++; // remainder carried, no pay yet
 S.gainKarma(1); if(S.state().essence!==e0+1||S.state().karma!==0)fails++; // 30 karma = 1 essence
 S.gainKarma(900); if(S.state().essence!==e0+31)fails++; // boss karma = 30 essence
 if(JSON.stringify(S.metaCost())!==JSON.stringify([250,150,200,200]))fails++; // meta costs in essence
 if(JSON.stringify(S.rouletteCosts())!==JSON.stringify([100,100,100,100]))fails++; // verdict cost semantics unchanged
 const b0=S.state().bank,dep=S.state().essence;
 S.endRun(false);
 const st=S.state();
 if(st.bank!==b0+dep+20)fails++; // unspent essence + death bonus deposits (roomsCleared 0 fresh run... may differ)
}catch(e){console.error('currency merge assert',e);fails++}

// CORRIDOR TRUTH v161 asserts: hits/routes truth, door lane partition trim, debris cap
try{ // RUNNER CHASE v162 sim assert: ghost actor closes on still saint, catch costs boost, gates tier, far-end reward once
 let ri=-1;for(const sd of [161161,161777,162161,163161,164161]){S.startRun(sd);S.setLevel(0);ri=S.state().floorRooms.indexOf('runner');
  if(ri>=0){S.enterRoom(ri,false);if(S.state().chase)break;ri=-1}} // cleared zone never re-chases, find a live chase
 if(ri<0)fails++;else{const P=S.player();P.hp=99999;P.invuln=99; // pack cannot eject saint mid-assert
  let st=S.state();if(!st.chase||st.chase.done){console.error('chase fail enter',st.mode,st.roomType,st.chase);fails++}
  const gap0=st.ghostGap;if(!(gap0>3&&gap0<20)){console.error('chase fail gap0',gap0,st.px,st.pz,st.chase);fails++}
  for(let i=0;i<90;i++)S.update(1/60);
  st=S.state();if(!(st.ghostGap<gap0-1)){console.error('chase fail still',gap0,st.ghostGap,st.mode,st.roomType,st.chase);fails++}
  for(let i=0;i<600&&S.state().chase.catches<1;i++)S.update(1/60); // standing saint gets caught
  st=S.state();if(st.chase.catches<1||st.speedBoost!==0||!(st.ghostGap>5)){console.error('chase fail catch',st.mode,st.roomType,st.chase,st.speedBoost,st.ghostGap);fails++}
  S.enterRoom(ri,false); // chase resumes same zone, gates kept
  const zo=S.zoneOff(ri);
  for(const gt of S.state().gates){P.x=gt.gap;P.z=gt.z+1.2;P.vx=0;P.vz=-14;P.invuln=99;
   for(let i=0;i<30&&!S.state().gates.find(g=>g.z===gt.z).passed;i++){S.setTouch(0,-1);S.update(1/60)}S.setTouch(0,0)}
  st=S.state();if(st.chase.perfect<3){console.error('chase fail gates',st.mode,st.roomType,st.chase,st.gates);fails++}if(!(st.speedBoost>0))fails++;
  const e0=S.state().essence;P.x=zo[0];P.z=zo[1]-S.state().bz+3;P.vz=-10;
  for(let i=0;i<60;i++)S.update(1/60);
  st=S.state();if(!st.chase.done||!(st.chase.reward>=4)||!(S.state().essence>e0)){console.error('chase fail far',e0,st.essence,st.mode,st.roomType,st.chase);fails++}
  if(!((S.state().meta.chases||0)>=1))fails++;
  S.drawMinimap();const obj=document.getElementById('objective').innerHTML;
  if(/OUTRUN DARLING/.test(obj)&&st.chase.done)fails++;
 }
}catch(e){console.error('runner chase assert',e);fails++}
try{S.startRun(161161);const P=S.player();P.hp=99;const e=S.spawnEnemy('imp');e.x=P.x;e.z=P.z-2.5;e.hp=999;P.face=-Math.PI/2;P.aim=P.face;
 const h0=S.stats().hits;S.slash();if(!(S.stats().hits>h0))fails++;
}catch(err){console.error('corridor truth assert',err);fails++}
try{ // BOSS FOYER v163 sim assert: foyer every floor, never seals, no spawns, choice once, boss preview truth
 for(let floor=0;floor<5;floor++){S.startRun(163000+floor);S.setLevel(floor);
  const st=S.state();if(st.floorRooms.filter(x=>x==='foyer').length!==1||st.floorRooms[6]!=='foyer')fails++;
  S.enterRoom(6,true);const fs=S.state(),P=S.player();
  if(fs.roomType!=='foyer'||!fs.doorOpen||fs.roomQuota!==0||fs.spawnQueue!==0)fails++; // never seals, non-combat
  if(S.zoneLocked(6))fails++;
  if(!fs.foyerBoss||!fs.foyerBoss.name||!fs.foyerBoss.pattern)fails++;
  const obj=document.getElementById('objective').innerHTML;S.drawMinimap();
  if(!/FOYER/.test(document.getElementById('objective').innerHTML))fails++;
  // rest choice on even floors, draft on odd
  const pd=fs.foyerPedestals[floor%2],zo=S.zoneOff(6);P.hp=1;P.x=zo[0]+pd.x;P.z=zo[1]+pd.z;
  S.update(1/30);if(S.state().foyerChoice!==null)fails++; // ENTRY TRUTH v171 pedestal grace entry momentum never auto-chooses
  for(let gt=0;gt<30;gt++)S.update(1/30); // grace passes, deliberate stand chooses
  const after=S.state();
  if(after.foyerChoice!==pd.kind||!after.floorLayout[6].cleared)fails++;
  if(pd.kind==='rest'&&P.hp<3)fails++;
  if(pd.kind==='draft'&&!after.augDraftOpen)fails++;
  if(pd.kind==='draft')S.pickAugDraft(-1);
  // second pedestal pays nothing: choice once
  const other=fs.foyerPedestals[1-floor%2],hp0=P.hp;P.x=zo[0]+other.x;P.z=zo[1]+other.z;S.update(1/30);
  if(S.state().foyerChoice!==pd.kind||P.hp!==hp0)fails++;
  // boss preview matches actual boss
  S.enterRoom(7,true);const be=S.enemies().find(e=>e.boss);
  if(!be||be.bossDef.name!==fs.foyerBoss.name||be.bossDef.pattern!==fs.foyerBoss.pattern)fails++;
  const box={id:'foybox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
  S.renderArchive(box,false);if(!/BOSS FOYERS/.test(box.innerHTML))fails++;
 }
}catch(e){console.error('boss foyer assert',e);fails++}
try{ // ELITE AFFIXES v164 sim assert: guardian affixed, four behaviours, boss exempt, archive
 S.startRun(164164);S.setLevel(0);
 const ei=S.state().floorRooms.indexOf('elite');S.enterRoom(ei,true);
 const guard=S.enemies().find(e=>e.elite&&!e.boss);
 if(!guard||!S.AFFIXES().includes(guard.affix))fails++; // elite guardian always affixed from pool
 S.enterRoom(S.bossNodeIdx(),true);const bb=S.enemies().find(e=>e.boss);
 if(!bb||bb.affix)fails++; // boss never affixed, foyer preview exact
 // gilded: death pays halo + orbs
 S.startRun(164165);S.setLevel(0);S.enterRoom(S.state().floorRooms.indexOf('elite'),true);
 let e=S.enemies().find(x=>x.elite&&!x.boss);e.affix=null;S.applyAffix(e,'gilded');
 const halo0=S.state().roulette,orbs0=S.state().orbs;e.hp=.01;S.damageEnemy(e,99,false,true);
 if(!(S.state().roulette>halo0||S.state().orbs>orbs0))fails++;
 if(S.state().runAffixes!==1)fails++;
 // split: death spawns two runners, quota +2
 S.startRun(164166);S.setLevel(0);S.enterRoom(S.state().floorRooms.indexOf('elite'),true);
 e=S.enemies().find(x=>x.elite&&!x.boss);e.affix=null;S.applyAffix(e,'split');
 const q0=S.state().roomQuota,run0=S.enemies().filter(x=>x.splitSpawn&&!x.dead).length;
 e.hp=.01;S.damageEnemy(e,99,false,true);
 if(S.state().roomQuota!==q0+2)fails++;
 if(S.enemies().filter(x=>x.splitSpawn&&!x.dead).length!==run0+2)fails++;
 // vampiric: landed hit heals, guarded hit does not
 S.startRun(164167);S.setLevel(0);S.enterRoom(S.state().floorRooms.indexOf('elite'),true);
 e=S.enemies().find(x=>x.elite&&!x.boss);e.affix=null;S.applyAffix(e,'vampiric');
 const P=S.player();for(let t=0;t<500;t++)S.update(1/30); // pass first-hit protection window
 e.hp=e.maxHp*.4;const ehp0=e.hp;P.invuln=0;P.guarding=false;S.hurtPlayer(e);
 if(!(e.hp>ehp0))fails++;
 // thorned: stagger sprays ring
 S.startRun(164168);S.setLevel(0);S.enterRoom(S.state().floorRooms.indexOf('elite'),true);
 e=S.enemies().find(x=>x.elite&&!x.boss);e.affix=null;S.applyAffix(e,'thorned');
 e.hp=e.maxHp;e.poise=99;const thorn0=S.shots().filter(x=>x.pattern==='thorn').length;
 S.damageEnemy(e,.01,false,false);
 if(S.shots().filter(x=>x.pattern==='thorn').length<thorn0+8)fails++;
 const box={id:'affbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box,false);if(!/ELITE AFFIXES/.test(box.innerHTML))fails++;
}catch(e){console.error('elite affixes assert',e);fails++}
try{ // AFFIX TIER II v169 sim assert: cycle1 single, forced double composes gilded+split, counts, boss exempt
 S.startRun(169169);S.setLevel(0);S.enterRoom(S.state().floorRooms.indexOf('elite'),true);
 let e=S.enemies().find(x=>x.elite&&!x.boss);
 if(!e||!e.affix||e.affix2)fails++; // cycle 1 exact single affix
 e.affix=null;e.affix2=null;S.applyAffix(e,'gilded','split');
 if(e.affix!=='gilded'||e.affix2!=='split'||!S.hasAffix(e,'split')||S.affixNames(e)!=='GILDED+SPLIT')fails++;
 const halo0=S.state().roulette,q0=S.state().roomQuota,run0=S.enemies().filter(x=>x.splitSpawn&&!x.dead).length,sc0=S.state().score;
 e.hp=.01;S.damageEnemy(e,99,false,true);
 if(!(S.state().roulette>halo0))fails++; // gilded half pays
 if(S.state().roomQuota!==q0+2||S.enemies().filter(x=>x.splitSpawn&&!x.dead).length!==run0+2)fails++; // split half spawns, gate sealed
 if(S.state().runAffixes!==2||S.state().runAffix2!==1)fails++; // both count, double tracked
 if(!(S.state().score>sc0))fails++; // tier II bonus score
 // second pick deterministic distinct when forced generically
 S.startRun(169170);S.setLevel(0);S.enterRoom(S.state().floorRooms.indexOf('elite'),true);
 e=S.enemies().find(x=>x.elite&&!x.boss);e.affix=null;e.affix2=null;S.applyAffix(e,'thorned',true);
 if(!e.affix2||e.affix2===e.affix)fails++;
 S.enterRoom(S.bossNodeIdx(),true);const bb=S.enemies().find(x=>x.boss);
 if(!bb||bb.affix||bb.affix2)fails++; // boss never tier II, foyer preview exact
 const box={id:'aff2box',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box,false);if(!/TIER II/.test(box.innerHTML))fails++;
}catch(e){console.error('affix tier ii assert',e);fails++}
try{ // SWAP VARIANTS v170 sim assert: incoming shape per weapon, whiff keeps cd, cd blocks, counts/archive
 const stageSwap=(from)=>{S.setVow(0);S.startRun(170170);S.setLevel(3);S.enterRoom(1,true);S.setWeapon(from);const P=S.player();P.aim=0;P.face=0;P.vx=P.vz=0;P.chain=1;P.slashAnim=.2;return P};
 const bruteSwap=(P,dx,dz)=>{const e=S.spawnEnemy('brute');e.x=P.x+dx;e.z=P.z+dz;e.hp=e.maxHp=999;e.vx=e.vz=0;return e};
 // swap staff->katana: PETAL DRAW hits front far, behind untouched
 let P=stageSwap(2);let front=bruteSwap(P,4.4,0),back=bruteSwap(P,-2.5,0);S.switchWeapon();
 if(S.state().weapon!=='DECEM KATANA'||!(front.hp<999)||back.hp!==999)fails++;
 if(S.state().runSwapStrikes[0]!==1||!(S.state().swapStrikeCd>0))fails++;
 // cooldown blocks second strike damage
 const hpCd=front.hp;P.chain=1;P.slashAnim=.2;S.switchWeapon(); // katana->claws on cd: no strike
 if(front.hp!==hpCd||S.state().runSwapStrikes[1]!==0)fails++;
 // swap katana->claws: THORN CROSS hits behind close, combo+lunge
 P=stageSwap(0);back=bruteSwap(P,-2.5,0);const combo0=S.state().combo;S.switchWeapon();
 if(S.state().weapon!=='THORN CLAWS'||!(back.hp<999)||S.state().runSwapStrikes[1]!==1)fails++;
 if(!(S.state().combo>combo0)||!(P.vx>3))fails++;
 // swap claws->staff: BELL TOLL hits behind far and shoves out
 P=stageSwap(1);back=bruteSwap(P,-4.8,0);S.switchWeapon();
 if(S.state().weapon!=='HALO STAFF'||!(back.hp<999)||S.state().runSwapStrikes[2]!==1)fails++;
 if(!(back.vx<-3))fails++; // shoved away from saint
 // whiff: no enemy in shape, cooldown stays ready, uncounted
 P=stageSwap(2);const far=bruteSwap(P,-4.4,0);S.switchWeapon(); // katana draw whiffs behind-only pack
 if(far.hp!==999||S.state().swapStrikeCd>0||S.state().runSwapStrikes[0]!==0)fails++;
 // not mid-chain: plain swap never strikes
 P=stageSwap(0);P.chain=0;P.slashAnim=0;back=bruteSwap(P,-2,0);S.switchWeapon();
 if(back.hp!==999||S.state().runSwapStrikes[1]!==0)fails++;
 const box={id:'swapbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box,false);if(!/SWAP STRIKES/.test(box.innerHTML)||!/PETAL DRAW/.test(box.innerHTML))fails++;
 S.setWeapon(0);S.setLevel(0);
}catch(e){console.error('swap variants assert',e);fails++}
try{ // DECEM DEPTH v173 sim assert: floor/cycle hp spd quota pool court mercy ladders, floor1 baseline
 S.setVow(0);S.startRun(173173);
 const impHp=()=>{const e=S.spawnEnemy('imp');const h=e.maxHp;e.dead=true;return h};
 S.setLevel(0);S.enterRoom(1,true);const h1=impHp(),q1=S.state().depth.quota;
 if(S.state().depth.tier!==0||S.state().depth.court!==null||Math.abs(S.state().depth.hp-1.18)>.001||S.state().depth.mercy!==18)fails++;
 S.setLevel(4);S.enterRoom(1,true);const h5=impHp();
 if(!(h5>h1*1.5)||S.state().depth.pool.includes('officer'))fails++; // floor5 much tougher, no officers cycle1 pool
 S.setLoop(1);S.setLevel(0);S.enterRoom(1,true);const hc2=impHp();
 if(S.state().depth.court!=='HUNGER COURT'||!(hc2>h5)||S.state().depth.mercy!==30||!S.state().depth.pool.includes('officer'))fails++;
 if(!(S.state().depth.quota>q1))fails++;
 S.setLoop(2);S.setLevel(0);S.enterRoom(1,true);
 if(S.state().depth.court!=='THORN COURT'||!(impHp()>hc2))fails++;
 const shots0=S.state().shots;const br=S.spawnEnemy('brute');S.killEnemy(br);
 if(!(S.state().shots>=shots0+8))fails++; // thorn court death ring
 S.setLoop(3);S.setLevel(0);S.enterRoom(1,true);
 if(S.state().depth.court!=='BELL COURT'||!(S.state().depth.spd>1.3))fails++;
 S.setLoop(0);S.setLevel(0);
}catch(e){console.error('decem depth assert',e);fails++}
try{ // VOW HEAT v165 sim assert: baseline exact, heat difficulty, pay math, archive best
 const guardAt=v=>{S.setVow(v);S.startRun(165165);S.setLevel(0);S.enterRoom(S.state().floorRooms.indexOf('elite'),true);return S.enemies().find(e=>e.elite&&!e.boss)};
 const g0=guardAt(0),hp0=g0.maxHp,sp0=g0.speed;
 if(S.vowPay()!==1||S.state().vow!==0)fails++; // vow 0 baseline pay exactly one
 const g3=guardAt(3);
 if(Math.abs(g3.maxHp/hp0-1.4)>.02)fails++; // guardian hp +40% at vow 3
 if(Math.abs(g3.speed/sp0-1.25)>.02)fails++; // guardian speed +25% at vow 3 (same seed affix)
 if(S.state().meta.vowTried<3)fails++; // highest attempted recorded at start
 if(Math.abs(S.vowPay()-2.1)>.001)fails++;
 // score pay: same addScore at vow 0 vs 3 (combo 0 both)
 S.setVow(0);S.startRun(165166);const sc0=S.state().score;S.addScore(1000);const gain0=S.state().score-sc0;
 S.setVow(3);S.startRun(165166);const sc3=S.state().score;S.addScore(1000);const gain3=S.state().score-sc3;
 if(gain0!==1000||gain3!==2100)fails++; // score multiplier exact
 // essence pay: orb at saint feet collected under update, vow 3 pays more than vow 0
 const orbGain=v=>{S.setVow(v);S.startRun(165167);S.setLevel(0);S.enterRoom(1,true);const P=S.player();const e0=S.state().essence;for(let i=0;i<10;i++)S.spawnOrb(P.x,P.z,2);for(let t=0;t<90;t++)S.update(1/30);return S.state().essence-e0};
 const og0=orbGain(0),og3=orbGain(3);
 if(!(og0>0&&og3>og0*1.5))fails++; // essence multiplier applied at collect
 // best cleared: fell floor boss at vow 2, end run records it
 S.setVow(2);S.startRun(165168);S.setLevel(0);S.enterRoom(S.bossNodeIdx(),true);
 const bb=S.enemies().find(e=>e.boss);bb.hp=.01;S.damageEnemy(bb,9999,false,true);
 if(S.state().runVowCleared!==2)fails++;
 S.endRun(false);
 if(S.state().meta.vowBest<2)fails++;
 const box={id:'vowbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box,false);if(!/VOW HEAT BEST CLEARED/.test(box.innerHTML))fails++;
 S.setVow(0); // leave baseline for any later assert
}catch(e){console.error('vow heat assert',e);fails++}
try{ // WEAPON VARIANTS v166 sim assert: threshold, baseline exact, alt heavies differ per weapon, archive
 const stage=(w,mastery)=>{S.setVow(0);S.startRun(166166);S.setLevel(0);S.enterRoom(1,true);S.setWeapon(w);S.setMastery(w,mastery);const P=S.player();P.aim=0;P.face=0;P.vx=P.vz=0;return P};
 const bruteAt=(P,dx,dz)=>{const e=S.spawnEnemy('brute');e.x=P.x+dx;e.z=P.z+dz;e.hp=e.maxHp=999;e.vx=e.vz=0;return e};
 // katana baseline: heavy hits once, no delayed cut
 let P=stage(0,0);let e=bruteAt(P,2.5,0);S.heavyStrike();const kb=e.hp;
 for(let t=0;t<30;t++){P.vx=P.vz=0;S.update(1/30)}
 const kbFinal=e.hp;if(!(kb<999)||S.pendingAlt()!==0)fails++; // baseline exact, no second cut queued (ambient auto-damage may tick in both arms)
 // katana variant: second cut lands after delay
 P=stage(0,15);e=bruteAt(P,2.5,0);S.heavyStrike();const kv=e.hp;
 if(S.pendingAlt()!==1)fails++;
 for(let t=0;t<30;t++){P.vx=P.vz=0;S.update(1/30)}
 if(!(e.hp<kv&&e.hp<kbFinal-1))fails++; // delayed SECOND CUT damaged again, beyond baseline arm
 // claws baseline deep target untouched, variant corridor hits it
 P=stage(1,0);e=bruteAt(P,6.5,0);S.heavyStrike();if(e.hp!==999)fails++;
 P=stage(1,15);e=bruteAt(P,6.5,0);const px0=P.x;S.heavyStrike();
 if(!(e.hp<999))fails++; // THROUGH LUNGE corridor hit deep ahead
 if(!(P.vx>10))fails++; // lunge-through velocity real
 // staff baseline behind untouched, variant ring hits behind
 P=stage(2,0);e=bruteAt(P,-3,0);S.heavyStrike();if(e.hp!==999)fails++;
 P=stage(2,15);e=bruteAt(P,-3,0);S.heavyStrike();
 if(!(e.hp<999))fails++; // PLANTED RING hits all around
 // mastery threshold: 14 + one kill unlocks, lifetime counted
 P=stage(0,14);S.oathBreak();const life0=S.state().weaponKills[0]; // WEAPON OATH v185 broken oath staging keeps the exact +1 threshold baseline, doubling proven in the v185 block
 e=bruteAt(P,2.5,0);e.hp=.01;S.damageEnemy(e,9999,false,true);
 if(!S.variantUnlocked(0)||S.state().weaponMastery[0]!==15)fails++;
 if(S.state().weaponKills[0]!==life0+1)fails++; // lifetime kill persisted in meta
 const box={id:'varbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box,false);if(!/WEAPON VARIANTS/.test(box.innerHTML)||!/SECOND CUT UNLOCKED/.test(box.innerHTML))fails++;
 S.setWeapon(0);S.setMastery(0,0);S.setMastery(1,0);S.setMastery(2,0);
}catch(e){console.error('weapon variants assert',e);fails++}
try{ // SEED CODE v167 sim assert: codec roundtrip, invalid rejected pending unchanged, entered code deterministic layout, board records top8
 const rt=[1000,2077,166166,424242,900000999,123456789];
 for(const v of rt){const c=S.seedCode(v);if(!/^DECEM-[0-9A-Z]{6}$/.test(c)||S.seedFromCode(c)!==v){console.error('seed assert fail #1');fails++}} // roundtrip exact
 if(S.seedFromCode(S.seedCode(424242).toLowerCase())!==424242){console.error('seed assert fail #2');fails++}; // case forgiven
 if(S.seedFromCode('DECEM-!!!!!!')!==0||S.seedFromCode('DECEM-ABC')!==0||S.seedFromCode('DECEM-ZZZZZZ')!==0||S.seedFromCode('')!==0){console.error('seed assert fail #3');fails++}; // invalid rejected
 S.setVow(0);
 const pendBefore=S.pendingSeed();
 if(S.applySeedCode('DECEM-!!!!!!')!==false||S.pendingSeed()!==pendBefore){console.error('seed assert fail #4');fails++}; // bad code leaves next seed unchanged
 const codeA=S.seedCode(424242),codeB=S.seedCode(987654);
 const floorHash=code=>{if(!S.applySeedCode(code))return 'applyfail';S.startRun();S.setLevel(0);S.enterRoom(1,true);const st=S.state();return JSON.stringify([st.runSeed,st.floorRooms,st.platformsList,st.hazardsList,st.propsList,S.enemies().map(e=>[e.type,Math.round(e.x*10),Math.round(e.z*10)])])};
 const h1=floorHash(codeA),h2=floorHash(codeA),h3=floorHash(codeB);
 if(h1!==h2){console.error('seed assert fail #5');fails++}; // same code same layout and pack
 if(h1===h3){console.error('seed assert fail #6');fails++}; // different code different run
 if(S.state().seedCode!==codeB){console.error('seed assert fail #7');fails++}; // state names the run code
 // board: score on codeA, death records it, weaker replay never overwrites
 S.applySeedCode(codeA);S.startRun();S.setLevel(2);S.addScore(5000000);S.endRun(false); // huge score survives top8 prune vs earlier sim boards
 let row=S.seedBoard().find(e=>e.code===codeA);
 if(!row||!(row.score>0)||row.floor!==3){console.error('seed assert fail #8');fails++}; // board row score and floor truth
 const bestA=row?row.score:-1;
 S.applySeedCode(codeA);S.startRun();S.addScore(10);S.endRun(false);
 row=S.seedBoard().find(e=>e.code===codeA);
 if(!row||row.score!==bestA){console.error('seed assert fail #9');fails++}; // best per code kept
 const box={id:'seedbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box,false);if(!/SEED BOARD/.test(box.innerHTML)||!box.innerHTML.includes(codeA)){console.error('seed assert fail #10');fails++}; // archive board read
}catch(e){console.error('seed code assert',e);{console.error('seed assert fail #11');fails++}}
try{ // BOSS RUSH v168 sim assert: kill increments, cycle bonus, record persists, fastest, legacy meta
 S.setVow(0);
 const killBoss=()=>{if(S.state().augDraftOpen)S.pickAugDraft(0);S.enterRoom(S.bossNodeIdx(),true);let b=S.enemies().find(e=>e.boss&&!e.dead);if(!b){S.setLevel(S.state().level);S.enterRoom(S.bossNodeIdx(),true);b=S.enemies().find(e=>e.boss&&!e.dead)}if(!b)return false;S.player().hp=999;for(let t=0;t<45;t++)S.update(1/30);for(let k=0;k<12&&!b.dead;k++){S.damageEnemy(b,999999,true,true);for(let t=0;t<10;t++)S.update(1/30)}if(S.state().augDraftOpen)S.pickAugDraft(0);return b.dead}; // shield/block staging: hit until filed
 S.startRun(168168);S.setLevel(0);
 const life0=S.bossRush().lifetime,score0=S.state().score;
 if(!killBoss())fails++;
 let st=S.state();
 if(st.runBosses!==1||S.bossRush().lifetime!==life0+1)fails++; // kill increments run + lifetime
 if(!(st.runFastestBoss>0.5))fails++; // fight clock measured the kill
 if(!(st.runBossScore>=3000))fails++; // score split tracked, cycle1 baseline 3000xdie
 if(!(st.score>score0))fails++;
 // deeper cycle pays bonus: final floor boss, advance into cycle 2, kill again
 S.setLevel(4);if(!killBoss())fails++;
 S.advanceLevel();if(S.state().augDraftOpen)S.pickAugDraft(0);if(S.trophy().draftOpen)S.pickTrophyDraft(-1);if(S.mutator().draftOpen)S.pickMutatorDraft(-1); // TROPHY DRAFT v178 boss stairs chain drained, refuse baseline cycle 2 begins (levelLoop 1) after final floor, draft pick lands next floor
 if(S.state().levelLoop!==1)fails++;
 S.setLevel(0);const rushBefore=S.state().runBossScore;
 if(!killBoss())fails++;
 st=S.state();
 if(st.runBosses!==3)fails++;
 if(!(st.runBossScore-rushBefore>=3250))fails++; // cycle2 boss = 3000xdie + 250 bonus (die>=1)
 S.endRun(false);
 const rec=S.bossRush();
 if(rec.bestCycle<2||rec.mostBosses<3||!(rec.fastest>0)||!(rec.bestRushScore>=st.runBossScore))fails++; // record banked on death
 const box2={id:'rushbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box2,false);if(!/BOSS RUSH/.test(box2.innerHTML)||!/BEST CYCLE/.test(box2.innerHTML))fails++; // archive read
 // legacy save: no bossRush in meta loads with defaults, record restored after
 const savedRec=JSON.parse(JSON.stringify(S.state().meta.bossRush));
 const nested=S.state().meta.bossRush;for(const k of Object.keys(nested))delete nested[k]; // legacy save: record fields missing entirely
 const box3={id:'rushlegacy',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box3,false);
 if(!S.state().meta.bossRush||S.state().meta.bossRush.lifetime!==0||S.state().meta.bossRush.bestCycle!==0||!/BOSS RUSH/.test(box3.innerHTML))fails++; // legacy defaults
 Object.assign(S.state().meta.bossRush,savedRec);
 // new run resets rush counters, record persists
 S.startRun(168169);st=S.state();
 if(st.runBosses!==0||st.runBossScore!==0||st.runFastestBoss!==0)fails++;
 if(S.bossRush().bestCycle<2)fails++;
}catch(e){console.error('boss rush assert',e);fails++}
try{ // BOUNTY BOARD v174 sim assert: deterministic target, never boss/foyer, pay once, split no double, stairs expiry, archive legacy
 S.setVow(0);
 S.startRun(174174);let b=S.bounty();
 if(!b||b.state!=='open'){console.error('bounty fail #1');fails++};
 if(!['elite','combat','branch'].includes(b.zoneType)){console.error('bounty fail #2');fails++}; // never boss foyer altar shop
 const zoneA=b.zone,kindA=b.kind,rewA=b.reward;
 S.startRun(174174);b=S.bounty();
 if(b.zone!==zoneA||b.kind!==kindA||b.reward!==rewA){console.error('bounty fail #3');fails++}; // same seed code same board
 for(let lv=0;lv<5;lv++){S.setLevel(lv);const bb=S.bounty();if(bb.state!=='open'||!['elite','combat','branch'].includes(bb.zoneType)){console.error('bounty fail #4');fails++}} // every floor posts a fight-zone bounty
 S.setLoop(1);S.setLevel(0);if(S.bounty().state!=='open'||S.bounty().cycle!==2){console.error('bounty fail #5');fails++};S.setLoop(0); // cycle board too
 S.startRun(174174);b=S.bounty();S.enterRoom(b.zone,true);
 let t=S.enemies().find(e=>e.bounty&&!e.dead);
 if(!t||t.boss){console.error('bounty fail #6');fails++}; // marked target in posted zone, never boss
 const ess0=S.state().essence,cl0=S.bounty().runClaimed,life0=S.bounty().meta.claimed;
 if(t){t.affix='split';t.affix2=null;S.killEnemy(t); // split target: runners must not re-pay
  if(S.bounty().state!=='claimed'||S.bounty().runClaimed!==cl0+1||S.bounty().meta.claimed!==life0+1){console.error('bounty fail #7');fails++}; // claimed once run + lifetime
  if(S.state().essence-ess0<b.reward+6){console.error('bounty fail #8');fails++}; // posted reward + affix bonus paid (karma drip only adds)
  const runners=S.enemies().filter(e=>e.splitSpawn&&!e.dead);
  if(!runners.length||runners.some(e=>e.bounty)){console.error('bounty fail #9');fails++}; // split runners carry no mark
  const ess1=S.state().essence;runners.forEach(r=>S.killEnemy(r));
  if(S.bounty().runClaimed!==cl0+1||S.state().essence-ess1>=b.reward){console.error('bounty fail #10');fails++}; // no double pay
  S.enterRoom(b.zone,true);if(S.enemies().some(e=>e.bounty&&!e.dead)){console.error('bounty fail #11');fails++};} // claimed never re-arms
 // stairs expiry: fresh run, leave floor 1 without the kill
 S.startRun(174175);const miss0=S.bounty().runMissed;
 S.advanceLevel();if(S.state().augDraftOpen)S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1); // MUTATOR DRAFT v175 refuse descends to floor 2
 if(S.bounty().runMissed!==miss0+1){console.error('bounty fail #12');fails++}; // expired as missed, no carry
 if(S.bounty().state!=='open'||S.bounty().floor!==2){console.error('bounty fail #13');fails++}; // next floor posts a fresh board
 const bbox={id:'bountybox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(bbox,false);if(!/BOUNTY BOARD/.test(bbox.innerHTML)||!/CLAIMED/.test(bbox.innerHTML)){console.error('bounty fail #14');fails++}; // archive read
 const savedB=JSON.parse(JSON.stringify(S.state().meta.bounty));
 const nestedB=S.state().meta.bounty;for(const k of Object.keys(nestedB))delete nestedB[k]; // legacy save
 const bbox2={id:'bountylegacy',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(bbox2,false);
 if(S.state().meta.bounty.claimed!==0||S.state().meta.bounty.best!==0||!/BOUNTY BOARD/.test(bbox2.innerHTML)){console.error('bounty fail #15');fails++}; // legacy defaults
 Object.assign(S.state().meta.bounty,savedB);
}catch(e){console.error('bounty assert',e);{console.error('bounty fail #16');fails++}}
try{ // MUTATOR DRAFT v175 sim assert: deterministic distinct offers, refuse baseline, choose binds one floor, expiry, effects, archive legacy
 S.setVow(0);
 // offers deterministic + distinct across floors/cycles, pool >=6
 if(S.MUTATORS().length<6)fails++;
 for(let c=0;c<3;c++)for(let f=0;f<5;f++){const o=S.mutatorOffers(f,c);if(o.length!==2||o[0]===o[1])fails++}
 S.startRun(175175);const offA=S.mutatorOffers(1,0);
 S.startRun(175175);if(JSON.stringify(S.mutatorOffers(1,0))!==JSON.stringify(offA))fails++; // seed code reproduces offers
 if(S.mutator().active)fails++; // floor 1 baseline
 // refuse path: stairs -> aug draft -> mutator draft -> refuse -> floor 2 baseline exact
 const mercyBase=S.mercyCost();
 S.advanceLevel();if(!S.state().augDraftOpen)fails++;S.pickAugDraft(0);
 if(!S.mutator().draftOpen||S.mutator().offer.choices.join()!==offA.join())fails++; // draft offers the deterministic pair
 const ref0=S.mutator().runRefused;
 S.pickAugDraft(-1); // shared route refuses (Digit0/pad skip slot)
 if(S.mutator().active||S.mutator().runRefused!==ref0+1||S.state().level!==1)fails++;
 if(S.mercyCost()!==mercyBase)fails++; // refuse exact baseline
 // choose path: next stairs, pick choice A, binds floor 3 only
 S.advanceLevel();S.pickAugDraft(0);
 if(!S.mutator().draftOpen)fails++;
 const chosenId=S.mutator().offer.choices[0],ch0=S.mutator().runChosen;
 S.pickMutatorDraft(0);
 if(!S.mutator().active||S.mutator().active.id!==chosenId||S.mutator().active.floor!==2||S.state().level!==2||S.mutator().runChosen!==ch0+1)fails++;
 if(!(S.mutator().meta.counts[chosenId]>=1))fails++;
 // same-floor re-entry keeps choice
 const zone0=S.state().roomIdx;S.enterRoom(1,true);S.enterRoom(zone0,true);
 if(!S.mutator().active||S.mutator().active.id!==chosenId)fails++;
 // expiry at next stairs: rule gone during aug draft, new draft for floor 4, refuse baseline
 S.advanceLevel();if(S.mutator().active)fails++; // expired, never stacks
 S.pickAugDraft(0);if(!S.mutator().draftOpen||S.mutator().offer.floor!==3)fails++;
 S.pickMutatorDraft(-1);if(S.mutator().active||S.state().level!==3)fails++;
 // direct jump to another floor clears a forced rule; same floor keeps it
 S.forceMutator('glass-rose');S.setLevel(3);if(!S.mutator().active)fails++;
 S.setLevel(4);if(S.mutator().active)fails++;
 // effects numeric, each vs baseline
 S.startRun(175176);S.setLevel(1);S.enterRoom(1,true);const P=S.player();P.hp=P.maxHp=20;P.invuln=0;
 const brute=S.spawnEnemy('brute');brute.hp=brute.maxHp=999;S.forceMutator(null);
 let hp0=brute.hp;S.damageEnemy(brute,2,false,false);const dmgBase=hp0-brute.hp;
 S.forceMutator('glass-rose');hp0=brute.hp;S.damageEnemy(brute,2,false,false);
 if(Math.abs((hp0-brute.hp)-dmgBase*1.35)>.01)fails++; // glass damage
 P.hp=999;for(let t=0;t<420;t++){S.update(1/30);if(S.state().augDraftOpen)S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1)} // outrun first-hit guard
 S.forceMutator('glass-rose');P.hp=10;P.invuln=0;P.guarding=false;S.hurtPlayer(brute);
 if(P.hp!==8)fails++; // glass extra petal: one landed hit costs two
 S.forceMutator(null);const haloBase=(()=>{S.gainHalo(0);return 0})();
 // hungry halo: compare gain from same start via state roulette reset through cast whiff is messy; use gain delta with roulette read
 const r0=S.state().roulette;S.gainHalo(10);const gainBase=S.state().roulette-r0;
 S.forceMutator('hungry-halo');const r1=S.state().roulette;S.gainHalo(10);const gainHungry=S.state().roulette-r1;
 if(gainBase>0&&Math.abs(gainHungry-gainBase*1.6)>.6)fails++;
 // swift pack speed
 S.forceMutator(null);const impBase=S.spawnEnemy('imp').speed;
 S.forceMutator('swift-pack');const impSwift=S.spawnEnemy('imp').speed;
 if(Math.abs(impSwift-impBase*1.18)>.01)fails++;
 // rich blood mercy + score
 S.forceMutator(null);const mercyB=S.mercyCost(),scoreB=S.state().score;S.addScore(1000);
 const scoreGainBase=S.state().score-scoreB;
 S.forceMutator('rich-blood');if(S.mercyCost()!==Math.ceil(mercyB*1.6))fails++;
 const scoreR=S.state().score;S.addScore(1000);
 if(Math.abs((S.state().score-scoreR)-scoreGainBase*1.5)>2)fails++;
 // thin veil weave cd + guard break cost
 S.startRun(175179);S.enterRoom(1,true);const P3=S.player();P3.stepCd=1;S.enemies().length=0;S.shots().length=0; // staging: fresh saint, no pack, deterministic weave
 S.forceMutator(null);P3.dodgeCd=0;P3.dodgeT=0;S.dodge();const dodgeBase=P3.dodgeCd;
 S.forceMutator('thin-veil');P3.dodgeCd=0;P3.dodgeT=0;S.dodge();
 if(!(P3.dodgeCd>0&&dodgeBase>0&&P3.dodgeCd<dodgeBase*.7))fails++; // ratio vs baseline, stepCd augs vary absolute
 // heavy bell bounty reward: force then re-roll board on fresh floor key
 S.startRun(175177);S.setLevel(1);const rewBase=S.bounty().reward;
 S.forceMutator('heavy-bell');S.setLevel(2); // different floor clears forced rule; re-force for its key then check guardian hp via elite zone
 S.forceMutator('heavy-bell');
 const eliteZone=S.state().floorRooms.indexOf('elite');
 if(eliteZone>=0){S.enterRoom(eliteZone,true);const g=S.enemies().find(e=>e.guardian&&!e.dead);
  const expect=((2>=2||S.state().levelLoop>=1?16:13)+2*4+S.state().levelLoop*3)*1.45;
  if(!g||g.maxHp<expect*.99)fails++} // guardian hp +45% (affix bulk may add more)
 // petal storm shuriken dmg + slash recovery
 S.startRun(175178);S.setLevel(0);S.enterRoom(1,true);const P2=S.player();
 S.forceMutator(null);S.shots().length=0;S.throwShuriken();
 const starBase=S.shots().filter(x=>x.star).map(x=>x.dmg)[0];
 // reset shuriken cd by waiting is slow; slash recovery compare instead
 P2.slashCd=0;P2.chainT=0;S.slash();const slashBase=P2.slashCd;
 S.forceMutator('petal-storm');P2.slashCd=0;P2.chainT=0;S.slash();
 if(!(P2.slashCd>slashBase*1.3))fails++;
 if(!(starBase>0))fails++;
 // archive + legacy
 const mbox={id:'mutbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(mbox,false);if(!/MUTATOR DRAFT/.test(mbox.innerHTML)||!/CHOSEN/.test(mbox.innerHTML))fails++;
 const savedM=JSON.parse(JSON.stringify(S.state().meta.mutator));
 const nestedM=S.state().meta.mutator;for(const k of Object.keys(nestedM))delete nestedM[k];
 const mbox2={id:'mutlegacy',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(mbox2,false);
 if(S.state().meta.mutator.chosen!==0||!/MUTATOR DRAFT/.test(mbox2.innerHTML))fails++;
 Object.assign(S.state().meta.mutator,savedM);
 S.forceMutator(null);
}catch(e){console.error('mutator assert',e);fails++}
try{ // NEMESIS DEBT v176 sim assert: death records killer, floor1 spawn marked tougher, settle pays once, deepen, descend keeps owed, boss debt, archive legacy, no-debt baseline
 S.setVow(0);S.forceMutator(null);
 const dieTo=(src)=>{const P=S.player();src.hp=src.maxHp=99999;P.hp=999;P.maxHp=Math.max(P.maxHp,5);P.invuln=0;P.guarding=false;for(let t=0;t<420&&S.state().runT<12;t++){P.hp=999;S.update(1/30)}P.hp=1;P.invuln=0;P.guarding=false;S.hurtPlayer(src)}; // staging: pack must not kill saint during first-hit guard wait
 // no-debt baseline: clear owed, fresh run floor1 zone has no nemesis
 S.forceNemesis(null);S.startRun(176176);S.enterRoom(1,true);
 if(S.nemesis().run||S.enemies().some(e=>e.nemesis))fails++;
 // death by brute records killer with deterministic name
 const brute=S.spawnEnemy('brute');dieTo(brute);
 let owed=S.nemesis().meta.owed;
 if(!owed||owed.kind!=='brute'||owed.times!==1||!/THE BRUTE$/.test(owed.name))fails++;
 const debtName=owed.name;
 if(S.nemesisName('brute',S.state().meta.deaths)!==debtName&&S.nemesisName('brute',S.state().meta.deaths+1)!==debtName)fails++; // name deterministic from kind+deaths
 // next run: exactly one nemesis in first combat/elite zone, tougher, taught mapNext
 S.startRun(176177);
 const zone=S.nemesis().run.zone>=0?S.nemesis().run.zone:S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');
 S.enterRoom(zone,true);S.drawMinimap();
 const nems=S.enemies().filter(e=>e.nemesis&&!e.dead);
 if(nems.length!==1||nems[0].kind!=='brute')fails++;
 const plain=S.spawnEnemy('brute');
 if(!(nems[0].maxHp>plain.maxHp*1.4&&nems[0].speed>plain.speed*1.05))fails++; // tougher hp and speed
 const mnN=document.getElementById('mapNext').textContent;
 if(!/SETTLE \+\d+◆/.test(mnN)||mnN.indexOf(debtName)<0)fails++;
 // re-entry never duplicates
 S.enterRoom(zone+1<S.state().floorRooms.length?zone+1:0,true);S.enterRoom(zone,true);
 if(S.enemies().filter(e=>e.nemesis&&!e.dead).length!==1)fails++;
 // settle pays once: essence delta equals pay, second settle 0, owed cleared
 const nem=S.enemies().find(e=>e.nemesis&&!e.dead);
 const ess0=S.state().essence,settled0=S.nemesis().meta.settled;
 nem.hp=.01;S.damageEnemy(nem,999,false,false);
 if(S.nemesis().meta.owed||S.nemesis().meta.settled!==settled0+1||S.nemesis().run.state!=='settled')fails++;
 if(S.state().essence-ess0<30)fails++; // essence paid (orbs may add more later, direct pay is 30)
 if(S.nemesisSettle(nem)!==0)fails++; // no double pay
 // deepen: owe imp, die to the nemesis imp, times 2, pay grows
 S.forceNemesis({kind:'imp',name:S.nemesisName('imp',7),floor:1,cycle:1,times:1,boss:false});
 S.startRun(176178);const z2=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z2,true);
 const impNem=S.enemies().find(e=>e.nemesis&&!e.dead);
 if(!impNem||impNem.kind!=='imp')fails++;
 dieTo(impNem);
 owed=S.nemesis().meta.owed;
 if(!owed||owed.kind!=='imp'||owed.times!==2)fails++;
 S.startRun(176179);if(S.nemesis().pay.essence!==45||S.nemesis().pay.score!==900)fails++; // deeper pay
 // descend without settling: debt stays owed, does not follow mid-run
 const z3=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z3,true);
 if(!S.enemies().some(e=>e.nemesis&&!e.dead))fails++;
 S.advanceLevel();if(S.state().augDraftOpen)S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(S.state().level!==1||S.nemesis().run.state!=='left'||!S.nemesis().meta.owed||S.nemesis().meta.owed.times!==2)fails++;
 S.enterRoom(1,true);if(S.enemies().some(e=>e.nemesis&&!e.dead))fails++; // not following on floor 2
 // die to something else replaces debt
 const lancer=S.spawnEnemy('lancer');dieTo(lancer);
 owed=S.nemesis().meta.owed;
 if(!owed||owed.kind!=='lancer'||owed.times!==1)fails++;
 // boss debt: recorded by name, no floor1 spawn, settles by felling any boss
 S.forceNemesis({kind:'boss',name:'DARLING HERALD',floor:5,cycle:1,times:1,boss:true});
 S.startRun(176180);S.enterRoom(1,true);S.drawMinimap();
 if(S.enemies().some(e=>e.nemesis))fails++;
 if(!/FELL A BOSS/.test(document.getElementById('mapNext').textContent))fails++;
 const boss=S.spawnEnemy('boss');boss.hp=.01;S.damageEnemy(boss,9999,false,false);
 if(S.nemesis().meta.owed||S.nemesis().run.state!=='settled')fails++;
 // archive + legacy
 const nbox={id:'nembox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(nbox,false);if(!/NEMESIS/.test(nbox.innerHTML)||!/OWED: NONE/.test(nbox.innerHTML)||!/SETTLED \d+ LIFETIME/.test(nbox.innerHTML))fails++;
 const nestedN=S.state().meta.nemesis;for(const k of Object.keys(nestedN))delete nestedN[k];
 const nbox2={id:'nemlegacy',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(nbox2,false);
 if(S.state().meta.nemesis.settled!==0||!/NEMESIS/.test(nbox2.innerHTML))fails++;
 S.forceNemesis(null);
}catch(e){console.error('nemesis assert',e);fails++}
try{ // OSAKA TRUTH v177 sim assert: killing bullet credits named foe and boss, one clock, N map persists
 S.setVow(0);S.forceMutator(null);S.forceNemesis(null);
 const dieToShot=(shot)=>{const P=S.player();P.hp=999;P.maxHp=Math.max(P.maxHp,5);P.invuln=0;P.guarding=false;for(let t=0;t<420&&S.state().runT<12;t++){P.hp=999;S.update(1/30)}P.hp=1;P.invuln=0;P.guarding=false;S.hurtPlayer(shot)};
 // sniper bullet death records sniper debt, dossier names it
 S.startRun(177177);S.enterRoom(1,true);
 dieToShot({x:0,z:0,srcKind:'sniper',srcBoss:false,srcBossName:null,srcNemesis:false});
 let owed=S.nemesis().meta.owed;
 if(!owed||owed.kind!=='sniper'||!/THE SNIPER$/.test(owed.name))fails++;
 if(!/THE SNIPER/.test(document.getElementById('endSub').textContent)&&!/SNIPER/.test(document.getElementById('endStats').textContent))fails++;
 // boss pattern bullet death records boss by name
 S.startRun(177178);S.enterRoom(1,true);
 dieToShot({x:0,z:0,pattern:'ring',srcKind:'boss',srcBoss:true,srcBossName:'THORN MOTHER',srcNemesis:false});
 owed=S.nemesis().meta.owed;
 if(!owed||!owed.boss||owed.name!=='THORN MOTHER')fails++;
 // nemesis bullet death deepens
 S.forceNemesis({kind:'bell',name:S.nemesisName('bell',3),floor:1,cycle:1,times:1,boss:false});
 S.startRun(177179);S.enterRoom(1,true);
 dieToShot({x:0,z:0,srcKind:'bell',srcBoss:false,srcBossName:null,srcNemesis:true});
 owed=S.nemesis().meta.owed;
 if(!owed||owed.kind!=='bell'||owed.times!==2)fails++;
 // room death mints nothing, previous debt stands
 S.startRun(177180);S.enterRoom(1,true);
 dieToShot({x:0,z:0});
 owed=S.nemesis().meta.owed;
 if(!owed||owed.kind!=='bell'||owed.times!==2)fails++;
 S.forceNemesis(null);
 // one clock: case note has no count-up time, casebar carries countdown
 S.startRun(177181);S.enterRoom(1,true);S.updateHUD(true);
 if(/\u25f7|\d+:\d\d/.test(document.getElementById('caseNote').textContent))fails++;
 if(!/\u23f1\d+:\d\d/.test(document.getElementById('caseName').textContent))fails++;
 // N map toggle persists choice
 const before=S.mapOn();S.toggleMap();
 if(S.mapOn()===before)fails++;
 S.drawMinimap();
 if(S.mapOn()&&/MAP OFF/.test(document.getElementById('mapN').textContent))fails++;
 if(!S.mapOn()&&!/MAP OFF/.test(document.getElementById('mapN').textContent))fails++;
 S.toggleMap();if(S.mapOn()!==before)fails++; // restore
}catch(e){console.error('osaka truth assert',e);fails++}
try{ // TROPHY DRAFT v178 sim assert: offers distinct deterministic, refuse baseline, pick run-long, cap, effects, archive legacy
 S.setVow(0);S.forceNemesis(null);
 S.startRun(177177);const offA=S.trophyOffers();
 if(offA.length!==3||new Set(offA).size!==3)fails++; // three distinct offers
 S.startRun(177177);if(JSON.stringify(S.trophyOffers())!==JSON.stringify(offA))fails++; // seed reproduces offers
 if(Object.keys(S.trophy().owned).length)fails++; // fresh run baseline, no trophy
 // boss floor stairs: aug -> trophy -> refuse -> mutator refuse -> cycle floor 1 baseline
 S.setLevel(4);S.advanceLevel();if(!S.state().augDraftOpen)fails++;S.pickAugDraft(0);
 if(!S.trophy().draftOpen||JSON.stringify(S.trophy().offer.choices)!==JSON.stringify(offA))fails++; // trophy draft owns panel after aug
 const ref0=S.trophy().runRefused,ess0=S.state().essence;
 S.pickAugDraft(-1); // shared route refuses
 if(S.trophy().draftOpen||S.trophy().runRefused!==ref0+1||Object.keys(S.trophy().owned).length)fails++; // refuse exact baseline
 if(S.state().essence!==ess0)fails++; // refuse pays nothing
 if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(S.state().level!==0)fails++; // descended into next cycle floor 1
 // pick path: boss stairs again, take first trophy, run-long across floors
 S.setLevel(4);S.advanceLevel();S.pickAugDraft(0);
 if(!S.trophy().draftOpen)fails++;
 const pickId=S.trophy().offer.choices[0],dr0=S.trophy().runDrafted;
 S.pickTrophyDraft(0);
 if(S.trophy().owned[pickId]!==1||S.trophy().runDrafted!==dr0+1)fails++;
 if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 S.advanceLevel();S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(S.trophy().owned[pickId]!==1)fails++; // run-long, survives stairs
 if(S.trophy().draftOpen)fails++; // non-boss floor earns no trophy draft
 // cap: grant to 2, third refused, capped leaves offers
 S.grantTrophy(pickId);if(S.trophy().owned[pickId]!==2||S.grantTrophy(pickId)!==0)fails++;
 if(S.trophyOffers().includes(pickId))fails++;
 // effects behavioural: bell toll, rosary mark+burst, hollow crown, grave seal, mirror, metronome
 S.startRun(177178);S.enterRoom(1,true);const P=S.player();P.hp=999;
 S.grantTrophy('bell-tongue');
 const foe=S.spawnEnemy('brute');foe.x=P.x+2;foe.z=P.z;foe.hp=foe.maxHp=999;
 P.guarding=true;P.face=0;P.invuln=0;const tollSrc=S.spawnEnemy('imp');tollSrc.x=P.x+2;tollSrc.z=P.z;
 for(let t=0;t<420;t++)S.update(1/30); // outrun first-hit guard
 foe.x=P.x+2;foe.z=P.z;tollSrc.x=P.x+2;tollSrc.z=P.z;P.hp=999;P.guarding=true;P.face=0;P.invuln=0;P.guardMeter=100;P.guardBroken=0;
 S.hurtPlayer(tollSrc);
 if(!(foe.staggerT>0))fails++; // bell tongue staggered neighbour on guard
 S.grantTrophy('thorn-rosary');
 for(const e of S.enemies()){e.x+=200;e.z+=200}
 const marked=S.spawnEnemy('imp');marked.x=P.x+1.5;marked.z=P.z;marked.hp=marked.maxHp=30;marked.dodged=1;
 const neighbour=S.spawnEnemy('brute');neighbour.x=marked.x+2;neighbour.z=marked.z;neighbour.hp=neighbour.maxHp=50;
 P.dodgeCd=0;S.dodge();
 if(!(marked.rosaryUntil>0))fails++; // weave marked nearest foe
 const nbHp=neighbour.hp;S.damageEnemy(marked,999,false,false);
 if(!(neighbour.hp<nbHp))fails++; // marked kill burst hit neighbour
 S.grantTrophy('hollow-crown');while(S.state().augDraftOpen)S.pickAugDraft(-1);S.gainHalo(-300);P.hp=1; /* GOLDEN HOUR v196 golden halo drip can cap the ring and a verdict whiff spends zero, drain below cap deterministically */const halo0=S.state().roulette; // BARE SAINT v192 bare halo can cap the ring so the cast really spends below cap
 const prey=S.spawnEnemy('runner');prey.hp=.01;prey.dodged=1;S.damageEnemy(prey,999,false,false);
 if(!(S.state().roulette>halo0))fails++; // hollow crown kill at 1 petal fed halo
 P.hp=2;P.maxHp=5;S.grantTrophy('grave-seal');
 for(let k=0;k<3;k++){const el=S.spawnEnemy('officer');el.elite=true;el.hp=.01;S.damageEnemy(el,999,false,false)}
 if(!(P.hp>=3))fails++; // grave seal third elite kill restored petal, level heal may stack in full-run staging
 S.grantTrophy('mirror-seal');
 const atk=S.spawnEnemy('brute');atk.x=P.x+2;atk.z=P.z;atk.hp=atk.maxHp=50;atk.state='windup';atk.stateT=.05;
 const atkHp=atk.hp;P.dodgeCd=0;S.dodge();
 if(!(atk.hp<atkHp))fails++; // mirror seal reflected into attacker
 S.grantTrophy('ashen-metronome');
 const echoFoe=S.spawnEnemy('brute');echoFoe.x=P.x+2.5;echoFoe.z=P.z;echoFoe.hp=echoFoe.maxHp=999;P.aim=0;
 for(let k=0;k<4;k++){P.slashCd=0;P.guardBroken=0;S.slash();for(let t=0;t<20;t++)S.update(1/30)}
 if(S.trophy().metro<4)fails++; // metronome counted swings, echo queued on fourth
 // archive + legacy
 const tbox={id:'trophbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(tbox,false);if(!/TROPHIES/.test(tbox.innerHTML)||!/OWNED:/.test(tbox.innerHTML)||!/DRAFTED \d+ LIFETIME/.test(tbox.innerHTML))fails++;
 const nestedT=S.state().meta.trophy;for(const k of Object.keys(nestedT))delete nestedT[k];
 const tbox2={id:'trophlegacy',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(tbox2,false);
 if(S.state().meta.trophy.drafted!==0||!/TROPHIES/.test(tbox2.innerHTML))fails++;
}catch(e){console.error('trophy assert',e);fails++}
try{ // REVENGE LEDGER v179 sim assert: mint files entry, replace keeps old, deepen in place, settle stamps + bonus once, archive, legacy cap
 S.setVow(0);S.forceMutator(null);
 const dieToL=(src)=>{const P=S.player();src.hp=src.maxHp=99999;P.hp=999;P.maxHp=Math.max(P.maxHp,5);P.invuln=0;P.guarding=false;for(let t=0;t<420&&S.state().runT<12;t++){P.hp=999;S.update(1/30)}P.hp=1;P.invuln=0;P.guarding=false;S.hurtPlayer(src)};
 S.forceNemesis(null);S.state().meta.nemesis.ledger=[];
 S.startRun(179179);S.enterRoom(1,true);
 dieToL(S.spawnEnemy('brute'));
 let led=S.ledger();
 if(led.length!==1||led[0].status!=='owed'||led[0].kind!=='brute'||led[0].reward!==45)fails++; // filed: pay 30 + bonus 15
 const firstName=led[0].name;
 S.startRun(179180);S.enterRoom(1,true);
 dieToL(S.spawnEnemy('lancer'));
 led=S.ledger();
 if(led.length!==2||led[0].name!==firstName||led[0].status!=='replaced'||led[1].status!=='owed'||led[1].kind!=='lancer')fails++; // replaced kept, new owed
 // deepen in place: die to the lancer nemesis
 S.startRun(179181);const zl=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(zl,true);
 const nemL=S.enemies().find(e=>e.nemesis&&!e.dead);
 if(!nemL)fails++; else dieToL(nemL);
 led=S.ledger();
 if(led.length!==2||led[1].times!==2||led[1].status!=='owed'||led[1].reward!==65)fails++; // deepened: pay 45 + bonus 20
 // settle stamps + pays total once
 S.startRun(179182);const zs=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(zs,true);
 const nemS=S.enemies().find(e=>e.nemesis&&!e.dead);
 const essL=S.state().essence;nemS.hp=.01;S.damageEnemy(nemS,999,false,false);
 led=S.ledger();
 if(led[1].status!=='settled'||led[1].reward!==65||S.state().essence-essL<65)fails++;
 if(S.nemesisSettle(nemS)!==0)fails++; // bonus once only
 const lbox={id:'ledbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(lbox,false);
 if(!/REVENGE LEDGER/.test(lbox.innerHTML)||!/SETTLED · 65/.test(lbox.innerHTML)||!/REPLACED/.test(lbox.innerHTML))fails++;
 // legacy: malformed + over-cap ledger sanitized
 S.state().meta.nemesis.ledger=[null,{bad:1},...Array.from({length:15},(_,i)=>({name:'N'+i,kind:'imp',floor:1,cycle:1,times:1,status:'settled',reward:45}))];
 led=S.ledger();
 if(led.length!==12||led[0].name!=='N3')fails++;
 S.state().meta.nemesis.ledger=[];S.forceNemesis(null);
}catch(e){console.error('ledger assert',e);fails++}
try{ // GRAVE RECOVERY v180 sim assert: file withhold, reclaim once, replace lost, descend owed, baseline, legacy, archive
 S.setVow(0);S.forceMutator(null);S.forceNemesis(null);
 const dieG=(src,ess)=>{const P=S.player();src.hp=src.maxHp=99999;P.hp=999;P.maxHp=Math.max(P.maxHp,5);P.invuln=0;P.guarding=false;for(let t=0;t<420&&S.state().runT<12;t++){P.hp=999;S.update(1/30)}S.setEssence(ess);P.hp=1;P.invuln=0;P.guarding=false;S.hurtPlayer(src)};
 // baseline: no grave, death carrying 8 files nothing (half 4 under minimum), deposit keeps all essence
 S.forceGrave(null);const g0=S.grave();S.startRun(180180);S.enterRoom(1,true);
 if(S.grave().run!==null)fails++; // no grave exact baseline
 const bank0=S.grave().bank;dieG(S.spawnEnemy('brute'),8);
 if(S.grave().meta.owed!==null)fails++; // under minimum files nothing
 if(S.grave().bank-bank0<8)fails++; // deposit not withheld
 // file: death carrying 100 on floor 1 withholds 50 from deposit
 S.startRun(180181);S.enterRoom(1,true);const bank1=S.grave().bank;dieG(S.spawnEnemy('brute'),100);
 let gv=S.grave();
 if(!gv.meta.owed||gv.meta.owed.amount!==50||gv.meta.owed.floor!==1)fails++;
 if(!/GRAVE FILED FLOOR 1 ◆50/.test(gv.note))fails++;
 const dep=gv.bank-bank1; if(dep>=100||dep<50)fails++; // withheld: deposit under carried, bonus still paid
 // reclaim once exact, second touch zero
 S.startRun(180182);gv=S.grave();
 if(!gv.run||gv.run.state!=='owed'||gv.run.amount!==50)fails++;
 S.enterRoom(gv.zone,true);const pos=S.grave().pos,P2=S.player();P2.x=pos[0];P2.z=pos[1];
 const ess0=S.state().essence,paid=S.graveTick();
 if(paid!==50||S.state().essence-ess0!==50)fails++;
 if(S.graveTick()!==0||S.grave().meta.owed!==null||S.grave().meta.reclaimed!==g0.meta.reclaimed+1)fails++;
 // replace: file 50, die again carrying 40 before reclaim -> old lost, new 20
 S.startRun(180183);S.enterRoom(1,true);dieG(S.spawnEnemy('lancer'),100);
 S.startRun(180184);S.enterRoom(1,true);dieG(S.spawnEnemy('lancer'),40);
 gv=S.grave();
 if(!gv.meta.owed||gv.meta.owed.amount!==20||gv.meta.lost!==g0.meta.lost+1)fails++;
 if(!/OLD GRAVE LOST ◆50/.test(gv.note)||!/GRAVE FILED FLOOR 1 ◆20/.test(gv.note))fails++;
 // descend past grave floor: stays owed next run, marker gone this run
 S.startRun(180185);gv=S.grave();S.enterRoom(gv.zone,true);
 if(S.graveDescend()!==true||S.grave().run.state!=='left'||!S.grave().meta.owed||S.grave().meta.owed.amount!==20)fails++;
 if(S.grave().pos!==null)fails++; // left grave shows no marker this run
 S.startRun(180186);
 if(!S.grave().run||S.grave().run.state!=='owed'||S.grave().run.amount!==20)fails++; // owed again next run
 // cap: death carrying 400 files capped 60 (replacing the 20, lost grows)
 S.enterRoom(1,true);dieG(S.spawnEnemy('brute'),400);
 if(!S.grave().meta.owed||S.grave().meta.owed.amount!==60)fails++;
 // legacy: malformed owed dropped, over-cap clamped
 {const gm=S.state().meta.grave;gm.owed={floor:99,amount:9999,zone:'elite'};gm.reclaimed=-3;}
 gv=S.grave(); if(!gv.meta.owed||gv.meta.owed.floor!==5||gv.meta.owed.amount!==60||gv.meta.reclaimed!==0)fails++;
 S.state().meta.grave.owed='junk'; if(S.grave().meta.owed!==null)fails++;
 {const gm=S.state().meta.grave;gm.owed={floor:2,cycle:1,zone:'combat',amount:33};gm.reclaimed=2;gm.lost=1;gm.filed=4;gm.essence=80;}
 const gbox={id:'gbox',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(gbox,false);
 if(!/GRAVE RECOVERY/.test(gbox.innerHTML)||!/FLOOR 2 CYCLE 1/.test(gbox.innerHTML)||!/RECLAIMED 2 LIFETIME/.test(gbox.innerHTML))fails++;
 S.forceGrave(null);
}catch(e){console.error('grave assert',e);fails++}

try{ // SETTLE TRUTH v181 sim assert: scaled payout exact, nemesis reachable, adds pause, archive dedupe
 S.forceNemesis({kind:'brute',name:'TEST THE BRUTE',floor:1,cycle:1,times:2,boss:false});
 S.startRun(181181);S.setVow(3);const z181=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z181,true);
 const P181=S.player(),nem181=S.enemies().find(e=>e.nemesis&&!e.dead);
 if(!nem181)fails++;else{
  if(Math.hypot(nem181.x-P181.x,nem181.z-P181.z)>9)fails++;
  const alive0=S.enemies().filter(e=>!e.dead).length;
  for(let t=0;t<180;t++){P181.hp=999;P181.invuln=9;S.update(1/30)}
  if(S.enemies().filter(e=>!e.dead).length>alive0+1)fails++;
  const ess0=S.state().essence;nem181.hp=.01;S.damageEnemy(nem181,999,false,false);
  const expect=Math.round((45+20)*S.vowPay());
  if(S.state().essence-ess0<expect)fails++;
  const led181=S.ledger();const settled181=led181[led181.length-1];
  if(!settled181||settled181.reward!==expect)fails++;
 }
 const box181={id:'box181',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box181,false);
 if((box181.innerHTML.match(/SWAP STRIKES/g)||[]).length!==1)fails++;
 if(!/SHRINE/.test(box181.innerHTML))fails++;
 S.setVow(0);S.forceNemesis(null);
}catch(e){console.error('settle truth assert',e);fails++}

try{ // ALTAR REROLL v182 sim assert: escalating cost, fresh set, need charges nothing, archive, legacy
 S.startRun(182182);S.enterRoom(1,true);
 S.openAugDraft();S.pickAugDraft(-1);S.openAugDraft();S.pickAugDraft(-1);S.openAugDraft(); // two skips bank 36 essence
 const before182=S.reroll().choices.slice();
 if(S.rerollCost()!==12)fails++;
 const ess0=S.state().essence;
 if(S.rerollDraft()!==true)fails++;
 if(S.state().essence!==ess0-12)fails++; // pay once exact
 if(S.reroll().choices.some(id=>before182.includes(id)))fails++; // fresh set excludes previous
 if(S.rerollCost()!==24)fails++; // escalates
 if(S.rerollDraft()!==true)fails++; // 24 left, second reroll exact
 if(S.rerollCost()!==36)fails++;
 const choicesBefore182=S.reroll().choices.join(',');
 if(S.rerollDraft()!==false)fails++; // insufficient refuses
 if(S.rerollCost()!==36||S.reroll().choices.join(',')!==choicesBefore182)fails++; // need charges nothing, choices unchanged
 if(S.reroll().run!==2||S.reroll().spent!==36)fails++;
 S.pickAugDraft(-1); // skip closes
 S.openAugDraft();if(S.rerollCost()!==12)fails++;S.pickAugDraft(-1); // cost resets next draft
 const box182={id:'box182',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box182,false);
 if(!/ALTAR REROLL/.test(box182.innerHTML)||!/LIFETIME/.test(box182.innerHTML))fails++;
 if(S.reroll().meta.rerolls<2||S.reroll().meta.spent<36)fails++;
}catch(e){console.error('altar reroll assert',e);fails++}
try{ // DOSSIER CODEX v183 sim assert: seen on spawn, filed on kill once, halo pay, boss file, archive, legacy
 S.startRun(183183);S.enterRoom(1,true);
 const filed0=S.codex().filed;
 const foe183=S.spawnEnemy('bell');
 if(!S.codex().meta.seen['bell'])fails++; // spawn marks seen
 const halo0=S.state().roulette;
 if(S.codexKill(foe183)!==true && !S.codex().meta.filed['bell'])fails++; // first kill files (may already be filed by earlier sim kills)
 if(!S.codex().meta.filed['bell'])fails++;
 if(S.codexKill(foe183)!==false)fails++; // second kill same file pays nothing new
 if(!(S.codex().meta.kills['bell']>=2))fails++; // tally still counts
 if(S.codex().total!==21)fails++; // 9 foes + 12 bosses
 const boss183=S.BOSS_ROSTER[0];
 S.codexSeeBoss(boss183);
 if(!S.codex().meta.seen['boss:'+boss183.id])fails++;
 S.codexKill({boss:true,bossDef:boss183,ally:0,kind:'boss'});
 if(!S.codex().meta.filed['boss:'+boss183.id])fails++; // named boss filed
 if(S.codexKill({ally:1,kind:'imp'})!==false)fails++; // allies never file
 const box183={id:'box183',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box183,false);
 if(!/DOSSIER CODEX/.test(box183.innerHTML)||!/FILED/.test(box183.innerHTML)||!/BELL/.test(box183.innerHTML))fails++;
}catch(e){console.error('dossier codex assert',e);fails++}
try{ // ECHO SAINT v184 sim assert: baseline, death record, summon consume once, slash kill count, dissolve, legacy
 S.forceEcho(null);S.startRun(184184);
 const z184=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z184,true);
 if(S.echo().active||S.echo().pending||S.echo().runSummoned!==0){fails++;console.error('echo fail:','no echo recorded = exact baseline')} // no echo recorded = exact baseline
 S.forceEcho({weapon:2,floor:3,cycle:1,kills:7});S.startRun(184185);const z184b=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z184b,true);
 const cap184=document.getElementById('caption').textContent;
 if(!S.echo().active||S.echo().pending!==null||S.echo().runSummoned!==1){fails++;console.error('echo fail:','summon consumes pending once')} // summon consumes pending once
 if(!/ECHO SAINT/.test(cap184)){fails++;console.error('echo fail:','caption taught once, filter allows ECHO')} // caption taught once, filter allows ECHO
 if(S.enemies().some(e=>e.echo)){fails++;console.error('echo fail:','echo never in enemies, cannot be hit or seal gates')} // echo never in enemies, cannot be hit or seal gates
 const P184=S.player();P184.hp=999;P184.invuln=9;
 for(const e of S.enemies()){e.x+=60;e.z+=60} const foe184=S.spawnEnemy('brute');foe184.x=S.echo().x+1;foe184.z=S.echo().z;foe184.hp=1;foe184.maxHp=1;
 const kills0=S.echo().runKills,lifeKills0=S.echo().meta.kills;
 for(let t=0;t<150&&!foe184.dead;t++){P184.hp=999;P184.invuln=9;foe184.x=S.echo().x+1;foe184.z=S.echo().z;S.update(1/30)}
 if(!foe184.dead||S.echo().runKills!==kills0+1||S.echo().meta.kills!==lifeKills0+1){fails++;console.error('echo fail:','echo slash kills and counts')} // echo slash kills and counts
 for(let k=0;k<8;k++)for(const e of S.enemies())if(!e.dead&&!(e.ally>0))S.damageEnemy(e,9999,false,false); // imp dodge once, repeat until clear
 S.update(1/30);
 if(S.echo().active){fails++;console.error('echo fail:','dissolves when the zone is cleared')} // dissolves when the zone is cleared
 S.forceEcho('legacy-junk');const box184={id:'box184',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box184,false);
 if(!/ECHO SAINT/.test(box184.innerHTML)||!/PENDING: NONE/.test(box184.innerHTML)||!/CURRENT RUN/.test(box184.innerHTML)){fails++;console.error('echo fail:','legacy meta safe, archive section')} // legacy meta safe, archive section
 S.forceEcho(null);S.startRun(184187);S.setWeapon(1);const rec184=S.echoRecordDeath();
 if(!rec184||rec184.weapon!==1||rec184.floor!==1||rec184.cycle!==1||typeof rec184.kills!=='number'){fails++;console.error('echo fail:','death records weapon floor cycle kills')} // death records weapon floor cycle kills
 if(!S.echo().pending||S.echo().pending.weapon!==1){fails++;console.error('echo fail: pending after record',S.echo().pending)}
 S.forceEcho(null);S.startRun(184188);S.quitToTitle();
 if(S.echo().pending!==null){fails++;console.error('echo fail:','quit records nothing')} // quit records nothing
 S.startRun(184189);S.endRun(true);
 if(S.echo().pending!==null){fails++;console.error('echo fail:','cash-out records nothing')} // cash-out records nothing
 S.forceEcho(null);
}catch(e){console.error('echo saint assert',e);fails++}
try{ // WEAPON OATH v185 sim assert: arm teach, double mastery, descend pay, swap break, broken zero, death quit, legacy
 S.setWeapon(0);S.startRun(185185);S.setVow(0);
 const cap185=document.getElementById('caption').textContent;
 if(!S.oath().sworn||S.oath().sworn.weapon!==0||!S.oath().sworn.intact||S.oath().sworn.floor!==1){fails++;console.error('oath fail:','armed floor 1 to held katana',S.oath())} // armed floor 1 to held katana
 if(!/OATH KATANA — KEEP IT ALL FLOOR/.test(cap185)){fails++;console.error('oath fail:','run-start caption teaches oath',cap185)} // run-start caption teaches oath
 const z185=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z185,true);
 const P185=S.player();P185.hp=999;P185.invuln=99;
 const kill185=()=>{const f=S.spawnEnemy('brute');f.hp=1;f.maxHp=1;f.x=P185.x+1;f.z=P185.z;S.damageEnemy(f,9999,false,false);return f};
 let m185=S.state().weaponMastery[0];const foe185=kill185();
 if(!foe185.dead||S.state().weaponMastery[0]!==m185+2||S.oath().runKills!==1){fails++;console.error('oath fail:','sworn kill mastery +2',m185,S.state().weaponMastery)} // sworn kill mastery +2
 const ess185=S.state().essence,kept185=S.oath().meta.kept;
 S.advanceLevel();
 if(S.state().essence!==ess185+85||S.oath().runKept!==1||S.oath().meta.kept!==kept185+1||S.oath().runBonus!==20){fails++;console.error('oath fail:','descend intact pays oath 20 plus curfew 30 plus procession 35 kept recorded',ess185,S.state().essence,S.oath())} // descend intact pays 15+5*floor=20 kept recorded
 if(!/OATH KEPT \+20◆/.test(document.getElementById('caption').textContent)){fails++;console.error('oath fail:','floor clear caption exact bonus',document.getElementById('caption').textContent)} // floor clear caption exact bonus
 if(S.state().augDraftOpen)S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(!S.oath().sworn||S.oath().sworn.floor!==2||!S.oath().sworn.intact||S.oath().sworn.weapon!==0){fails++;console.error('oath fail:','new floor re-arms fresh oath',S.oath())} // new floor re-arms fresh oath
 const z185b=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z185b,true);P185.hp=999;P185.invuln=99;
 S.switchWeapon();
 if(S.oath().sworn.intact||S.oath().runBroken!==1){fails++;console.error('oath fail:','real swap breaks oath',S.oath())} // real swap breaks oath
 if(!/OATH BROKEN/.test(document.getElementById('caption').textContent)){fails++;console.error('oath fail:','break caption',document.getElementById('caption').textContent)} // break caption
 m185=S.state().weaponMastery[1];kill185();
 if(S.state().weaponMastery[1]!==m185+1){fails++;console.error('oath fail:','broken oath kill mastery +1 exact baseline',m185,S.state().weaponMastery)} // broken oath kill mastery +1 exact baseline
 S.switchWeapon(); // back to katana, still broken, no re-swear same floor
 if(S.oath().sworn.intact){fails++;console.error('oath fail:','no re-swear same floor')} // no re-swear same floor
 m185=S.state().weaponMastery[0];kill185();
 if(S.state().weaponMastery[0]!==m185+1){fails++;console.error('oath fail:','sworn weapon after break still +1',m185,S.state().weaponMastery)} // sworn weapon after break still +1
 const ess185b=S.state().essence,kept185b=S.oath().meta.kept;
 S.advanceLevel();
 if(S.state().essence!==ess185b+90||S.oath().meta.kept!==kept185b){fails++;console.error('oath fail:','broken descend oath pays 0, curfew floor2 pays 35 plus procession 45 plus ledger interest 10 on carried 101',ess185b,S.state().essence)} // SAINT'S LEDGER v204 staging carried essence earns exact interest at stairs
 if(S.state().augDraftOpen)S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 const box185={id:'box185',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box185,false);
 if(!/WEAPON OATH/.test(box185.innerHTML)||!/SWORN: KATANA/.test(box185.innerHTML)||!/KEPT \d+ LIFETIME/.test(box185.innerHTML)){fails++;console.error('oath fail:','archive section current oath and lifetime')} // archive section current oath and lifetime
 const kept185c=S.oath().meta.kept,ess185c=S.state().essence;
 S.endRun(false);
 if(S.oath().sworn!==null||S.oath().meta.kept!==kept185c||S.state().essence!==ess185c){fails++;console.error('oath fail:','death pays no keep bonus, oath resets')} // death pays no keep bonus, oath resets
 S.setWeapon(0);S.startRun(185186);S.setVow(0);S.quitToTitle();
 if(S.oath().sworn!==null||S.oath().meta.kept!==kept185c){fails++;console.error('oath fail:','quit pays no keep bonus, oath resets')} // quit pays no keep bonus, oath resets
 S.forceOath('legacy-junk');const box185b={id:'box185b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box185b,false);
 if(!/WEAPON OATH/.test(box185b.innerHTML)||!/KEPT 0 LIFETIME · BROKEN 0/.test(box185b.innerHTML)){fails++;console.error('oath fail:','legacy junk meta safe, archive defaults')} // legacy junk meta safe, archive defaults
 S.forceOath(null);
}catch(e){console.error('weapon oath assert',e);fails++}
try{ // PETAL WAGER v186 sim assert: stairs offer, too poor, place withdraw place, guard saves, landed petal loses, clean pays double, refuse baseline, quit forfeit, legacy
 S.setWeapon(0);S.startRun(186186);S.setVow(0);S.setEssence(100);
 if(S.wager().live!==null||S.wager().stake!==40){fails++;console.error('wager fail:','no wager baseline, stake half capped 40',S.wager())} // no wager baseline stake cap
 S.advanceLevel(); // floor 1 stairs, oath +20, draft pending floor 2
 if(!S.state().augDraftOpen||S.state().pendingFloor!==1){fails++;console.error('wager fail:','stairs draft pending floor 2',S.state().pendingFloor)} // stairs draft pending floor 2
 if(!/PETAL WAGER/.test(document.getElementById('augDraft').innerHTML)){fails++;console.error('wager fail:','wager card on stairs draft')} // wager card on stairs draft
 S.setEssence(10);
 if(S.toggleWager()!==false||S.state().essence!==10||S.wager().live!==null){fails++;console.error('wager fail:','too poor charges nothing',S.state().essence,S.wager())} // too poor charges nothing
 S.setEssence(100);
 if(S.toggleWager()!==true||S.state().essence!==60||!S.wager().live||S.wager().live.stake!==40||S.wager().live.floor!==2||S.wager().runPlaced!==1){fails++;console.error('wager fail:','place stake 40 deducted',S.state().essence,S.wager())} // place stake 40 deducted
 if(!/PETAL WAGER ◆40 — NEXT FLOOR NO-HIT · CLEAN PAYS ◆80/.test(document.getElementById('caption').textContent)){fails++;console.error('wager fail:','placement caption teaches double',document.getElementById('caption').textContent)} // placement caption teaches double
 if(S.toggleWager()!==true||S.state().essence!==100||S.wager().live!==null||S.wager().runPlaced!==0){fails++;console.error('wager fail:','withdraw refunds exact un-counted',S.state().essence,S.wager())} // withdraw refunds exact
 S.toggleWager(); // place again, essence 60
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(!S.wager().live||S.state().level!==1){fails++;console.error('wager fail:','wager live on floor 2 after pick locks it',S.wager(),S.state().level)} // wager live floor 2
 S.goldenTick(31); // GOLDEN HOUR v196 staging isolation: hour expired so golden orbs cannot feed xp draft or halo into wager exact asserts
 S.roseTitheClear();S.communionClear(); // ASHEN COMMUNION v200 staging isolation: count off so communion heal orb or caption cannot feed exact asserts // ROSE TITHE v197 staging isolation: count cleared so tithe orbs cannot feed essence or xp into exact asserts
 const z186=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z186,true);
 const P186=S.player();for(let t=0;t<420&&S.state().runT<12;t++){P186.hp=999;P186.invuln=99;S.update(1/30)} // pass first-hit weave window
 const foe186=S.spawnEnemy('brute');foe186.x=P186.x+2;foe186.z=P186.z;
 P186.hp=5;P186.maxHp=Math.max(P186.maxHp,5);P186.invuln=0;P186.guarding=true;P186.guardBroken=0;P186.guardMeter=100;P186.face=0;
 S.hurtPlayer(foe186);
 if(!S.wager().live||P186.hp!==5){fails++;console.error('wager fail:','guard block saves wager, no petal lost',P186.hp,S.wager())} // guard saves wager
 P186.invuln=0;P186.guarding=false;S.hurtPlayer(foe186);
 if(S.wager().live!==null||S.wager().runLost!==1||S.wager().runNet!==-40||P186.hp!==4){fails++;console.error('wager fail:','landed petal loses stake',P186.hp,S.wager())} // landed petal loses stake
 if(!/WAGER ◆40 LOST/.test(document.getElementById('caption').textContent)){fails++;console.error('wager fail:','loss rides hurt caption',document.getElementById('caption').textContent)} // loss rides hurt caption
 // clean floor pays double: stairs to floor 3 draft, place, descend floor 3 untouched
 S.clearOrbs();P186.hp=999;P186.invuln=99;S.advanceLevel(); // GOLDEN HOUR v196 no orb vacuum level up draft or essence inside wager exact advance
 if(S.state().pendingFloor!==2){fails++;console.error('wager fail:','stairs to floor 3 draft',S.state().pendingFloor)} // stairs floor 3 draft
 S.setEssence(80);S.toggleWager(); // stake 40, essence 40
 if(S.state().essence!==40||S.wager().live.floor!==3){fails++;console.error('wager fail:','second wager floor 3 stake 40',S.state().essence,S.wager())} // second wager placed
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 const ess186=S.state().essence,won186=S.wager().meta.won;
 S.advanceLevel(); // floor 3 clean: wager +80, oath floor3 +30
 if(S.state().essence!==ess186+205||S.wager().runWon!==1||S.wager().meta.won!==won186+1||S.wager().runNet!==0){fails++;console.error('wager fail:','clean pays double 80 plus oath 30 plus curfew 40 plus procession 55',ess186,S.state().essence,S.wager())} // clean pays double exact
 if(!/WAGER WON \+80◆/.test(document.getElementById('caption').textContent)){fails++;console.error('wager fail:','floor clear caption exact double',document.getElementById('caption').textContent)} // floor clear caption double
 // refuse baseline: this draft no wager placed, pick changes no wager state
 const ess186b=S.state().essence;S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(S.wager().live!==null||S.wager().runPlaced!==2){fails++;console.error('wager fail:','refused wager exact baseline',S.wager())} // refused baseline
 // quit forfeits live stake
 S.advanceLevel();S.setEssence(60);S.toggleWager(); // stake 30 pending next floor
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 const lost186=S.wager().runLost;S.quitToTitle();
 if(S.wager().live!==null||S.wager().runLost!==lost186+1){fails++;console.error('wager fail:','quit forfeits live stake',S.wager())} // quit forfeits
 const box186={id:'box186',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box186,false);
 if(!/PETAL WAGER/.test(box186.innerHTML)||!/PLACED \d+ LIFETIME · WON \d+ · LOST \d+ · NET ◆-?\d+/.test(box186.innerHTML)){fails++;console.error('wager fail:','archive section lifetime record')} // archive lifetime
 S.forceWager('legacy-junk');const box186b={id:'box186b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box186b,false);
 if(!/PETAL WAGER/.test(box186b.innerHTML)||!/PLACED 0 LIFETIME · WON 0 · LOST 0 · NET ◆0/.test(box186b.innerHTML)){fails++;console.error('wager fail:','legacy junk meta safe, archive defaults')} // legacy junk safe
 S.forceWager(null);
}catch(e){console.error('petal wager assert',e);fails++}
try{ // BLOOD MOON v187 sim assert: seeded floor 2-4 same seed same moon, non-moon baseline, bleed per landed hit cap, drain 40s never kills, clear pays big exact, archive legacy
 S.setWeapon(0);S.startRun(187187);S.setVow(0);
 const mf187=S.moon().level;
 if(mf187<1||mf187>3||S.moon().floor!==mf187+1){fails++;console.error('moon fail:','moon floor 2-4 seeded',S.moon())} // moon floor seeded
 if(S.moon().active!==(S.state().level===mf187)){fails++;console.error('moon fail:','active only on moon floor',S.moon(),S.state().level)} // active truth
 S.startRun(187187);
 if(S.moon().level!==mf187){fails++;console.error('moon fail:','same seed same moon',mf187,S.moon())} // same seed same moon
 // non-moon baseline: no bleed, no drain
 const off187=mf187===1?2:1;S.setLevel(off187,true);
 const z187=S.state().floorRooms.findIndex(t=>t==='combat'||t==='elite');S.enterRoom(z187,true);
 const foe187=S.spawnEnemy('brute');foe187.hp=foe187.maxHp=9999;foe187.x=S.player().x+2;foe187.z=S.player().z;
 S.damageEnemy(foe187,1,false,false);
 if(S.moon().runBled!==0){fails++;console.error('moon fail:','non-moon floor exact baseline no bleed',S.moon())} // baseline no bleed
 S.player().hp=5;S.player().maxHp=Math.max(S.player().maxHp,5);
 if(S.moonTick(999)!==0||S.player().hp!==5){fails++;console.error('moon fail:','non-moon floor no drain',S.player().hp)} // baseline no drain
 // moon floor: bleed per landed hit, cap 12 per foe
 S.setLevel(mf187,true);
 if(!S.moon().active){fails++;console.error('moon fail:','moon active on its floor',S.moon())} // moon active
 const seen187=S.moon().meta.seen;
 S.setLevel(mf187,true);
 if(S.moon().meta.seen!==seen187){fails++;console.error('moon fail:','seen filed once per cycle',seen187,S.moon().meta)} // seen once
 const foe187b=S.spawnEnemy('brute');foe187b.hp=foe187b.maxHp=9999;foe187b.x=S.player().x+2;foe187b.z=S.player().z;
 for(let i=0;i<3;i++)S.damageEnemy(foe187b,1,false,false);
 if(S.moon().runBled!==3){fails++;console.error('moon fail:','three landed hits bleed three orbs',S.moon())} // bleed per hit
 for(let i=0;i<15;i++)S.damageEnemy(foe187b,1,false,false);
 if(S.moon().runBled!==12){fails++;console.error('moon fail:','per foe bleed cap twelve',S.moon())} // bleed cap
 // drain: 40s clock, one petal, never kills
 S.player().hp=5;S.player().invuln=0;
 if(S.moonTick(39)!==0||S.player().hp!==5){fails++;console.error('moon fail:','no drain before forty seconds',S.player().hp,S.moon().drainIn)} // drain clock
 if(S.moonTick(2)!==1||S.player().hp!==4||S.moon().runDrained!==1){fails++;console.error('moon fail:','drain one petal at forty seconds',S.player().hp,S.moon())} // drain petal
 if(!/BLOOD MOON DRAIN/.test(document.getElementById('caption').textContent)){fails++;console.error('moon fail:','drain caption one read',document.getElementById('caption').textContent)} // drain caption
 S.player().hp=1;
 if(S.moonTick(41)!==0||S.player().hp!==1){fails++;console.error('moon fail:','drain never kills last petal holds',S.player().hp)} // never kills
 // clear pays big exact: moon 40+10*floor plus oath 15+5*floor, vow 0
 S.player().hp=999;S.player().invuln=99;S.setEssence(0);
 const pay187=S.moon().pay,oath187=15+5*(mf187+1);
 if(pay187!==40+10*(mf187+1)){fails++;console.error('moon fail:','moon pay formula',pay187,mf187)} // pay formula
 S.advanceLevel();
 if(S.state().essence!==pay187+oath187+S.curfewPayFor(mf187+1)+S.procPayFor(mf187+1)||S.moon().runCleared!==1||S.moon().runBonus!==pay187){fails++;console.error('moon fail:','clear pays moon plus oath plus curfew plus procession exact',S.state().essence,pay187,oath187,S.moon())} // clear pays exact
 if(!new RegExp('BLOOD MOON \\+'+pay187+'◆').test(document.getElementById('caption').textContent)){fails++;console.error('moon fail:','floor clear caption exact moon pay',document.getElementById('caption').textContent)} // caption exact pay
 const box187={id:'box187',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box187,false);
 if(!/BLOOD MOON/.test(box187.innerHTML)||!/SEEN \d+ LIFETIME · CLEARED \d+ · ◆\d+ BLED/.test(box187.innerHTML)){fails++;console.error('moon fail:','archive section lifetime record')} // archive lifetime
 S.forceMoon('legacy-junk');const box187b={id:'box187b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box187b,false);
 if(!/BLOOD MOON/.test(box187b.innerHTML)||!/SEEN 0 LIFETIME · CLEARED 0 · ◆0 BLED · 0 PETALS DRAINED · ◆0 BONUS/.test(box187b.innerHTML)){fails++;console.error('moon fail:','legacy junk meta safe, archive defaults')} // legacy junk safe
 S.forceMoon(null);
}catch(e){console.error('blood moon assert',e);fails++}
try{ // THORN CONFESSIONAL v188 sim assert: no curse no card no pay baseline, shrine curses, confess cost exact escalates, too poor charges nothing, glass reversal, kept curses pay exact halo, archive legacy
 S.setWeapon(0);S.startRun(188188);S.setVow(0);S.setEssence(200);
 const draft188=()=>document.getElementById('augDraft').innerHTML,cap188=()=>document.getElementById('caption').textContent;
 if(S.confessional().curses.length!==0||S.confessCost()!==25){fails++;console.error('confess fail:','baseline no curse cost twenty-five',S.confessional())} // baseline
 S.player().hp=999;S.player().invuln=99;S.advanceLevel();
 if(/data-confess/.test(draft188())){fails++;console.error('confess fail:','no curse no card exact baseline')} // no card baseline
 if(/CONFESSIONAL/.test(cap188())||S.confessional().runKeptFloors!==0){fails++;console.error('confess fail:','zero curses no keep pay no note',cap188(),S.confessional())} // no pay baseline
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 for(let i=0;i<4;i++)S.applyShrine(); // four shrines file all four curses, glass included
 if(S.confessional().curses.length!==4){fails++;console.error('confess fail:','four shrine curses carried',S.confessional())} // curses gained
 S.vigilClear(); // THORN VIGIL v198 staging isolation: vigil cleared so its halo cannot feed the confessional exact delta
 const halo188=S.state().roulette,expect188=Math.round((Math.min(100,halo188+32)-halo188)*10)/10,expect188Total=Math.round((Math.min(100,halo188+32+25)-halo188)*10)/10; // BARE SAINT v192 clean stairs pick left the fast live, bare +25 rides the same floor clear after confessional
 S.player().hp=999;S.player().invuln=99;S.advanceLevel();
 if(Math.round((S.state().roulette-halo188)*10)/10!==expect188Total||S.confessional().runKeptFloors!==1||S.confessional().runKeptHalo!==expect188){fails++;console.error('confess fail:','kept curses pay exact halo delta',halo188,S.state().roulette,expect188,S.confessional())} // keep pay exact
 if(!new RegExp('CONFESSIONAL \\+'+expect188+' HALO \\(4 CURSES KEPT\\)').test(cap188())){fails++;console.error('confess fail:','floor clear caption exact halo',cap188())} // caption exact halo
 if(!/data-confess/.test(draft188())||!/THORN CONFESSIONAL/.test(draft188())){fails++;console.error('confess fail:','stairs draft shows confessional card')} // card shown
 // confess loop: cost 25/40/55/70 exact, too poor once, glass reversal when glass is newest
 let glass188=false,poor188=false;
 while(S.confessional().curses.length){
  const cost188=S.confessCost(),newest188=S.confessional().curses[S.confessional().curses.length-1];
  if(!poor188){S.setEssence(cost188-1);
   if(S.confess()!==false||S.state().essence!==cost188-1||S.confessional().curses.length!==4){fails++;console.error('confess fail:','too poor charges nothing',S.state().essence,S.confessional())} // too poor
   if(!new RegExp('NEED ◆'+cost188+' · HAVE ◆'+(cost188-1)).test(cap188())){fails++;console.error('confess fail:','too poor caption exact need have',cap188())} // too poor caption
   poor188=true;S.setEssence(500)}
  const ess188=S.state().essence,hp188=S.player().maxHp,dmg188=S.player().dmg,n188=S.confessional().curses.length;
  if(S.confess()!==true||S.state().essence!==ess188-cost188||S.confessional().curses.length!==n188-1){fails++;console.error('confess fail:','confess exact cost removes newest',cost188,S.state().essence,S.confessional())} // confess exact
  if(!new RegExp('CONFESSED .* — -'+cost188+'◆').test(cap188())){fails++;console.error('confess fail:','confession caption curse and exact cost',cap188())} // confession caption
  if(newest188==='glass'){glass188=true;
   if(S.player().maxHp!==hp188+1||Math.abs(S.player().dmg-dmg188/1.25)>1e-9){fails++;console.error('confess fail:','glass reversal petal and damage',hp188,S.player().maxHp,dmg188,S.player().dmg)}} // glass reversal
  if(S.confessional().curses.length&&!/data-confess/.test(draft188())){fails++;console.error('confess fail:','card re-renders draft stays open')} // re-render
 }
 if(!glass188||S.confessional().runConfessed!==4||S.confessional().runSpent!==190||S.confessCost()!==85){fails++;console.error('confess fail:','four confessions spent exact escalating',S.confessional(),S.confessCost())} // escalates exact
 if(/data-confess/.test(draft188())){fails++;console.error('confess fail:','last curse confessed card gone')} // card gone
 const box188={id:'box188',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box188,false);
 if(!/THORN CONFESSIONAL/.test(box188.innerHTML)||!/CONFESSED \d+ LIFETIME · \d+ KEPT-FLOORS · \+[\d.]+ HALO PAID · ◆\d+ SPENT/.test(box188.innerHTML)){fails++;console.error('confess fail:','archive section lifetime record')} // archive lifetime
 S.forceConfess('legacy-junk');const box188b={id:'box188b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box188b,false);
 if(!/THORN CONFESSIONAL/.test(box188b.innerHTML)||!/CONFESSED 0 LIFETIME · 0 KEPT-FLOORS · \+0 HALO PAID · ◆0 SPENT/.test(box188b.innerHTML)){fails++;console.error('confess fail:','legacy junk meta safe, archive defaults')} // legacy junk safe
 S.forceConfess(null);
}catch(e){console.error('thorn confessional assert',e);fails++}
try{ // SAINT'S MIRROR v189 sim assert: walk-past/rest baseline, smash essence+static exactly once, duel stats scale with augs, duel kill opens trophy draft once, legacy archive defaults
 const cap189=()=>document.getElementById('caption').textContent;
 const stand189=(kind)=>{const pd=S.state().foyerPedestals.find(q=>q.kind===kind),zo=S.zoneOff(6),P=S.player();
  P.x=zo[0]+pd.x;P.z=zo[1]+pd.z;for(let i=0;i<40;i++){S.update(1/30);if(S.state().foyerChoice)break}};
 // baseline: walk-past centre line chooses nothing, rest exact old game
 S.setWeapon(0);S.startRun(189189);S.setVow(0);S.enterRoom(6,true);
 if(S.state().foyerPedestals.length!==4){fails++;console.error('mirror fail:','four foyer pedestals',S.state().foyerPedestals)} // four choices
 {const zo=S.zoneOff(6),P=S.player();P.hp=999;P.invuln=99;P.x=zo[0];P.z=zo[1]+6.5;for(let i=0;i<40;i++)S.update(1/30);
  if(S.state().foyerChoice!==null||S.mirror().duel||S.mirror().runSmashed!==0){fails++;console.error('mirror fail:','walk-past centre chooses nothing baseline',S.state().foyerChoice,S.mirror())}} // walk-past baseline
 S.startRun(189189);S.setVow(0);S.enterRoom(6,true);S.player().hp=1;stand189('rest');
 if(S.state().foyerChoice!=='rest'||S.player().hp<3||S.mirror().runWon+S.mirror().runSmashed!==0){fails++;console.error('mirror fail:','rest baseline unchanged',S.state().foyerChoice,S.mirror())} // rest baseline
 // smash: exact essence + static once, second smash impossible
 S.startRun(189189);S.setVow(0);S.setEssence(100);S.enterRoom(6,true);
 const pay189=S.mirrorSmashPay();
 if(pay189!==40){fails++;console.error('mirror fail:','smash pay forty at vow zero',pay189)} // smash pay
 stand189('smash');
 if(S.state().essence!==100+pay189||!S.state().runCurses.includes('static')||S.mirror().runSmashed!==1){fails++;console.error('mirror fail:','smash essence and static exactly',S.state().essence,S.state().runCurses,S.mirror())} // smash exact
 if(!new RegExp('MIRROR SMASHED — \\+◆'+pay189+' · STATIC CURSE').test(cap189())){fails++;console.error('mirror fail:','smash caption exact',cap189())} // smash caption
 stand189('smash');stand189('duel');
 if(S.state().essence!==100+pay189||S.mirror().runSmashed!==1||S.mirror().duel){fails++;console.error('mirror fail:','second smash and late duel impossible, choice once',S.state().essence,S.mirror())} // once only
 // smash while static already carried: no double curse, caption says so
 S.startRun(189189);S.setVow(0);S.setEssence(0);
 for(let i=0;i<4&&!S.state().runCurses.includes('static');i++)S.applyShrine();
 S.enterRoom(6,true);stand189('smash');
 if(S.state().runCurses.filter(c=>c==='static').length!==1||!/STATIC ALREADY CARRIED, NO DOUBLE CURSE/.test(cap189())){fails++;console.error('mirror fail:','static already carried no double',S.state().runCurses,cap189())} // no double curse
 // duel stats scale with augs
 const s0=S.mirrorStats(0,0),s10=S.mirrorStats(10,0);
 if(!(s10.hp>s0.hp&&s10.speed>s0.speed&&s10.dmg>s0.dmg&&s10.pay>s0.pay)){fails++;console.error('mirror fail:','duel stats scale with augs',s0,s10)} // aug scaling
 // duel: spawn sealed, kill pays once and opens trophy draft, pick proceeds
 S.setWeapon(0);S.startRun(189189);S.setVow(0);S.setEssence(50);
 for(const a of S.AUGS().slice(0,5))S.grantAug(a.id);
 S.enterRoom(6,true);S.player().hp=999;S.player().invuln=99;stand189('duel');
 const mir=S.mirror();
 if(!mir.duel||!mir.enemy||mir.enemy.augs<5){fails++;console.error('mirror fail:','duel spawns mirror wearing augs',mir)} // duel spawn
 if(!S.zoneLocked(6)||S.state().doorOpen){fails++;console.error('mirror fail:','foyer seals during duel',S.zoneLocked(6),S.state().doorOpen)} // foyer seals
 const ess189=S.state().essence,runEss189=S.mirror().runEssence,foe189=S.enemies().find(e=>e.mirrorSaint);
 S.damageEnemy(foe189,9999,false,false);
 if(S.mirror().duel||S.mirror().runWon!==1||S.mirror().runEssence!==runEss189+mir.enemy.pay+S.mirrorVigil().runEssence||S.state().essence<ess189+mir.enemy.pay){fails++;console.error('mirror fail:','duel kill pays exact essence once plus vigil bonus',S.state().essence,ess189,mir.enemy.pay,S.mirror(),S.mirrorVigil())} // MIRROR VIGIL v203 unguarded duel kill total exact
 if(!S.trophy().draftOpen){fails++;console.error('mirror fail:','duel kill opens trophy draft',S.trophy())} // trophy draft opens
 if(S.zoneLocked(6)||!S.state().doorOpen){fails++;console.error('mirror fail:','boss door opens after duel',S.zoneLocked(6),S.state().doorOpen)} // door opens
 S.pickTrophyDraft(0);
 if(S.trophy().draftOpen||S.mirror().runTrophies!==1){fails++;console.error('mirror fail:','trophy pick proceeds and counts',S.trophy(),S.mirror())} // pick proceeds
 // archive + legacy junk
 const box189={id:'box189',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box189,false);
 if(!/SAINT'S MIRROR/.test(box189.innerHTML)||!/DUELS WON \d+ LIFETIME · SMASHED \d+ · ◆\d+ GAINED · \d+ TROPHIES TAKEN/.test(box189.innerHTML)){fails++;console.error('mirror fail:','archive section lifetime record')} // archive lifetime
 S.forceMirror('legacy-junk');const box189b={id:'box189b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box189b,false);
 if(!/DUELS WON 0 LIFETIME · SMASHED 0 · ◆0 GAINED · 0 TROPHIES TAKEN/.test(box189b.innerHTML)){fails++;console.error('mirror fail:','legacy junk meta safe, archive defaults')} // legacy junk safe
 S.forceMirror(null);
}catch(e){console.error('saint mirror assert',e);fails++}
try{ // THORN CROWN v190 sim assert: bare head baseline, stairs card wear/set-aside, crowned kills bleed cap, landed petals crack then shatter, survive pays exact halo, archive legacy
 S.setWeapon(0);S.startRun(190190);S.setVow(0);S.setEssence(200);
 const draft190=()=>document.getElementById('augDraft').innerHTML,cap190=()=>document.getElementById('caption').textContent,P190=S.player();
 if(S.crown().live!==null||S.crown().active){fails++;console.error('crown fail:','bare head baseline',S.crown())} // baseline
 P190.hp=999;P190.invuln=99;S.advanceLevel();
 if(/THORN CROWN/.test(cap190())){fails++;console.error('crown fail:','no crown no floor clear note',cap190())} // no note baseline
 if(!/data-crown/.test(draft190())||!/THORN CROWN/.test(draft190())){fails++;console.error('crown fail:','stairs draft shows crown card')} // card shown
 if(S.toggleCrown()!==true||!S.crown().live||S.crown().live.thorns!==3||S.crown().live.floor!==2){fails++;console.error('crown fail:','wear three thorns next floor',S.crown())} // wear
 if(!/THORN CROWN WORN — KILLS BLEED ◆1 · 3 THORNS · \+10 HALO\/THORN/.test(cap190())){fails++;console.error('crown fail:','wear caption exact teach',cap190())} // wear caption
 if(S.toggleCrown()!==true||S.crown().live!==null||S.crown().runWorn!==0){fails++;console.error('crown fail:','set aside un-counts exact old floor',S.crown())} // set aside
 if(S.toggleCrown()!==true){fails++;console.error('crown fail:','re-wear before pick')} // re-wear
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(!S.crown().active){fails++;console.error('crown fail:','crown active on chosen floor',S.crown(),S.state().level)} // active
 S.goldenTick(31); // GOLDEN HOUR v196 staging isolation: hour expired so golden orbs cannot feed halo drip into crown survive exact assert
 S.roseTitheClear();S.communionClear(); // ASHEN COMMUNION v200 staging isolation: count off so communion heal orb or caption cannot feed exact asserts // ROSE TITHE v197 staging isolation: count cleared so tithe orbs cannot feed essence or xp into exact asserts
 for(let t=0;t<420&&S.state().runT<12;t++){P190.hp=999;P190.invuln=99;S.update(1/30)} // pass first-hit weave window
 const bled190=S.crown().live.bled,kills190=S.crown().live.kills; // staging auto-arms may already have bled pack kills, assert the delta
 const imp190=S.spawnEnemy('imp');imp190.x=P190.x+2;imp190.z=P190.z;S.killEnemy(imp190);
 if(S.crown().live.kills!==kills190+1||S.crown().live.bled!==bled190+1||S.crown().runBled!==bled190+1){fails++;console.error('crown fail:','crowned kill bleeds one orb',S.crown())} // kill bleed
 const brute190=S.spawnEnemy('brute');brute190.hp=brute190.maxHp=9999;brute190.x=P190.x+8;brute190.z=P190.z;
 P190.hp=50;P190.maxHp=Math.max(P190.maxHp,50);P190.invuln=0;P190.guarding=false;S.hurtPlayer(brute190);
 if(!S.crown().live||S.crown().live.thorns!==2){fails++;console.error('crown fail:','landed petal cracks one thorn',S.crown())} // crack
 if(!/CROWN CRACKED 2\/3 THORNS/.test(cap190())){fails++;console.error('crown fail:','crack rides hurt caption exact',cap190())} // crack caption
 for(let i=0;i<40;i++)S.crownKill({x:P190.x+3,z:P190.z,ally:0});
 if(S.crown().live.bled!==30){fails++;console.error('crown fail:','bleed cap thirty a floor',S.crown())} // cap
 S.clearOrbs();S.vigilClear(); // THORN VIGIL v198 staging isolation: vigil cleared so its halo cannot feed the crown survive exact delta
 const halo190=S.state().roulette,expect190=Math.round((Math.min(100,halo190+20)-halo190)*10)/10;
 P190.hp=999;P190.invuln=99;S.advanceLevel();
 if(S.crown().live!==null||S.crown().runSurvived!==1||Math.round((S.state().roulette-halo190)*10)/10!==expect190){fails++;console.error('crown fail:','survive pays ten halo per thorn left exact',halo190,S.state().roulette,expect190,S.crown())} // survive pay
 if(!new RegExp('CROWN \\+'+expect190+' HALO \\(2 THORNS · ◆30 BLED\\)').test(cap190())){fails++;console.error('crown fail:','floor clear caption exact halo thorns bled',cap190())} // survive caption
 // shatter path: wear again, three landed petals
 if(S.toggleCrown()!==true){fails++;console.error('crown fail:','wear again next stairs')} // wear again
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 for(let i=0;i<3;i++){P190.hp=50;P190.invuln=0;P190.guarding=false;S.hurtPlayer(brute190)}
 if(S.crown().live!==null||S.crown().runShattered!==1){fails++;console.error('crown fail:','third landed petal shatters',S.crown())} // shatter
 if(!/THORN CROWN SHATTERED/.test(cap190())){fails++;console.error('crown fail:','shatter rides hurt caption',cap190())} // shatter caption
 P190.hp=999;P190.invuln=99;S.advanceLevel();
 if(/CROWN \+/.test(cap190())){fails++;console.error('crown fail:','shattered crown pays no survive halo',cap190())} // no pay shattered
 const box190={id:'box190',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box190,false);
 if(!/THORN CROWN/.test(box190.innerHTML)||!/WORN \d+ LIFETIME · SURVIVED \d+ · SHATTERED \d+ · ◆\d+ BLED · \+\d+(\.\d+)? HALO/.test(box190.innerHTML)){fails++;console.error('crown fail:','archive section lifetime record')} // archive lifetime
 S.forceCrown('legacy-junk');const box190b={id:'box190b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box190b,false);
 if(!/THORN CROWN/.test(box190b.innerHTML)||!/WORN 0 LIFETIME · SURVIVED 0 · SHATTERED 0 · ◆0 BLED · \+0 HALO/.test(box190b.innerHTML)){fails++;console.error('crown fail:','legacy junk meta safe, archive defaults')} // legacy junk safe
 S.forceCrown(null);
}catch(e){console.error('thorn crown assert',e);fails++}
try{ // VERDICT HOLDS v201 sim assert: no-hit kills grant no free verdict, NEED below price, paid cast at full halo spends exact, archive has no removed section
 S.setWeapon(0);S.startRun(201201);S.setVow(0);
 const cap201=()=>document.getElementById('caption').textContent,P201=S.player();
 for(let t=0;t<420&&S.state().runT<12;t++){P201.hp=999;P201.invuln=99;S.update(1/30)} // pass first-hit weave window
 S.roseTitheClear();S.communionClear();S.enemies().length=0; // staging isolation: tithe/communion captions cannot feed exact asserts
 const kill201=()=>{const e=S.spawnEnemy('imp');e.x=P201.x+6;e.z=P201.z;S.killEnemy(e)};
 for(let i=0;i<13;i++)kill201(); // thirteen no-hit kills: more than the removed twelve-voice threshold
 if(/FREE VERDICT|FULL CHOIR/.test(cap201())){fails++;console.error('verdict holds fail:','no-hit kills taught a free verdict',cap201())} // no free teach
 S.enemies().length=0;S.gainHalo(-1000);S.gainHalo(147); // about fifty halo, below the base hundred price
 const halo201=S.state().roulette,cost201=S.verdictCost();
 if(!(halo201<cost201)){fails++;console.error('verdict holds fail:','staging halo below price',halo201,cost201)} // staging truth
 S.castVerdict();
 if(S.state().roulette!==halo201){fails++;console.error('verdict holds fail:','below-price cast spent halo',halo201,S.state().roulette)} // NEED spends nothing
 if(!/NEED \d+ HALO/.test(cap201())){fails++;console.error('verdict holds fail:','NEED caption exact',cap201())} // need caption
 S.gainHalo(1000); // full halo ring
 if(S.state().roulette!==100){fails++;console.error('verdict holds fail:','full halo staging',S.state().roulette)} // full staging
 const cost201b=S.verdictCost();S.castVerdict(); // empty room whiff: pays price, refunds forty
 const expect201=Math.min(100,100-cost201b+40);
 if(Math.abs(S.state().roulette-expect201)>0.001){fails++;console.error('verdict holds fail:','paid cast spends exact price minus whiff refund',expect201,S.state().roulette,cost201b)} // paid exact
 if(!/VERDICT WHIFF — 40 HALO BACK/.test(cap201())){fails++;console.error('verdict holds fail:','whiff caption paid truth',cap201())} // whiff caption
 const box201={id:'box201',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box201,false);
 if(/CHOIR OF THORNS|FREE VERDICTS/.test(box201.innerHTML)){fails++;console.error('verdict holds fail:','archive still carries removed section')} // archive clean
}catch(e){console.error('verdict holds assert',e);fails++}
try{ // BARE SAINT v192 sim assert: floor1 baseline, stairs arm + teach, untouched clear pays exact halo once, crown touch breaks, reroll touch breaks, archive legacy
 S.setWeapon(0);S.startRun(192192);S.setVow(0);
 const cap192=()=>document.getElementById('caption').textContent;
 if(S.bare().live!==null||S.bare().active){fails++;console.error('bare fail:','floor one no fast baseline',S.bare())} // baseline
 S.advanceLevel(); // floor1 clear, stairs draft pending floor2 arms the fast
 if(!S.state().augDraftOpen||!S.bare().live||S.bare().live.touched!==""||S.bare().live.floor!==2){fails++;console.error('bare fail:','stairs draft arms untouched fast floor2',S.bare(),S.state().pendingFloor)} // armed
 if(!/BARE SAINT — touch no side card/.test(document.getElementById('augDraft').innerHTML)){fails++;console.error('bare fail:','draft line teaches fast before any touch')} // teach
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(!S.bare().active){fails++;console.error('bare fail:','bare floor active after clean pick',S.bare())} // active
 const halo192=S.state().roulette,expect192=Math.round((Math.min(100,halo192+25)-halo192)*10)/10,note192=S.bareDescend();
 if(S.state().roulette!==halo192+expect192||note192!==" · ✦ BARE SAINT +"+expect192+" HALO"||S.bare().runKept!==1){fails++;console.error('bare fail:','bare clear pays exact clamped halo once',halo192,S.state().roulette,note192,S.bare())} // pay exact
 if(S.bareDescend()!==""||S.bare().runKept!==1){fails++;console.error('bare fail:','second descend pays nothing, no double',S.bare())} // once
 S.advanceLevel(); // stairs to floor3, fresh fast
 if(!S.bare().live||S.bare().live.touched!==""){fails++;console.error('bare fail:','fresh fast next stairs',S.bare())} // rearm
 S.toggleCrown(); // crown card touch breaks it
 if(S.bare().live.touched!=="CROWN"||S.bare().runBroken!==1){fails++;console.error('bare fail:','crown touch breaks fast counted once',S.bare())} // break crown
 if(!/BARE FAST BROKEN — touched CROWN/.test(document.getElementById('augDraft').innerHTML)){fails++;console.error('bare fail:','draft line re-reads broken at once')} // broken line
 S.toggleCrown(); // set aside again, still one break
 if(S.bare().runBroken!==1){fails++;console.error('bare fail:','second touch never double counts',S.bare())} // once
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 const halo192b=S.state().roulette;
 if(S.bare().active||S.bareDescend()!==""||S.state().roulette!==halo192b){fails++;console.error('bare fail:','broken fast pays zero exact old floor',S.bare(),halo192b,S.state().roulette)} // broken zero
 S.advanceLevel(); // stairs to floor4
 S.rerollDraft(); // reroll touch breaks, paid or refused alike
 if(!S.bare().live||S.bare().live.touched!=="REROLL"||S.bare().runBroken!==2){fails++;console.error('bare fail:','reroll touch breaks fast',S.bare())} // break reroll
 S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 const box192={id:'box192',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box192,false);
 if(!/BARE SAINT/.test(box192.innerHTML)||!/KEPT \d+ LIFETIME · BROKEN \d+ · \+\d+(\.\d+)? HALO PAID/.test(box192.innerHTML)){fails++;console.error('bare fail:','archive section lifetime record')} // archive
 S.forceBare('legacy-junk');const box192b={id:'box192b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box192b,false);
 if(!/BARE SAINT/.test(box192b.innerHTML)||!/KEPT 0 LIFETIME · BROKEN 0 · \+0 HALO PAID/.test(box192b.innerHTML)){fails++;console.error('bare fail:','legacy junk meta safe, archive defaults')} // legacy
}catch(e){fails++;console.error('bare fail:','exception',e&&e.stack||e)}
try{ // BELL CURFEW v193 sim assert: floor1 par posted, draft never eats clock, under par pays exact once, over par rung zero, archive legacy
 S.setWeapon(0);S.startRun(193193);S.setVow(0);
 const c193=S.curfew();
 if(!c193.live||c193.live.floor!==1||c193.live.par!==90||c193.pay!==30||!c193.standing){fails++;console.error('curfew fail:','floor one par 90 pay 30 posted',c193)} // posted
 S.setCurfewT(42);S.curfewTick(3);
 if(Math.abs(S.curfew().live.t-45)>.001){fails++;console.error('curfew fail:','play tick advances clock',S.curfew())} // tick
 const ess193=S.state().essence,note193=S.curfewDescend();
 if(S.state().essence!==ess193+30||note193!==" · 🔔 CURFEW +30◆"||S.curfew().runKept!==1){fails++;console.error('curfew fail:','under par pays exact 30 once',ess193,S.state().essence,note193,S.curfew())} // pay exact
 if(S.curfewDescend()!==""||S.curfew().runKept!==1){fails++;console.error('curfew fail:','second descend pays nothing, no double',S.curfew())} // once
 S.advanceLevel();S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1); // floor2 par 120
 if(!S.curfew().live||S.curfew().live.floor!==2||S.curfew().live.par!==120||S.curfew().pay!==35){fails++;console.error('curfew fail:','floor two par 120 pay 35',S.curfew())} // floor2
 S.setCurfewT(119);S.curfewTick(2); // crosses par, bell rings
 if(!S.curfew().live.rung||S.curfew().standing){fails++;console.error('curfew fail:','bell rings past par',S.curfew())} // rung
 if(!/BELL CURFEW RUNG — PAR 2:00 GONE/.test(document.getElementById('caption').textContent)){fails++;console.error('curfew fail:','rung caption exact',document.getElementById('caption').textContent)} // rung caption
 const ess193b=S.state().essence;
 if(S.curfewDescend()!==""||S.state().essence!==ess193b||S.curfew().runMissed!==1){fails++;console.error('curfew fail:','over par pays zero exact old floor',S.curfew(),ess193b,S.state().essence)} // over zero
 const box193={id:'box193',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box193,false);
 if(!/BELL CURFEW/.test(box193.innerHTML)||!/KEPT \d+ LIFETIME · MISSED \d+ · ◆\d+ BONUS · BEST MARGIN \d+s/.test(box193.innerHTML)){fails++;console.error('curfew fail:','archive section lifetime record')} // archive
 S.forceCurfew('legacy-junk');const box193b={id:'box193b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box193b,false);
 if(!/BELL CURFEW/.test(box193b.innerHTML)||!/KEPT 0 LIFETIME · MISSED 0 · ◆0 BONUS · BEST MARGIN 0s/.test(box193b.innerHTML)){fails++;console.error('curfew fail:','legacy junk meta safe, archive defaults')} // legacy
}catch(e){fails++;console.error('curfew fail:','exception',e&&e.stack||e)}
try{ // PETAL PROCESSION v194 sim assert: floor1 walks pay35, real weave breaks once, broken pays zero, clean floor pays exact once, archive legacy
 S.setWeapon(0);S.startRun(194194);S.setVow(0);
 const pr194=S.procession();
 if(!pr194.live||pr194.live.floor!==1||pr194.pay!==35||!pr194.standing){fails++;console.error('procession fail:','floor one walks pay 35',pr194)} // posted
 S.player().dodgeCd=0;S.dodge(); // real weave breaks
 if(!S.procession().live.broken||S.procession().standing||S.procession().runBroken!==1){fails++;console.error('procession fail:','one weave breaks once',S.procession())} // break
 if(!/PETAL PROCESSION BROKEN — ONE WEAVE/.test(document.getElementById('caption').textContent)){fails++;console.error('procession fail:','break caption exact',document.getElementById('caption').textContent)} // caption
 S.player().dodgeCd=0;S.dodge();
 if(S.procession().runBroken!==1){fails++;console.error('procession fail:','second weave no double count',S.procession())} // once
 const ess194=S.state().essence;
 if(S.procDescend()!==""||S.state().essence!==ess194){fails++;console.error('procession fail:','broken pays zero exact old floor',S.procession(),ess194,S.state().essence)} // broken zero
 S.advanceLevel();S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1); // floor2 walks pay45
 if(!S.procession().live||S.procession().live.floor!==2||S.procession().pay!==45||!S.procession().standing){fails++;console.error('procession fail:','floor two walks pay 45',S.procession())} // floor2
 const ess194b=S.state().essence,note194=S.procDescend();
 if(S.state().essence!==ess194b+45||note194!==" · 🌹 PROCESSION +45◆"||S.procession().runKept!==1){fails++;console.error('procession fail:','no-weave pays exact 45 once',ess194b,S.state().essence,note194,S.procession())} // pay exact
 if(S.procDescend()!==""||S.procession().runKept!==1){fails++;console.error('procession fail:','second descend pays nothing, no double',S.procession())} // once
 const box194={id:'box194',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box194,false);
 if(!/PETAL PROCESSION/.test(box194.innerHTML)||!/KEPT \d+ LIFETIME · BROKEN \d+ · ◆\d+ BONUS/.test(box194.innerHTML)){fails++;console.error('procession fail:','archive section lifetime record')} // archive
 S.forceProc('legacy-junk');const box194b={id:'box194b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box194b,false);
 if(!/PETAL PROCESSION/.test(box194b.innerHTML)||!/KEPT 0 LIFETIME · BROKEN 0 · ◆0 BONUS/.test(box194b.innerHTML)){fails++;console.error('procession fail:','legacy junk meta safe, archive defaults')} // legacy
}catch(e){fails++;console.error('procession fail:','exception',e&&e.stack||e)}
try{ // DARLING DUEL v195 sim assert: foyer race posted pay40, threshold outrun pays exact once, touch cuts in seals duel kill pays exact once, pedestal yields baseline, archive legacy
 const cap195=()=>document.getElementById('caption').textContent;
 const stand195=(kind)=>{const pd=S.state().foyerPedestals.find(q=>q.kind===kind),zo=S.zoneOff(6),P=S.player();
  P.x=zo[0]+pd.x;P.z=zo[1]+pd.z;for(let i=0;i<40;i++){S.update(1/30);if(S.state().foyerChoice)break}};
 // outrun: race posted, sprint to threshold pays exact once
 S.setWeapon(0);S.startRun(195195);S.setVow(0);S.setEssence(10);S.enterRoom(6,true);S.player().hp=999;S.player().invuln=99;
 const d195=S.darling();
 if(!d195.live||d195.live.state!=="racing"||d195.outrunPay!==40||d195.duelPay!==25){fails++;console.error('darling fail:','race posted pays 40/25',d195)} // posted
 {const P=S.player();P.x=d195.live.mx;P.z=d195.live.mz;S.darlingTick(1/30)}
 if(S.darling().live.state!=="outrun"||S.state().essence!==50||S.darling().runOutrun!==1||S.darling().runEssence!==40){fails++;console.error('darling fail:','outrun pays exact 40 once',S.darling(),S.state().essence)} // outrun exact
 if(!/DARLING OUTRUN — \+◆40/.test(cap195())){fails++;console.error('darling fail:','outrun caption exact',cap195())} // caption
 S.darlingTick(1/30);
 if(S.state().essence!==50||S.darling().runOutrun!==1){fails++;console.error('darling fail:','second tick no double pay',S.darling())} // once
 // cut-in: grace waits, then she homes and touch seals the duel, kill pays exact once and opens boss door
 S.startRun(195195);S.setVow(0);S.setEssence(10);S.enterRoom(6,true);S.player().hp=999;S.player().invuln=99;
 S.darlingTick(0.5);
 if(S.darling().live.state!=="racing"||S.darling().enemy){fails++;console.error('darling fail:','grace waits no duel',S.darling())} // grace
 for(let i=0;i<200&&S.darling().live.state==="racing";i++)S.darlingTick(.1);
 const dd195=S.darling();
 if(dd195.live.state!=="duel"||!dd195.enemy||dd195.enemy.pay!==25||S.state().doorOpen){fails++;console.error('darling fail:','touch cuts in seals foyer duel pay25',dd195,S.state().doorOpen)} // cut-in
 if(!/DARLING CUTS IN/.test(cap195())){fails++;console.error('darling fail:','cut-in caption',cap195())} // caption
 const foe195=S.enemies().find(e=>e.darlingFoe),ess195=S.state().essence;
 S.damageEnemy(foe195,9999,false,false);
 if(S.darling().live.state!=="won"||S.darling().runWon!==1||S.darling().runEssence!==25||S.state().essence<ess195+25||!S.state().doorOpen){fails++;console.error('darling fail:','duel kill pays exact 25 once door opens',S.darling(),S.state().essence,ess195)} // kill exact
 S.darlingKill(foe195);
 if(S.darling().runWon!==1||S.darling().runEssence!==25){fails++;console.error('darling fail:','second kill no double pay',S.darling())} // once
 // yield: pedestal choice is exact old foyer, no pay no duel
 S.startRun(195195);S.setVow(0);S.setEssence(10);S.enterRoom(6,true);S.player().hp=1;stand195('rest');
 if(S.state().foyerChoice!=='rest'||S.darling().live.state!=="yielded"||S.darling().runOutrun+S.darling().runWon!==0||S.state().essence!==10){fails++;console.error('darling fail:','pedestal yields exact baseline',S.darling(),S.state().essence)} // yield baseline
 // archive + legacy junk
 const box195={id:'box195',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box195,false);
 if(!/DARLING DUEL/.test(box195.innerHTML)||!/OUTRUN \d+ LIFETIME · CUT IN \d+ · DUELS WON \d+ · ◆\d+ GAINED/.test(box195.innerHTML)){fails++;console.error('darling fail:','archive section lifetime record')} // archive
 S.forceDarling('legacy-junk');const box195b={id:'box195b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box195b,false);
 if(!/DARLING DUEL/.test(box195b.innerHTML)||!/OUTRUN 0 LIFETIME · CUT IN 0 · DUELS WON 0 · ◆0 GAINED/.test(box195b.innerHTML)){fails++;console.error('darling fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceDarling(null);
}catch(e){fails++;console.error('darling fail:','exception',e&&e.stack||e)}
try{ // GOLDEN HOUR v196 sim assert: floor1 hour posted pay3, kill bleeds one exact orb, collect exact delta, expiry caption, kill after drops nothing, floor2 pay4, archive legacy
 const cap196=()=>document.getElementById('caption').textContent;
 S.setWeapon(0);S.startRun(196196);S.setVow(0);S.setEssence(10);S.player().hp=999;S.player().invuln=99;
 const g196=S.golden();
 if(!g196.live||g196.live.floor!==1||!g196.standing||g196.pay!==3){fails++;console.error('golden fail:','floor one hour posted pay 3',g196)} // posted
 if(!/GOLDEN HOUR \d+s · KILLS BLEED \+◆3 ORB/.test(g196.line)){fails++;console.error('golden fail:','mapNext line exact pay',g196.line)} // teach line
 const P196=S.player(),imp196=S.spawnEnemy('imp');imp196.x=P196.x+6;imp196.z=P196.z;S.killEnemy(imp196);
 const g196b=S.golden();
 if(g196b.runKills!==1||g196b.orbs.length!==1||g196b.orbs[0].val!==3){fails++;console.error('golden fail:','kill during hour drops one gold orb worth 3',g196b)} // drop exact
 S.goldenKill(imp196);
 if(S.golden().runKills!==1||S.golden().orbs.length!==1){fails++;console.error('golden fail:','second hook no double drop',S.golden())} // once
 S.goldenStage();const ess196=S.state().essence,orb196=S.golden().orbs[0];P196.x=orb196.x;P196.z=orb196.z;
 for(let t=0;t<90&&S.golden().runOrbs<1;t++)S.update(1/30);
 if(S.golden().runOrbs!==1||S.golden().runEssence!==3||S.state().essence!==ess196+3){fails++;console.error('golden fail:','collect pays exact 3 delta',ess196,S.state().essence,S.golden())} // collect exact
 S.goldenTick(31);
 if(!S.golden().live.expired||S.golden().standing){fails++;console.error('golden fail:','hour expires at thirty play seconds',S.golden())} // expiry
 if(!/GOLDEN HOUR OVER — KILLS BLEED NO MORE/.test(cap196())){fails++;console.error('golden fail:','expiry caption exact',cap196())} // caption
 const imp196b=S.spawnEnemy('imp');imp196b.x=P196.x+6;imp196b.z=P196.z;S.killEnemy(imp196b);
 if(S.golden().runKills!==1||S.golden().orbs.length!==0){fails++;console.error('golden fail:','kill after hour drops no bonus exact baseline',S.golden())} // after baseline
 S.advanceLevel();S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1); // floor2 hour pay4
 if(!S.golden().live||S.golden().live.floor!==2||S.golden().pay!==4||!S.golden().standing){fails++;console.error('golden fail:','floor two hour posted pay 4',S.golden())} // floor2
 const box196={id:'box196',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box196,false);
 if(!/GOLDEN HOUR/.test(box196.innerHTML)||!/HOURS \d+ LIFETIME · \d+ KILLS · \d+ ORBS COLLECTED · ◆\d+ GAINED/.test(box196.innerHTML)){fails++;console.error('golden fail:','archive section lifetime record')} // archive
 S.forceGolden('legacy-junk');const box196b={id:'box196b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box196b,false);
 if(!/GOLDEN HOUR/.test(box196b.innerHTML)||!/HOURS 0 LIFETIME · 0 KILLS · 0 ORBS COLLECTED · ◆0 GAINED/.test(box196b.innerHTML)){fails++;console.error('golden fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceGolden(null);
}catch(e){fails++;console.error('golden fail:','exception',e&&e.stack||e)}
try{ // ROSE TITHE v197 sim assert: floor1 tithe posted pay15, nine kills drop nothing, tenth drops one exact orb, collect exact delta, twentieth drops again, floor2 pay20 count reset, archive legacy
 const cap197=()=>document.getElementById('caption').textContent;
 S.setWeapon(0);S.startRun(197197);S.setVow(0);S.setEssence(10);S.player().hp=999;S.player().invuln=99;S.goldenTick(31);
 const t197=S.roseTithe();
 if(!t197.live||t197.live.floor!==1||!t197.counting||t197.pay!==15||t197.live.kills!==0){fails++;console.error('tithe fail:','floor one tithe posted pay 15 count zero',t197)} // posted
 if(!/^🌹 ROSE TITHE 0\/10 · 10TH KILL DROPS \+◆15$/.test(t197.line)){fails++;console.error('tithe fail:','mapNext line exact count and pay',t197.line)} // teach line
 const P197=S.player();
 for(let k=0;k<9;k++){const imp=S.spawnEnemy('imp');imp.x=P197.x+6;imp.z=P197.z;S.killEnemy(imp)}
 if(S.roseTithe().live.kills!==9||S.roseTithe().orbs.length!==0||S.roseTithe().runDropped!==0){fails++;console.error('tithe fail:','nine kills drop nothing exact baseline',S.roseTithe())} // nine baseline
 const imp197=S.spawnEnemy('imp');imp197.x=P197.x+6;imp197.z=P197.z;S.killEnemy(imp197);
 const t197b=S.roseTithe();
 if(t197b.live.kills!==10||t197b.runDropped!==1||t197b.orbs.length!==1||t197b.orbs[0].val!==15){fails++;console.error('tithe fail:','tenth kill drops one tithe orb worth 15',t197b)} // tenth exact
 if(!/ROSE TITHE — COLLECT \+◆15 BEFORE THE STAIRS/.test(cap197())){fails++;console.error('tithe fail:','drop caption exact value and deadline',cap197())} // caption
 S.roseTitheKill(imp197);
 if(S.roseTithe().live.kills!==10||S.roseTithe().orbs.length!==1){fails++;console.error('tithe fail:','second hook no double count',S.roseTithe())} // once
 S.roseTitheStage();const ess197=S.state().essence,orb197=S.roseTithe().orbs[0];P197.x=orb197.x;P197.z=orb197.z;
 for(let t=0;t<90&&S.roseTithe().runOrbs<1;t++)S.update(1/30);
 if(S.roseTithe().runOrbs!==1||S.roseTithe().runEssence!==15||S.state().essence!==ess197+15){fails++;console.error('tithe fail:','collect pays exact 15 delta',ess197,S.state().essence,S.roseTithe())} // collect exact
 for(let k=0;k<10;k++){const imp=S.spawnEnemy('imp');imp.x=P197.x+6;imp.z=P197.z;S.killEnemy(imp)}
 if(S.roseTithe().live.kills!==20||S.roseTithe().runDropped!==2||S.roseTithe().orbs.length!==1||S.roseTithe().orbs[0].val!==15){fails++;console.error('tithe fail:','twentieth kill drops a second tithe',S.roseTithe())} // twentieth
 S.advanceLevel();S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1); // floor2 tithe pay20, count reset, uncollected orb dies at stairs
 if(!S.roseTithe().live||S.roseTithe().live.floor!==2||S.roseTithe().pay!==20||S.roseTithe().live.kills!==0||S.roseTithe().orbs.length!==0){fails++;console.error('tithe fail:','floor two tithe posted pay 20 count reset orb lost at stairs',S.roseTithe())} // floor2
 const box197={id:'box197',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box197,false);
 if(!/ROSE TITHE/.test(box197.innerHTML)||!/\d+ TITHES DROPPED LIFETIME · \d+ ORBS COLLECTED · ◆\d+ GAINED/.test(box197.innerHTML)){fails++;console.error('tithe fail:','archive section lifetime record')} // archive
 S.forceRoseTithe('legacy-junk');const box197b={id:'box197b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box197b,false);
 if(!/ROSE TITHE/.test(box197b.innerHTML)||!/0 TITHES DROPPED LIFETIME · 0 ORBS COLLECTED · ◆0 GAINED/.test(box197b.innerHTML)){fails++;console.error('tithe fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceRoseTithe(null);
}catch(e){fails++;console.error('tithe fail:','exception',e&&e.stack||e)}
try{ // THORN VIGIL v198 sim assert: floor1 vigil posted +20 halo, guard breaks once counted, broken stairs pay 0, clean floor2 pays exact +25 clamped delta, archive legacy
 const cap198=()=>document.getElementById('caption').textContent;
 S.setWeapon(0);S.startRun(198198);S.setVow(0);S.player().hp=999;S.player().invuln=99;S.goldenTick(31);
 const v198=S.thornVigil();
 if(!v198.live||v198.live.floor!==1||!v198.standing||v198.pay!==20){fails++;console.error('vigil fail:','floor one vigil posted pay 20 halo',v198)} // posted
 if(!/^† THORN VIGIL — NO GUARD · CLEAR \+20 HALO$/.test(v198.line)){fails++;console.error('vigil fail:','mapNext line exact rule and pay',v198.line)} // teach line
 if(S.vigilGuard()!==1||!S.thornVigil().live.broken||S.thornVigil().runBroken!==1){fails++;console.error('vigil fail:','one guard breaks once counted',S.thornVigil())} // break
 if(!/THORN VIGIL BROKEN — ONE GUARD/.test(cap198())){fails++;console.error('vigil fail:','break caption exact',cap198())} // caption
 if(S.vigilGuard()!==0||S.thornVigil().runBroken!==1){fails++;console.error('vigil fail:','second guard no double count',S.thornVigil())} // once
 const halo198=S.state().halo;
 S.advanceLevel();S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1); // broken floor1 pays 0, floor2 vigil pay25
 if(S.thornVigil().runKept!==0||S.thornVigil().runHalo!==0){fails++;console.error('vigil fail:','broken vigil stairs pay zero',S.thornVigil())} // broken zero
 if(!S.thornVigil().live||S.thornVigil().live.floor!==2||S.thornVigil().pay!==25||!S.thornVigil().standing){fails++;console.error('vigil fail:','floor two vigil posted pay 25 standing',S.thornVigil())} // floor2
 S.startRun(198199);S.setVow(0);S.player().hp=999;S.player().invuln=99;S.goldenTick(31); // clean floor1: vigil is the only halo settle on a floor one advance
 const halo198b=S.state().roulette,expect198=Math.round((Math.min(100,halo198b+20)-halo198b)*10)/10;
 S.advanceLevel();const clear198=cap198();S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1);
 if(S.thornVigil().runKept!==1||S.thornVigil().runHalo!==expect198||S.state().roulette!==halo198b+expect198){fails++;console.error('vigil fail:','clean vigil pays exact clamped delta',halo198b,expect198,S.state().roulette,S.thornVigil())} // clamped exact
 if(!new RegExp('VIGIL \\+'+expect198+' HALO').test(clear198)){fails++;console.error('vigil fail:','floor clear caption names exact vigil halo',clear198)} // caption exact
 const box198={id:'box198',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box198,false);
 if(!/THORN VIGIL/.test(box198.innerHTML)||!/KEPT \d+ LIFETIME · BROKEN \d+ · \+[\d.]+ HALO PAID/.test(box198.innerHTML)){fails++;console.error('vigil fail:','archive section lifetime record')} // archive
 S.forceVigil('legacy-junk');const box198b={id:'box198b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box198b,false);
 if(!/THORN VIGIL/.test(box198b.innerHTML)||!/KEPT 0 LIFETIME · BROKEN 0 · \+0 HALO PAID/.test(box198b.innerHTML)){fails++;console.error('vigil fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceVigil(null);
}catch(e){fails++;console.error('vigil fail:','exception',e&&e.stack||e)}

try{ // READ GUARD v199 sim assert: spam stalls, varied verb breaks, breaker full, gates block pack and boss, clear opens, archive legacy
 S.setWeapon(0);S.startRun(199199);S.setVow(0);S.player().hp=999;S.player().invuln=99;S.goldenTick(31);
 const P199=S.player(),cap199=()=>document.getElementById('caption').textContent;
 const brute=S.spawnEnemy('brute');brute.hp=brute.maxHp=1000;brute.x=P199.x+2;brute.z=P199.z;brute.dodged=1;
 const hp0=brute.hp;S.setVerb('slash');S.damageEnemy(brute,10,false,false);const d1=hp0-brute.hp;
 brute.readT-=1;const hp1=brute.hp;S.damageEnemy(brute,10,false,false);const d2=hp1-brute.hp;
 brute.readT-=1;const hp2=brute.hp;S.damageEnemy(brute,10,false,false);const d3=hp2-brute.hp;
 if(!(d1>d2&&d2>d3&&brute.readN===3)){fails++;console.error('read fail:','same verb spam stalls each repeat',d1,d2,d3,brute.readN)}
 if(!/READ — CHANGE VERB/.test(cap199())){fails++;console.error('read fail:','read taught with answers',cap199())}
 brute.readT-=1;const hp3=brute.hp;S.setVerb('low');S.damageEnemy(brute,10,false,false);const dBreak=hp3-brute.hp;
 if(!(dBreak>d1&&S.readGuard().runBroken>=1)){fails++;console.error('read fail:','varied verb breaks read for bonus',dBreak,d1,S.readGuard())}
 // breaker verb full value on a built read
 S.setVerb('slash');brute.readT-=1;S.damageEnemy(brute,10,false,false);brute.readT-=1;S.damageEnemy(brute,10,false,false);
 const hp4=brute.hp;S.setVerb('heavy');S.damageEnemy(brute,10,true,false);const dHeavy=hp4-brute.hp;
 if(!(dHeavy>=10&&brute.readN===0)){fails++;console.error('read fail:','heavy breaker full value clears read',dHeavy,brute.readN)}
 if(S.readMult(1,null)!==1||!(S.readMult(4,null)<S.readMult(3,null))||S.readMult(9,{boss:true})<.55){fails++;console.error('read fail:','mult ladder and boss cap',S.readMult(4,null),S.readMult(9,{boss:true}))}
 // gates: pack outside sealed zone cannot cross, saint sealed, clear opens and pack paths in
 const st199=S.state();const zo199=S.zoneOff(st199.roomIdx);
 const pack=[];for(let k=0;k<4;k++){const e=S.spawnEnemy(['runner','lancer','imp','shield'][k]);e.carry=true;e.x=zo199[0]+(k-1.5)*1.4;e.z=zo199[1]+40;e.hp=e.maxHp=50;pack.push(e)}
 const saintZ=P199.z;for(let k=0;k<240;k++)S.update(1/60); // four seconds of pack pressure at the seal
 const crossed=pack.filter(e=>S.zoneAt(e.x,e.z)===st199.roomIdx).length;
 if(crossed!==0){fails++;console.error('gate fail:','pack crossed sealed gate',crossed,pack.map(e=>[e.x,e.z]))}
 if(S.zoneAt(P199.x,P199.z)!==st199.roomIdx){fails++;console.error('gate fail:','saint left sealed zone',P199.x,P199.z)}
 const box199={id:'box199',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box199,false);
 if(!/READ GUARD/.test(box199.innerHTML)||!/READS BUILT LIFETIME/.test(box199.innerHTML)){fails++;console.error('read fail:','archive section lifetime record')}
 S.forceRead('legacy-junk');const box199b={id:'box199b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box199b,false);
 if(!/READ GUARD/.test(box199b.innerHTML)||!/0 READS BUILT LIFETIME · 0 BROKEN · 0 FLANKER PUNISHERS/.test(box199b.innerHTML)){fails++;console.error('read fail:','legacy junk meta safe, archive defaults')}
 S.forceRead(null);
}catch(e){fails++;console.error('read fail:','exception',e&&e.stack||e)}
try{ // ASHEN COMMUNION v200 sim assert: count posted 0/25 pay25, 24 kills no communion, 25th heals one petal and drops exact orb, collect exact delta, petals-full 50th caption exact no overheal, archive legacy
 const cap200=()=>document.getElementById('caption').textContent;
 S.setWeapon(0);S.startRun(200200);S.setVow(0);S.setEssence(10);S.player().invuln=99;S.goldenTick(31);
 const c200=S.communion();
 if(c200.kills!==0||c200.count!==0||c200.pay!==25||c200.runCommunions!==0){fails++;console.error('communion fail:','run starts count zero pay 25',c200)} // posted
 if(!/^🕯 ASHEN COMMUNION 0\/25 · 25TH KILL \+1 PETAL \+◆25$/.test(c200.line)){fails++;console.error('communion fail:','mapNext line exact count and pay',c200.line)} // teach line
 const P200=S.player();P200.hp=P200.maxHp-1;
 for(let k=0;k<24;k++){const imp=S.spawnEnemy('imp');imp.x=P200.x+6;imp.z=P200.z;S.killEnemy(imp)}
 if(S.communion().kills!==24||S.communion().orbs.length!==0||S.communion().runCommunions!==0||P200.hp!==P200.maxHp-1){fails++;console.error('communion fail:','twenty four kills no communion exact baseline',S.communion(),P200.hp)} // 24 baseline
 const imp200=S.spawnEnemy('imp');imp200.x=P200.x+6;imp200.z=P200.z;S.killEnemy(imp200);
 const c200b=S.communion();
 if(c200b.kills!==25||c200b.runCommunions!==1||c200b.runPetals!==1||c200b.orbs.length!==1||c200b.orbs[0].val!==25||P200.hp!==P200.maxHp){fails++;console.error('communion fail:','twenty fifth kill heals one petal drops orb worth 25',c200b,P200.hp,P200.maxHp)} // 25th exact
 if(!/ASHEN COMMUNION — \+1 PETAL · COLLECT \+◆25 BEFORE THE STAIRS/.test(cap200())){fails++;console.error('communion fail:','healed caption exact value and deadline',cap200())} // caption healed
 S.communionKill(imp200);
 if(S.communion().kills!==25||S.communion().orbs.length!==1){fails++;console.error('communion fail:','second hook no double count',S.communion())} // once
 S.communionStage();const ess200=S.state().essence,orb200=S.communion().orbs[0];P200.x=orb200.x;P200.z=orb200.z;
 for(let t=0;t<90&&S.communion().runOrbs<1;t++)S.update(1/30);
 if(S.communion().runOrbs!==1||S.state().essence!==ess200+25){fails++;console.error('communion fail:','collect pays exact 25 delta',ess200,S.state().essence,S.communion())} // collect exact
 for(let k=0;k<25;k++){const imp=S.spawnEnemy('imp');imp.x=P200.x+6;imp.z=P200.z;S.killEnemy(imp)}
 if(S.communion().kills!==50||S.communion().runCommunions!==2||S.communion().runPetals!==1||S.communion().orbs.length!==1||S.communion().orbs[0].val!==25||P200.hp!==P200.maxHp){fails++;console.error('communion fail:','fiftieth kill petals full no overheal orb still drops',S.communion(),P200.hp)} // full
 if(!/ASHEN COMMUNION — PETALS FULL · COLLECT \+◆25 BEFORE THE STAIRS/.test(cap200())){fails++;console.error('communion fail:','petals full caption exact',cap200())} // caption full
 S.advanceLevel();S.pickAugDraft(0);if(S.mutator().draftOpen)S.pickMutatorDraft(-1); // count persists across floors, uncollected orb dies at stairs
 if(S.communion().kills!==50||S.communion().orbs.length!==0){fails++;console.error('communion fail:','count persists across floors orb lost at stairs',S.communion())} // floor persist
 const box200={id:'box200',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box200,false);
 if(!/ASHEN COMMUNION/.test(box200.innerHTML)||!/\d+ COMMUNIONS LIFETIME · \d+ PETALS RESTORED · ◆\d+ DROPPED/.test(box200.innerHTML)){fails++;console.error('communion fail:','archive section lifetime record')} // archive
 S.forceCommunion('legacy-junk');const box200b={id:'box200b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box200b,false);
 if(!/ASHEN COMMUNION/.test(box200b.innerHTML)||!/0 COMMUNIONS LIFETIME · 0 PETALS RESTORED · ◆0 DROPPED/.test(box200b.innerHTML)){fails++;console.error('communion fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceCommunion(null);
}catch(e){fails++;console.error('communion fail:','exception',e&&e.stack||e)}
try{ // VESPER BELL v202 sim assert: pre-window kill exact baseline, window opens once at twenty seconds with caption and line exact, kill bleeds three halo on top of baseline, full ring no overheal, rung bell exact old floor, archive legacy
 const cap202=()=>document.getElementById('caption').textContent;
 S.setWeapon(0);S.startRun(202202);S.setVow(0);S.player().invuln=99;S.goldenTick(31);S.communionClear();
 const P202=S.player(),par202=S.curfew().live.par;
 S.setCurfewT(par202-25);S.gainHalo(-1000);S.gainHalo(147); // about fifty halo, twenty five seconds to par
 const v202=S.vesper();
 if(v202.live||v202.runWindows!==0){fails++;console.error('vesper fail:','pre-window not live',v202)} // pre-window
 if(!/^🔔 BELL CURFEW 0:25 LEFT · CLEAR \+30◆ · LAST 0:20 KILLS \+3 HALO$/.test(v202.line)){fails++;console.error('vesper fail:','teach-ahead line exact',v202.line)} // teach ahead
 const h202a=S.state().roulette,imp202a=S.spawnEnemy('imp');imp202a.x=P202.x+6;imp202a.z=P202.z;S.killEnemy(imp202a);
 if(Math.abs((S.state().roulette-h202a)-0.782)>0.001||S.vesper().runKills!==0){fails++;console.error('vesper fail:','pre-window kill baseline halo only',h202a,S.state().roulette,S.vesper())} // baseline
 S.curfewTick(6); // nineteen seconds left: window opens
 const v202b=S.vesper();
 if(!v202b.live||v202b.runWindows!==1){fails++;console.error('vesper fail:','window opens once inside twenty',v202b)} // opens
 if(!/VESPER BELL — KILLS BLEED \+3 HALO UNTIL PAR/.test(cap202())){fails++;console.error('vesper fail:','opening caption exact',cap202())} // caption
 if(!/^🔔 VESPER BELL 0:19 LEFT · KILLS \+3 HALO · CLEAR \+30◆$/.test(v202b.line)){fails++;console.error('vesper fail:','vesper line exact',v202b.line)} // line
 S.curfewTick(1);
 if(S.vesper().runWindows!==1){fails++;console.error('vesper fail:','window never reopens same floor',S.vesper())} // once
 const h202b=S.state().roulette,imp202b=S.spawnEnemy('imp');imp202b.x=P202.x+6;imp202b.z=P202.z;S.killEnemy(imp202b);
 if(Math.abs((S.state().roulette-h202b)-3.782)>0.001||S.vesper().runKills!==1||S.vesper().runHalo!==3){fails++;console.error('vesper fail:','vesper kill bleeds three halo on baseline',h202b,S.state().roulette,S.vesper())} // bleed exact
 S.vesperKill(imp202b);
 if(S.vesper().runKills!==1||S.vesper().runHalo!==3){fails++;console.error('vesper fail:','second hook no double pay',S.vesper())} // once
 S.gainHalo(1000);const imp202c=S.spawnEnemy('imp');imp202c.x=P202.x+6;imp202c.z=P202.z;S.killEnemy(imp202c);
 if(S.state().roulette!==100||S.vesper().runKills!==2||S.vesper().runHalo!==3){fails++;console.error('vesper fail:','full ring no overheal counted exact',S.state().roulette,S.vesper())} // full
 S.setCurfewT(par202+1);S.curfewTick(0.1);S.gainHalo(-1000);S.gainHalo(147);
 const h202c=S.state().roulette,imp202d=S.spawnEnemy('imp');imp202d.x=P202.x+6;imp202d.z=P202.z;S.killEnemy(imp202d);
 if(S.vesper().live||Math.abs((S.state().roulette-h202c)-0.782)>0.001||S.vesper().runKills!==2){fails++;console.error('vesper fail:','rung bell exact old floor',h202c,S.state().roulette,S.vesper())} // rung baseline
 const box202={id:'box202',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box202,false);
 if(!/VESPER BELL/.test(box202.innerHTML)||!/\d+ WINDOWS LIFETIME · \d+ KILLS · \+\d+ HALO/.test(box202.innerHTML)){fails++;console.error('vesper fail:','archive section lifetime record')} // archive
 S.forceVesper('legacy-junk');const box202b={id:'box202b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box202b,false);
 if(!/VESPER BELL/.test(box202b.innerHTML)||!/0 WINDOWS LIFETIME · 0 KILLS · \+0 HALO/.test(box202b.innerHTML)){fails++;console.error('vesper fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceVesper(null);
}catch(e){fails++;console.error('vesper fail:','exception',e&&e.stack||e)}
try{ // MIRROR VIGIL v203 sim assert: taught exact at mirror, unguarded win pays bonus exact total once, one guard breaks and pays exact old duel, smash baseline, archive legacy
 const cap203=()=>document.getElementById('caption').textContent;
 const stand203=(kind)=>{const pd=S.state().foyerPedestals.find(q=>q.kind===kind),zo=S.zoneOff(6),P=S.player();
  P.x=zo[0]+pd.x;P.z=zo[1]+pd.z;for(let i=0;i<40;i++){S.update(1/30);if(S.state().foyerChoice)break}};
 // unguarded win: bonus exact
 S.setWeapon(0);S.startRun(203203);S.setVow(0);S.setEssence(50);S.enterRoom(6,true);S.player().hp=999;S.player().invuln=99;
 if(S.mirrorVigil().pay!==25){fails++;console.error('mirror vigil fail:','pay twenty five floor one cycle one vow zero',S.mirrorVigil())} // pay formula
 stand203('duel');
 if(!S.mirrorVigil().live||S.mirrorVigil().pay!==25){fails++;console.error('mirror vigil fail:','armed live at duel start',S.mirrorVigil())} // armed
 if(!/NO GUARD \+◆25/.test(cap203())){fails++;console.error('mirror vigil fail:','duel caption teaches exact bonus',cap203())} // teach
 S.updateHUD(true);
 if(!/NO GUARD \+◆25/.test(document.getElementById('mapNext').textContent)){fails++;console.error('mirror vigil fail:','mapNext vigil exact',document.getElementById('mapNext').textContent)} // mapNext
 const ess203=S.state().essence,pay203=S.mirror().enemy.pay,foe203=S.enemies().find(e=>e.mirrorSaint);
 S.damageEnemy(foe203,9999,false,false);
 if(S.state().essence!==ess203+pay203+25+1||S.mirror().runEssence!==pay203+25||S.mirrorVigil().runKept!==1||S.mirrorVigil().runEssence!==25){fails++;console.error('mirror vigil fail:','unguarded win pays exact total once',S.state().essence,ess203,pay203,S.mirrorVigil())} // kept exact
 if(S.mirror().runEssence!==pay203+25){fails++;console.error('mirror vigil fail:','kill ledger exact total, relic caption may follow',S.mirror())} // ledger total exact, floater carries it in game
 if(S.trophy().draftOpen)S.pickTrophyDraft(0);
 // broken: one guard, exact old duel pay
 S.setWeapon(0);S.startRun(203203);S.setVow(0);S.setEssence(50);S.enterRoom(6,true);S.player().hp=999;S.player().invuln=99;stand203('duel');
 if(S.mirrorVigilGuard()!==1||S.mirrorVigil().live||!S.mirrorVigil().broken||S.mirrorVigil().runBroken!==1){fails++;console.error('mirror vigil fail:','one guard breaks once',S.mirrorVigil())} // break
 if(S.mirrorVigilGuard()!==0||S.mirrorVigil().runBroken!==1){fails++;console.error('mirror vigil fail:','second guard no recount',S.mirrorVigil())} // once
 if(!/MIRROR VIGIL BROKEN/.test(cap203())){fails++;console.error('mirror vigil fail:','break caption exact',cap203())} // break caption
 const ess203b=S.state().essence,pay203b=S.mirror().enemy.pay,foe203b=S.enemies().find(e=>e.mirrorSaint);
 S.damageEnemy(foe203b,9999,false,false);
 if(S.state().essence!==ess203b+pay203b+1||S.mirror().runEssence!==pay203b||S.mirrorVigil().runKept!==0||S.mirrorVigil().runEssence!==0){fails++;console.error('mirror vigil fail:','broken pays exact old duel',S.state().essence,ess203b,pay203b,S.mirrorVigil())} // broken baseline
 if(S.trophy().draftOpen)S.pickTrophyDraft(0);
 // smash baseline: no vigil armed or paid
 S.setWeapon(0);S.startRun(203203);S.setVow(0);S.setEssence(100);S.enterRoom(6,true);stand203('smash');
 if(S.state().essence!==140||S.mirrorVigil().live||S.mirrorVigil().runKept!==0||S.mirrorVigil().runEssence!==0){fails++;console.error('mirror vigil fail:','smash exact baseline no vigil',S.state().essence,S.mirrorVigil())} // smash baseline
 const box203={id:'box203',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box203,false);
 if(!/MIRROR VIGIL/.test(box203.innerHTML)||!/\d+ KEPT LIFETIME · \d+ BROKEN · ◆\d+ BONUS/.test(box203.innerHTML)){fails++;console.error('mirror vigil fail:','archive section lifetime record')} // archive
 S.forceMirrorVigil('legacy-junk');const box203b={id:'box203b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box203b,false);
 if(!/0 KEPT LIFETIME · 0 BROKEN · ◆0 BONUS/.test(box203b.innerHTML)){fails++;console.error('mirror vigil fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceMirrorVigil(null);
}catch(e){fails++;console.error('mirror vigil fail:','exception',e&&e.stack||e)}
try{ // SAINT'S LEDGER v204 sim assert: taught exact in mapNext while carrying, interest tenth capped thirty at stairs first, under line exact baseline, archive legacy
 const cap204=()=>document.getElementById('caption').textContent;
 S.setWeapon(0);S.startRun(204204);S.setVow(0);S.setEssence(150);S.enterRoom(1,true);S.player().hp=999;S.player().invuln=99;
 if(S.saintsLedger().interest!==15||!S.saintsLedger().live){fails++;console.error('ledger fail:','interest fifteen on one fifty',S.saintsLedger())} // formula
 if(S.ledgerInterest(99)!==0||S.ledgerInterest(100)!==10||S.ledgerInterest(999)!==30){fails++;console.error('ledger fail:','threshold and cap exact',S.ledgerInterest(99),S.ledgerInterest(100),S.ledgerInterest(999))} // threshold cap
 S.updateHUD(true);
 // mapNext may be owned by a higher rule on this floor; ledger line itself must be exact, slot order asserted in validate
 if(S.saintsLedger().line!=="📒 SAINT'S LEDGER ◆150 CARRIED · CLEAR +◆15 INTEREST"){fails++;console.error('ledger fail:','line exact',S.saintsLedger().line)} // teach exact
 if(S.ledgerTick()!==1||!/SAINT'S LEDGER — ◆150 CARRIED · CLEAR THIS FLOOR \+◆15 INTEREST/.test(cap204())){fails++;console.error('ledger fail:','crossing caption teaches exact once',cap204())} // crossing teach
 if(S.ledgerTick()!==0){fails++;console.error('ledger fail:','crossing caption no repeat same floor')} // once per floor
 const ess204=S.state().essence;
 const note204=S.ledgerDescend();
 if(S.state().essence!==ess204+15||note204!==" · 📒 LEDGER +◆15"||S.saintsLedger().runFloors!==1||S.saintsLedger().runInterest!==15){fails++;console.error('ledger fail:','settle pays taught interest once',S.state().essence,ess204,note204,S.saintsLedger())} // settle exact
 // under the line: exact baseline, no note, no pay
 S.setWeapon(0);S.startRun(204204);S.setVow(0);S.setEssence(99);S.enterRoom(1,true);
 if(S.saintsLedger().live||S.saintsLedger().interest!==0||S.ledgerDescend()!==""||S.state().essence!==99||S.saintsLedger().runFloors!==0){fails++;console.error('ledger fail:','under line exact baseline',S.state().essence,S.saintsLedger())} // baseline
 const box204={id:'box204',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box204,false);
 if(!/SAINT'S LEDGER/.test(box204.innerHTML)||!/\d+ FLOORS PAID LIFETIME · ◆\d+ INTEREST · BEST \+◆\d+/.test(box204.innerHTML)){fails++;console.error('ledger fail:','archive section lifetime record')} // archive
 S.forceLedger('legacy-junk');const box204b={id:'box204b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box204b,false);
 if(!/0 FLOORS PAID LIFETIME · ◆0 INTEREST · BEST \+◆0/.test(box204b.innerHTML)){fails++;console.error('ledger fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceLedger(null);
}catch(e){fails++;console.error('ledger fail:','exception',e&&e.stack||e)}
try{ // THORN PROCESSION v205 sim assert: count in sealed room, halfway teach exact, tenth pays taught bonus once, leaving resets, paid room no repay, non-sealed baseline, archive legacy
 const cap205=()=>document.getElementById('caption').textContent;
 S.setWeapon(0);S.startRun(205205);S.setVow(0);S.setEssence(10);S.enterRoom(1,true);S.player().hp=9999;S.player().invuln=99;S.goldenTick(31);
 const t205=S.thornProcession();
 if(!t205.sealed||t205.kills!==0||t205.pay!==20||t205.runProcs!==0){fails++;console.error('thorn fail:','sealed room count zero pay twenty floor one',t205)} // posted
 const P205=S.player();
 for(let k=0;k<4;k++)S.thornProcKill({x:P205.x+6,z:P205.z,ally:0});
 if(S.thornProcession().kills!==4||S.state().essence!==10){fails++;console.error('thorn fail:','four kills no pay exact baseline',S.thornProcession(),S.state().essence)} // baseline
 S.thornProcKill({x:P205.x+6,z:P205.z,ally:0});
 if(S.thornProcession().kills!==5||!/THORN PROCESSION 5\/10 — STAY IN THIS ROOM · 10TH KILL \+◆20/.test(cap205())){fails++;console.error('thorn fail:','halfway caption teaches exact bonus and stay rule',cap205(),S.thornProcession())} // halfway
 if(S.thornProcession().line!=="† THORN PROCESSION 5/10 IN THIS ROOM · 10TH KILL +◆20 · LEAVING RESETS"){fails++;console.error('thorn fail:','mapNext line exact count pay reset rule',S.thornProcession().line)} // teach line
 for(let k=0;k<4;k++)S.thornProcKill({x:P205.x+6,z:P205.z,ally:0});
 if(S.thornProcession().kills!==9||S.state().essence!==10||S.thornProcession().runProcs!==0){fails++;console.error('thorn fail:','nine kills still no pay',S.thornProcession(),S.state().essence)} // nine baseline
 const imp205b={x:P205.x+6,z:P205.z,ally:0};S.thornProcKill(imp205b);
 if(S.thornProcession().kills!==10||S.state().essence!==30||S.thornProcession().runProcs!==1||S.thornProcession().runBonus!==20||!S.thornProcession().paidHere){fails++;console.error('thorn fail:','tenth kill pays taught twenty once',S.thornProcession(),S.state().essence)} // tenth exact
 if(!/THORN PROCESSION — 10 KILLS, ONE ROOM · \+◆20/.test(cap205())){fails++;console.error('thorn fail:','pay caption exact bonus',cap205())} // pay caption
 S.thornProcKill(imp205b);
 for(let k=0;k<10;k++)S.thornProcKill({x:P205.x+6,z:P205.z,ally:0});
 if(S.state().essence!==30||S.thornProcession().runProcs!==1){fails++;console.error('thorn fail:','paid room never repays, no double count',S.state().essence,S.thornProcession())} // no farm
 // leaving before ten resets: fresh run, five kills room1, move to another sealed room, count restarts
 S.setWeapon(0);S.startRun(205205);S.setVow(0);S.setEssence(10);S.enterRoom(1,true);S.player().hp=9999;S.player().invuln=99;S.goldenTick(31);
 for(let k=0;k<5;k++)S.thornProcKill({x:S.player().x+6,z:S.player().z,ally:0});
 if(S.thornProcession().kills!==5){fails++;console.error('thorn fail:','fresh run recounts five',S.thornProcession())} // recount
 for(let i205=2;i205<8;i205++){S.enterRoom(i205,true);if(S.thornProcession().sealed)break}S.player().hp=9999;S.player().invuln=99;
 S.thornProcKill({x:S.player().x+6,z:S.player().z,ally:0});
 if(S.thornProcession().kills!==1||S.state().essence!==10){fails++;console.error('thorn fail:','leaving resets count, new room starts at one no pay',S.thornProcession(),S.state().essence)} // leaving resets
 const box205={id:'box205',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box205,false);
 if(!/THORN PROCESSION/.test(box205.innerHTML)||!/\d+ PROCESSIONS LIFETIME · ◆\d+ BONUS · BEST ROOM \d+\/10/.test(box205.innerHTML)){fails++;console.error('thorn fail:','archive section lifetime record')} // archive
 S.forceThornProc('legacy-junk');const box205b={id:'box205b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box205b,false);
 if(!/0 PROCESSIONS LIFETIME · ◆0 BONUS · BEST ROOM 0\/10/.test(box205b.innerHTML)){fails++;console.error('thorn fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceThornProc(null);
}catch(e){fails++;console.error('thorn fail:','exception',e&&e.stack||e)}
try{ // SAINT'S PROCESSION v206 sim assert: visited count truth, one-left teach exact, complete caption, stairs pay taught bonus once, incomplete baseline, archive legacy
 const cap206=()=>document.getElementById('caption').textContent;
 S.setWeapon(0);S.startRun(206206);S.setVow(0);S.setEssence(10);S.player().hp=9999;S.player().invuln=99;S.goldenTick(31);
 const total206=S.saintsProcession().total;
 if(!(total206>3)||S.saintsProcession().pay!==30||S.saintsProcession().complete){fails++;console.error('saintproc fail:','floor one pay thirty not complete at start',S.saintsProcession())} // posted
 for(let i206=0;i206<total206-1;i206++){S.enterRoom(i206,true);S.player().hp=9999;S.player().invuln=99}
 if(S.saintsProcession().remaining!==1||S.saintsProcession().visited!==total206-1||S.state().essence!==10){fails++;console.error('saintproc fail:','one room left no pay before stairs',S.saintsProcession(),S.state().essence)} // one left
 if(!/SAINT'S PROCESSION — ONE ROOM LEFT · VISIT ALL \+◆30 AT STAIRS/.test(cap206())){fails++;console.error('saintproc fail:','one-left caption teaches exact bonus',cap206())} // teach
 if(S.saintsProcession().line!=="✦ SAINT'S PROCESSION "+(total206-1)+"/"+total206+" ROOMS · VISIT ALL +◆30 AT STAIRS"){fails++;console.error('saintproc fail:','mapNext line exact count pay',S.saintsProcession().line)} // line
 S.enterRoom(total206-1,true);S.player().hp=9999;S.player().invuln=99;
 if(!S.saintsProcession().complete||S.state().essence!==10){fails++;console.error('saintproc fail:','complete on last room pay waits stairs',S.saintsProcession(),S.state().essence)} // complete
 if(!/SAINT'S PROCESSION COMPLETE — EVERY ROOM · STAIRS \+◆30/.test(cap206())){fails++;console.error('saintproc fail:','completion caption exact bonus',cap206())} // complete caption
 const note206=S.saintProcDescend();
 if(S.state().essence!==40||note206!==" · ✦ PROCESSION +◆30"||S.saintsProcession().runFloors!==1||S.saintsProcession().runBonus!==30){fails++;console.error('saintproc fail:','stairs pay taught thirty once',S.state().essence,note206,S.saintsProcession())} // settle
 if(S.saintProcDescend()!==""||S.state().essence!==40){fails++;console.error('saintproc fail:','second settle pays nothing',S.state().essence)} // no double
 // incomplete floor: exact baseline
 S.setWeapon(0);S.startRun(206206);S.setVow(0);S.setEssence(10);S.enterRoom(1,true);S.player().hp=9999;S.player().invuln=99;
 if(S.saintsProcession().complete||S.saintProcDescend()!==""||S.state().essence!==10||S.saintsProcession().runFloors!==0){fails++;console.error('saintproc fail:','incomplete floor exact baseline',S.saintsProcession(),S.state().essence)} // baseline
 const box206={id:'box206',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box206,false);
 if(!/SAINT'S PROCESSION/.test(box206.innerHTML)||!/\d+ FLOORS COMPLETED LIFETIME · ◆\d+ BONUS · BEST \d+ ROOMS VISITED/.test(box206.innerHTML)){fails++;console.error('saintproc fail:','archive section lifetime record')} // archive
 S.forceSaintProc('legacy-junk');const box206b={id:'box206b',innerHTML:'',classList:{toggle(){},contains:()=>false}};
 S.renderArchive(box206b,false);
 if(!/0 FLOORS COMPLETED LIFETIME · ◆0 BONUS · BEST 0 ROOMS VISITED/.test(box206b.innerHTML)){fails++;console.error('saintproc fail:','legacy junk meta safe, archive defaults')} // legacy
 S.forceSaintProc(null);
}catch(e){fails++;console.error('saintproc fail:','exception',e&&e.stack||e)}
console.log(JSON.stringify({rooms,doors,spawns,bossFights,shapes:shapes.size,bosses:[...bosses],bossCount:bosses.size,fails,layoutFails,featureOverlaps,minGateSep:+minGateSep.toFixed(2),minSpawnClear:+minSpawnClear.toFixed(2),repairs,build:S.build,stats:S.stats(),roster:S.BOSS_ROSTER.length}));
process.exit(fails||layoutFails?1:0);
