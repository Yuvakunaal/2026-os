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
eval(game[0].replace("'use strict';","")+game[1]+`
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
ok(SAME,'level 1 script is byte for byte the approved one');
const snap=()=>JSON.stringify([P,L,T,state,clock,deaths]),load=s=>{[P,L,T,state,clock,deaths]=JSON.parse(s);bits=[]};
const run=(n,r,l,j)=>{for(let i=0;i<n;i++){input.r=!!r;input.l=!!l;input.j=!!j;step(STEP)}};
function solve(){reset();deaths=0;let q=[[snap(),[]]];const seen=new Set();
 while(q.length){const nq=[];for(const [s,h] of q)for(const [r,l,j] of [[1,0,0],[1,0,1],[0,1,0],[0,1,1],[0,0,0],[0,0,1]]){load(s);run(8,r,l,j);
   const path=h.concat([[r,l,j]]);
   if(state==='dead')continue;if(state==='enter'||state==='win')return path;
   const k=[P.x/4|0,P.y/6|0,P.vx/45|0,P.vy/70|0,P.held,P.ground,T.phase,T.planks,(T.stood*10|0),(Math.min(T.t||0,.5)*10|0)].join();
   if(!seen.has(k)){seen.add(k);nq.push([snap(),path])}}
  q=nq;if(seen.size>300000)break}return null}
for(const n of [2,3]){
  level=n;const w=solve();ok(!!w,'level '+n+' can be completed'+(w?' in '+(w.length*8/120).toFixed(1)+'s':''));
  if(w){reset();deaths=0;for(const [r,l,j] of w)run(8,r,l,j);run(400);ok(state==='win'&&deaths===0,'level '+n+' replayed path reaches the card')}
}
level=2;reset();deaths=0;run(600,1,0,0);ok(deaths>=1,'level 2: walking straight on falls into the gap');
reset();ok(T.built===-1&&T.planks===0&&P.x===24,'level 2: everything resets');
level=2;reset();deaths=0;P.x=104;run(120);ok(T.planks===5,'level 2: the bridge builds');
ok(PLANKS[4].y<PLANKS[0].y&&PLANKS[4].x+PLANKS[4].w<GAP.b,'level 2: the bridge goes up and never reaches the far side');
level=3;reset();deaths=0;run(400,1,0,0);ok(T.phase===1&&state==='play','level 3: the flag is fake and training starts');
reset();deaths=0;T={phase:1,t:1};P.x=110;run(200,0,1,0);ok(cause==='spikes'&&deaths===1,'level 3: November has spikes');
reset();deaths=0;T={phase:1,t:1};P.x=205;run(200,0,1,0);ok(cause==='pit'&&deaths===1,'level 3: October is a hole');
reset();ok(T.phase===0&&P.x===24,'level 3: everything resets');
level=1;reset();ok(L.door.x===DOOR.from&&P.x===24,'level 1 starts as before');
console.log(fails?fails+' FAILED':'ALL PASSED');process.exitCode=fails?1:0;
`);
