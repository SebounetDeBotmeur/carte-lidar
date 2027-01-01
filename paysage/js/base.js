// Outils communs : hasard répétable, textures dessinées au canvas, matières, constructeur de volumes.
import * as THREE from '../three/three.module.min.js';
export {THREE};
export const borne=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
export const hasard=g=>{let s=g>>>0||1;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export const graine=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const toile=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
export function texture(c,rep=true){const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const gris=(v,a=1)=>`rgba(${v},${v},${v},${a})`;
const teinte=(hex,k,r=0)=>{const c=new THREE.Color(hex);const f=v=>borne(Math.round(Math.pow(v,1/2.2)*255*k+r),0,255);return`rgb(${f(c.r)},${f(c.g)},${f(c.b)})`};

/* ---------- textures de feuillage (gris clair, teintées par l'espèce) ---------- */
function feuille(g,x,y,a,L,l,v,nerv){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=gris(v);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.45,-l,L,0);g.quadraticCurveTo(L*.45,l,0,0);g.fill();if(nerv){g.strokeStyle=gris(v*.8);g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.lineTo(L*.9,0);g.stroke()}g.restore()}
const touffe=(n,L,l,R,opt={})=>()=>{const S=256,[c,g]=toile(S),r=hasard(n*7+L);g.strokeStyle=gris(110);g.lineWidth=2.5;
 for(let i=0;i<7;i++){const a=r()*6.28;g.beginPath();g.moveTo(S/2,S/2);g.lineTo(S/2+Math.cos(a)*R*.8,S/2+Math.sin(a)*R*.8);g.stroke()}
 for(let i=0;i<n;i++){const a=r()*6.28,d=Math.sqrt(r())*R,x=S/2+Math.cos(a)*d,y=S/2+Math.sin(a)*d,v=150+(i/n)*70+r()*35,t=a+(r()-.5)*1.8,k=.75+r()*.5;
  if(opt.palme)for(let j=-2;j<=2;j++)feuille(g,x,y,t+j*.55,L*k*(1-Math.abs(j)*.16),l*k,v);else feuille(g,x,y,t,L*k,l*k,v,opt.nerv)}return c};
const DESSINS={
 feu:touffe(95,40,13,98,{nerv:1}),fin:touffe(230,20,7,108),gra:touffe(46,68,22,84,{nerv:1}),lan:touffe(110,52,7,92),era:touffe(60,34,6,98,{palme:1}),
 aig:()=>{const[c,g]=toile(256),r=hasard(5);g.lineCap='round';for(let b=0;b<26;b++){const a=r()*6.28,d=r()*62,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d;for(let i=0;i<26;i++){const t=a+(r()-.5)*2.6,L=24+r()*30;g.strokeStyle=gris(140+r()*100);g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(t)*L,y+Math.sin(t)*L);g.stroke()}}return c},
 sap:()=>{const[c,g]=toile(256,256),r=hasard(9);g.lineCap='round';const br=(x,y,a,L,w)=>{g.strokeStyle=gris(95);g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);g.stroke();for(let d=0;d<L;d+=2.6){const X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d;for(const s of[-1,1]){const t=a+s*(.7+r()*.5),k=11+r()*9;g.strokeStyle=gris(140+r()*105);g.lineWidth=2.2;g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(t)*k,Y+Math.sin(t)*k);g.stroke()}}};
  for(let i=0;i<9;i++){const x=20+i*22,L=(1-Math.abs(i-3)/9)*92;for(const s of[-1,1])br(x,128,s*.95,L,3)}br(0,128,0,236,5);return c},
 pam:()=>{const[c,g]=toile(256,128);g.strokeStyle=gris(130);g.lineWidth=4;g.beginPath();g.moveTo(0,64);g.lineTo(250,64);g.stroke();for(let x=8;x<250;x+=6.5){const L=60*Math.sin(Math.PI*Math.pow(x/262,.62))+3;for(const s of[-1,1])feuille(g,x,64,s*1.22,L,4.6,155+((x*7)%60)+(s>0?25:0))}return c},
 eve:()=>{const[c,g]=toile(256);for(let i=0;i<34;i++){const a=-2.7+i*(5.4/33);feuille(g,128,128,a-1.57,122,6,150+(i%3)*35)}return c},
 pleu:()=>{const[c,g]=toile(128,256),r=hasard(3);for(let k=0;k<7;k++){const x=12+k*17;g.strokeStyle=gris(140);g.lineWidth=1.5;g.beginPath();g.moveTo(x,0);g.lineTo(x,250);g.stroke();for(let y=2;y<244-r()*50;y+=6)feuille(g,x,y,1.57+(r()-.5)*1.5,20,3.6,155+r()*95)}return c},
 ram:()=>{const[c,g]=toile(256),r=hasard(4);const b=(x,y,a,L,w)=>{if(L<9)return;const X=x+Math.cos(a)*L,Y=y+Math.sin(a)*L;g.strokeStyle=gris(150+r()*60);g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();for(let i=0;i<3;i++)b(X,Y,a+(r()-.5)*1.5,L*(.62+r()*.2),w*.66)};for(let i=0;i<5;i++)b(128,150,-1.57+(i-2)*.62,42,5);return c},
 ban:()=>{const[c,g]=toile(256,128);feuille(g,0,64,0,254,96,205,1);g.strokeStyle=gris(150);for(let x=10;x<245;x+=7){g.beginPath();g.moveTo(x,64);g.lineTo(x+18,64-50);g.moveTo(x,64);g.lineTo(x+18,64+50);g.stroke()}return c},
 gun:()=>{const[c,g]=toile(256);g.fillStyle=gris(190);g.beginPath();for(let i=0;i<=72;i++){const a=i/72*6.283,R=(96+16*Math.cos(a*7)+8*Math.cos(a*21))*(i===36?.4:1);g.lineTo(128+Math.cos(a)*R,128+Math.sin(a)*R)}g.fill();g.strokeStyle=gris(235);for(let i=0;i<7;i++){const a=i/7*6.283;g.lineWidth=4;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*105,128+Math.sin(a)*105);g.stroke()}return c},
 nym:()=>{const[c,g]=toile(256);g.fillStyle=gris(200);g.beginPath();g.moveTo(128,128);g.arc(128,128,122,.22,6.06);g.fill();g.strokeStyle=gris(235);g.lineWidth=2;for(let i=1;i<16;i++){const a=i/16*6.28;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*112,128+Math.sin(a)*112);g.stroke()}return c},
 plein:()=>{const[c,g]=toile(256),r=hasard(21);g.fillStyle=gris(125);g.fillRect(0,0,256,256);for(let i=0;i<1500;i++){const x=r()*256,y=r()*256,a=r()*6.28,v=140+i/1500*70+r()*45;for(const X of[x-256,x,x+256])for(const Y of[y-256,y,y+256])if(X>-20&&X<276&&Y>-20&&Y<276)feuille(g,X,Y,a,15,5,v)}return c},
 ecorce:()=>{const[c,g]=toile(128),r=hasard(33);g.fillStyle=gris(190);g.fillRect(0,0,128,128);for(let i=0;i<420;i++){const x=r()*128,y=r()*128;g.strokeStyle=r()<.55?gris(105+r()*50,.6):gris(235,.5);g.lineWidth=1+r()*2.5;for(const Y of[y-128,y,y+128]){g.beginPath();g.moveTo(x,Y);g.lineTo(x+(r()-.5)*5,Y+10+r()*26);g.stroke()}}return c},
 // fleurs
 fp:()=>{const[c,g]=toile(256),r=hasard(6);for(let k=0;k<30;k++){const x=22+r()*212,y=22+r()*212,s=9+r()*6,v=205+r()*50;for(let i=0;i<5;i++){const a=i*1.257+k;g.fillStyle=gris(v);g.beginPath();g.ellipse(x+Math.cos(a)*s*.7,y+Math.sin(a)*s*.7,s*.68,s*.5,a,0,7);g.fill()}g.fillStyle='rgb(215,190,90)';g.beginPath();g.arc(x,y,s*.3,0,7);g.fill()}return c},
 fg:()=>{const[c,g]=toile(256),r=hasard(8);const fl=(x,y,s)=>{for(let k=0;k<3;k++)for(let i=0;i<7-k;i++){const a=i*(6.283/(7-k))+k*.5,d=s*(.62-k*.19);g.fillStyle=gris(188+k*26+r()*14);g.beginPath();g.ellipse(x+Math.cos(a)*d,y+Math.sin(a)*d,s*(.5-k*.09),s*(.36-k*.05),a,0,7);g.fill()}g.fillStyle='rgb(235,205,110)';g.beginPath();g.arc(x,y,s*.13,0,7);g.fill()};fl(128,128,115);return c},
 fgg:()=>{const[c,g]=toile(256),r=hasard(18);const fl=(x,y,s)=>{for(let k=0;k<2;k++)for(let i=0;i<6;i++){const a=i*1.047+k*.5+x,d=s*(.6-k*.25);g.fillStyle=gris(192+k*36+r()*20);g.beginPath();g.ellipse(x+Math.cos(a)*d,y+Math.sin(a)*d,s*(.5-k*.12),s*.36,a,0,7);g.fill()}};for(const[x,y]of[[62,70],[180,60],[126,132],[52,186],[196,184],[128,215],[210,120]])fl(x,y,34);return c},
 fb:()=>{const[c,g]=toile(256),r=hasard(12);g.fillStyle=gris(176);g.fillRect(0,0,256,256);for(let k=0;k<330;k++){const x=r()*256,y=r()*256,v=198+r()*57;for(let i=0;i<4;i++){const a=i*1.57+k;g.fillStyle=gris(v);g.beginPath();g.ellipse(x+Math.cos(a)*7,y+Math.sin(a)*7,7,5.5,a,0,7);g.fill()}g.fillStyle=gris(170);g.fillRect(x-1,y-1,3,3)}return c},
 fe:()=>{const[c,g]=toile(64,256),r=hasard(13);g.strokeStyle=gris(150);g.lineWidth=3;g.beginPath();g.moveTo(32,256);g.lineTo(32,8);g.stroke();for(let y=8;y<236;y+=5){const w=6+20*Math.pow(y/236,.8);for(let i=0;i<4;i++){g.fillStyle=gris(180+r()*75);g.beginPath();g.ellipse(32+(r()-.5)*w*1.7,y+r()*6,6,4.4,r()*3,0,7);g.fill()}}return c},
 fm:()=>{const[c,g]=toile(256);for(let i=0;i<18;i++){const a=i*.349;g.fillStyle=gris(222+(i%2)*33);g.beginPath();g.ellipse(128+Math.cos(a)*78,128+Math.sin(a)*78,46,14,a,0,7);g.fill()}g.fillStyle='rgb(150,105,40)';g.beginPath();g.arc(128,128,37,0,7);g.fill();g.fillStyle='rgb(196,150,56)';g.beginPath();g.arc(124,123,26,0,7);g.fill();return c},
 fo:()=>{const[c,g]=toile(256),r=hasard(15);for(let i=0;i<420;i++){const a=r()*6.28,d=Math.sqrt(r())*112;g.fillStyle=gris(195+r()*60);g.beginPath();g.arc(128+Math.cos(a)*d,128+Math.sin(a)*d,5+r()*4,0,7);g.fill()}return c},
 ft:()=>{const[c,g]=toile(128);for(const[x,v]of[[40,205],[88,205],[64,248]]){g.fillStyle=gris(v);g.beginPath();g.moveTo(64,126);g.quadraticCurveTo(x-34,80,x,4);g.quadraticCurveTo(x+34,80,64,126);g.fill()}return c}
};
const cacheT={};
export const texFeuille=n=>cacheT[n]??=(()=>{const t=texture(DESSINS[n](),n==='plein'||n==='fb'||n==='ecorce');return t})();

