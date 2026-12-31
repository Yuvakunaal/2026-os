import { x, cfg, BLINK, setCtx } from './state';
import { O, R, B, rows } from './draw';
import { word } from './furniture';

export type Pal = Record<string, string>;
interface KidOpts { pal?: Pal; legs?: keyof typeof LEGS; body?: keyof typeof BODY; bag?: boolean; bare?: boolean; closed?: boolean; bob?: number }
type SitOpts = Pick<KidOpts, 'pal' | 'closed' | 'bob'>;
export const COL:Pal={h:'#241a2e',H:'#4a3554',s:'#f0b48a',d:'#d38f6c',e:'#1b1426',w:'#ffffff',m:'#8a3f45',t:'#2bb3a3',T:'#1d857d',y:'#ffd166',p:'#39436b',k:'#f4f1ea',r:'#ff6b6b',b:'#b8703f',B:'#8c4f2c',u:'#ee9282'};
const HEAD=['....hhhhhh....','..hhhHHhhhhh..','.hhHHhhhhhhhh.','.hhhhhhhhhhhhh','hhhhhhhhhshsh.','hhhhhsssssssh.','hhhssssssssss.','hhdsswessswes.','.hdsseessseess','..dsussssssus.','..dssssmmsss..','...dsssssss...'];
export const BODY={
  down:['...bbtttytt...','..BbbttttttT..','..BbbtTtttTTs.','..BbbsTtyttT..','..BBbTTTTTTT..'],
  swing:['...bbtttytt...','..Bbbttttttts.','..BbbTttttt...','..BbsTttyttT..','..BBbTTTTTTT..'],
  up:['.s.bbtttytt.s.','..tBbttttttt..','..BbbtTtttTT..','..BbbtTtyttT..','..BBbTTTTTTT..']};
export const LEGS={
  stand:['....ppp.ppp...','....pp...pp...','....pp...pp...','....kk...kk...','....rrr..rrr..'],
  a:['....pppppp....','...pp....pp...','..pp......pp..','..kk......kk..','..rrr.....rrr.'],
  b:['....ppppp.....','.....pppp.....','.....ppkk.....','.....pprrr....','.....kk.......'],
  c:['....pppppp....','...ppp..pp....','...pp....pkk..','..kk.....rr...','..rrr.........'],
  tuck:['....pppppp....','...pp...ppp...','...kk.....pp..','...rrr....kk..','..........rrr.'],
  fall:['....ppp.ppp...','...pp....pp...','...pp.....pp..','..kk......kk..','..rr.......rr.']};
const noBag=(l:string[])=>l.map(s=>s.replace(/[bB]/g,'.'));
const UP=['...s.tttytt.s.','....tttttttt..','.....TtttTT...','.....TtyttT...','.....TTTTTTT..'];
const shut=()=>HEAD.map((s,j)=>j===7?s.replace(/[we]/g,'s'):j===8?s.replace(/[we]/g,'d'):s);
export const head=(a:number,b:number,closed:boolean|undefined,pal:Pal)=>{rows(closed||BLINK?shut():HEAD,a,b,pal);if(pal===COL)extras(a,b)};
const stamps:Record<string,HTMLCanvasElement>={};
export const clearStamps=()=>{for(const k in stamps)delete stamps[k]};
function extras(i:number,j:number){const c=cfg.hat,g=cfg.glasses;
 if(g!=='none'){const k=g==='gold'?'#c98a22':g==='red'?'#cf4d63':'#23283f';[4,9].forEach(a=>{R(i+a+1,j+6,2,1,k);R(i+a+1,j+9,2,1,k);R(i+a,j+7,1,2,k);R(i+a+3,j+7,1,2,k)});R(i+8,j+7,1,1,k)}
 if(c==='cap'){R(i+3,j-1,8,1,'#e0526a');R(i+2,j,10,1,'#e0526a');R(i+1,j+1,12,3,'#e0526a');R(i+4,j+1,3,1,'#ff8a9a');R(i+1,j+4,12,1,'#9d3347');R(i+11,j+4,5,1,'#9d3347')}
 if(c==='beanie'){R(i+4,j-2,6,1,'#5f4bb0');R(i+2,j-1,10,2,'#5f4bb0');R(i+1,j+1,12,2,'#5f4bb0');R(i+1,j+3,12,2,'#8d7be0');R(i+6,j-3,2,1,'#fff')}
 if(c==='phones'){R(i+3,j-1,8,1,'#39436b');R(i+2,j,2,2,'#39436b');R(i+1,j+2,1,4,'#39436b');R(i+1,j+6,3,4,'#6fd6b5');R(i+1,j+7,1,2,'#24706a')}}
