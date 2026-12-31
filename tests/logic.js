// Regression tests for the game logic and bundled sounds. Run: node tests/logic.js
const fs=require('fs');
const src=fs.readFileSync(__dirname+'/../reference/game.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1].replace("'use strict';","");
const el=()=>({getContext:()=>new Proxy({},{get:()=>()=>{},set:()=>true}),addEventListener(){},classList:{add(){},remove(){}},style:{},setAttribute(){},appendChild(){},blur(){},hidden:true});
const els={};
global.document={getElementById:i=>els[i]||(els[i]=el()),createElement:el,addEventListener(){}};
global.addEventListener=()=>{};global.requestAnimationFrame=()=>{};global.window={};
// eslint-disable-next-line no-eval -- the tests run the game's own script outside a browser
eval(src+`
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const snap=()=>JSON.stringify([P,L,state,clock,deaths]),load=s=>{[P,L,state,clock,deaths]=JSON.parse(s);bits=[]};
const run=(n,r,l,j)=>{for(let i=0;i<n;i++){input.r=!!r;input.l=!!l;input.j=!!j;step(STEP)}};
const until=(f,r,l,j)=>{for(let i=0;i<1200&&!f();i++)run(1,r,l,j)};
function solve(){reset();deaths=0;let q=[[snap(),[]]];const seen=new Set();
 while(q.length){const nq=[];for(const [s,h] of q)for(const [r,j] of [[1,0],[1,1],[0,0]]){load(s);run(8,r,0,j);
   if(state==='dead')continue;if(state==='enter')return h.concat([[r,j]]);
   const k=[P.x/3|0,P.y/4|0,P.vx/20|0,P.vy/40|0,P.held,P.ground,L.pit>=0,L.book.y/6|0,L.book.down,spikeH()|0,L.door.x/5|0].join();
   if(!seen.has(k)){seen.add(k);nq.push([snap(),h.concat([[r,j]])])}}
  q=nq;if(seen.size>400000)break}return null}
const w=solve();ok(!!w,'level can be completed'+(w?' in '+(w.length*8/120).toFixed(1)+'s':''));
for(const [name,x,why] of [['pit',24,'pit'],['books',196,'books'],['spikes',270,'spikes']]){
  reset();deaths=0;P.x=x;if(x>188)L.pit=1;if(x>260)L.book={y:G-28,v:0,on:true,down:true,age:1};
  until(()=>state==='dead',1);ok(state==='dead'&&cause===why,name+' trap kills with the right cause');
  run(30);ok(deaths===1,name+': one failure counts once');
  until(()=>state==='play');ok(P.x===24&&L.pit<0&&!L.book.on&&L.spike<0&&L.door.m<0,name+': everything resets');}
reset();P.x=196;L.pit=1;until(()=>L.book.on,1);run(120);ok(state==='play'&&L.book.down,'stopping dodges the books');
for(let i=1;i<=30;i++){reset();L.pit=(i-1)/200;const half=pitHalf();P.x=PIT.c-7;run(1);
  if(half>=8&&P.ground){ok(false,'pit collision matches the drawn gap');break}if(i===30)ok(true,'pit collision matches the drawn gap')}
reset();deaths=0;let wins=0;const real=showCard;showCard=()=>wins++;
P.x=410;L.pit=1;L.spike=1;L.book={y:G-28,v:0,on:true,down:true,age:1};until(()=>state==='win',1);run(300,1,0,1);win();win();
ok(wins===1,'exit completes exactly once');ok(state==='win'&&P.x>430,'no respawn behind the achievement screen');
again();ok(state==='play'&&P.x===24&&deaths===0,'replay starts clean');
win(true);ok(wins===2&&skipped,'skip reaches the achievement screen');showCard=real;
const used=[...src.matchAll(/play\\('(\\w+)'/g)].map(m=>m[1]).concat(['bonk','spikefail','respawn']);
ok(used.every(n=>CLIPS[n]&&CLIPS[n].length),'every sound the game plays has a bundled clip');
ok(Object.values(CLIPS).flat().every(b=>b.length>400&&/^(SUQz|\\/\\/)/.test(b)),'all clips are embedded MP3 data');
reset();ok(P.w===10&&P.h===22&&P.y+P.h===G,'hitbox matches the restored character');
console.log(fails?fails+' FAILED':'ALL PASSED');process.exitCode=fails?1:0;
`);