/* ---------- textures de matières ---------- */
function pierres(S,rangs,ecart,joint,palette,opt={}){const[c,g]=toile(S),r=hasard(opt.g||31);g.fillStyle=joint;g.fillRect(0,0,S,S);const H=S/rangs;
 for(let j=0;j<rangs;j++){const n=Math.max(2,Math.round((opt.n||rangs*.62)*(1+(r()-.5)*(opt.vn??.3)))),L=[];let tot=0;for(let i=0;i<n;i++){const w=1+(r()-.5)*(opt.vw??.9);L.push(w);tot+=w}let x=opt.quinc?(j%2)*S/n/2:r()*S;
  for(const w0 of L){const w=w0/tot*S,col=palette[Math.floor(r()*palette.length)],k=.86+r()*.26,dj=opt.irr??H*.12;const pts=[];const N=opt.net?4:8;
   for(let i=0;i<N;i++){const a=i/N*6.283+.785;let px=Math.cos(a)*1.42,py=Math.sin(a)*1.42;px=borne(px,-1,1);py=borne(py,-1,1);const rd=opt.net?1:.93+r()*.07;pts.push([px*rd*(w/2-ecart)+(r()-.5)*dj,py*rd*(H/2-ecart)+(r()-.5)*dj])}
   for(const X of[x-S,x,x+S]){const cx=X+w/2,cy=j*H+H/2;if(cx+w<0||cx-w>S)continue;for(const oy of j===0?[0,S]:j===rangs-1?[0,-S]:[0]){const ch=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(cx+p[0],cy+oy+p[1]):g.moveTo(cx+p[0],cy+oy+p[1]));g.closePath()};
    g.save();ch();const gr=g.createLinearGradient(0,cy+oy-H/2,0,cy+oy+H/2);gr.addColorStop(0,teinte(col,k*1.1));gr.addColorStop(1,teinte(col,k*.84));g.fillStyle=gr;g.fill();g.clip();const q=hasard(i32(cx,cy));for(let t=0;t<w*H/22;t++){g.fillStyle=q()<.5?'rgba(255,255,255,.10)':'rgba(20,18,15,.11)';g.fillRect(cx-w/2+q()*w,cy+oy-H/2+q()*H,2+q()*2,2)}g.restore();
    if(!opt.net||opt.bord){g.lineWidth=1.5;g.strokeStyle='rgba(20,16,12,.35)';ch();g.stroke()}}}x+=w}}return c}
