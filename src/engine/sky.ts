import { x, cfg, W, H, tall } from './state';
import { O, R, disc } from './draw';
import { glow } from './furniture';
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],skies:Record<string,HTMLCanvasElement>={};
export const clearSkies=()=>{for(const k in skies)delete skies[k]};
const hex=(c:string)=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function gradient(stops:string[],key:string){const id=key+W+'x'+H;if(skies[id])return skies[id];const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d')!,im=g.createImageData(W,H),cols=stops.map(hex),N=22;
 for(let j=0;j<H;j++){const f=Math.min(.999,j/Math.max(1,H-90))*(cols.length-1),a=Math.floor(f),b=Math.min(cols.length-1,a+1);for(let i=0;i<W;i++){const step=(Math.floor((f-a)*N+(BAYER[(i&3)+(j&3)*4]+.5)/16))/N,o=(j*W+i)*4;for(let k=0;k<3;k++)im.data[o+k]=cols[a][k]+(cols[b][k]-cols[a][k])*step;im.data[o+3]=255}}
 g.putImageData(im,0,0);return skies[id]=c}
function cloud(a:number,b:number,s:number,c:string,sh:string){[[6,6,5],[14,3,8],[23,5,6],[29,7,4]].forEach(([i,j,q])=>disc(a+i*s,b+j*s,q*s,c));R(a+4*s,b+6*s,27*s,5*s+1,c);R(a+4*s,b+11*s,27*s,s,sh)}
function skyline(base:number,far:string,near:string,lit:string|null){for(const[layer,col,step,h0]of[[0,far,17,26],[1,near,23,14]] as [number,string,number,number][])for(let i=0,a=-6;a<W;i++){const w=step-4+(i*7+layer*3)%9,h=h0+(i*13+layer*5)%19;R(a,base-h,w,h,col);if(i%4===1)R(a+w/2,base-h-5,1,5,col);if(i%5===2)R(a+3,base-h-3,w-6,3,col);
  if(layer&&lit)for(let y=base-h+4;y<base-3;y+=6)for(let q=a+3;q<a+w-3;q+=5)if((q*7+y*3+i)%11<3)R(q,y,2,2,lit);a+=w+2}}
export function sky(m:number,t:number,outdoor:boolean){const h=m/60,night=h<5||h>=19.5,ph=night?'n':h<8?'d':h<16?'a':'e';
 const G:string[]={n:['#090c24','#141a42','#25306a','#3a3f7c'],d:['#4c4a8e','#9a6fa8','#f08c74','#ffd29a'],a:['#5fb4e6','#8fd3ee','#c4ecea','#fdeecb'],e:['#3f3a7e','#8a558f','#e8737a','#ffc36b']}[ph]!;
 x.drawImage(gradient(G,ph),0,0);
 if(night){for(let i=0;i<W*H/1300;i++){const a=(i*67+i*i*13)%W,b=(i*31+i*i*7)%Math.floor(H*.55),tw=(i*5+Math.floor(t*2))%17;if(tw)R(a,b,1,1,i%5?'#7f8ac8':'#ffffff');if(i%23===0&&tw>6){R(a-1,b,3,1,'#cfd6f5');R(a,b-1,1,3,'#cfd6f5')}}
  if(t%9<.7){const k=(t%9)/.7;for(let j=0;j<10;j++)R(W*.3+k*90-j*3,8+k*30-j,2,1,j?'#9fb0dd':'#fff')}}
 const p=night?((h-19+24)%24)/10:(h-5)/14,sx=Math.round(W*(tall?.55+.3*p:.42+.16*p)),sy=Math.round((tall?H-150:66)-Math.sin(p*Math.PI)*30);
 if(night){glow(sx,sy,24,'#cfd6ff0c');disc(sx,sy,12,'#f6f0cf');disc(sx-4,sy-3,2,'#e3dcae');disc(sx+3,sy+4,3,'#e3dcae');disc(sx+4,sy-5,1,'#e3dcae');R(sx-5,sy+5,2,1,'#e3dcae')}
 else{glow(sx,sy,27,'#fff0b01c');disc(sx,sy,12,'#fff0b8');disc(sx,sy,9,'#ffd166');R(sx-5,sy-5,3,2,'#fff8d8')}
 if(!night){const c={d:['#ffd9c4','#e59a9a'],a:['#ffffff','#cfe6f2'],e:['#ffb9a8','#c9728c']}[ph as 'd'|'a'|'e'];for(let i=0;i<4;i++){const a=((i*137+t*(2+i))%(W+100))-70,b=(tall?176:70)+(i*29)%52;cloud(Math.round(a),b,i===2?2:1,c[0],c[1])}
  for(let i=0;i<3;i++){const bx=(t*14+i*11)%(W+40)-20,by=(tall?222:104)+i*4+Math.sin(t*2+i),f=Math.floor(t*5+i)%2;R(bx,by+f,2,1,O);R(bx+2,by+1-f,1,1,O);R(bx+3,by+f,2,1,O)}}
 if(!outdoor){const s={n:['#1d2456','#141a40','#ffd166'],d:['#a97a9c','#7d5a86','#ffe2a0'],a:['#a8d4d6','#86bcc2',null],e:['#a35a80','#6c3f70','#ffd98a']}[ph];skyline(H-124,s[0]!,s[1]!,s[2])}}
export function weather(t:number){const k=cfg.weather;if(k==='clear')return;const n=Math.floor(W*H/(k==='fireflies'?3500:900));for(let i=0;i<n;i++){
 if(k==='rain')R((i*83+t*20)%W,(i*47+t*170)%(H-108),1,4,'#cfe4ff99');
 else if(k==='snow')R((i*83+Math.sin(t+i)*4+W)%W,(i*47+t*18)%(H-108),i%4?1:2,i%4?1:2,'#ffffffdd');
 else if(k==='petals'){const a=(i*83+t*12+Math.sin(t*2+i)*5)%W,b=(i*47+t*14)%(H-108);R(a,b,2,1,'#ffb3c7');R(a+1,b+1,2,1,'#ff8fab')}
 else{const a=(i*83+Math.sin(t*.7+i)*14+W)%W,b=H-128-(i*47)%90+Math.sin(t+i*2)*5,on=Math.sin(t*3+i*1.7);if(on>0){R(a-1,b-1,3,3,'#e8ff8a33');R(a,b,1,1,'#f4ffb0')}}}}
