// Relie l'état aux volumes : reconstruit seulement ce qui a changé, pose les plantes à l'âge et à la saison choisis.
import{THREE,Lot,vider,matiere,texFeuille}from'./base.js';
import{E,surcharger}from'./etat.js';
import{teinte}from'./varietes.js';
import{T,sol,calculer,dedans,distSeg,viser,longueur,reechantillonner}from'./terrain.js';
import{construire,creuxDe,niveauEau,volumeHaie,oublierRangs}from'./ouvrages.js';
import{Champ,taille,saison,modele}from'./plantes.js';
import{PLANTES}from'./catalogue.js';
import{CULTURES}from'./cultures.js';
import{S,masquer,poserBois,vieillir,placerLieux,FIXES,eclairer,teinteHerbe,rayon,ecran,boisListe}from'./scene.js';
const M=new Map;let champ,solRev=0,creuxCle='';export let posees=[];
const haies={};function matHaie(e,v){return haies[e+(teinte(e,v)?.fe?'|'+v:'')]??=(()=>{const m=new THREE.MeshLambertMaterial({map:texFeuille('plein')});m.userData.e=e;return m})()}
const teindre=()=>{for(const c in haies){const[e,v]=c.split('|'),s=saison(PLANTES[e],E.mois),t=s.feu&&(PLANTES[e].pers||E.mois<10)&&teinte(e,v)?.fe;haies[c].color.copy(s.feu?s.couleur:new THREE.Color('#6f5d49')).multiplyScalar(1.85);if(t)haies[c].color.multiply(t)}};
export function refaire(tout){champ??=new Champ(S.scene);
 const cr=E.objets.map(creuxDe).filter(Boolean),ck=JSON.stringify(cr);if(tout||ck!==creuxCle){T.creux=cr;creuxCle=ck;calculer(!!tout);solRev++;oublierRangs();if(tout){/* les creux dépendent du sol */const c2=E.objets.map(creuxDe).filter(Boolean);if(JSON.stringify(c2)!==ck){T.creux=c2;creuxCle=JSON.stringify(c2);calculer()}}poserBois(E.abattus,E.mois)}
 const trous=JSON.stringify(E.objets.filter(o=>['portail','escalier','allee'].includes(o.t)||o.k==='arche')),vus=new Set;posees=[];const bassins=E.objets.filter(o=>o.t==='bassin').map(o=>({p:o.p,z:niveauEau(o)}));S.lampes=[];
 for(const o of E.objets){vus.add(o.id);const cle=JSON.stringify(o)+solRev+(['haie','culture'].includes(o.t)||o.t==='objet'?'|'+E.an:'')+(['mur','cloture','haie'].includes(o.t)?trous:'');let m=M.get(o.id);if(!m||m.cle!==cle){if(m)vider(m.g);const pl=[],vh=[];const ctx={an:E.an,objets:E.objets,cultures:CULTURES,planter:(e,x,y,an=0,s=1,sy=1,v,r,z)=>{if(PLANTES[e])pl.push({e,x,y,an:an||0,s,sy,v,r,z})},haie:(q,P,l,h,p)=>{const L=new Lot;volumeHaie(L,P,l,h,q.rond);const g=L.fini();g.children.forEach(c=>c.material=matHaie(p.id,typeof o.v==='string'?o.v:''));vh.push(g)}};let g;try{const L=construire(o,ctx);g=L.fini()}catch(e){console.error(o.t,e);g=new THREE.Group}vh.forEach(h=>g.add(h));surcharger(o,pl);g.userData.id=o.id;S.scene.add(g);m={cle,g,pl};M.set(o.id,m)}
  m.g.visible=E.an>=(o.an||0);if(o.t==='objet'&&['lanterne','lampadaire','borne','spot','brasero'].includes(o.k)&&m.g.visible)S.lampes.push([o.x,sol(o.x,o.y)+({lampadaire:2.6,lanterne:1,brasero:.7}[o.k]||.6)*(o.s||1),-o.y]);
  for(let j=0;j<m.pl.length;j++){const q=m.pl[j],p=PLANTES[q.e],t=taille(p,E.an-Math.max(q.an,o.an||0));if(t<=0)continue;let y=q.z??sol(q.x,q.y);if(q.z===undefined&&p.fam==='aquatique')for(const b of bassins)if(dedans(b.p,q.x,q.y))y=q.e.includes('nenuphar')?b.z:Math.max(y,b.z-.25);posees.push({id:o.id,j,e:q.e,x:q.x,y,z:-q.y,r:q.r??((q.x*12.9+q.y*7.7)%6.283+6.283)%6.283,s:q.s*t,sy:q.sy,v:q.v})}}
 for(const[id,m]of M)if(!vus.has(id)){vider(m.g);M.delete(id)}
 placerLieux(tout);vieillir(E.an);teindre();champ.poser(posees,E.mois);masquer(E.objets);S.besoin=S.ombreAFaire=true}
