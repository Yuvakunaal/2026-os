// Levels 2 and 3, and proof that level 1 in public/game.html is the approved code. Run: node tests/levels.js
const fs=require('fs');
const read=p=>fs.readFileSync(__dirname+'/../'+p,'utf8');
const blocks=p=>[...read(p).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const ref=blocks('reference/game.html'),game=blocks('public/game.html');
const el=()=>({getContext:()=>new Proxy({},{get:()=>()=>{},set:()=>true}),addEventListener(){},classList:{add(){},remove(){}},style:{},setAttribute(){},appendChild(){},blur(){},hidden:true});
const els={};
global.document={getElementById:i=>els[i]||(els[i]=el()),createElement:el,addEventListener(){}};
global.addEventListener=()=>{};global.requestAnimationFrame=()=>{};global.window={};
global.SAME=game[0]===ref[0];
// a function declared again in a later script silently replaces level 1's, so its art or logic would vanish
const names=(c)=>[...c.matchAll(/^(?:async )?function\s+([A-Za-z0-9_$]+)/gm)].map(m=>m[1]);
const seenNames=new Set();global.CLASH=game.flatMap(b=>{const n=names(b),dup=n.filter(x=>seenNames.has(x));n.forEach(x=>seenNames.add(x));return dup});
// eslint-disable-next-line no-eval -- the tests run the game's own script outside a browser
eval(game[0].replace("'use strict';","")+game[1]+`
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
ok(SAME,'level 1 script is byte for byte the approved one');
ok(!CLASH.length,'no later script redeclares a function'+(CLASH.length?': '+CLASH.join(', '):''));
const snap=()=>JSON.stringify([P,L,T,state,clock,deaths]),load=s=>{[P,L,T,state,clock,deaths]=JSON.parse(s);bits=[]};
const run=(n,r,l,j)=>{for(let i=0;i<n;i++){input.r=!!r;input.l=!!l;input.j=!!j;step(STEP)}};
const MOVES=[[1,0,0],[1,0,1],[0,1,0],[0,1,1],[0,0,0],[0,0,1]];
/* search from the current state until the chapter changes or the door is reached */
function search(){const from=T.ch,had=T.got;
 if(level===3&&from===1){const h=[];while(T.ch===1&&h.length<400){const m=T.t<5.5?[0,0,0]:P.x+P.w/2>310?[0,1,0]:[1,0,0];run(8,...m);h.push(m)}return T.ch===2?[h,snap()]:null}
 if(level===3&&from===3){const h=[];for(let i=0;i<300&&state==='play';i++){const mid=P.x+P.w/2,r=mid<255||T.talk>=1.4,j=r&&mid<170&&i%8<5,m=[r?1:0,0,j?1:0];run(8,...m);h.push(m)}return state==='play'?null:[h,snap()]}
 let q=[[snap(),[]]];const seen=new Set();
 while(q.length){const nq=[];for(const [s,h] of q)for(const [r,l,j] of MOVES){load(s);run(8,r,l,j);
   const path=h.concat([[r,l,j]]);
   if(state==='dead')continue;if(state==='enter'||state==='win'||(level===3&&T.ch!==from)||(level>3&&T.got!==had&&P.ground))return [path,snap()];
   const k=[P.x/4|0,P.y/6|0,P.vx/45|0,P.vy/70|0,P.held,P.ground,T.planks,(T.stood*10|0),T.marks,(Math.min(T.talk||0,1.5)*16|0),level===3&&T.ch===1?(Math.min(T.t,6)*16|0):0,level>3?[T.t*5|0,T.got,T.ride]:0].join();
   if(!seen.has(k)){seen.add(k);nq.push([snap(),path])}}
  q=nq;if(seen.size>300000)break}return null}
let stuck="";function solve(){reset();deaths=0;let all=[];
 for(;;){const f=search();if(!f){stuck=[T.ch,P.x|0,P.y|0,+T.t.toFixed(2),T.marks,T.talk,state].join();return null}all=all.concat(f[0]);load(f[1]);if(state!=='play')return all}}
for(const n of [2,3,4,5]){
  level=n;state='play';const w=solve();ok(!!w,'level '+n+' can be completed'+(w?' in '+(w.length*8/120).toFixed(1)+'s':' stuck '+stuck));
  if(w){state='play';reset();deaths=0;for(const [r,l,j] of w)run(8,r,l,j);run(400);ok(state==='win'&&deaths===0,'level '+n+' replayed path reaches the card')}
}
level=2;reset();deaths=0;run(600,1,0,0);ok(deaths>=1,'level 2: walking straight on falls into the gap');
reset();ok(T.built===-1&&T.planks===0&&P.x===24,'level 2: everything resets');
level=2;reset();deaths=0;P.x=104;run(120);ok(T.planks===5,'level 2: the bridge builds');
ok(PLANKS[4].y<PLANKS[0].y&&PLANKS[4].x+PLANKS[4].w<GAP.b,'level 2: the bridge goes up and never reaches the far side');
level=3;state='play';reset();ok(T.ch===0&&P.x===24,'level 3: starts in college');
chapter(1);run(360);ok(T.ch===1&&state==='play','level 3: nothing moves on before the letter');
chapter(1);run(720);run(360,1,0,0);ok(T.ch===2,'level 3: the July letter starts training');
chapter(2);for(let i=0;i<600&&state!=='dead';i++)run(1,1);ok(cause==='spikes'&&deaths>=1,'level 3: an assessment can be failed');
run(120);ok(T.ch===2&&state==='play'&&P.x===24,'level 3: failing restarts the chapter only');
chapter(3);P.x=200;P.y=G-P.h;run(400,1,0,0);ok(T.talk>=1||P.x+P.w<=JOB.gate.x,'level 3: the gate waits for a conversation');
state='play';reset();ok(T.ch===0,'level 3: replaying starts the year again');
level=4;state='play';reset();P.x=440;P.y=G-P.h;run(60);ok(state==='play','level 4: the door waits for all seven');
T.got=5;state='play';die('bug');run(120);ok(T.got===5&&state==='play'&&P.x===24,'level 4: a bug restarts you, the crates stay yours');
level=5;state='play';reset();run(600,1,0,0);ok(deaths>=1,'level 5: walking straight on falls');
const PROJ=require('fs').readFileSync(__dirname+'/../src/data/year.ts','utf8');
ok(SHIP.items.length===7&&['QueryVerdict','Interviewer','Queryathan','Flowchart','CommitAI','Repo Count','Illustrations'].every(n=>PROJ.includes("short: '"+n+"'")),'level 4: the seven crates are projects in year.ts');
level=1;reset();ok(L.door.x===DOOR.from&&P.x===24,'level 1 starts as before');
console.log(fails?fails+' FAILED':'ALL PASSED');process.exitCode=fails?1:0;
`);
