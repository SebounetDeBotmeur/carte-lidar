// Relief : sol relevé (base) + terrassements (delta) + creux des bassins et escaliers = H. x vers l'est, y vers le nord, mètres.
import{THREE,borne,texture,matiere}from'./base.js';
// Grille : colonnes d'ouest en est depuis X0, lignes du nord au sud depuis Y1. Les valeurs correspondent à outils/propriete.py.
export const X0=-240,Y1=136,PAS=.5,NX=897,NY=1153,X1=X0+(NX-1)*PAS,Y0=Y1-(NY-1)*PAS;
export const col=x=>(x-X0)/PAS,lig=y=>(Y1-y)/PAS;
export const surCarte=(x,y,m=1)=>x>X0+m&&x<X1-m&&y>Y0+m&&y<Y1-m;
export const T={base:null,delta:new Float32Array(NX*NY),H:new Float32Array(NX*NY),z0:0,creux:[],info:null,occupe:new Uint8Array(NX*NY),fond:new Uint8Array(NX*NY),plan:null};
const octets=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);return u};
const lire=(b64,n)=>{const u=octets(b64),o=new Float32Array(n),v=new DataView(u.buffer);for(let i=0;i<n;i++)o[i]=v.getInt16(i*2,true)/100;return o};
// relief compact : écart au plan des trois voisins, en centimètres, un octet (128 annonce deux octets)
const deplier=b64=>{const u=octets(b64),q=new Int32Array(NX*NY);let c=0;for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++,k++){let d=u[c++];if(d===128){d=u[c]|u[c+1]<<8;c+=2;d=d<<16>>16}else d=d<<24>>24;q[k]=d+(i?q[k-1]:0)+(j?q[k-NX]:0)-(i&&j?q[k-NX-1]:0)}return Float32Array.from(q,v=>v/100)};
export const occupe=(x,y)=>T.occupe[Math.round(lig(y))*NX+Math.round(col(x))]>0;
export const dedans=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
export const distSeg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?borne(((x-a[0])*dx+(y-a[1])*dy)/l,0,1):0;return[Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t),t]};
export const distLigne=(P,x,y,ferme)=>{let m=1e9;for(let i=ferme?0:1;i<P.length;i++)m=Math.min(m,distSeg(x,y,P[(i+P.length-1)%P.length],P[i])[0]);return m};
export const boite=P=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y]of P){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return[a,b,c,d]};
export const aire=P=>{let s=0;for(let i=0;i<P.length;i++){const[a,b]=P[i],[c,d]=P[(i+1)%P.length];s+=a*d-c*b}return s/2};
export const longueur=P=>{let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s};
const interp=(A,x,y)=>{const u=borne(col(x),0,NX-1.001),v=borne(lig(y),0,NY-1.001),i=Math.floor(u),j=Math.floor(v),fu=u-i,fv=v-j,k=j*NX+i,a=A[k],d=A[k+1],b=A[k+NX],c=A[k+NX+1];return fu+fv<=1?a+fu*(d-a)+fv*(b-a):c+(1-fu)*(b-c)+(1-fv)*(d-c)};
export const sol=(x,y)=>interp(T.H,x,y);
// relief avant bassins et escaliers : pour poser leurs niveaux sans boucle
const S0=new Float32Array(NX*NY);export const solNu=(x,y)=>interp(S0,x,y);
export const pente=(x,y,d=1)=>{const gx=(sol(x+d,y)-sol(x-d,y))/2/d,gy=(sol(x,y+d)-sol(x,y-d))/2/d;return{gx,gy,p:Math.hypot(gx,gy)}};
export let loin;
export const U={courbes:{value:0},cible:{value:new THREE.Vector3},zone:{value:new THREE.Vector4(0,0,0,0)},limite:{value:1},chemins:{value:1},trou:{value:new THREE.Vector4},trouR:{value:new THREE.Vector2(0,1)},photo:{value:null}};
let hTex,nTex,carreaux=[];const CELL=128,GEO={};
// carreau de 64 m : même forme partout, la hauteur vient d'une texture ; une jupe cache les joints entre finesses
function forme(p){if(GEO[p])return GEO[p];const n=CELL/p,P=[],J=[],I=[],k=(i,j)=>j*(n+1)+i;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){P.push(i*p*PAS,0,j*p*PAS);J.push(0)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=k(i,j),b=k(i,j+1),c=k(i+1,j+1),d=k(i+1,j);I.push(a,b,d,b,c,d)}
 const bord=(L)=>{for(let q=0;q<L.length-1;q++){const a=L[q],b=L[q+1],s=P.length/3;for(const v of[a,b]){P.push(P[v*3],0,P[v*3+2]);J.push(1)}I.push(a,s,b,b,s,s+1)}},R=Array.from({length:n+1},(_,i)=>i);bord(R.map(i=>k(n-i,0)));bord(R.map(i=>k(i,n)));bord(R.map(i=>k(0,i)));bord(R.map(i=>k(n,n-i)));
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('jupe',new THREE.Float32BufferAttribute(J,1));g.setIndex(I);return GEO[p]=g}
const TETE=`uniform highp sampler2D uH;uniform sampler2D uN;attribute float jupe;varying vec3 vP;
 ivec2 caseDe(vec3 p){return clamp(ivec2(round((modelMatrix*vec4(p,1.)).xz*${(1/PAS).toFixed(1)}-vec2(${(X0/PAS).toFixed(1)},${(-Y1/PAS).toFixed(1)}))),ivec2(0),ivec2(${NX-1},${NY-1}));}`;