export function moisChange(){teindre();teinteHerbe(E.mois);champ?.poser(posees,E.mois);poserBois(E.abattus,E.mois);eclairer(E.mois,E.heure)}
// plantes d'un élément, dans l'ordre : {e,x,y,s,sy,v,k}
export const brins=id=>M.get(id)?.pl||[];
export const lieu=id=>{const m=T.info.modeles.find(q=>q.id===id);return m&&{lieu:id,nom:m.nom,x:m.x,y:m.y}};
const pt=new THREE.Vector3,seg=new THREE.Vector3,a=new THREE.Vector3,b=new THREE.Vector3;
const touchePlante=(ray,q,larg)=>{const p=PLANTES[q.e],h=p.h*q.s*(q.sy||1),w=Math.max(.12,(larg??p.w*.42)*q.s);a.set(q.x,q.y,q.z);b.set(q.x,q.y+h*.92,q.z);const d2=ray.distanceSqToSegment(a,b,pt,seg);return d2<w*w?pt.distanceTo(ray.origin):null};
/* ---------- ce qui est sous le pointeur ----------
 On prend ce que l'œil voit : les vrais feuillages, les vrais volumes, arrêtés par les bâtiments et par le relief.
 Rend une liste du plus proche au plus lointain, sans doublon : {id} ou {arbre,h,x,y}. */
const essai=new THREE.Mesh(undefined,new THREE.MeshBasicMaterial({side:2})),Ma=new THREE.Matrix4,Qa=new THREE.Quaternion,YY=new THREE.Vector3(0,1,0),Pa=new THREE.Vector3,Sa=new THREE.Vector3,bo=new THREE.Sphere;
// distance jusqu'au feuillage ou au tronc d'une plante dessinée, ou null
function toucheForme(R,e,x,y,z,r,s,sy,leger){const mod=modele(e,leger),p=mod.p,h=p.h*s*sy;bo.center.set(x,y+h*.5,z);bo.radius=Math.hypot(h*.6,p.w*s*.75)+.2;if(!R.ray.intersectsSphere(bo))return null;const v=saison(p,E.mois);essai.matrixWorld.compose(Pa.set(x,y,z),Qa.setFromAxisAngle(YY,r),Sa.set(s,s*sy,s));let m=null;for(const k in mod.P){if(k!=='bois'&&!v[k])continue;essai.geometry=mod.P[k][0];const H=[];essai.raycast(R,H);for(const q of H)if(m===null||q.distance<m)m=q.distance}return m}
export function dessous(px,py){const R=rayon(px,py),ray=R.ray,sol0=viser(ray.origin,ray.direction),D=new Map,mettre=(c,d,o)=>{const a=D.get(c);if(!a||d<a.d)D.set(c,{d,o})};let mur=sol0?sol0.d*1.01+.6:1e9;
 const fixe=R.intersectObjects([S.modeles,S.bat],true)[0];if(fixe&&fixe.distance+.25<mur){let g=fixe.object;while(g.parent&&g.parent!==S.modeles)g=g.parent;if(g.parent&&!FIXES.includes(g.name)&&fixe.distance<mur)mettre('m'+g.name,fixe.distance,lieu(g.name));mur=fixe.distance+.25}
 const V=[];for(const v of M.values())if(v.g.visible)V.push(v.g);for(const h of R.intersectObjects(V,true)){if(h.distance>mur)break;let g=h.object;while(g.parent&&!g.userData.id)g=g.parent;if(g.userData.id)mettre(g.userData.id,h.distance,{id:g.userData.id})}
 for(const q of posees){const p=PLANTES[q.e];let d=touchePlante(ray,q);if(d===null&&p.h*q.s>1.2)d=toucheForme(R,q.e,q.x,q.y,q.z,q.r||0,q.s,q.sy||1,true);if(d!==null&&d<mur)mettre(q.id,d,{id:q.id,j:q.j})}
 for(const q of boisListe){if(q.cache)continue;const t=touchePlante(ray,q,.5),f=toucheForme(R,q.e,q.x,q.y,q.z,q.r,q.s,1,'bois'),d=t===null?f:f===null?t:Math.min(t,f);if(d!==null&&d<mur)mettre('a'+q.i,d,{arbre:q.i,e:q.e,h:q.h,h0:q.h0,v:q.v,x:q.x,y:-q.z})}
 // le premier est celui que l'on voit ; derrière lui, les éléments du jardin passent avant les arbres
 const[un,...L]=[...D.values()].sort((a,b)=>a.d-b.d).map(v=>v.o);return un?[un,...L.filter(o=>o.id),...L.filter(o=>!o.id)]:[]}
