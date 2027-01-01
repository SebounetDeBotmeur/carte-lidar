// État du jardin : objets, valeurs par défaut, contrôle des valeurs, annuler / refaire, quantités.
import{borne}from'./base.js';
import{PLANTES}from'./catalogue.js';
import{hauteur}from'./varietes.js';
import{T,aire,longueur,solNu,sol,X0,X1,Y0,Y1,NX,col,lig}from'./terrain.js';
import{MURS,CLOTURES,SOLS,ALLEES,MARCHES,PORTAILS,BASSINS,SERRES,OBJETS,infosEscalier,plantsDe,rangsDe,semis}from'./ouvrages.js';
import{CULTURES}from'./cultures.js';
export const E={objets:[],abattus:[],bois:{},lieux:{},suivi:{},journal:[],an:0,mois:6,heure:15,delta:T.delta};
const R=(v,a,b,d)=>{v=+v;return Number.isFinite(v)?borne(v,a,b):d},C=(v,t,d)=>t[v]?v:d,B=v=>v?1:0;
const pts=(p,min)=>{if(!Array.isArray(p))return null;const q=p.filter(a=>Array.isArray(a)&&Number.isFinite(+a[0])&&Number.isFinite(+a[1])).slice(0,400).map(a=>[+borne(+a[0],X0+1,X1-1).toFixed(2),+borne(+a[1],Y0+1,Y1-1).toFixed(2)]).filter((a,i,A)=>!i||Math.hypot(a[0]-A[i-1][0],a[1]-A[i-1][1])>.02);if(min===3&&q.length>3&&Math.hypot(q[0][0]-q[q.length-1][0],q[0][1]-q[q.length-1][1])<.05)q.pop();return q.length>=min?q:null};
const plante=e=>PLANTES[e]?e:null;
export const TYPES={plante:'Plante',massif:'Massif',haie:'Haie',mur:'Mur',cloture:'Clôture',surface:'Sol',allee:'Allée',bassin:'Bassin',escalier:'Escalier',portail:'Portail',serre:'Serre',culture:'Culture',objet:'Décor'};
export const BORD={aucune:'Aucune',pierres:'Pierres',granit:'Granit',acier:'Acier corten',bois:'Bois',brique:'Brique',ardoise:'Ardoise',buis:'Petite haie'};
/* ---------- réglages plante par plante ----------
 o.ind (facultatif) : [[x,y,{e,h,v?,x?,y?}]…] dans un massif, une haie ou une culture, x,y = place d'origine ; [rang,null,{…}] dans un décor.
 h = hauteur adulte en m ; x,y du réglage = nouvelle place. E.bois : {rang dans terrain.json:{e?,v?,h?,x?,y?}}. E.lieux : {id du modèle:[x,y,cap]}. */
