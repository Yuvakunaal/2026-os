import { x } from './state';

export const O='#070a16';
export const R=(a:number,b:number,w:number,h:number,c:string)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
export const B=(a:number,b:number,w:number,h:number,c:string)=>{R(a-1,b,w+2,h,O);R(a,b-1,w,h+2,O);R(a,b,w,h,c)};
export function disc(cx:number,cy:number,r:number,c:string){for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j)+.5);R(cx-w,cy+j,w*2+1,1,c)}}
export const blob=(cx:number,cy:number,r:number,c:string)=>{disc(cx,cy,r+1,O);disc(cx,cy,r,c)};
export function rows(list:string[],a:number,b:number,pal:Record<string,string>){list.forEach((s,j)=>{for(let i=0;i<s.length;i++){const k=s[i];if(k!=='.')R(a+i,b+j,1,1,pal[k])}})}
