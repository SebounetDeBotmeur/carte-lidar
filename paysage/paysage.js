// Rendu paysager de la vue 3D, repris de « Jardins du manoir » (js-v2/, avec three.js 0.180) : sol, arbres par essence, herbe,
// eau, ombres et soleil. Il se dessine par-dessus Douar, qui garde la caméra, les gestes et les repères.
import { THREE } from './js-v2/base.js';
import { T, U, sol, loin } from './js-v2/terrain.js';
import * as SC from './js-v2/scene.js';
import { E, valider, validerBois, validerLieux, decoder, raz } from './js-v2/etat.js';
import { refaire } from './js-v2/monde.js';
import { habiller, modele } from './js-v2/plantes.js';
import { PLANTES } from './js-v2/catalogue.js';
import { LineMaterial } from './three/lines/LineMaterial.js';
import { LineSegments2 } from './three/lines/LineSegments2.js';
import { LineSegmentsGeometry } from './three/lines/LineSegmentsGeometry.js';

const { S } = SC;
const ORIGINE = [177561.35, 6830433.06, 199.87]; // le manoir, en Lambert 93
const local = (x, y) => [x - ORIGINE[0], y - ORIGINE[1]];
const lire = async (nom) => {
  const r = await fetch(new URL(nom, import.meta.url), { cache: nom === 'jardin.json' ? 'no-cache' : 'default' });
  if (!r.ok) throw new Error(`${nom} : ${r.status}`);
  return r.json();
};

// Hauteur du sol partout : relief fin sur la propriété, puis grilles de 16 m et de 50 m.
const grilles = [];
const entiers = (b64) => new Int16Array(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer);
function hauteur(x, y) {
  const { x0, y1, nx, ny, pas } = T.info;
  if (x > x0 + 1 && x < x0 + (nx - 1) * pas - 1 && y < y1 - 1 && y > y1 - (ny - 1) * pas + 1) return sol(x, y);
  for (const g of grilles) {
    const u = (x - g.x0) / g.pas;
    const v = (g.y1 - y) / g.pas;
    const i = Math.floor(u);
    const j = Math.floor(v);
    if (i < 0 || j < 0 || i >= g.n - 1 || j >= g.n - 1) continue;
    const z = (a, b) => g.z[(j + b) * g.n + i + a];
    const [a, b] = [u - i, v - j];
    return (z(0, 0) * (1 - a) + z(1, 0) * a) * (1 - b) + (z(0, 1) * (1 - a) + z(1, 1) * a) * b;
  }
  return null;
}

