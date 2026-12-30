import { x, cfg } from './state';
import { O, R, B, disc, blob } from './draw';
import { ROOM } from './config';
import { glyphs } from './font';
import { COL, head, kid } from './sprites';
// ---------- furniture ----------
export function room(wall:string,floor:string,line:string,trim='#00000040'){R(-200,40,600,48,wall);if(ROOM[cfg.room])R(-200,40,600,48,ROOM[cfg.room]!);R(-200,36,600,3,trim);R(-200,36,600,3,wall);R(-200,35,600,1,O);R(-200,36,600,1,'#ffffff40');R(-200,42,600,1,'#ffffff18');R(-200,84,600,1,'#ffffff22');R(-200,40,600,2,trim);R(-200,39,600,1,O);for(let i=-190;i<400;i+=14)R(i,43,1,42,'#ffffff0a');R(-200,85,600,3,trim);R(-200,88,600,12,floor);R(-200,88,600,1,O);for(let i=-198;i<400;i+=22){R(i,89,1,11,line)}R(-200,94,600,1,line)}
export function win(a:number,b:number,w:number,h:number,paint:()=>void){B(a-2,b-2,w+4,h+4,'#c3c9e6');x.save();x.beginPath();x.rect(a,b,w,h);x.clip();paint();x.restore();R(a+w/2,b,1,h,'#c3c9e6');R(a,b+h/2,w,1,'#c3c9e6');R(a-3,b+h+2,w+6,2,'#98a0c4')}
export const curtain=(a:number,c:string)=>{B(a,43,6,30,c);R(a+2,44,1,28,'#00000030');R(a,63,6,2,'#ffd166')};
export function nightview(a:number,b:number,w:number,h:number,t:number){R(a,b,w,h,'#10173a');for(let i=0;i<14;i++)if((i+Math.floor(t*2))%7)R(a+(i*17)%w,b+(i*11)%(h-6),1,1,'#dfe6ff');for(let i=0;i*7<w;i++){const k=6+(i*7)%11;R(a+i*7,b+h-k,6,k,'#070b20');if((i+Math.floor(t/3))%3)R(a+i*7+2,b+h-k+2,2,2,'#ffd166')}}
export function dayview(a:number,b:number,w:number,h:number){R(a,b,w,h,'#8fd3e8');R(a,b+h*.6,w,h,'#fbe7c4');disc(a+w-8,b+7,5,'#ffe9a8');disc(a+w-8,b+7,3,'#ffd166');blob(a+6,b+h-2,5,'#35806f');blob(a+15,b+h,6,'#2f8a4e')}
export function bush(list:[number,number,number,string][]){list.forEach(([a,b,r])=>disc(a,b,r+1,O));list.forEach(([a,b,r,c])=>disc(a,b,r,c));list.forEach(([a,b,r])=>R(a-r+2,b-r+1,2,1,'#ffffff55'))}
export function plant(a:number){bush([[a+1,73,4,'#2f8a4e'],[a+9,73,4,'#35806f'],[a+5,68,5,'#3da362'],[a+5,75,3,'#57bd84']]);
 B(a,80,10,8,'#c2603f');B(a-1,78,12,2,'#e07b39');R(a+1,81,2,6,'#ffffff28');R(a,86,10,2,'#00000030')}
export function shelf(a:number){B(a,49,30,2,'#a9673f');R(a,49,30,1,'#d58b57');R(a+3,51,1,3,'#6e3823');R(a+26,51,1,3,'#6e3823');
 ([['#cf4d63',3,7],['#e0a84e',3,6],['#4f86c6',2,8],['#6fd6b5',3,6]] as [string,number,number][]).reduce((p,[c,w,h])=>{B(p,49-h,w,h,c);R(p,49-h+1,w,1,'#ffffff55');return p+w+1},a+2);
 B(a+21,42,5,3,'#ffd166');R(a+19,42,2,2,'#ffd166');R(a+26,42,2,2,'#ffd166');R(a+23,45,1,2,'#c98a22');B(a+21,47,5,2,'#c98a22')}