const i32=(a,b)=>(a*73856093^b*19349663)|0;
function grain(S,base,n,v,taille=2){const[c,g]=toile(S),r=hasard(44+n);g.fillStyle=base;g.fillRect(0,0,S,S);for(let i=0;i<n;i++){const x=r()*S,y=r()*S,t=taille*(.5+r());g.fillStyle=r()<.5?`rgba(255,250,240,${v*r()})`:`rgba(25,20,14,${v*r()})`;for(const X of[x,x-S])for(const Y of[y,y-S])g.fillRect(X,Y,t,t)}return c}
function cailloux(S,cols,n,t){const[c,g]=toile(S),r=hasard(n);g.fillStyle=teinte(cols[0],.55);g.fillRect(0,0,S,S);for(let i=0;i<n;i++){const x=r()*S,y=r()*S,a=t*(.6+r()*.8),b=a*(.6+r()*.35),q=r()*3,col=teinte(cols[Math.floor(r()*cols.length)],.8+r()*.35);for(const X of[x-S,x,x+S])for(const Y of[y-S,y,y+S]){if(X<-t*2||X>S+t*2||Y<-t*2||Y>S+t*2)continue;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(X+1,Y+1.6,a,b,q,0,7);g.fill();g.fillStyle=col;g.beginPath();g.ellipse(X,Y,a,b,q,0,7);g.fill()}}return c}
function planches(S,n,col,joint='rgba(20,12,6,.75)'){const[c,g]=toile(S),r=hasard(n*3),w=S/n;for(let i=0;i<n;i++){g.fillStyle=teinte(col,.85+r()*.28);g.fillRect(0,i*w,S,w);for(let k=0;k<26;k++){g.strokeStyle=`rgba(40,22,8,${.05+r()*.13})`;g.lineWidth=1+r();const y=i*w+r()*w;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(S*.3,y+(r()-.5)*5,S*.6,y+(r()-.5)*5,S,y);g.stroke()}g.fillStyle=joint;g.fillRect(0,i*w,S,2.5)}return c}
const GR=['#9a9082','#a89a82','#8a8378','#b5a78c','#8f8a80','#a0917a'];
// nom : [dessin, mètres couverts par la texture, rugosité]
const MAT={
 seche:[()=>pierres(512,12,1.2,'#26221c',GR,{irr:5,vn:.5}),2],moellon:[()=>pierres(512,9,3.5,'#a59a86',GR,{irr:7,vn:.4}),2.2],taille:[()=>pierres(512,6,1.6,'#6f6a60',['#a9a39a','#b3ada2','#9d978d'],{net:1,irr:0,vw:.4,quinc:1,n:3}),2.4],
 schiste:[()=>pierres(512,26,1,'#1e2023',['#59606a','#6a6f78','#4c525c','#737277'],{irr:3,n:7,vn:.5}),2],brique:[()=>pierres(512,16,1.6,'#b8ab98',['#9c4e36','#a85a3e','#8d4430','#b0654a'],{net:1,irr:0,vw:.05,vn:0,quinc:1,n:5}),1.1],
 enduit:[()=>grain(256,'#e4dccb',2600,.10),2],chaux:[()=>grain(256,'#d8c39c',2600,.12),2],beton:[()=>grain(256,'#a9a9a5',3500,.12),2.5],
 dalle:[()=>pierres(512,5,3,'#6d6a5c',['#97938a','#a5a097','#8b877f','#b0a99b'],{net:1,irr:3,vw:.5,n:4,vn:.4}),2.6],ardoise:[()=>pierres(512,5,3,'#3a3b38',['#4d545e','#5a616b','#444a54'],{net:1,irr:3,vw:.6,n:4}),2.6],
 pave:[()=>pierres(512,14,2.4,'#5a5548',['#8f8b84','#a09b92','#7f7b75','#a8a093'],{irr:2,vw:.3,vn:0,n:14,quinc:1}),1.6],opus:[()=>pierres(512,6,5,'#8b8572',['#a59b88','#93897a','#b0a48d','#87827a'],{irr:26,n:5,vn:.4}),2.6],
 gravier:[()=>cailloux(512,['#c9bfa9','#b3a890','#ddd3bd','#a09682'],5200,4.4),1.1],galet:[()=>cailloux(512,['#8f8d88','#a7a49c','#6f6e6c','#c2bdb2'],900,12),1.4],sable:[()=>grain(256,'#d3b98a',4200,.13),1.6],
 terre:[()=>cailloux(512,['#5d4632','#6b5039','#4c3828'],3000,4.5),1.6],paillis:[()=>{const[c,g]=toile(512),r=hasard(77);g.fillStyle='#3c2a1c';g.fillRect(0,0,512,512);for(let i=0;i<3600;i++){const x=r()*512,y=r()*512,a=r()*3.14,L=8+r()*16;g.strokeStyle=teinte(['#7a5638','#8d6644','#5e412a','#a07a54'][i%4],.8+r()*.4);g.lineWidth=2+r()*3;for(const X of[x,x-512])for(const Y of[y,y-512]){g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);g.stroke()}}return c},1.5],
 ardoiseP:[()=>cailloux(512,['#4d545e','#5f6670','#3f454e'],2400,7),1.4],stabilise:[()=>grain(256,'#c4ab80',5200,.16),2],
 pelouse:[()=>{const[c,g]=toile(512),r=hasard(5);g.fillStyle='#5c7440';g.fillRect(0,0,512,512);for(let i=0;i<15000;i++){const x=r()*512,y=r()*512;g.strokeStyle=['#657f45','#728a4c','#54693a','#80955a'][i%4];g.lineWidth=1.3;for(const X of[x,x-512])for(const Y of[y,y-512]){g.beginPath();g.moveTo(X,Y);g.lineTo(X+(r()-.5)*7,Y+(r()-.5)*7);g.stroke()}}return c},2],
 bois:[()=>planches(512,4,'#a07a50'),.6],lames:[()=>planches(512,4,'#9d7f5e'),.58],boisgris:[()=>planches(512,4,'#9a958b'),.58],boisbrut:[()=>planches(256,1,'#7d5c3c','rgba(0,0,0,0)'),.5],
 chaume:[()=>planches(256,14,'#a88e5a','rgba(0,0,0,.12)'),.7]};
