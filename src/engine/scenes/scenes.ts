import { x } from '../state';
import { O, R, B, disc, blob } from '../draw';
import { COL, FRIEND, MUM, P2, P3, kid, sitter, lounger, arm, say, mirror, type Pal } from '../sprites';
import { room, win, curtain, nightview, dayview, bush, plant, shelf, wallclock, chair, table, rug, juice, steam, glow, word, sleeper, sleeperBed, REELS } from '../furniture';

export type Scene = (t: number, p: number, m: number) => void;

export const SC:Record<string,Scene>={
work(t,p,m){room('#20264a','#3a2f4a','#4d4068');win(50,46,30,22,()=>nightview(50,46,30,22,t));curtain(43,'#4f5b8c');curtain(81,'#4f5b8c');shelf(150);wallclock(137,50,m);plant(166);rug(80,56,'#39436b');
 B(100,46,22,8,'#fbf3e4');word('SHIP IT',101,48,'#24706a');
 const f=Math.floor(t*12)%2;chair(86);sitter(89,61,{bob:Math.floor(t*3)%2});table(103,40);
 
 B(103,75,14,2,'#aab3d6');R(104,75,11,1,'#eef2ff');
 for(let k=0;k<11;k++){R(115+Math.round(k*.36),73-k,3,2,O)}for(let k=0;k<11;k++){R(115+Math.round(k*.36),74-k,1,1,'#bff5e6');R(116+Math.round(k*.36),74-k,1,1,'#8b95b8')}R(118,68,1,2,'#fff');
 arm(89,61,104+f*2,73+f);arm(89,61,108-f*2,74-f);
 juice(124,70);
 glow(137,68,8,'#ffc04814');B(136,75,10,2,'#8b95b8');for(let k=0;k<6;k++)R(141+Math.round(k*.5),74-k,2,1,'#c3c9e6');for(let k=0;k<5;k++)R(143-k,68-k,2,1,'#c3c9e6');
 B(134,62,8,2,'#ffb648');B(133,64,10,3,'#ffd166');R(135,62,4,1,'#ffe9a8');R(136,67,4,1,'#fff6d0');},
wind(t,p){room('#27224e','#332c55','#4d4470');win(50,46,30,22,()=>nightview(50,46,30,22,t));table(46,30);B(53,75,16,2,'#98a0c4');
 sleeperBed();kid(82+p*14,66,{legs:Math.floor(t*4)%2?'b':'stand',closed:t%3<1.8,body:t%5<1.4?'up':'down'});word('YAWN',86+p*14,55,'#cfd6f5');rug(90,40,'#4f5b8c')},
sleep(t,p){const late=p>.55;room(late?'#c9a7a0':'#2d2a58',late?'#a9745f':'#3a2f55',late?'#8c5c4c':'#4d4470');
 win(44,46,30,22,()=>{R(44,46,30,22,p<.35?'#3a2d5e':p<.7?'#f08c6c':'#8fd3e8');R(44,60,30,8,p<.35?'#7a4466':'#fbe7c4');disc(59,74-p*24,6,'#ffe9a8');disc(59,74-p*24,4,'#ffd166')});curtain(37,'#cf4d63');curtain(75,'#cf4d63');
 if(late)for(let i=0;i<26;i++)R(72+i*1.6,58+i,12,1,'#ffe9a822');
 rug(78,70,'#8a6fc7');sleeper(t,82);
 table(143,16,'#8a5636',77);B(146,70,10,7,'#ff6b6b');word('Z',149,70,'#fff');R(147,68,2,2,'#ff6b6b');R(153,68,2,2,'#ff6b6b');
 B(124,45,16,12,'#fbf3e4');disc(132,51,3,'#ffd166');
 for(let i=0;i<3;i++){const k=(t*.5+i/3)%1;word('Z',97+k*16+i,70-k*20,late?'#4a2f5e':'#eef2ff')}},
bath(t){room('#bfe8ee','#8fb9c6','#7aa6b4','#7aa6b4');for(let i=0;i<192;i+=10)R(i,42,1,44,'#9bd0da');for(let j=52;j<86;j+=10)R(0,j,192,1,'#9bd0da');
 B(98,44,3,7,'#98a0c4');B(91,50,17,3,'#c3c9e6');kid(91,63,{closed:true,bare:true});
 for(let i=0;i<20;i++){const y=(t*45+i*13)%30;R(92+(i*7)%16,54+y,1,3,'#4f86c6')}
 R(76,56,48,1,'#646b85');R(76,38,1,18,'#646b85');R(123,38,1,18,'#646b85');B(98,38,3,6,'#98a0c4');B(78,75,44,13,'#ff9c9c');for(let i=82;i<122;i+=10)R(i,75,4,13,'#ff6b6b');
 [[94,61],[98,60],[102,61],[100,59]].forEach(([a,b])=>disc(a,b,2,'#fff'));for(let i=0;i<5;i++){const k=(t*.3+i/5)%1;disc(80+(i*11)%40,74-k*24,1,'#ffffff')}
 B(132,66,22,2,'#8a5636');B(135,58,5,8,'#6fd6b5');B(143,60,5,6,'#cf4d63');B(56,54,16,2,'#98a0c4');B(58,56,12,18,'#ffd166');R(58,66,12,2,'#e0a84e');
 blob(136,84,4,'#ffd166');blob(140,80,3,'#ffd166');R(143,80,3,1,'#e0862e');R(141,79,1,1,O);word('LA LA',112,44,'#24706a')},
brush(t){room('#d5efe7','#9bb8c4','#7f9cab','#7f9cab');win(50,48,22,16,()=>dayview(50,48,22,16));
 B(101,45,26,26,'#98a0c4');R(103,47,22,22,'#dff6fb');x.save();x.beginPath();x.rect(103,47,22,22);x.clip();mirror(114,()=>{kid(105,54)});x.restore();R(105,48,2,9,'#fff');
 B(105,75,22,4,'#fff');R(114,79,4,9,'#c3c9e6');R(115,71,1,4,'#98a0c4');
 kid(88,66);const k=Math.floor(t*9)%2*2;arm(88,64,99+k,75);R(97+k,74,6,1,'#4f86c6');R(96+k,73,3,2,'#fff');blob(100+k,71,1,'#fff');
 B(130,69,4,6,'#cf4d63');R(131,64,1,5,'#4f86c6');R(133,65,1,4,'#6fd6b5');B(128,75,10,2,'#8a5636');B(62,70,10,18,'#f4efdf');R(62,74,10,2,'#2bb3a3');rug(80,34,'#6fd6b5')},
breakfast(t,p,m){room('#ffe4bd','#c98f5f','#a8734a','#e0a06a');win(56,46,28,22,()=>dayview(56,46,28,22));curtain(49,'#e07b39');curtain(85,'#e07b39');
 for(let i=0;i<30;i++)R(86+i*1.2,58+i,14,1,'#ffd16630');B(148,54,18,34,'#eef2ff');R(148,66,18,1,'#98a0c4');R(162,57,1,6,O);R(162,70,1,8,O);wallclock(140,49,m);
 rug(84,56,'#cf4d63');const u=Math.floor(t*1.6)%2;chair(86,'#8a5636');sitter(89,61,{bob:u});table(103,38);
 B(105,75,17,2,'#eef2ff');B(108,72,11,3,'#e0a03c');R(106,73,3,2,'#e0a03c');R(119,74,2,1,'#e0a03c');R(109,72,9,1,'#f7c763');R(111,73,1,1,'#b8701f');R(115,73,1,1,'#b8701f');B(124,75,10,2,'#eef2ff');B(125,73,8,2,'#ffd84a');R(127,73,1,1,'#2f8a4e');R(130,74,1,1,'#ff6b6b');B(126,70,6,3,'#c9893f');R(127,71,4,2,'#f6dcae');steam(112,69,t);juice(136,70);
 arm(89,61,u?106:108,u?70:73);if(u)R(108,70,2,2,'#c9772e');word('DOSA TIME',101,47,'#8a3f45')},
lunch(t){room('#e6f2d8','#b9a07a','#98815e','#9db884');B(36,45,28,9,'#24706a');word('CANTEEN',39,48,'#fff');win(124,47,26,18,()=>dayview(124,47,26,18));plant(160);
 const u=Math.floor(t*2)%2;chair(65);mirror(96,()=>{chair(65);sitter(68,61,{pal:FRIEND,closed:t%4<.5})});sitter(68,61,{bob:u});table(84,24);
 B(89,75,14,2,'#eef2ff');blob(94,73,3,'#f2b33d');blob(99,74,2,'#e07b39');R(93,70,2,2,'#2f8a4e');
 arm(68,61,u?84:86,u?70:73);if(u)R(86,70,2,2,'#f2b33d');mirror(96,()=>arm(68,61,u?86:84,u?73:69,FRIEND));
 say('BIRYANI!',96,46)},
friends(t){R(-200,88,600,12,'#35806f');R(-200,88,600,2,'#6fd6b5');for(let i=0;i<24;i++)R((i*29)%192,92+(i%3)*2,1,2,'#6fd6b5');
 R(166,62,4,26,'#6e3823');bush([[159,63,8,'#35806f'],[178,63,8,'#35806f'],[168,55,11,'#2f8a4e'],[168,65,7,'#2f8a4e']]);
 B(24,58,30,4,'#ff6b6b');for(let i=26;i<54;i+=8)R(i,58,4,4,'#fff');R(26,62,2,26,'#6e3823');R(51,62,2,26,'#6e3823');B(23,75,32,13,'#9a5634');word('JUICE',25,78,'#fff');[29,34,31.5].forEach((a,i)=>{const b=i<2?73:70;disc(a,b,2,'#a9cf3a');R(a-1,b-1,1,1,'#eaf6a0')});juice(44,68);
 ([[62,P3],[84,COL],[106,P2],[128,FRIEND]] as [number,Pal][]).forEach(([a,pal],i)=>{const j=Math.round(Math.max(0,Math.sin(t*4+i*1.9))*3);kid(a,66-j,{pal,body:j>1?'up':'down',legs:j>1?'tuck':'stand',closed:(t+i)%3<.7});if(j<2){arm(a,66-j,a+13,80-j,pal);B(a+15,77-j,3,5,'#c6e04a');R(a+17,74-j,1,4,'#ff6b6b')}});
 say(t%2<1?'HA HA':'BRO!',103,49);for(let i=0;i<8;i++)disc(34+i*19,45+Math.round(Math.sin(i*1.3)*3),1,['#ffd166','#ff6b6b','#6fd6b5'][i%3])},
dinner(t,p,m){room('#3a2f5c','#6b4a50','#80606a');win(150,47,24,18,()=>nightview(150,47,24,18,t));wallclock(42,52,m);B(52,46,16,13,'#fbf3e4');blob(60,52,3,'#ff6b6b');
 R(96,40,1,11,O);B(90,51,13,5,'#ffd166');B(93,57,7,1,'#ffe9a8');rug(56,80,'#8a3f45');
 const u=Math.floor(t*1.7)%2;chair(67,'#8a5636');mirror(96,()=>{chair(67,'#8a5636');sitter(70,61,{pal:MUM})});sitter(70,61,{bob:u});table(83,26);
 B(89,75,14,2,'#eef2ff');blob(93,73,2,'#f4efdf');blob(99,73,2,'#c9772e');
 arm(70,61,u?87:89,u?70:73);if(u)R(89,70,2,2,'#f4efdf');mirror(96,()=>arm(70,61,u?85:87,u?73:69,MUM));if(t%6<3)say('YUM!',128,47)},
phone(t){room('#222a52','#3a2f4a','#4d4068');win(46,46,26,20,()=>nightview(46,46,26,20,t));B(154,48,2,40,'#98a0c4');B(147,44,16,8,'#ffd166');glow(155,49,13,'#ffc04812');plant(166);rug(66,86,'#4f5b8c');
 B(70,64,44,15,'#cf4d63');blob(73,66,4,'#cf4d63');blob(111,66,4,'#cf4d63');R(73,64,38,15,'#cf4d63');R(92,66,1,12,'#9d3347');
 B(72,79,40,7,'#e0637a');B(66,71,7,15,'#b73d55');B(112,71,7,15,'#b73d55');R(70,87,3,1,O);R(111,87,3,1,O);B(73,70,10,9,'#ffd166');
 lounger(84,61,{bob:Math.floor(t*.6)%2});
 arm(84,61,104,72);B(106,68,4,8,'#111827');R(107,69,2,6,['#8fd3e8','#ffd166','#6fd6b5','#ff9c9c'][Math.floor(t/2.4)%4]);
 // what is playing: a big reel that swipes up
 B(122,45,20,32,'#000');x.save();x.beginPath();x.rect(122,45,20,32);x.clip();const n=Math.floor(t/2.4),k=Math.max(0,(t/2.4-n-.82)/.18),dy=Math.round(k*32);
 REELS[n%4](122,45-dy,t);if(dy)REELS[(n+1)%4](122,77-dy,t);x.restore();
 table(118,28,'#8a5636',81);blob(126,79,3,'#4f86c6');[123,126,129].forEach((i,q)=>blob(i,76-(q%2),1,'#ffd166'));B(136,73,4,7,'#ff6b6b');R(138,69,1,4,'#fff')}
};