const LEVE=`#include <begin_vertex>
 transformed.y=texelFetch(uH,caseDe(position),0).r-jupe*2.;vP=(modelMatrix*vec4(transformed,1.)).xyz;`;
const TROU=`if(uTr.z>0.){vec2 dt=vP.xz-uTr.xy;vec2 lt=vec2(dt.x*uTr2.x-dt.y*uTr2.y,dt.x*uTr2.y+dt.y*uTr2.x);if(abs(lt.x)<uTr.z&&abs(lt.y)<uTr.w)discard;}`;
export function initTerrain(d,scene){T.info=d;T.z0=d.z0;T.base=deplier(d.sol);if(d.nx!==NX||d.ny!==NY)throw Error('grille');
 {let k=0;for(let i=0;i<d.occupe.length;i+=2){k+=d.occupe[i];T.occupe.fill(1,k,k+=d.occupe[i+1])}}
 for(const b of d.bat)remplir(b.p,k=>T.occupe[k]=1);
 T.plan=dessinerPlan(d);
 hTex=new THREE.DataTexture(T.H,NX,NY,THREE.RedFormat,THREE.FloatType);nTex=new THREE.DataTexture(new Uint8Array(NX*NY*4),NX,NY);nTex.magFilter=nTex.minFilter=THREE.LinearFilter;const pTex=new THREE.DataTexture(T.plan,NX,NY);pTex.magFilter=THREE.LinearFilter;pTex.minFilter=THREE.LinearMipmapLinearFilter;pTex.generateMipmaps=true;pTex.anisotropy=8;pTex.needsUpdate=true;
 const t=matiere('pelouse').map,tt=matiere('terre').map,uni=s=>Object.assign(s.uniforms,{uH:{value:hTex},uN:{value:nTex},uPl:{value:pTex},uT:{value:tt},uC:U.courbes,uZ:U.zone,uLi:U.limite,uCh:U.chemins,uTr:U.trou,uTr2:U.trouR,uPh:U.photo});
 const m=new THREE.MeshStandardMaterial({map:t,roughness:1});m.onBeforeCompile=s=>{uni(s);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+TETE).replace('#include <beginnormal_vertex>','vec4 nn=texelFetch(uN,caseDe(position),0);vec2 nh=nn.xy*2.-1.;vec3 objectNormal=vec3(nh.x,sqrt(max(.01,1.-dot(nh,nh))),nh.y);').replace('#include <uv_vertex>','').replace('#include <begin_vertex>',LEVE);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
  uniform sampler2D uT,uN,uPl,uPh;uniform float uC,uLi,uCh;uniform vec4 uZ,uTr;uniform vec2 uTr2;varying vec3 vP;float eauF=0.;vec3 nM=vec3(0.,1.,0.);
  float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`)
  .replace('#include <map_fragment>',`${TROU}
  vec2 q=vP.xz;vec2 uvP=(q*${(1/PAS).toFixed(1)}-vec2(${(X0/PAS).toFixed(1)},${(-Y1/PAS).toFixed(1)})+.5)/vec2(${NX}.,${NY}.);vec4 nt=texture2D(uN,uvP),pl=texture2D(uPl,uvP);vec2 nh=nt.xy*2.-1.;nM=vec3(nh.x,sqrt(max(.01,1.-dot(nh,nh))),nh.y);float vNu=nt.z;
  float g=ns(q*.09)*.55+ns(q*.33)*.3+ns(q*1.7)*.15;
  vec3 herbe=mix(texture2D(map,q*.5).rgb,texture2D(map,q*.137).rgb,.45);herbe*=mix(vec3(.78,.84,.7),vec3(1.22,1.12,1.02),g);
  vec3 terre=texture2D(uT,q*.45).rgb*vec3(.95,.9,.82);float bois=smoothstep(.15,.8,pl.a+(g-.5)*.5);herbe=mix(herbe,mix(terre*vec3(1.,.9,.72),herbe*.75,.42),bois*.8);
  float roc=smoothstep(.80,.66,normalize(nM).y+(.5-g)*.12);
  vec3 cc=mix(herbe,terre,max(roc*.85,vNu));
  float ww=max(fwidth(q.x)+fwidth(q.y),.02)*.09;
  float chm=smoothstep(.5-ww,.5+ww+.02,pl.r+(g-.5)*.05)*uCh*(1.-vNu);cc=mix(cc,mix(terre,vec3(.42,.35,.25),.6)*(.72+g*.5),chm*.88);
  eauF=smoothstep(.5-ww,.5+ww,pl.g)*uCh;cc=mix(cc,mix(vec3(.035,.10,.11),vec3(.07,.19,.21),ns(q*.8)),eauF*.94);
  if(uC>.5){float a=vP.y+${d.z0.toFixed(2)};float w=fwidth(a);float l1=1.-smoothstep(0.,1.2,abs(fract(a+.5)-.5)/w);float l5=1.-smoothstep(0.,2.4,abs(fract(a/5.+.5)-.5)*5./w);cc=mix(cc,vec3(.98,.95,.85),max(l1*.42*step(w,.5),l5*.85));}
  if(uLi>.5){float s=(textureLod(uPl,uvP,0.).b-.5)*8.,w=clamp(fwidth(q.x)+fwidth(q.y),.01,1.1);vec3 ph=texture2D(uPh,vec2((q.x+912.)/1792.,(744.-q.y)/1792.)).rgb;cc=mix(cc,mix(ph,vec3(dot(ph,vec3(.34)))*vec3(.9,1.1,.62),.35)*2.3*(.92+g*.16),(1.-smoothstep(-.3,.3,s))*.97*(1.-chm)*(1.-eauF));float lg=max(.12,w*.9);cc=mix(cc,vec3(1.,.13,.62),1.-smoothstep(lg,lg+w,abs(s)));}
  if(uZ.w>0.){float dd=length(q-uZ.xy)-uZ.z;float w=fwidth(length(q-uZ.xy));float an=1.-smoothstep(0.,1.6,abs(dd)/w);cc=mix(cc,vec3(1.,.42,.62),max(an,step(dd,0.)*.13));}
  diffuseColor.rgb*=cc;`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(1.,.22,eauF);').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(mix(nM,vec3(0.,1.,0.),eauF*.8),0.)).xyz);')};
 const prof=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:2});prof.onBeforeCompile=s=>{uni(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+TETE).replace('#include <begin_vertex>',LEVE);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uTr;uniform vec2 uTr2;varying vec3 vP;').replace('#include <map_fragment>',TROU)};
 for(let j=0;j<(NY-1)/CELL;j++)for(let i=0;i<(NX-1)/CELL;i++){const q=new THREE.Mesh(forme(4),m);q.customDepthMaterial=prof;q.position.set(X0+i*CELL*PAS,0,-Y1+j*CELL*PAS);q.castShadow=q.receiveShadow=true;q.userData={i,j,p:4,fin:0};q.boundingSphere=new THREE.Sphere;carreaux.push(q);scene.add(q)}
 // lointain : sol et cime des bois, tous les 16 m, calé sur le bord du relief fin
 const L=d.loin,n=L.n,D=(n-1)*L.pas/2,s=lire(L.sol,n*n),h=lire(L.dessus,n*n),p=[],c=[],ix=[];
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=L.x-D+i*L.pas,y=L.y+D-j*L.pas,k=j*n+i,b=h[k]-s[k],bord=x>=X0&&x<=X1&&y>=Y0&&y<=Y1,bois=b>3&&!bord;p.push(x,bord?interp(T.base,x,y)-.25:s[k]-.3,-y);const v=.75+((i*7919+j*104729)%100)/260;c.push(...(bois?[.06*v,.095*v,.045*v]:[.19*v,.225*v,.11*v]))}
 for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const x=L.x-D+(i+.5)*L.pas,y=L.y+D-(j+.5)*L.pas;if(x>X0&&x<X1&&y>Y0&&y<Y1)continue;const a=j*n+i;ix.push(a,a+n,a+1,a+1,a+n,a+n+1)}
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();loin=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));scene.add(loin);calculer(true)}
// remplit les cases d'un polygone
export function remplir(P,f){const[a,b,c,d]=boite(P);for(let j=Math.max(0,Math.ceil(lig(d)));j<=Math.min(NY-1,Math.floor(lig(b)));j++){const y=Y1-j*PAS,X=[];for(let i=0,q=P.length-1;i<P.length;q=i++){const[u,v]=P[i],[w,z]=P[q];if((v>y)!==(z>y))X.push((w-u)*(y-v)/(z-v)+u)}X.sort((s,t)=>s-t);for(let q=0;q+1<X.length;q+=2)for(let i=Math.max(0,Math.ceil(col(X[q])));i<=Math.min(NX-1,Math.floor(col(X[q+1])));i++)f(j*NX+i)}}
// autour d'une ligne, jusqu'à m mètres : f(case, distance)
function autour(P,m,f){for(let s=1;s<P.length;s++){const a=P[s-1],b=P[s],i0=Math.max(0,Math.floor(col(Math.min(a[0],b[0])-m))),i1=Math.min(NX-1,Math.ceil(col(Math.max(a[0],b[0])+m))),j0=Math.max(0,Math.floor(lig(Math.max(a[1],b[1])+m))),j1=Math.min(NY-1,Math.ceil(lig(Math.min(a[1],b[1])-m)));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const e=distSeg(X0+i*PAS,Y1-j*PAS,a,b)[0];if(e<m)f(j*NX+i,e)}}}
// plan : rouge chemins, vert eau, bleu limite (distance signée, 4 m de part et d'autre), alpha sous-bois
function dessinerPlan(d){const A=new Uint8Array(NX*NY*4),max=(k,c,v)=>{const q=borne(Math.round(127.5+v*32),0,255);if(q>A[k*4+c])A[k*4+c]=q};
 for(const c of d.chemins)autour(c.p,c.l/2+4,(k,e)=>max(k,0,c.l/2-e));
 for(const e of d.eau){if(e.f){const P=[...e.p,e.p[0]];remplir(e.p,k=>max(k,1,4));autour(P,4,(k,q)=>max(k,1,-q))}else autour(e.p,e.l/2+4,(k,q)=>max(k,1,e.l/2-q))}
 const L=[...d.limite,d.limite[0]],De=new Float32Array(NX*NY).fill(4);remplir(d.limite,k=>A[k*4+2]=255);autour(L,4,(k,e)=>{if(e<De[k])De[k]=e});for(let k=0;k<De.length;k++)if(De[k]<4)A[k*4+2]=127.5+(A[k*4+2]?1:-1)*De[k]*31.8;
 for(const a of d.arbres){if(!a)continue;const r=Math.min(6,1.5+a[2]*.16);autour([[a[0],a[1]],[a[0]+.01,a[1]]],r,(k,e)=>{A[k*4+3]=Math.min(255,A[k*4+3]+150*(1-e/r))})}
 for(let k=0;k<T.fond.length;k++)T.fond[k]=T.occupe[k]||A[k*4]>120||A[k*4+1]>120?1:0;return A}
// finesse des carreaux selon la distance ; ceux qui portent des ouvrages proches restent fins
export function finesse(cx,cz,haut,pres=75){let ch=false;const D=CELL*PAS;for(const q of carreaux){const x=q.position.x,z=q.position.z,e=Math.hypot(Math.max(x-cx,0,cx-x-D),Math.max(z-cz,0,cz-z-D),haut),p=e<pres||q.userData.fin&&e<pres*5.6?1:e<170?2:4;if(p!==q.userData.p){q.userData.p=p;q.geometry=forme(p);ch=true}}if(!q0){q0=1;ch=true}return ch}let q0=0;
export function marquerFins(objets){for(const q of carreaux)q.userData.fin=0;for(const o of objets){const[a,b,c,d]=o.p?boite(o.p):[o.x-8,o.y-8,o.x+8,o.y+8];for(const q of carreaux){const x=q.position.x,y=-q.position.z,D=CELL*PAS;if(c>x&&a<x+D&&d>y-D&&b<y)q.userData.fin=1}}}
/* T.creux : [{p:polygone,z:fond}] abaisse ; [{a,b,l,za,zb}] cale le sol sous un escalier */
let zones=[];
export function calculer(tout){const{base,delta,H,creux}=T;if(tout){for(let k=0;k<H.length;k++)H[k]=S0[k]=base[k]+delta[k];zones=[]}
 for(const[i0,j0,i1,j1]of zones)for(let j=j0;j<=j1;j++)H.set(S0.subarray(j*NX+i0,j*NX+i1+1),j*NX+i0);const av=zones;zones=[];
 for(const c of creux){const P=c.p||[c.a,c.b],m=c.p?.5:c.l+1,[x0,y0,x1,y1]=boite(P);const i0=borne(Math.floor(col(x0-m)),0,NX-1),i1=borne(Math.ceil(col(x1+m)),0,NX-1),j0=borne(Math.floor(lig(y1+m)),0,NY-1),j1=borne(Math.ceil(lig(y0-m)),0,NY-1);zones.push([i0,j0,i1,j1]);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0+i*PAS,y=Y1-j*PAS,k=j*NX+i;if(c.p){if(dedans(c.p,x,y)){const e=distLigne(c.p,x,y,true),b=c.z+c.prof*Math.max(0,1-e/(c.berge||.01))*.85;H[k]=Math.min(H[k],b)}}else{const[d,t]=distSeg(x,y,c.a,c.b);if(d<c.l/2+.3){const z=c.za+(c.zb-c.za)*t-.12;if(H[k]>z)H[k]=z}}}}
 if(tout)maj();else for(const z of[...av,...zones])maj(z[0]-1,z[1]-1,z[2]+1,z[3]+1)}
export function maj(i0=0,j0=0,i1=NX-1,j1=NY-1){const M=nTex.image.data,H=T.H,D=T.delta;i0=Math.max(0,i0);j0=Math.max(0,j0);i1=Math.min(NX-1,i1);j1=Math.min(NY-1,j1);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*NX+i,nx=(H[k-(i>0?1:0)]-H[k+(i<NX-1?1:0)])/(2*PAS),nz=(H[k-(j>0?NX:0)]-H[k+(j<NY-1?NX:0)])/(2*PAS),l=Math.sqrt(nx*nx+1+nz*nz);M[k*4]=127.5+nx/l*127.5;M[k*4+1]=127.5+nz/l*127.5;M[k*4+2]=D[k]?borne(Math.abs(D[k])*1.6-.05,0,.85)*255:0}
 for(const q of carreaux){const a=q.userData.i*CELL,b=q.userData.j*CELL;if(a>i1||a+CELL<i0||b>j1||b+CELL<j0)continue;let mn=1e9,mx=-1e9;for(let j=b;j<=b+CELL;j+=4)for(let i=a;i<=a+CELL;i+=4){const v=H[j*NX+i];if(v<mn)mn=v;if(v>mx)mx=v}const h=CELL*PAS/2;q.boundingSphere.center.set(h,(mn+mx)/2,h);q.boundingSphere.radius=Math.hypot(h,h,(mx-mn)/2+3)}

 // n'envoie à la carte graphique que les lignes touchées ; three compte 4 valeurs par case quel que soit le format
 const tout=(i1-i0)*(j1-j0)>NX*NY/6;for(const t of[hTex,nTex]){if(tout||t.entier){t.clearUpdateRanges();t.entier=true}else if(t.updateRanges.length>6000){t.clearUpdateRanges();t.entier=true}else for(let j=j0;j<=j1;j++)t.addUpdateRange((j*NX+i0)*4,(i1-i0+1)*4);t.onUpdate=()=>{t.entier=false};t.needsUpdate=true}}
// rayon contre relief : renvoie {x,y,z,d}
export function viser(o,d){let t=0,pz=null;for(let i=0;i<2400;i++){const x=o.x+d.x*t,y=-(o.z+d.z*t),h=o.y+d.y*t;if(surCarte(x,y,0)){const e=h-sol(x,y);if(e<0){if(pz===null)return null;let a=pz,b=t;for(let k=0;k<18;k++){const m=(a+b)/2,X=o.x+d.x*m,Y=-(o.z+d.z*m);if(o.y+d.y*m<sol(X,Y))b=m;else a=m}const X=o.x+d.x*b,Y=-(o.z+d.z*b);return{x:X,y:Y,z:sol(X,Y),d:b}}pz=t;t+=borne(e*.5,.12,6)}else{pz=t;t+=2.5}if(t>2600)break}return null}
/* ---------- terrassement ---------- */
export function pinceau(mode,x,y,r,force,niveau){const D=T.delta,B=T.base,i0=Math.max(1,Math.floor(col(x-r))),i1=Math.min(NX-2,Math.ceil(col(x+r))),j0=Math.max(1,Math.floor(lig(y+r))),j1=Math.min(NY-2,Math.ceil(lig(y-r)));const av=mode==='lisser'?D.slice():null;
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=Math.hypot(X0+i*PAS-x,Y1-j*PAS-y);if(d>=r)continue;const k=j*NX+i,w=Math.pow(Math.max(0,Math.cos(d/r*1.5708)),1.2)*force,h=B[k]+D[k];if(mode==='creuser')D[k]-=w;else if(mode==='remblayer')D[k]+=w;else if(mode==='aplanir')D[k]+=(niveau-h)*Math.min(1,w*3);else if(mode==='lisser'){const m=(q=>B[q]+av[q]);D[k]+=((m(k-1)+m(k+1)+m(k-NX)+m(k+NX))/4-h)*Math.min(1,w*4)}else if(mode==='restaurer')D[k]*=1-Math.min(1,w*3);const q=k;T.H[q]=B[q]+D[q]}
 maj(i0-1,j0-1,i1+1,j1+1)}
// plate-forme horizontale (ou inclinée) dans un polygone, raccordée par un talus (rapport horizontal/vertical)
export function plateforme(P,niveau,talus=1.5,autour=true){const D=T.delta,B=T.base,m=autour?12:0,[a,b,c,d]=boite(P);for(let j=Math.max(0,Math.floor(lig(d+m)));j<=Math.min(NY-1,lig(b-m));j++){const y=Y1-j*PAS;for(let i=Math.max(0,Math.floor(col(a-m)));i<=Math.min(NX-1,col(c+m));i++){const x=X0+i*PAS,k=j*NX+i,h=B[k]+D[k];if(dedans(P,x,y))D[k]=niveau-B[k];else if(autour){const e=Math.max(0,distLigne(P,x,y,true)-.25)/talus;if(h>niveau+e)D[k]=niveau+e-B[k];else if(h<niveau-e)D[k]=niveau-e-B[k]}}}}
export function volumes(){let a=0,b=0;for(const v of T.delta)v>0?a+=v:b-=v;return{remblai:a*PAS*PAS,deblai:b*PAS*PAS}}
/* ---------- surfaces posées exactement sur le relief ---------- */
const coupe=(S,a,b,c)=>{for(const[p,q]of[[a,b],[b,c],[c,a]]){const O=[],f=t=>(q[0]-p[0])*(t[1]-p[1])-(q[1]-p[1])*(t[0]-p[0]);for(let i=0;i<S.length;i++){const u=S[i],v=S[(i+1)%S.length],fu=f(u),fv=f(v);if(fu>=0)O.push(u);if((fu>0&&fv<0)||(fu<0&&fv>0)){const t=fu/(fu-fv);O.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t])}}S=O;if(S.length<3)return S}return S};
// pose un polygone (sens quelconque) dans un Lot, à e m au-dessus du sol
export function draper(lot,mat,P,e=.03,uvk){if(P.length<3)return;const[x0,y0,x1,y1]=boite(P),i0=Math.max(0,Math.floor(col(x0))),i1=Math.min(NX-2,Math.floor(col(x1))),j0=Math.max(0,Math.floor(lig(y1))),j1=Math.min(NY-2,Math.floor(lig(y0)));const convexe=P.length<=4;
 const q=(p)=>[p[0],sol(p[0],p[1])+e,-p[1]];
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const xa=X0+i*PAS,xb=xa+PAS,ya=Y1-j*PAS,yb=ya-PAS,A=[xa,ya],B=[xa,yb],C=[xb,yb],D=[xb,ya];
  const plein=!convexe&&dedans(P,xa,ya)&&dedans(P,xa,yb)&&dedans(P,xb,yb)&&dedans(P,xb,ya)&&distLigne(P,(xa+xb)/2,(ya+yb)/2,true)>PAS;
  for(const t of[[A,B,D],[B,C,D]]){if(plein){lot.tri(mat,...t.map(q));continue}const S=coupe(P,...t);if(S.length<3)continue;
   if(S.length===3||convexe){for(let k=1;k<S.length-1;k++)tr(S[0],S[k],S[k+1])}else{const V=S.map(p=>new THREE.Vector2(p[0],p[1]));for(const f of THREE.ShapeUtils.triangulateShape(V,[]))tr(S[f[0]],S[f[1]],S[f[2]])}}}
 function tr(a,b,c){const s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(s)<1e-7)return;s>0?lot.tri(mat,q(a),q(b),q(c)):lot.tri(mat,q(a),q(c),q(b))}}
// surface plane à l'altitude z
export function plan(lot,mat,P,z,dessous){const V=P.map(p=>new THREE.Vector2(p[0],p[1]));for(const f of THREE.ShapeUtils.triangulateShape(V,[])){let[a,b,c]=f.map(i=>P[i]);if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0)[b,c]=[c,b];lot.tri(mat,[a[0],z,-a[1]],[b[0],z,-b[1]],[c[0],z,-c[1]])}}
/* ---------- lignes ---------- */
export function courbe(P,ferme=false,pas=.5){if(P.length<3)return reechantillonner(P,pas);const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],0)),ferme,'centripetal');const L=c.getLength(),n=Math.max(2,Math.round(L/pas));const R=c.getSpacedPoints(n).map(v=>[v.x,v.y]);if(ferme)R.pop();return R}
export function reechantillonner(P,pas,ferme){const Q=ferme?[...P,P[0]]:P,R=[];for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/pas));for(let k=0;k<n;k++)R.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}if(!ferme)R.push(Q[Q.length-1]);return R}
export const normales=P=>P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]});
export const simplifier=(P,e)=>{if(P.length<3)return P;let m=0,k=0;for(let i=1;i<P.length-1;i++){const d=distSeg(P[i][0],P[i][1],P[0],P[P.length-1])[0];if(d>m){m=d;k=i}}return m>e?[...simplifier(P.slice(0,k+1),e).slice(0,-1),...simplifier(P.slice(k),e)]:[P[0],P[P.length-1]]};
export const lisserLigne=(P,n=2)=>{for(let k=0;k<n;k++)P=P.map((p,i)=>i&&i<P.length-1?[(P[i-1][0]+2*p[0]+P[i+1][0])/4,(P[i-1][1]+2*p[1]+P[i+1][1])/4]:p);return P};
/* rangs selon les courbes de niveau dans un polygone : écart régulier mesuré au sol, tracé lissé */
export function rangsNiveau(P,ecart){const[x0,y0,x1,y1]=boite(P),p=1,nx=Math.ceil((x1-x0)/p)+7,ny=Math.ceil((y1-y0)/p)+7,X=i=>x0+(i-3)*p,Y=j=>y0+(j-3)*p;let G=new Float32Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)G[j*nx+i]=solNu(X(i),Y(j));
 for(let k=0;k<14;k++){const A=G.slice();for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const q=j*nx+i;G[q]=(A[q]*4+(A[q-1]+A[q+1]+A[q-nx]+A[q+nx])*2+A[q-nx-1]+A[q-nx+1]+A[q+nx-1]+A[q+nx+1])/16}}
 const g=(x,y)=>{const u=borne((x-x0)/p+3,0,nx-1.001),v=borne((y-y0)/p+3,0,ny-1.001),i=u|0,j=v|0,a=u-i,b=v-j,q=j*nx+i;return(G[q]*(1-a)+G[q+1]*a)*(1-b)+(G[q+nx]*(1-a)+G[q+nx+1]*a)*b};
 let s=0,n=0,lo=1e9,hi=-1e9,gx=0,gy=0;for(let y=y0;y<=y1;y+=p)for(let x=x0;x<=x1;x+=p)if(dedans(P,x,y)){const a=(g(x+.5,y)-g(x-.5,y)),b=(g(x,y+.5)-g(x,y-.5));s+=Math.hypot(a,b);gx+=a;gy+=b;n++;const v=g(x,y);lo=Math.min(lo,v);hi=Math.max(hi,v)}
 if(!n)return[];s/=n;if(s<.035||hi-lo<ecart*.05)return rangsDroits(P,ecart,n?Math.atan2(gy,gx)+Math.PI/2:0);
 const R=[],dz=ecart*s/Math.sqrt(1+s*s);for(let z=lo+dz*.5;z<hi;z+=dz){const seg=[];
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const q=j*nx+i,v=[G[q],G[q+1],G[q+nx+1],G[q+nx]],c=[[X(i),Y(j)],[X(i+1),Y(j)],[X(i+1),Y(j+1)],[X(i),Y(j+1)]],O=[];for(let e=0;e<4;e++){const a=v[e]-z,b=v[(e+1)%4]-z;if((a<0)!==(b<0)){const t=a/(a-b);O.push([c[e][0]+(c[(e+1)%4][0]-c[e][0])*t,c[e][1]+(c[(e+1)%4][1]-c[e][1])*t])}}if(O.length>=2)seg.push([O[0],O[1]]);if(O.length===4)seg.push([O[2],O[3]])}
  const cl=p=>Math.round(p[0]*200)+','+Math.round(p[1]*200),M=new Map;seg.forEach((s,i)=>s.forEach(p=>{const k=cl(p);(M.get(k)||M.set(k,[]).get(k)).push(i)}));const vu=new Set;
  for(let i=0;i<seg.length;i++){if(vu.has(i))continue;vu.add(i);const L=[...seg[i]];for(const bout of[1,0])for(;;){const e=bout?L[L.length-1]:L[0],s=(M.get(cl(e))||[]).find(k=>!vu.has(k));if(s===undefined)break;vu.add(s);const[a,b]=seg[s],o=cl(a)===cl(e)?b:a;bout?L.push(o):L.unshift(o)}
   R.push(...couper(lisserLigne(courbe(simplifier(L,.12),false,.5),3),P))}}
 return R.filter(L=>longueur(L)>1.2)}
// garde les morceaux d'une ligne situés dans le polygone
export const couper=(L,P)=>{const R=[];let c=[];for(const p of L)if(dedans(P,p[0],p[1]))c.push(p);else{if(c.length>1)R.push(c);c=[]}if(c.length>1)R.push(c);return R};
export function rangsDroits(P,ecart,a){const c=Math.cos(a),s=Math.sin(a),Q=P.map(([x,y])=>[x*c+y*s,-x*s+y*c]),[x0,y0,x1,y1]=boite(Q),R=[];for(let y=y0+ecart/2;y<y1;y+=ecart){const L=[];for(let x=x0;x<=x1+.4;x+=.4)L.push([x*c-y*s,x*s+y*c]);R.push(...couper(L,P))}return R.filter(L=>longueur(L)>.6)}
// lignes parallèles à un trait de crayon, l'écart étant mesuré sur le sol
export function rangsCrayon(P,n,ecart,cote){let L=lisserLigne(courbe(simplifier(P,.15),false,.5),3);const R=[L],s=cote==='amont'?1:cote==='aval'?-1:0;for(let k=1;k<n;k++){const M=normales(L);let sg=s||1;if(s){let m=0;L.forEach((p,i)=>{const{gx,gy}=pente(p[0],p[1],1.5);m+=gx*M[i][0]+gy*M[i][1]});sg=(m>=0?1:-1)*s}L=L.map((p,i)=>{const q=[p[0]+M[i][0]*sg*ecart,p[1]+M[i][1]*sg*ecart],dz=solNu(q[0],q[1])-solNu(p[0],p[1]),f=ecart/Math.hypot(ecart,dz);return[p[0]+M[i][0]*sg*ecart*f,p[1]+M[i][1]*sg*ecart*f]});L=courbe(simplifier(lisserLigne(L,3),.06),false,.5);if(L.length<2)break;if(L.some(([x,y])=>Math.abs(x)>99||Math.abs(y)>99))break;R.push(L)}return R}
