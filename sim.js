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
let rooms=0,doors=0,spawns=0,fails=0,bossFights=0;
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
console.log(JSON.stringify({rooms,doors,spawns,bossFights,shapes:shapes.size,bosses:[...bosses],bossCount:bosses.size,fails,build:S.build,stats:S.stats(),roster:S.BOSS_ROSTER.length}));
process.exit(fails?1:0);