function office(t:number,late:boolean){const u=late?-t:t;for(let i=0;i<18;i++){const a=((i*34-u*12)%612+612)%612-200,h=22+(i*13)%22;B(a,88-h,24,h,late?['#c2766a','#9a6a8c'][i%2]:['#6f8fbf','#8aa9c9'][i%2]);for(let q=0;q<3;q++)for(let r=0;r*7<h-8;r++)R(a+3+q*7,92-h+r*7,4,4,(q+r+i)%4?'#fbf3e4':'#ffd166')}
 for(let i=0;i<4;i++){const a=((i*62-u*24)%248+248)%248-20;R(a+5,74,2,14,'#6e3823');blob(a+6,73,6,'#35806f')}
 R(-200,88,600,3,'#c3c9e6');R(-200,91,600,9,'#4a5270');for(let i=0;i<9;i++)R(((i*26-u*40)%234+234)%234-20,95,11,1,'#fbf3e4');
 const s=Math.floor(t*7)%4;const walk=()=>kid(88,66-(s%2),{legs:(['a','b','c','b'] as const)[s],body:s<2?'swing':'down',bag:true});if(late)mirror(96,walk);else walk();
 say(late?'HOME TIME':'TO OFFICE',96,52)}
SC.commute=t=>office(t,false);SC.home=t=>office(t,true);
// office desk: morning light, then a warmer afternoon
function desk(t:number,m:number,pm:boolean){room(pm?'#f6e3cf':'#dfe9f7',pm?'#8c6f66':'#7d88ad',pm?'#765b55':'#68739a',pm?'#c99a78':'#9fb0d6');
 win(30,45,34,26,()=>{R(30,45,34,26,pm?'#ffc36b':'#8fd3e8');R(30,60,34,11,pm?'#ffdca0':'#d3f0ee');disc(54,pm?60:52,4,'#fff0b8');for(let i=0;i<6;i++){const h=8+(i*7)%11;R(30+i*6,71-h,5,h,pm?'#a35a80':'#7fb0c0')}});
 wallclock(78,50,m);B(132,46,30,17,'#fbf3e4');([[135,49,'#ffd166'],[144,49,'#6fd6b5'],[153,50,'#ff9c9c'],[139,56,'#8fd3e8'],[149,56,'#ffd166']] as [number,number,string][]).forEach(([a,b,c])=>R(a,b,6,4,c));plant(178);plant(8);
 const f=Math.floor(t*(pm?9:12))%2;
 mirror(140,()=>{chair(96,'#6b5b95');sitter(99,61,{pal:P2,bob:Math.floor(t*2)%2,closed:t%5<.3});arm(99,61,114+f*2,73,P2)});
 table(137,30,'#a9764c');B(143,61,14,11,'#2b3763');R(145,63,10,7,'#8fd3e8');R(149,72,3,4,'#8b95b8');R(146,76,9,1,'#c3c9e6');
 chair(70,'#4f5b8c');sitter(73,61,{bob:Math.floor(t*3)%2});table(84,43,'#a9764c');
 B(108,60,17,12,'#2b3763');R(110,62,13,8,'#10173a');for(let i=0;i<4;i++)R(111+(i%2)*2,63+i*2,4+(i*3+Math.floor(t*2))%6,1,['#6fd6b5','#ffd166','#8fd3e8','#ff9c9c'][i]);R(115,72,3,4,'#8b95b8');R(111,76,11,1,'#c3c9e6');
 R(89,75,12,2,'#eef2ff');arm(73,61,88+f*2,73+f);
 juice(99,70);
 B(58,80,9,8,'#b8703f');R(60,78,5,2,'#8c4f2c');R(58,82,9,1,'#8c4f2c');R(62,83,2,2,'#ffd166');
 if(t%9<3)say(pm?'ALMOST 6':'FOCUS',81,46)}
SC.desk=(t,_p,m)=>desk(t,m,false);SC.desk2=(t,_p,m)=>desk(t,m,true);