// rien de touché pile : l'élément dessiné le plus proche à l'écran, à quelques pixels (clôtures, petites plantes, objets lointains)
export function voisin(px,py,tol=14){const b=S.r.domElement.getBoundingClientRect(),X=px-b.left,Y=py-b.top,s0=rayon(px,py).ray,g=viser(s0.origin,s0.direction),lim=(g?g.d:1e9)*1.15+2,o=s0.origin;let m=tol,r=null,rj;const r1=()=>({id:r,...posees.some(q=>q.id===r&&q.j===rj)&&{j:rj}});const voir=(id,x,y,z)=>{if(Math.hypot(x-o.x,z-o.y,y+o.z)>lim)return null;const e=ecran(x,y,z);return e[2]?e:null};
 for(const q of posees){const h=PLANTES[q.e].h*q.s*(q.sy||1),e=voir(q.id,q.x,-q.z,q.y+h*.5);if(!e)continue;const d=Math.hypot(e[0]-X,e[1]-Y);if(d<m){m=d;r=q.id;rj=q.j}}
 for(const q of E.objets){if(E.an<(q.an||0))continue;if(q.x!==undefined){if(q.t==='plante')continue;const e=voir(q.id,q.x,q.y,sol(q.x,q.y)+.4);if(e){const t=ecran(q.x,q.y,sol(q.x,q.y)+.4+.6*(q.s||1)),d=Math.max(0,Math.hypot(e[0]-X,e[1]-Y)-Math.hypot(t[0]-e[0],t[1]-e[1])*.8);if(d<m){m=d;r=q.id}}continue}
  const F=['massif','surface','bassin'].includes(q.t)||q.ferme,P=reechantillonner(F?[...q.p,q.p[0]]:q.p,Math.max(1,longueur(q.p)/60)),h=['mur','cloture','haie'].includes(q.t)?(q.h||1)*.5:0;let a=null;for(const p of P){const e=voir(q.id,p[0],p[1],sol(...p)+h);if(a&&e){const d=distSeg(X,Y,a,e)[0];if(d<m){m=d;r=q.id}}a=e}}
 return r?r1():null}
export const memeChose=(a,b)=>!!a&&!!b&&(a.id!==undefined?a.id===b.id:a.lieu!==undefined?a.lieu===b.lieu:a.arbre!==undefined&&a.arbre===b.arbre);
