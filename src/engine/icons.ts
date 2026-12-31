// app tiles (28x28) and small icons (12x12), all original pixel art
function px(c:CanvasRenderingContext2D){const x=c;const R=(a:number,b:number,w:number,h:number,k:string)=>{x.fillStyle=k;x.fillRect(a,b,w,h)};
 const rr=(a:number,b:number,w:number,h:number,k:string,r=2)=>{for(let j=0;j<h;j++){const d=Math.min(j,h-1-j),i=d<r?[r,1,0,0][Math.min(d,3)]||(d===0?r:d<r?1:0):0;R(a+i,b+j,w-i*2,1,k)}};
 const box=(a:number,b:number,w:number,h:number,f:string,o='#070a16',r=2)=>{rr(a-1,b-1,w+2,h+2,o,r+1);rr(a,b,w,h,f,r)};
 const cut=(a:number,b:number,r:number)=>{x.save();x.globalCompositeOperation='destination-out';disc(a,b,r,'#000');x.restore()};const disc=(a:number,b:number,r:number,k:string)=>{for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j)+.5);R(a-w,b+j,w*2+1,1,k)}};
 return{R,rr,box,disc,cut}}
export type AppName='Projects'|'Skills'|'Inbox'|'Game'|'Terminal'|'Browser'|'Tasks'|'Bin'|'Camera'|'Backup'|'Hobbies'|'Notepad';
const TILE:Record<AppName,[string,string]>={Projects:['#ffb648','#e8862e'],Skills:['#53c9a8','#2b8f7c'],Inbox:['#6aa8ee','#3f6fc4'],Game:['#ef6f6c','#b9434f'],Terminal:['#3b4470','#1d2347'],Browser:['#8d7be0','#5f4bb0'],Tasks:['#f27ba0','#c04a78'],Bin:['#8b95b8','#5d6689'],Camera:['#4fc3d9','#2a879f'],Backup:['#f4c04a','#c98a22'],Hobbies:['#8fd46a','#4f9c3f'],Notepad:['#e9a15c','#b96a34']};
const ART:Record<AppName,(p:ReturnType<typeof px>,read?:boolean)=>unknown>={
Projects({R,box}){box(5,7,8,4,'#ffd166');box(5,10,18,12,'#e8a33a');box(8,8,13,9,'#fff8e8','#070a16',1);R(10,10,9,1,'#c9b486');R(10,12,7,1,'#c9b486');box(5,13,18,9,'#ffd166');R(5,13,18,2,'#ffe9a8');R(5,20,18,2,'#e8a33a');R(18,16,3,3,'#fff8e8')},
Skills({R,box}){box(7,7,14,14,'#eafff8');R(9,9,10,10,'#bfeee0');R(13,9,2,7,'#1d857d');R(11,13,6,2,'#1d857d');R(12,15,4,2,'#1d857d');R(9,18,10,2,'#24706a');[5,9,13,17].forEach(a=>{R(a+1,4,2,2,'#eafff8');R(a+1,22,2,2,'#eafff8')})},
Inbox({R,box},read){box(5,8,18,13,'#fbf3e4');for(let i=0;i<9;i++){R(5+i,9+i*.75|0,2,1,'#b9a98a');R(21-i,9+i*.75|0,2,1,'#b9a98a')}R(5,19,18,2,'#e6dcc6');if(!read){box(18,5,6,6,'#ff5d6c');R(20,7,2,2,'#fff')}},
Game({R,box}){box(8,5,12,18,'#d9ceb2');box(10,7,8,16,'#a9603a','#4a2618',1);R(11,9,6,5,'#8c4b2e');R(11,16,6,5,'#8c4b2e');R(16,15,2,2,'#ffd166');R(18,21,4,2,'#fff3');R(5,23,18,2,'#6fd6b5')},
Terminal({R,box}){box(5,7,18,15,'#0b0f26','#070a16');R(5,7,18,3,'#39436b');R(7,8,1,1,'#ff6b6b');R(9,8,1,1,'#ffd166');R(11,8,1,1,'#6fd6b5');[[8,13],[10,15],[8,17]].forEach(([a,b])=>R(a,b,2,2,'#6fd6b5'));R(13,18,7,2,'#eef2ff')},
Browser({R,disc}){disc(14,14,10,'#070a16');disc(14,14,9,'#8fd3e8');disc(14,14,7,'#5fa8e0');R(8,9,6,4,'#6fd6b5');R(10,13,4,3,'#6fd6b5');R(16,15,5,4,'#6fd6b5');R(17,8,3,3,'#6fd6b5');R(13,5,2,19,'#eef2ff88');R(5,13,19,2,'#eef2ff88');R(9,7,3,2,'#fff')},
Tasks({R,box}){box(5,6,18,16,'#fbf3e4');R(5,6,18,3,'#e6dcc6');([[7,6,'#24706a'],[11,10,'#ef6f6c'],[15,4,'#ffb648'],[19,8,'#5f4bb0']] as [number,number,string][]).forEach(([a,h,k])=>{R(a,20-h,3,h,k);R(a,20-h,3,1,'#fff6')})},
Bin({R,box}){box(8,10,12,13,'#e6ecff','#070a16',1);[10,13,16].forEach(a=>R(a,12,2,9,'#8b95b8'));box(6,7,16,2,'#fbf3e4','#070a16',0);box(11,4,6,2,'#fbf3e4','#070a16',0)},
Camera({R,box,disc}){box(9,6,10,4,'#39436b');box(4,9,20,13,'#eef2ff');R(4,9,20,3,'#39436b');R(4,19,20,3,'#c3c9e6');disc(14,15,6,'#070a16');disc(14,15,5,'#2b3763');disc(14,15,3,'#5fc7e8');R(12,13,2,2,'#fff');R(20,10,2,1,'#ffd166');R(6,7,3,2,'#ef6f6c')},
Backup({R,box}){box(6,6,16,17,'#3f6fc4');R(9,6,10,7,'#dfe4f6');R(15,7,3,5,'#3f6fc4');box(9,15,10,8,'#fbf3e4','#070a16',0);R(11,17,6,1,'#ef6f6c');R(11,19,6,1,'#b9a98a');R(6,6,1,17,'#7fa8ee')},
Hobbies({R,box,disc}){for(let i=0;i<9;i++)R(6+i,18-i,5,5,'#070a16');for(let i=0;i<9;i++)R(7+i,19-i,3,3,'#e0a84e');R(5,21,4,4,'#070a16');R(6,22,2,2,'#8c4f2c');
disc(19,19,5,'#070a16');disc(19,19,4,'#ef5d6c');R(19,15,1,9,'#fbf3e4');box(20,4,2,9,'#fbf3e4','#070a16',0);box(17,11,4,3,'#fbf3e4','#070a16',1);R(22,5,3,2,'#fbf3e4')},
Notepad({R,box}){box(6,6,14,17,'#fbf3e4');R(6,6,14,3,'#6aa8ee');[8,11,14,17].forEach(a=>R(a,4,1,4,'#070a16'));[12,15,18].forEach(a=>R(8,a,10,1,'#c9b486'));R(9,6,1,17,'#e8707a');R(11,11,6,1,'#1f2747');
for(let i=0;i<9;i++){R(15+i,20-i,4,4,'#070a16')}for(let i=0;i<9;i++)R(16+i,21-i,2,2,'#ffd166');R(14,23,2,2,'#070a16');R(23,11,3,3,'#ef6f6c')}};
export function drawTile(ctx:CanvasRenderingContext2D,name:AppName,a:number,b:number,plain?:boolean,read?:boolean){ctx.save();ctx.translate(a,b);const p=px(ctx),[top,bot]=TILE[name];
 if(!plain){p.rr(2,4,26,25,'#0004',3);p.box(1,1,26,26,bot,'#070a16',3);p.rr(1,1,26,21,top,3);p.R(4,2,20,1,'#ffffff66');p.R(2,4,1,14,'#ffffff30')}
 ART[name](p,read);ctx.restore()}