const txt=v=>String(v).replace(/\|/g,' ').trim().slice(0,60),ici=(x,y)=>Number.isFinite(+x)&&Number.isFinite(+y)&&x!==null&&y!==null?{x:+borne(+x,X0+1,X1-1).toFixed(2),y:+borne(+y,Y0+1,Y1-1).toFixed(2)}:{};
const reglage=v=>{if(!v||!plante(v.e))return null;const r={e:v.e,h:+R(v.h,.02,60,PLANTES[v.e].h).toFixed(2)};if(v.v)r.v=txt(v.v);return Object.assign(r,ici(v.x??null,v.y??null))};
const reglages=L=>L.slice(0,600).map(q=>{if(!Array.isArray(q)||!Number.isFinite(+q[0]))return null;const v=reglage(q[2]);return v&&(q[1]===null?[Math.round(+q[0]),null,v]:Number.isFinite(+q[1])?[+(+q[0]).toFixed(2),+(+q[1]).toFixed(2),v]:null)}).filter(Boolean);
export const validerBois=b=>{const r={};for(const i in b||{}){const q=b[i];if(!T.info.arbres[i]||!q)continue;const n={};if(plante(q.e))n.e=q.e;if(q.v)n.v=txt(q.v);if(+q.h>0)n.h=+R(q.h,.05,60,10).toFixed(2);Object.assign(n,ici(q.x??null,q.y??null));if(Object.keys(n).length)r[i]=n}return r};
export const validerLieux=b=>{const r={};for(const k in b||{}){const q=b[k];if(Array.isArray(q)&&q.length>2&&q.every(Number.isFinite)&&T.info.modeles.some(m=>m.id===k)){const p=ici(q[0],q[1]);r[k]=[p.x,p.y,+(((q[2]%360)+360)%360).toFixed(2)]}}return r};
// pose les réglages sur une liste de plantes {e,x,y,s,sy,v} ; q.k = rang du réglage
export function surcharger(o,L){if(!o.ind)return L;const pris=new Set;o.ind.forEach(([a,b,v],k)=>{let q=null;if(b===null)q=L[a];else{let m=1e9;for(const c of L){if(pris.has(c))continue;const d=Math.hypot(c.x-a,c.y-b);if(d<m&&d<Math.max(1,PLANTES[c.e].w)){m=d;q=c}}}if(!q||pris.has(q))return;pris.add(q);q.k=k;q.e=v.e;q.v=v.v;q.s=v.h/PLANTES[v.e].h;q.sy=1;if(v.x!==undefined&&b!==null){q.x=v.x;q.y=v.y}});return L}
export const decalerInd=(L,dx,dy)=>L?.map(([a,b,v])=>b===null?[a,b,v]:[a+dx,b+dy,v.x===undefined?v:{...v,x:v.x+dx,y:v.y+dy}]);
// rend un objet propre, ou null si inutilisable
export function valider(o){if(!o||!TYPES[o.t])return null;const n={id:o.id||nid(),t:o.t,an:Math.round(R(o.an,0,40,0))},pos=()=>{if(!Number.isFinite(+o.x)||!Number.isFinite(+o.y))return 0;n.x=+borne(+o.x,X0+1,X1-1).toFixed(2);n.y=+borne(+o.y,Y0+1,Y1-1).toFixed(2);n.a=Math.round(R(o.a,-3600,3600,0)%360);return 1};if(o.nom)n.nom=String(o.nom).slice(0,60);if(Array.isArray(o.ind)&&['massif','haie','culture','objet'].includes(o.t)){const L=reglages(o.ind);if(L.length)n.ind=L}
 switch(o.t){
 case'plante':if(!(n.e=plante(o.e))||!pos())return null;n.s=+R(o.s,.01,8,1).toFixed(3);if(o.v)n.v=txt(o.v);break;
 case'massif':if(!(n.p=pts(o.p,3)))return null;n.m=(Array.isArray(o.m)?o.m:[]).filter(m=>Array.isArray(m)&&plante(m[0])).slice(0,16).map(m=>m[2]?[m[0],R(m[1],0,20,1),txt(m[2])]:[m[0],R(m[1],0,20,1)]);n.d=R(o.d,.3,2.5,1);n.g=Math.round(R(o.g,0,9999,0));n.paillis=o.paillis==='aucun'?'aucun':C(o.paillis,SOLS,'paillis');n.bordure=C(o.bordure,BORD,'aucune');break;
 case'haie':if(!(n.p=pts(o.p,2)))return null;n.e=plante(o.e)||'if-commun';n.libre=B(o.libre);n.h=R(o.h,.2,12,n.libre?PLANTES[n.e].h:1.6);n.l=R(o.l,.2,3,.8);if(o.pas)n.pas=R(o.pas,.15,12,1);if(typeof o.v==='string'&&o.v)n.v=txt(o.v);n.courbe=B(o.courbe);n.ferme=B(o.ferme);break;
 case'mur':if(!(n.p=pts(o.p,2)))return null;n.st=C(o.st,MURS,'manoir');n.h=R(o.h,.1,6,1);n.ep=R(o.ep,.08,2,.45);n.haut=['suit','niveau','redans'].includes(o.haut)?o.haut:'suit';n.chaperon=o.chaperon===0?0:1;n.courbe=B(o.courbe);n.ferme=B(o.ferme);break;
 case'cloture':if(!(n.p=pts(o.p,2)))return null;n.st=C(o.st,CLOTURES,'ganivelle');n.h=R(o.h,.3,3,1.1);n.courbe=B(o.courbe);n.ferme=B(o.ferme);break;
 case'surface':if(!(n.p=pts(o.p,3)))return null;n.st=C(o.st,SOLS,'gravier');n.pose=o.pose==='plat'?'plat':'suit';n.haut=R(o.haut,0,3,0);n.garde=B(o.garde);n.bordure=C(o.bordure,BORD,'aucune');break;
 case'allee':if(!(n.p=pts(o.p,2)))return null;n.st=C(o.st,ALLEES,'gravier');n.l=R(o.l,.4,8,1.2);n.bordure=C(o.bordure,BORD,'aucune');break;
 case'bassin':if(!(n.p=pts(o.p,3)))return null;n.st=C(o.st,BASSINS,'naturel');n.prof=R(o.prof,.1,4,.8);if(Number.isFinite(+o.niv)&&o.niv!==null&&o.niv!=='')n.niv=+o.niv;n.jet=B(o.jet);break;
 case'escalier':if(!(n.p=pts(o.p,2)))return null;n.p=[n.p[0],n.p[n.p.length-1]];n.st=C(o.st,MARCHES,'taille');n.l=R(o.l,.5,8,1.4);n.hm=R(o.hm,.1,.22,.165);n.murets=B(o.murets);n.rampe=Math.round(R(o.rampe,0,2,0));break;
 case'portail':if(!pos())return null;n.st=C(o.st,PORTAILS,'fer');n.l=R(o.l,.7,8,3.5);n.h=R(o.h,.7,4,1.8);n.pil=o.pil===0?0:1;n.ouv=R(o.ouv,0,110,0);break;
 case'serre':if(!pos())return null;n.st=C(o.st,SERRES,'tunnel');{const d={tunnel:[6,15,3],minitunnel:[1.2,6,.8],verre:[3,4.5,2.6],victorienne:[3.6,6,3.2],adossee:[2.4,5,2.8],chassis:[1.8,1.1,.5],ombriere:[6,9,2.3]}[n.st];n.l=R(o.l,.6,12,d[0]);n.L=R(o.L,.6,60,d[1]);n.h=R(o.h,.3,6,d[2]);n.pose=o.pose==='pente'||(!o.pose&&['minitunnel','ombriere'].includes(n.st))?'pente':'plat';n.sol=o.sol==='aucun'?'aucun':C(o.sol,SOLS,n.st==='ombriere'?'aucun':n.st.includes('tunnel')?'terre':'gravier')}break;
 case'culture':{n.e=plante(o.e)||'theier';const c=CULTURES[n.e]||{ec:1,pl:.5};n.mode=['niveau','crayon','grille'].includes(o.mode)?o.mode:'niveau';if(!(n.p=pts(o.p,n.mode==='crayon'?2:3)))return null;n.ec=R(o.ec,.15,20,c.ec);n.pl=R(o.pl,.05,20,c.pl);n.h=c.haie?R(o.h,.3,2.5,c.h):0;if(n.mode==='crayon'){n.n=Math.round(R(o.n,1,60,8));n.cote=['amont','aval','gauche'].includes(o.cote)?o.cote:'amont'}n.dir=R(o.dir,-360,360,0);n.quinconce=B(o.quinconce??c.quinconce);n.v=(Array.isArray(o.v)?o.v:[]).map(String).slice(0,12);n.melange=o.melange==='rang'?'rang':'mel';n.libre=B(o.libre);n.paillage=B(o.paillage);break}
 case'objet':if(!pos())return null;if(!OBJETS[o.k])return null;n.k=o.k;n.s=+R(o.s,.3,4,1).toFixed(2);if(o.L)n.L=R(o.L,1.5,20,5);if(plante(o.e))n.e=o.e;if(Array.isArray(o.m))n.m=o.m.filter(plante).slice(0,4);if(o.k==='carre'&&n.m&&!n.m.length)delete n.m}
 return n}