const COUL={fer:['#23262a',.5,.6],acier:['#6d7278',.45,.7],corten:['#8a4a28',.85,.2],blanc:['#ece9e0',.7],bleu:['#3f5f7a',.65],vertfonce:['#28493a',.65],terrecuite:['#b0623c',.85],granit:['#a39c90',.92],granitf:['#857f76',.95],bronze:['#4d5a48',.5,.5],noir:['#17181a',.6],tissu:['#e9e0cb',.95],rouge:['#a5352c',.8],
 lampe:['#ffe2a8',.4],braise:['#ff7a2a',.6],ecorce:['#6b5844',1],bouleau:['#e6e2d8',.95],terreau:['#3a2a1e',1],feuillage:['#4f7a35',1],mousse:['#7a8f3a',1]};
const cacheM={},CLARTE=new Set();let manoirMur=null;
export const poserGranitManoir=t=>{manoirMur=t;if(cacheM.manoir){cacheM.manoir.map=t;cacheM.manoir.needsUpdate=true}};
export function matiere(n){if(cacheM[n])return cacheM[n];let m;
 if(n==='manoir')m=new THREE.MeshStandardMaterial({map:manoirMur||texture(MAT.moellon[0]()),roughness:1});
 else if(MAT[n]){const t=texture(MAT[n][0]());m=new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:1.2,roughness:.95})}
 else if(n==='verre')m=new THREE.MeshStandardMaterial({color:'#cfe3e6',transparent:true,opacity:.24,roughness:.08,metalness:.1,side:2,depthWrite:false});
 else if(n==='bache')m=new THREE.MeshStandardMaterial({color:'#f1f5f2',transparent:true,opacity:.42,roughness:.45,side:2,depthWrite:false});
 else if(n==='eau')m=new THREE.MeshStandardMaterial({color:'#2f5660',roughness:.06,metalness:.25,transparent:true,opacity:.8});
 else if(n==='haie'){const t=texFeuille('plein');m=new THREE.MeshLambertMaterial({map:t,color:'#8db36a'})}
 else{const c=COUL[n]||COUL.granit;m=new THREE.MeshStandardMaterial({color:c[0],roughness:c[1],metalness:c[2]||0});if(n==='lampe'||n==='braise'){m.emissive.set(c[0]);m.emissiveIntensity=.15;CLARTE.add(m)}}
 m.name=n;return cacheM[n]=m}