export function wallclock(a:number,b:number,m:number){blob(a,b,6,'#fbf3e4');const h=(m%720)/720*6.283,n=(m%60)/60*6.283;for(let i=0;i<4;i++)R(a+Math.sin(h)*i*.8,b-Math.cos(h)*i*.8,1,1,O);for(let i=0;i<6;i++)R(a+Math.sin(n)*i*.8,b-Math.cos(n)*i*.8,1,1,'#cf4d63')}
export function chair(a:number,c='#4f5b8c'){B(a,66,3,17,c);B(a,81,15,2,c);R(a+2,83,2,5,O);R(a+12,83,2,5,O)}
export function table(a:number,w:number,c='#b8703f',y=77){B(a,y,w,3,c);R(a+1,y,w-2,1,'#d58b57');R(a+3,y+3,2,88-y-3,'#6e3823');R(a+w-5,y+3,2,88-y-3,'#6e3823')}
export const rug=(a:number,w:number,c:string)=>{R(a,90,w,5,c);R(a+2,91,w-4,1,'#ffffff30');R(a+2,93,w-4,1,'#ffffff30')};
export function juice(a:number,b:number){B(a,b,5,7,'#dff6fb');R(a,b+2,5,5,'#c6e04a');R(a+1,b+3,1,3,'#e8f59a');R(a+3,b-3,1,6,'#ff6b6b');disc(a,b,2,'#7fae2e');disc(a,b,1,'#eaf6a0')}
export function steam(a:number,b:number,t:number){for(let i=0;i<3;i++){const y=(t*5+i*3)%8;R(a+i*2+Math.sin(t*3+i),b-y,1,2,'#e6ecff')}}
export function glow(a:number,b:number,r:number,c:string){for(let i=3;i>0;i--)disc(a,b,Math.round(r*i/3),c)}
export function word(s:string,a:number,b:number,c:string){x.save();x.translate(a,b);x.scale(.5,.5);x.fillStyle=c;glyphs(x,s.toUpperCase(),0,0,1);x.restore()}
export function sleeper(t:number,a:number){ // compact, plump bed
 B(a,66,4,22,'#8a5636');blob(a+2,65,2,'#b8703f');
 B(a+4,79,48,6,'#f4efdf');B(a+4,85,48,2,'#8a5636');R(a+6,87,3,1,O);R(a+48,87,3,1,O);
 blob(a+11,75,4,'#fff');R(a+8,72,12,7,'#fff');
 x.save();x.translate(a+7,79);x.rotate(-Math.PI/2);head(0,0,true,COL);x.restore();
 const u=Math.floor(t*.8)%2;B(a+20,73-u,32,11+u,'#2bb3a3');B(a+23,71-u,26,3,'#2bb3a3');R(a+22,73-u,29,3,'#2bb3a3');R(a+19,73-u,4,11,'#f4efdf');R(a+24,78,26,1,'#6fd6b5');R(a+24,81,26,1,'#1d857d');
 R(a+14,79,7,3,COL.s);
 B(a+52,73,4,15,'#8a5636');blob(a+54,72,2,'#b8703f')}
export const REELS:((a:number,b:number,t:number)=>void)[]=[(a,b,t)=>{R(a,b,20,32,'#5b4a8a');const j=Math.floor(t*6)%2;kid(a+2,b+5-j,{body:j?'up':'down',legs:j?'a':'stand'});R(a+3,b+29,14,1,'#ffd166')},
 (a,b,t)=>{R(a,b,20,32,'#fbe7c4');blob(a+10,b+19,6,'#e0a84e');R(a+4,b+9,4,5,'#e0a84e');R(a+12,b+9,4,5,'#e0a84e');const k=t%2<.3;R(a+7,b+17,2,k?1:2,O);R(a+12,b+17,2,k?1:2,O);R(a+9,b+21,2,1,'#8a3f45')},
 (a,b,t)=>{R(a,b,20,32,'#8fd3e8');for(let i=0;i<14;i++){R(a+10-i*.7,b+12+i,1+i*1.4,1,'#4f5b8c')}R(a+8,b+12,5,3,'#fff');R(a,b+26,20,6,'#35806f');disc(a+4,b+6,2,'#ffd166')},
 (a,b,t)=>{R(a,b,20,32,'#2a2250');disc(a+10,b+18,8,'#e0862e');disc(a+10,b+18,6,'#ffd166');for(let i=0;i<5;i++)R(a+6+(i*5)%9,b+15+(i*3)%7,2,2,'#cf4d63');steam(a+7,b+8,t)}];
export function sleeperBed(){const a=110;B(a,66,4,22,'#8a5636');B(a+4,79,44,6,'#f4efdf');B(a+4,85,44,2,'#8a5636');blob(a+10,76,3,'#fff');B(a+18,77,30,7,'#2bb3a3');B(a+48,73,4,15,'#8a5636')}
