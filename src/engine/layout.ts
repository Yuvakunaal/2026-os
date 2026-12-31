import { x, W, H, tall, short } from './state';
import { O, R } from './draw';
import { glyphs } from './font';

/** default icon places and the group titles, in art pixels */
export function home(i:number):[number,number]{if(tall){const k=[0,1,2,3,4,5,6,8,10,11,7,9].indexOf(i);return[Math.round(W/2+((k%3)-1)*62),32+Math.floor(k/3)*51]}
 if(short){const k=[0,1,2,3,4,5,6,8,10,11,7,9].indexOf(i),g=Math.min(104,(W-110)/6);return[Math.round(W/2-24+((k%6)-2.5)*g),6+Math.floor(k/6)*56]}
 if(i===7)return[30,H-42];if(i===9)return[W-30,H-42];const off=Math.round(Math.min(W*.5-64,Math.max(132,W*.34))),L=W/2-off,Rr=W/2+off,up=Math.max(0,Math.floor((H-260)/3));
 const l=[0,1,2,3].indexOf(i);if(l>=0)return[Math.round(L-30+(l%2)*60),26+up+Math.floor(l/2)*48];const r=[4,5,6,8,10,11].indexOf(i);return[Math.round(Rr-90+(r%3)*60),30+up+Math.floor(r/3)*48]}
export function title(s:string,cx:number,y:number){const w=s.length*6-1,l=Math.round(cx-w/2);x.fillStyle=O;[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1]].forEach(([i,j])=>glyphs(x,s,l+i,y+j,1));x.fillStyle='#ffd166';glyphs(x,s,l,y,1);[[l-13,8],[l+w+5,8]].forEach(([a,n])=>{R(a+1,y+4,n,1,O);R(a,y+3,n,1,'#ffd166')})}