export const MINI={
info:(p:ReturnType<typeof px>)=>{p.R(5,1,3,3,'#070a16');p.R(4,5,4,2,'#070a16');p.R(5,7,3,3,'#070a16');p.R(4,10,5,2,'#070a16')},
deep:(p:ReturnType<typeof px>)=>{p.disc(6,6,5,'#f4efd0');p.cut(9,3,4)},lights:(p:ReturnType<typeof px>)=>{p.R(4,1,4,1,'#ffd166');p.R(3,2,6,4,'#ffd166');p.R(4,6,4,2,'#e0a23e');p.R(4,8,4,2,'#c3c9e6');p.R(5,10,2,1,'#8b95b8')},
sleep:(p:ReturnType<typeof px>)=>{const k='#b9c4ff';p.R(1,5,5,1,k);p.R(4,6,1,1,k);p.R(3,7,1,1,k);p.R(2,8,1,1,k);p.R(1,9,5,1,k);p.R(7,1,4,1,'#fff');p.R(9,2,1,1,'#fff');p.R(8,3,1,1,'#fff');p.R(7,4,4,1,'#fff')},
shower:(p:ReturnType<typeof px>)=>{p.R(2,1,6,1,'#c3c9e6');p.R(7,2,1,2,'#c3c9e6');p.R(3,3,8,2,'#8b95b8');[[3,6],[6,7],[9,6],[4,9],[8,10]].forEach(([a,b])=>p.R(a,b,1,2,'#8fd3e8'))},
brush:(p:ReturnType<typeof px>)=>{p.R(1,7,10,2,'#5fa8e0');p.R(7,4,4,2,'#fff');p.R(7,6,4,1,'#c3c9e6');p.R(8,3,3,1,'#6fd6b5')},
food:(p:ReturnType<typeof px>)=>{p.R(1,6,10,2,'#fbf3e4');p.R(2,8,8,2,'#d9ceb2');p.disc(4,5,2,'#fff');p.disc(8,5,2,'#fff');p.R(5,1,1,2,'#c3c9e6');p.R(7,2,1,2,'#c3c9e6')},
bag:(p:ReturnType<typeof px>)=>{p.R(4,1,4,2,'#8c4f2c');p.box(2,4,8,7,'#b8703f','#070a16',1);p.R(2,6,8,1,'#8c4f2c');p.R(5,6,2,2,'#ffd166')},
lunch:(p:ReturnType<typeof px>)=>{p.disc(6,6,5,'#eef2ff');p.disc(6,6,3,'#c3c9e6');p.disc(5,5,2,'#f2b33d');p.R(7,6,2,2,'#2f8a4e')},
friends:(p:ReturnType<typeof px>)=>{p.disc(4,4,2,'#f0b48a');p.disc(9,5,2,'#f0b48a');p.R(2,7,5,4,'#2bb3a3');p.R(7,8,5,3,'#ef6f6c')},
dinner:(p:ReturnType<typeof px>)=>{p.R(1,6,10,2,'#e0a84e');p.R(2,8,8,2,'#b8703f');p.R(2,5,8,1,'#fbf3e4');p.disc(6,4,2,'#ef6f6c');p.R(10,1,1,5,'#c3c9e6')},
phone:(p:ReturnType<typeof px>)=>{p.box(3,1,6,10,'#111827','#070a16',1);p.R(4,3,4,6,'#8fd3e8');p.R(5,4,2,2,'#ffd166');p.R(5,10,2,1,'#c3c9e6')},
desk:(p:ReturnType<typeof px>)=>{p.box(1,1,10,7,'#2b3763','#070a16',1);p.R(2,2,8,5,'#8fd3e8');p.R(3,3,4,1,'#fff');p.R(5,9,2,2,'#c3c9e6');p.R(3,11,6,1,'#c3c9e6')},
live:(p:ReturnType<typeof px>)=>{p.disc(6,6,5,'#ef6f6c');p.disc(6,6,3,'#fbf3e4');p.disc(6,6,1,'#ef6f6c')},
sun:(p:ReturnType<typeof px>)=>{p.disc(6,6,3,'#ffd166');[[6,0],[6,11],[0,6],[11,6],[2,2],[10,2],[2,10],[10,10]].forEach(([a,b])=>p.R(a,b,1,1,'#ffd166'))},
moon:(p:ReturnType<typeof px>)=>{p.disc(6,6,5,'#8a6fc7');p.cut(9,3,4)},
close:(p:ReturnType<typeof px>)=>{for(let i=2;i<10;i++){p.R(i,i,2,1,'#fff');p.R(10-i,i,2,1,'#fff')}},
sound:(p:ReturnType<typeof px>)=>{const k='#eef2ff';p.R(1,4,2,4,k);p.R(3,3,1,6,k);p.R(4,2,1,8,k);p.R(5,1,1,10,k);p.R(7,4,1,4,'#6fd6b5');p.R(9,2,1,8,'#6fd6b5')},
mute:(p:ReturnType<typeof px>)=>{const k='#8b95b8';p.R(1,4,2,4,k);p.R(3,3,1,6,k);p.R(4,2,1,8,k);p.R(5,1,1,10,k);for(let i=0;i<4;i++){p.R(7+i,4+i,1,1,'#ff6b6b');p.R(10-i,4+i,1,1,'#ff6b6b')}},
min:(p:ReturnType<typeof px>)=>{p.R(2,8,8,2,'#070a16')},
max:(p:ReturnType<typeof px>)=>{const k='#070a16';p.R(2,2,8,2,k);p.R(2,4,1,6,k);p.R(9,4,1,6,k);p.R(2,9,8,1,k)},
restore:(p:ReturnType<typeof px>)=>{const k='#070a16';p.R(4,1,7,2,k);p.R(10,3,1,5,k);p.R(8,7,2,1,k);p.R(1,4,7,2,k);p.R(1,6,1,5,k);p.R(7,6,1,5,k);p.R(1,10,7,1,k)},
windows:(p:ReturnType<typeof px>)=>{p.box(1,1,7,7,'#3b4470','#070a16',1);p.R(1,1,7,2,'#ffd166');p.box(4,4,7,7,'#eef2ff','#070a16',1);p.R(4,4,7,2,'#6fd6b5');p.R(5,8,4,1,'#8b95b8')},
os:(p:ReturnType<typeof px>)=>{p.R(0,0,12,10,'#070a16');p.R(1,1,10,8,'#f4efd0');p.R(2,2,8,6,'#121833');['###','..#','###','#..','###'].forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')p.R(2+x,2+y,1,1,'#6fd6b5')}));['###','#..','###','#.#','###'].forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')p.R(7+x,2+y,1,1,'#ffd166')}));p.R(4,10,4,1,'#b9b48f');p.R(2,11,8,1,'#f4efd0')}};
export type MiniName=keyof typeof MINI;
export function drawMini(ctx:CanvasRenderingContext2D,name:MiniName){ctx.clearRect(0,0,12,12);MINI[name](px(ctx))}