// draw a figure once, give it a 1px dark outline, reuse it
function stamp(key:string,a:number,b:number,fn:(i:number,j:number)=>void){let out=stamps[key];if(!out){const mk=()=>{const c=document.createElement('canvas');c.width=28;c.height=36;return c};const art=mk(),sil=mk();out=mk();const keep=x;setCtx(art.getContext('2d')!);fn(2,2);setCtx(sil.getContext('2d')!);x.drawImage(art,0,0);x.globalCompositeOperation='source-in';x.fillStyle=O;x.fillRect(0,0,28,36);setCtx(out.getContext('2d')!);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([i,j])=>x.drawImage(sil,i,j));x.drawImage(art,0,0);setCtx(keep);stamps[key]=out}x.drawImage(out,Math.round(a)-2,Math.round(b)-2)}
// just the head, eyes shut, for the pillow
export const resting=(a:number,b:number)=>stamp(['z',COL.h,cfg.hat,cfg.glasses].join(),a,b,(i,j)=>head(i,j,true,COL));
// standing: 22 rows tall, so feet touch the floor (88) when b=66
export function kid(a:number,b:number,o:KidOpts={}){const pal=o.pal||COL,leg=o.legs||'stand',bd=o.body||'down';
 stamp(['k',leg,bd,o.bag,o.bare,o.closed,o.bob,pal.t,pal.h,BLINK,pal===COL].join(),a,b,(i,j)=>{rows(LEGS[leg],i,j+17,pal);let body=BODY[bd];if(!o.bag)body=bd==='up'?UP:noBag(body);if(o.bare)body=body.map(r=>r.replace(/[tTy]/g,'s'));rows(body,i,j+12,pal);head(i,j+(o.bob||0),o.closed,pal)})}
// seated, facing right. b=61 sits on the chair with the shoes on the floor. The legs are as slim and short as the standing ones,
// and each is outlined by itself, so thigh, knee, shin and shoe read apart
const leg=(a:number,b:number,thigh:number,shin:number,cloth:string,shoe:string)=>stamp(['leg',thigh,shin,cloth,shoe].join(),a,b,(u,v)=>{R(u,v,thigh,3,cloth);R(u+thigh-3,v+3,3,shin,cloth);R(u+thigh-3,v+3+shin,5,1,shoe);R(u+thigh-3,v+4+shin,5,1,'#fbf3e4')});
function seated(a:number,b:number,o:SitOpts){const P=o.pal||COL;stamp(['s',o.closed,o.bob,P.t,P.h,BLINK,P===COL].join(),a,b,(i,j)=>{R(i+3,j+17,9,3,P.p);rows(noBag(BODY.down).map(s=>s.replace(/s/g,'.')),i,j+12,P);R(i+3,j+17,9,1,'#241a2e');head(i,j+(o.bob||0),o.closed,P)})}
function legs(a:number,b:number,o:SitOpts,thigh:number){const P=o.pal||COL;leg(a+7,b+16,thigh,5,'#2a3054','#b73d55');seated(a,b,o);leg(a+4,b+17,thigh,4,'#4a5690',P.r)}
export const sitter=(a:number,b:number,o:SitOpts={})=>legs(a,b,o,10);
// the same, with the legs out a little further on the sofa
export const lounger=(a:number,b:number,o:SitOpts={})=>legs(a,b,o,11);
export const mirror=(cx:number,fn:()=>void)=>{x.save();x.translate(cx*2,0);x.scale(-1,1);fn();x.restore()};
// short arm: shoulder -> hand
export function arm(a:number,b:number,hx:number,hy:number,pal?:Pal){const P=pal||COL,pt=(i:number)=>[a+9+(hx-a-9)*i/5,b+13+(hy-b-13)*i/5];for(let i=0;i<=5;i++){const[p,q]=pt(i);R(p-1,q,4,2,O);R(p,q-1,2,4,O)}for(let i=0;i<=4;i++){const[p,q]=pt(i);R(p,q,2,2,P.T)}R(hx,hy,2,2,P.s)}
export function say(s:string,cx:number,y:number){const w=s.length*3+5,l=Math.round(cx-w/2);B(l,y,w,7,'#fbf3e4');R(cx-1,y+8,3,1,'#fbf3e4');R(cx,y+9,1,1,O);word(s,l+3,y+2,'#1f2747')}
export const FRIEND={...COL,t:'#e07b39',T:'#b85a22',h:'#3a2418',H:'#5c3b28'},MUM:Pal={...COL,t:'#8a6fc7',T:'#66509b',h:'#4b4b5e',H:'#8a8a9c'},P2:Pal={...COL,t:'#cf4d63',T:'#9d3347',p:'#2f3352'},P3:Pal={...COL,t:'#4f86c6',T:'#36639a',h:'#111111'};