export const nuit=k=>{matiere('lampe');matiere('braise');for(const m of CLARTE)m.emissiveIntensity=.15+k*2.6};
export const echelleMat=n=>n==='manoir'?4:MAT[n]?.[1]||1;

/* ---------- constructeur : range des triangles par matière puis rend un groupe ---------- */
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export class Lot{
 constructor(){this.m=new Map}
 d(n){let o=this.m.get(n);if(!o)this.m.set(n,o={p:[],n:[],u:[]});return o}
 tri(mat,a,b,c,uv,n){const o=this.d(mat);if(!n){const e=b[0]-a[0],f=b[1]-a[1],g=b[2]-a[2],h=c[0]-a[0],i=c[1]-a[1],j=c[2]-a[2];n=[f*j-g*i,g*h-e*j,e*i-f*h];const l=Math.hypot(...n)||1;n=n.map(v=>v/l)}
  if(!uv){const k=1/echelleMat(mat),ax=Math.abs(n[1])>.6?0:Math.abs(n[0])>Math.abs(n[2])?1:2;uv=[a,b,c].map(p=>ax===0?[p[0]*k,p[2]*k]:ax===1?[p[2]*k,p[1]*k]:[p[0]*k,p[1]*k])}
  for(const[i,q]of[a,b,c].entries()){o.p.push(q[0],q[1],q[2]);o.n.push(n[0],n[1],n[2]);o.u.push(uv[i][0],uv[i][1])}}
 quad(mat,a,b,c,d,uv){this.tri(mat,a,b,c,uv&&[uv[0],uv[1],uv[2]]);this.tri(mat,a,c,d,uv&&[uv[0],uv[2],uv[3]])}
 geo(mat,g,m4){g=g.index?g.toNonIndexed():g;if(m4)g.applyMatrix4(m4);const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,o=this.d(mat),k=1/echelleMat(mat);for(let i=0;i<P.count;i++){o.p.push(P.getX(i),P.getY(i),P.getZ(i));o.n.push(N.getX(i),N.getY(i),N.getZ(i));o.u.push(U?U.getX(i)*k*2:0,U?U.getY(i)*k*2:0)}return this}
 // boîte de centre (x,z), posée à y, tournée de r autour de la verticale ; UV en mètres
 boite(mat,x,y,z,lx,ly,lz,r=0,inc=0){const c=Math.cos(r),s=Math.sin(r),f=(a,b,e)=>{let X=a*lx/2,Y=b*ly,Z=e*lz/2;if(inc){const q=Y;Y=q*Math.cos(inc)-X*Math.sin(-inc);X=X*Math.cos(inc)-q*Math.sin(inc)}return[x+X*c+Z*s,y+Y,z-X*s+Z*c]};const k=1/echelleMat(mat),q=(a,b,e,d,w,h)=>this.quad(mat,a,b,e,d,w>=h?[[0,0],[w*k,0],[w*k,h*k],[0,h*k]]:[[0,0],[0,w*k],[h*k,w*k],[h*k,0]]);
  const A=f(-1,0,1),B=f(1,0,1),C=f(1,0,-1),D=f(-1,0,-1),E=f(-1,1,1),F=f(1,1,1),G=f(1,1,-1),H=f(-1,1,-1);q(A,B,F,E,lx,ly);q(B,C,G,F,lz,ly);q(C,D,H,G,lx,ly);q(D,A,E,H,lz,ly);q(E,F,G,H,lx,lz);q(D,C,B,A,lx,lz);return this}
 cyl(mat,x,y,z,r0,r1,h,n=12){return this.geo(mat,new THREE.CylinderGeometry(r1,r0,h,n),new THREE.Matrix4().makeTranslation(x,y+h/2,z))}
 sph(mat,x,y,z,r,ky=1,d=2){return this.geo(mat,new THREE.SphereGeometry(r,6+d*4,4+d*3),new THREE.Matrix4().makeScale(1,ky,1).setPosition(x,y,z))}
 tour(mat,x,y,z,prof,n=20){return this.geo(mat,new THREE.LatheGeometry(prof.map(p=>new THREE.Vector2(p[0],p[1])),n),new THREE.Matrix4().makeTranslation(x,y,z))}
 // barre d'un point à un autre
 barre(mat,a,b,r=.03,n=6){const A=V(...a),B=V(...b),d=B.clone().sub(A),L=d.length();if(L<1e-4)return this;const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize());return this.geo(mat,new THREE.CylinderGeometry(r,r,L,n),new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),q,V(1,1,1)))}
 fini(ombre=true){const G=new THREE.Group;for(const[n,o]of this.m){if(!o.p.length)continue;const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(o.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(o.u,2));const m=new THREE.Mesh(g,matiere(n)),tr=m.material.transparent;m.castShadow=ombre&&!tr;m.receiveShadow=!tr||n==='eau';G.add(m)}return G}
}
export const vider=o=>{o.traverse(m=>{if(m.geometry&&!m.userData.garde)m.geometry.dispose()});o.removeFromParent()};