// Relief au-delà d'un kilomètre, tous les 50 m, jusqu'à la brume : sol et cime des bois du LiDAR HD.
function horizon(d, proche) {
  const D = ((d.n - 1) * d.pas) / 2;
  const [s, h] = [entiers(d.sol), entiers(d.dessus)];
  const z = Float32Array.from(s, (v) => v / d.ech);
  grilles.push({ n: d.n, pas: d.pas, x0: d.x - D, y1: d.y + D, z });
  const R = ((proche.n - 1) * proche.pas) / 2;
  const dans = (x, y, m) => Math.abs(x - proche.x) < R - m && Math.abs(y - proche.y) < R - m;
  const [p, c, ix] = [[], [], []];
  for (let j = 0; j < d.n; j++) {
    for (let i = 0; i < d.n; i++) {
      const [x, y, k] = [d.x - D + i * d.pas, d.y + D - j * d.pas, j * d.n + i];
      const bois = (h[k] - s[k]) / d.ech > 3;
      p.push(x, (bois ? h[k] / d.ech - 1 : z[k] - 0.3) - (dans(x, y, 0) ? 14 : 0), -y);
      const v = 0.75 + ((i * 7919 + j * 104729) % 100) / 260;
      c.push(...(bois ? [0.06 * v, 0.095 * v, 0.045 * v] : [0.19 * v, 0.225 * v, 0.11 * v]));
    }
  }
  for (let j = 0; j < d.n - 1; j++) {
    for (let i = 0; i < d.n - 1; i++) {
      if (dans(d.x - D + (i + 0.5) * d.pas, d.y + D - (j + 0.5) * d.pas, d.pas * 1.5)) continue;
      const a = j * d.n + i;
      ix.push(a, a + d.n, a + 1, a + 1, a + d.n, a + d.n + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  S.scene.add(new THREE.Mesh(g, avecPhoto('photo-loin', d.x, d.y, 4000)));
}

// Photo aérienne de l'IGN (BD ORTHO) posée sur le relief autour de la propriété, un peu verdie et éclaircie.
const images = new THREE.TextureLoader();
function photo(nom) {
  const t = images.load(new URL(`tex/${nom}.jpg`, import.meta.url).href, () => { S.besoin = true; });
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function avecPhoto(nom, x, y, demi, t = photo(nom)) {
  const m = new THREE.MeshLambertMaterial();
  m.onBeforeCompile = (s) => {
    s.uniforms.uPh = { value: t };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;\nuniform sampler2D uPh;')
      .replace('#include <map_fragment>', `vec3 ph = texture2D(uPh, vec2((vQ.x - ${(x - demi).toFixed(1)}) / ${(2 * demi).toFixed(1)}, (${(demi - y).toFixed(1)} - vQ.y) / ${(2 * demi).toFixed(1)}).xy).rgb;
        diffuseColor.rgb = mix(ph, vec3(dot(ph, vec3(.34))) * vec3(.9, 1.1, .62), .35) * 1.9;`);
  };
  m.customProgramCacheKey = () => nom;
  return m;
}

// Une essence des jardins, photographiée une fois sous le soleil de la scène, vue d'un peu haut.
const ESSENCES = ['sapin-pectine', 'douglas', 'pin-de-monterey', 'chene-pedoncule', 'hetre-commun', 'erable-sycomore', 'chataignier'];
function portrait(e) {
  const mod = modele(e);
  const s = habiller(mod, E.mois);
  const scene = new THREE.Scene();
  for (const k in mod.P) if (k === 'bois' || s[k]) scene.add(new THREE.Mesh(...mod.P[k]));
  for (const l of S.scene.children) {
    if (l.isHemisphereLight) scene.add(l.clone());
    if (l.isDirectionalLight) {
      const soleil = new THREE.DirectionalLight(l.color, l.intensity);
      soleil.position.copy(S.dir);
      scene.add(soleil);
    }
  }
  const boite = new THREE.Box3().setFromObject(scene);
  const t = boite.getSize(new THREE.Vector3());
  const l = Math.max(t.x, t.z) * 1.04;
  const pente = 0.45;
  const h = t.y * Math.cos(pente) + l * Math.sin(pente) * 0.55;
  const cam = new THREE.OrthographicCamera(-l / 2, l / 2, h, -h * 0.03, 0.1, 400);
  cam.position.set(0, 100 * Math.sin(pente), 100 * Math.cos(pente));
  cam.lookAt(0, 0, 0);
  const cible = new THREE.WebGLRenderTarget(128, 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 });
  S.r.setRenderTarget(cible);
  S.r.setClearColor(0, 0);
  S.r.clear();
  S.r.render(scene, cam);
  S.r.setRenderTarget(null);
  const taille = PLANTES[e].h;
  return { image: cible.texture, large: l / taille, haut: h / taille };
}

// Bois et haies autour de la propriété, d'après la hauteur de la végétation du LiDAR HD : formes simples, vues de loin.
function boisLointains(d, proche) {
  const { n, pas, h } = d.cimes;
  const H = Uint8Array.from(atob(h), (c) => c.charCodeAt(0));
  const D = (n * pas) / 2;
  const leger = matchMedia('(pointer:coarse)').matches;
  const { x0, y1, nx, ny, pas: p } = T.info;
  const hasard = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const places = ESSENCES.map(() => []);
  // Conifères par taches, feuillus ailleurs.
  const essence = (i, j) => {
    const v = hasard(i * 3 + 1, j);
    return hasard(Math.floor(i / 6), Math.floor(j / 6)) < 0.4 ? Math.floor(v * 3) : 3 + Math.floor(v * 4);
  };
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const ht = H[j * n + i] / 5;
      if (!ht || (leger && (i + j) % 2)) continue;
      const x = proche.x - D + (i + 0.15 + 0.7 * hasard(i, j)) * pas;
      const y = proche.y + D - (j + 0.15 + 0.7 * hasard(j, i + 7)) * pas;
      if (x > x0 - 3 && x < x0 + (nx - 1) * p + 3 && y < y1 + 3 && y > y1 - (ny - 1) * p - 3) continue;
      const z = hauteur(x, y);
      if (z !== null) places[essence(i, j)].push([x, z, -y, ht, hasard(i + 3, j)]);
    }
  }
  const quad = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
  const M = new THREE.Matrix4();
  places.forEach((L, f) => {
    const { image, large, haut } = portrait(ESSENCES[f]);
    const m = new THREE.InstancedMesh(quad, new THREE.ShaderMaterial({
      fog: true,
      uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uIm: { value: image }, uTon: { value: f < 3 ? 0.85 : 0.5 } },
      // Chaque arbre est une image tournée vers la caméra, posée au pied du tronc.
      vertexShader: `varying vec2 vU; varying float vT;
        #include <common>
        #include <fog_pars_vertex>
        void main() {
          vU = uv;
          vT = .8 + .4 * fract(instanceMatrix[3].x * 7.13 + instanceMatrix[3].z * 3.77);
          vec4 mvPosition = viewMatrix * vec4(instanceMatrix[3].xyz, 1.);
          mvPosition.xy += position.xy * vec2(instanceMatrix[0][0], instanceMatrix[1][1]);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `varying vec2 vU; varying float vT; uniform sampler2D uIm; uniform float uTon;
        #include <common>
        #include <fog_pars_fragment>
        void main() {
          vec4 c = texture2D(uIm, vU);
          if (c.a < .35) discard;
          gl_FragColor = vec4(c.rgb / c.a * vT * uTon * mix(.5, 1.1, vU.y), 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`,
    }), L.length);
    L.forEach(([x, y, z, ht, v], i) => {
      const t = ht * (0.9 + v * 0.25);
      m.setMatrixAt(i, M.makeScale(Math.max(t * large, 5) * (leger ? 1.25 : 1), t * haut, 1).setPosition(x, y - 0.3, z));
    });
    m.frustumCulled = false;
    arbresLoin.add(m);
  });
  S.scene.add(arbresLoin);
}
const arbresLoin = new THREE.Group();

// Lignes posées au sol et suivant le relief : parcelles, précision de ma position.
function suivreAuSol(anneau, points) {
  let avant = null;
  for (let i = 1; i < anneau.length; i++) {
    const [a, b] = [anneau[i - 1], anneau[i]];
    const loin = Math.hypot(a[0] + 16, a[1] + 152); // plus c'est loin, moins il faut de points
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (loin < 380 ? 3 : 14)));
    for (let k = i === 1 ? 0 : 1; k <= n; k++) {
      const [x, y] = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n];
      const z = Math.abs(x) + Math.abs(y) < 2200 ? hauteur(x, y) : null;
      const p = z === null ? null : [x, z + 0.35, -y];
      if (avant && p) points.push(...avant, ...p);
      avant = p;
    }
  }
}
function tracer(points, matiere, groupe) {
  if (points.length) groupe.add(new LineSegments2(new LineSegmentsGeometry().setPositions(points), matiere));
}
const ligne = (color, linewidth) => new LineMaterial({ color, linewidth, toneMapped: false });
const vider = (groupe) => {
  for (const m of [...groupe.children]) { m.geometry.dispose(); groupe.remove(m); }
};

export async function creerPaysage({ map, toL93, jardin, surReprise }) {
  const [terrain, lointain, manoir, plantations] = await Promise.all([
    lire('terrain.json'), lire('horizon.json'), lire('modeles/manoir.json'), jardin ? lire('jardin.json') : null,
  ]);
  const cadre = document.createElement('div');
  cadre.id = 'paysage';
  const canvas = document.createElement('canvas');
  cadre.append(canvas);
  map.canvas.after(cadre);
  SC.init(canvas, terrain, manoir);
  const L = terrain.loin;
  const D = ((L.n - 1) * L.pas) / 2;
  grilles.push({ n: L.n, pas: L.pas, x0: L.x - D, y1: L.y + D, z: Float32Array.from(entiers(L.sol), (v) => v / 100) });
  horizon(lointain, L);
  U.photo.value = photo('photo-pres');
  loin.material = avecPhoto('photo-pres', L.x, L.y, D, U.photo.value);
  E.delta = T.delta;
  E.mois = 7;
  E.heure = 15;
  if (plantations) {
    E.objets = plantations.objets.map(valider).filter(Boolean);
    E.abattus = plantations.abattus;
    E.bois = validerBois(plantations.bois);
    E.lieux = validerLieux(plantations.lieux);
    decoder(plantations.relief);
  }
  raz();
  SC.eclairer(E.mois, E.heure);
  refaire(true);
  boisLointains(lointain, L);
  for (const o of terrain.modeles) {
    if (o.id === 'manoir') continue;
    lire(`modeles/${o.id}.json`).then((d) => SC.poserModele(d, o)).catch((e) => console.error(e));
  }

  // Ma position et le cadastre, que Douar dessine dessous.
  const parcelles = new THREE.Group();
  const moi = new THREE.Group();
  S.scene.add(parcelles, moi);
  const trait = ligne('#ff8a2a', 2);
  const choix = ligne('#fff3c4', 4);
  const bleu = ligne('#0a6cff', 3);
  const rond = document.createElement('canvas').getContext('2d');
  rond.canvas.width = rond.canvas.height = 64;
  rond.fillStyle = '#fff';
  rond.arc(32, 32, 31, 0, 7);
  rond.fill();
  rond.beginPath();
  rond.fillStyle = '#0a6cff';
  rond.arc(32, 32, 22, 0, 7);
  rond.fill();
  const repere = new THREE.Sprite(new THREE.SpriteMaterial({
    map: Object.assign(new THREE.CanvasTexture(rond.canvas), { colorSpace: THREE.SRGBColorSpace }), sizeAttenuation: false, depthTest: false, fog: false, toneMapped: false,
  }));
  repere.visible = false;
  repere.renderOrder = 9;
  S.scene.add(repere);

  // La caméra de Douar fait foi : même point de vue, mêmes gestes.
  const cam = SC.camera();
  const ctl = SC.controles();
  let avant = '';
  S.carte = () => {
    const { pos, fovY } = map.camera;
    const { fwd } = map.camera.basis();
    const cle = [...pos, ...fwd, fovY].map((v) => v.toFixed(5)).join();
    if (cle === avant) return;
    avant = cle;
    const [x, y] = local(pos[0], pos[1]);
    const sous = hauteur(x, y);
    const z = Math.max(pos[2] - ORIGINE[2], sous === null ? -1e9 : sous + 0.5);
    // Distance du sol au milieu de l'écran : elle règle les ombres, l'herbe et la brume.
    let d = 2;
    while (d < 2500 && z + fwd[2] * d > (hauteur(x + fwd[0] * d, y + fwd[1] * d) ?? 0)) d *= 1.03;
    cam.position.set(x, z, -y);
    cam.fov = (fovY * 180) / Math.PI;
    ctl.target.set(x + fwd[0] * d, z + fwd[2] * d, -y - fwd[1] * d);
    cam.lookAt(ctl.target);
    cam.near = Math.min(4, Math.max(0.3, d / 300));
    cam.updateProjectionMatrix();
    S.scene.fog.near = Math.max(800, d * 1.5);
    S.scene.fog.far = S.scene.fog.near + 2600;
    const taille = (18 / canvas.clientHeight) * 2 * Math.tan(fovY / 2);
    repere.scale.set(taille, taille, 1);
    S.besoin = true;
  };
  S.carte();
  S.arret = true;
  SC.rendre(); // prépare les matières avant d'apparaître
  SC.boucle();
  canvas.addEventListener('webglcontextlost', () => surReprise());

  let montre = false;
  return {
    cadre,
    // À moins de 1900 m de la propriété, la carte prend ce rendu ; au-delà, Douar montre la région.
    convient() {
      const { pos } = map.camera;
      const [u, v] = local(...pos);
      return Math.hypot(u + 16, v + 152, pos[2] - ORIGINE[2]) < 1900;
    },
    montrer(oui) {
      if (oui === montre) return;
      montre = oui;
      clearTimeout(this.fin);
      if (oui) {
        S.arret = false;
        S.besoin = S.ombreAFaire = true;
        avant = '';
      } else {
        this.fin = setTimeout(() => { S.arret = true; }, 700); // le temps du fondu
      }
      cadre.classList.toggle('visible', oui);
    },
    sol: (x, y) => {
      const z = hauteur(...local(x, y));
      return z === null ? null : z + ORIGINE[2];
    },
    arbres: (part, haut) => {
      SC.echelleBois(part, part * haut);
      arbresLoin.visible = part > 0;
    },
    chemins(oui) {
      U.chemins.value = oui ? 1 : 0;
      S.besoin = true;
    },
    cadastre(features, choisie) {
      vider(parcelles);
      const [toutes, une] = [[], []];
      for (const f of features ?? []) {
        const { type, coordinates } = f.geometry;
        for (const polygone of type === 'MultiPolygon' ? coordinates : [coordinates]) {
          for (const anneau of polygone) {
            suivreAuSol(anneau.map((c) => local(...toL93(c[0], c[1]))), f.properties.idu === choisie ? une : toutes);
          }
        }
      }
      tracer(toutes, trait, parcelles);
      tracer(une, choix, parcelles);
      S.besoin = true;
    },
    position({ longitude, latitude, accuracy }) {
      const [x, y] = local(...toL93(longitude, latitude));
      const z = hauteur(x, y);
      vider(moi);
      repere.visible = z !== null;
      if (z !== null) {
        repere.position.set(x, z + 0.3, -y);
        const cercle = [];
        suivreAuSol(Array.from({ length: 49 }, (_, i) => [x + Math.cos((i * Math.PI) / 24) * accuracy, y + Math.sin((i * Math.PI) / 24) * accuracy]), cercle);
        tracer(cercle, bleu, moi);
      }
      S.besoin = true;
    },
    etat: () => ({ montre, niveau: S.niv, images: S.r.info.render.frame, triangles: S.r.info.render.triangles }),
    S,
  };
}