let cpt=0;export const nid=()=>Date.now().toString(36).slice(-6)+(cpt++).toString(36)+Math.floor(Math.random()*1296).toString(36);
export const nomDe=o=>o.nom||({plante:()=>PLANTES[o.e].nom,massif:()=>'Massif',haie:()=>'Haie de '+PLANTES[o.e].nom.toLowerCase(),mur:()=>'Mur · '+MURS[o.st],cloture:()=>CLOTURES[o.st],surface:()=>SOLS[o.st],allee:()=>'Allée · '+ALLEES[o.st],bassin:()=>BASSINS[o.st],escalier:()=>'Escalier · '+MARCHES[o.st],portail:()=>'Portail · '+PORTAILS[o.st],serre:()=>SERRES[o.st],culture:()=>CULTURES[o.e]?.nom||PLANTES[o.e].nom,objet:()=>OBJETS[o.k][0]})[o.t]();
export const centre=o=>o.x!==undefined?[o.x,o.y]:[o.p.reduce((s,p)=>s+p[0],0)/o.p.length,o.p.reduce((s,p)=>s+p[1],0)/o.p.length];
/* ---------- annuler / refaire ---------- */
const pile=[],suite=[];let vu=null;
const photo=()=>({o:JSON.stringify(E.objets),a:JSON.stringify(E.abattus),b:JSON.stringify(E.bois),l:JSON.stringify(E.lieux),d:vu&&!E.solChange?vu.d:coder()});
export function marquer(){vu=photo();E.solChange=false}
export function valide(){pile.push(vu);if(pile.length>60)pile.shift();suite.length=0;marquer();E.rev=(E.rev||0)+1}
const rendre=s=>{E.objets=JSON.parse(s.o);E.abattus=JSON.parse(s.a);E.bois=JSON.parse(s.b);E.lieux=JSON.parse(s.l);const chg=s.d!==vu.d;if(chg)decoder(s.d);vu=s;E.rev=(E.rev||0)+1;return chg};
export const annuler=()=>{if(!pile.length)return null;suite.push(vu);return{sol:rendre(pile.pop())}},refaire=()=>{if(!suite.length)return null;pile.push(vu);return{sol:rendre(suite.pop())}};
export const peut=()=>[pile.length>0,suite.length>0],raz=()=>{pile.length=suite.length=0;vu=null;E.solChange=true;marquer()};
/* ---------- enregistrement compact du relief modifié ---------- */
// « 2! » : grille de toute la propriété. Sans ce signe : premier carré de 200 m (401 points de côté), replacé dans la grande grille.
export function coder(){const D=T.delta,S=[];let i=0;while(i<D.length){while(i<D.length&&D[i]<.005&&D[i]>-.005)i++;if(i>=D.length)break;const d=i,v=[];let z=0;while(i<D.length&&z<4){const q=Math.round(D[i]*100);z=q?0:z+1;v.push(q);i++}S.push(d.toString(36)+':'+v.join())}return S.length?'2!'+S.join(';'):''}
export function decoder(s){T.delta.fill(0);if(!s)return;const v2=s.startsWith('2!');for(const b of(v2?s.slice(2):s).split(';')){const[d,v]=b.split(':');let i=parseInt(d,36);for(const q of v.split(',')){const k=v2?i:(Math.floor(i/401)+Math.round(lig(100)))*NX+i%401+Math.round(col(-100));T.delta[k]=+q/100;i++}}}
/* ---------- quantités ---------- */
export function quantites(){const P=new Map,M=[],plus=(e,n,v)=>{const k=e+(v?'|'+v:'');P.set(k,(P.get(k)||0)+n)};for(const o of E.objets){const m=(q,u)=>M.push([nomDe(o),q,u]);if(o.t==='plante')plus(o.e,1,o.v);else if(o.t==='massif'){m(Math.abs(aire(o.p)),'m²');for(const q of surcharger(o,semis(o).map(q=>({...q}))))plus(q.e,1,q.v)}else if(o.t==='haie'){const l=longueur(o.ferme?[...o.p,o.p[0]]:o.p);m(l,'m');const I=o.libre&&o.ind||[];for(const q of I)plus(q[2].e,1,q[2].v);plus(o.e,Math.max(0,Math.ceil(l/(o.libre?o.pas||PLANTES[o.e].w*.75:borne(PLANTES[o.e].w*.35,.33,.9)))-I.length),o.v)}else if(o.t==='mur'){const l=longueur(o.ferme?[...o.p,o.p[0]]:o.p);m(l,'m');M.push([nomDe(o)+', volume environ',l*(o.h+.3)*o.ep,'m³'])}else if(o.t==='cloture'||o.t==='allee')m(longueur(o.ferme?[...o.p,o.p[0]]:o.p),'m');else if(o.t==='surface')m(Math.abs(aire(o.p)),'m²');else if(o.t==='bassin'){m(Math.abs(aire(o.p)),'m²');M.push([nomDe(o)+', eau environ',Math.abs(aire(o.p))*o.prof*(o.st==='naturel'||o.st==='baignade'?.6:1),'m³'])}else if(o.t==='escalier'){const i=infosEscalier(o);m(i.n,i.n>1?'marches':'marche')}else if(o.t==='culture'){const S=plantsDe(o);for(const q of surcharger(o,S.map(q=>({e:o.e,x:q[0],y:q[1],v:q[2]}))))plus(q.e,1,q.v);m(rangsDe(o).reduce((s,r)=>s+longueur(r),0),'m de rang')}else m(1,'')}
 const G=new Map;for(const[a,q,u]of M){const k=a+'|'+u;G.set(k,(G.get(k)||0)+q)}return{plantes:[...P].map(([k,n])=>{const[e,v]=k.split('|');return{e,v,n}}).sort((a,b)=>b.n-a.n),ouvrages:[...G].map(([k,q])=>{const[a,u]=k.split('|');return{nom:a,q,u}})}}
