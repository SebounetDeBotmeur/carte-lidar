// Outil « Coupe » : une tranche de points LiDAR HD vue de côté, à pleine densité, le long d'un trait A-B posé sur la carte.
// Les points sont dans points/ (tuiles de 50 m, script pics/points-coupe.py) ; tout est en Lambert 93 et altitude IGN69.
const X0 = 177300, Y0 = 6830000, COLONNES = 10, LIGNES = 13, TUILE = 50; // m
const PAS = 0.04; // m, précision des tuiles
const Z0 = 100; // m, altitude du zéro des tuiles
const PAS_SOL = 0.5; // m, grille du sol
const LARGEUR_SOL = COLONNES * TUILE / PAS_SOL + 1;
const LONGUEUR_MIN = 6, LONGUEUR_MAX = 250; // m
const SOL = 2, BATIMENT = 6, EAU = 9;
const ARBRE = (c) => c >= 3 && c <= 5;
// Près du sol, puis en montant : on distingue les fougères, les troncs et les cimes.
const VERTS = [[0.5, '#c3cf6a'], [2, '#8fbf4d'], [6, '#4fa04a'], [14, '#2b8152'], [Infinity, '#1b6358']];
const COULEURS = { [SOL]: '#6b4a2c', [BATIMENT]: '#e0552b', [EAU]: '#2f7fd0' };
const AUTRE = '#7a4fb0';
const NOMS = { [SOL]: 'sol', [BATIMENT]: 'bâtiment', [EAU]: 'eau' };

const nombre = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−');
const borner = (v, a, b) => Math.min(Math.max(v, a), b);

async function lire(nom) {
  const reponse = await fetch(`points/${nom}.bin?v=1`);
  if (!reponse.ok) throw new Error(`Points ${nom} : ${reponse.status}`);
  return new Uint8Array(await new Response(reponse.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

// Les octets faibles sont rangés avant les octets forts : le fichier est plus petit.
function mots(octets, n, debut) {
  const m = new Uint16Array(n);
  for (let i = 0; i < n; i++) m[i] = octets[debut + i] | (octets[debut + n + i] << 8);
  return m;
}

const cumuler = (m) => { for (let i = 1; i < m.length; i++) m[i] += m[i - 1]; return m; };

function decoderTuile(octets) {
  const n = octets.length / 7;
  return { x: mots(octets, n, 0), y: mots(octets, n, 2 * n), z: cumuler(mots(octets, n, 4 * n)), c: octets.subarray(6 * n) };
}

export function creerCoupe({ map, $, surChangement }) {
  const toile = $('tranche');
  const dessin = toile.getContext('2d');
  const trace = $('trait');
  const poignees = { a: $('poignee-a'), b: $('poignee-b'), centre: $('poignee-centre') };
  const tuiles = new Map(); // nom : tuile lue, ou null pendant la lecture
  let sol = null; // altitudes, en cm
  let ouverte = false;
  let a, b; // bouts du trait
  let echelle = null; // de la vue de côté : { k, kz, x0, y0, bas }
  let affiches = []; // points dessinés : [u, z, classe, hauteur]
  let mesure = null; // [[u, z], [u, z]]
  let vise = null; // point sous le doigt ou la souris
  let attente = 0;

  const longueur = () => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dedans = ([x, y]) => [borner(x, X0 + 1, X0 + COLONNES * TUILE - 1), borner(y, Y0 + 1, Y0 + LIGNES * TUILE - 1)];
  const couvert = (p) => dedans(p).every((v, i) => Math.abs(v - p[i]) < 0.01);
  const epaisseur = () => Number($('epaisseur').value);
  const actif = (id) => $(id).getAttribute('aria-pressed') === 'true';

  function altitude(x, y) {
    if (!sol) return map.groundHeight(x, y) ?? 0;
    const i = borner((x - X0) / PAS_SOL, 0, LARGEUR_SOL - 1.001), j = borner((y - Y0) / PAS_SOL, 0, sol.length / LARGEUR_SOL - 1.001);
    const c = Math.floor(i), l = Math.floor(j), p = i - c, q = j - l, n = l * LARGEUR_SOL + c;
    return ((sol[n] * (1 - p) + sol[n + 1] * p) * (1 - q) + (sol[n + LARGEUR_SOL] * (1 - p) + sol[n + LARGEUR_SOL + 1] * p) * q) / 100;
  }

  function charger(nom) {
    if (tuiles.has(nom)) return;
    tuiles.set(nom, null);
    lire(nom).then((octets) => {
      tuiles.set(nom, decoderTuile(octets));
      redessiner();
    }).catch((e) => {
      console.error(e);
      tuiles.delete(nom); // un nouveau geste relance la lecture
      $('lecture').textContent = "Les points n'ont pas pu être chargés. Vérifiez la connexion, puis déplacez le trait.";
    });
  }

  // Points de la tranche : u le long du trait, v en profondeur (positif = plus loin), du plus loin au plus proche.
  function trancher() {
    const L = longueur(), e = epaisseur() / 2;
    const dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L;
    const arbres = actif('coupe-arbres');
    const noms = new Set();
    for (let u = 0; u <= L + 2; u += 2) {
      for (const v of [-e, 0, e]) {
        const [x, y] = [a[0] + dx * Math.min(u, L) - dy * v, a[1] + dy * Math.min(u, L) + dx * v];
        const k = Math.floor((x - X0) / TUILE), j = Math.floor((y - Y0) / TUILE);
        if (k >= 0 && j >= 0 && k < COLONNES && j < LIGNES) noms.add(`${k}-${j}`);
      }
    }
    const points = [];
    let complet = true;
    for (const nom of noms) {
      charger(nom);
      const t = tuiles.get(nom);
      if (!t) { complet = false; continue; }
      const [k, j] = nom.split('-').map(Number);
      const ox = X0 + k * TUILE - a[0], oy = Y0 + j * TUILE - a[1];
      for (let i = 0; i < t.x.length; i++) {
        const x = ox + t.x[i] * PAS, y = oy + t.y[i] * PAS;
        const v = x * -dy + y * dx;
        if (v < -e || v > e) continue;
        const u = x * dx + y * dy;
        if (u < 0 || u > L || (!arbres && ARBRE(t.c[i]))) continue;
        const z = Z0 + t.z[i] * PAS;
        points.push([u, z, t.c[i], z - altitude(a[0] + x, a[1] + y), v]);
      }
    }
    points.sort((p, q) => q[4] - p[4]);
    return { points, complet };
  }

  const ecran = (u, z) => [echelle.x0 + u * echelle.k, echelle.y0 - (z - echelle.bas) * echelle.kz];

  function dessiner() {
    if (!ouverte) return;
    const ratio = devicePixelRatio || 1;
    const l = toile.clientWidth, h = toile.clientHeight;
    if (!l || !h) return;
    if (toile.width !== Math.round(l * ratio) || toile.height !== Math.round(h * ratio)) {
      toile.width = Math.round(l * ratio);
      toile.height = Math.round(h * ratio);
    }
    dessin.setTransform(ratio, 0, 0, ratio, 0, 0);
    dessin.clearRect(0, 0, l, h);
    const L = longueur();
    const { points, complet } = trancher();
    affiches = points;
    const profil = [];
    for (let u = 0; u <= L; u += Math.min(0.25, L / 40)) profil.push([u, altitude(a[0] + (b[0] - a[0]) * u / L, a[1] + (b[1] - a[1]) * u / L)]);
    let bas = Infinity, haut = -Infinity;
    for (const [, z] of profil) { bas = Math.min(bas, z); haut = Math.max(haut, z); }
    for (const [, z] of points) { bas = Math.min(bas, z); haut = Math.max(haut, z); }
    const marge = { g: 44, d: 14, h: 26, b: 22 };
    const releve = actif('coupe-relief') ? 3 : 1;
    haut += 0.5; bas -= 0.8;
    const k = Math.min((l - marge.g - marge.d) / L, (h - marge.h - marge.b) / ((haut - bas) * releve));
    const kz = k * releve;
    // Ce qui reste de hauteur se partage : le sol n'est pas collé en bas.
    const reste = h - marge.h - marge.b - (haut - bas) * kz;
    echelle = { k, kz, bas: bas - reste * 0.45 / kz, x0: marge.g + (l - marge.g - marge.d - L * k) / 2, y0: h - marge.b };

    $('bout-a').style.left = `${ecran(0, 0)[0]}px`;
    $('bout-b').style.left = `${ecran(L, 0)[0]}px`;

    // Graduations : altitude à gauche, distance en bas.
    dessin.font = '11px -apple-system, system-ui, sans-serif';
    dessin.lineWidth = 1;
    const pas = (px, min) => [0.5, 1, 2, 5, 10, 20, 50, 100].find((p) => p * px >= min) ?? 200;
    const pz = pas(kz, 26), pu = pas(k, 46);
    dessin.textAlign = 'right';
    dessin.textBaseline = 'middle';
    const sommet = echelle.bas + (echelle.y0 - marge.h) / kz;
    for (let z = Math.ceil(echelle.bas / pz) * pz; z <= sommet; z += pz) {
      const y = ecran(0, z)[1];
      dessin.strokeStyle = 'rgb(22 33 28 / 0.09)';
      dessin.beginPath(); dessin.moveTo(marge.g, y); dessin.lineTo(l - marge.d, y); dessin.stroke();
      dessin.fillStyle = '#5a6761';
      dessin.fillText(nombre(z, pz < 1 ? 1 : 0), marge.g - 6, y);
    }

    // Le terrain plein, sous les points.
    dessin.beginPath();
    dessin.moveTo(ecran(0, 0)[0], echelle.y0);
    for (const [u, z] of profil) dessin.lineTo(...ecran(u, z));
    dessin.lineTo(ecran(profil.at(-1)[0], 0)[0], echelle.y0);
    dessin.closePath();
    dessin.fillStyle = '#d9c6a8';
    dessin.fill();

    const taille = borner(k * 0.16, 2, 4.5);
    const e = epaisseur();
    for (const [u, z, c, hs, v] of points) {
      const [x, y] = ecran(u, z);
      dessin.fillStyle = ARBRE(c) ? VERTS.find(([max]) => hs < max)[1] : COULEURS[c] ?? AUTRE;
      dessin.globalAlpha = 0.95 - 0.55 * (v / e + 0.5); // le fond de la tranche s'estompe
      dessin.fillRect(x - taille / 2, y - taille / 2, taille, taille);
    }
    dessin.globalAlpha = 1;

    dessin.beginPath();
    profil.forEach(([u, z], i) => dessin[i ? 'lineTo' : 'moveTo'](...ecran(u, z)));
    dessin.strokeStyle = COULEURS[SOL];
    dessin.lineWidth = 1.5;
    dessin.stroke();

    dessin.textAlign = 'center';
    dessin.fillStyle = '#5a6761';
    for (let u = 0; u <= L; u += pu) dessin.fillText(`${nombre(u, pu < 1 ? 1 : 0)}${u ? '' : ' m'}`, ecran(u, 0)[0], h - 9);

    dessinerMesure();
    $('longueur').textContent = `${nombre(L, L < 20 ? 1 : 0)} m`;
    if (!complet) $('lecture').textContent = 'Chargement des points…';
    else if (!mesure && !vise) $('lecture').textContent = AIDE;
  }

  const AIDE = matchMedia('(hover: hover)').matches
    ? 'Survolez un point pour lire sa hauteur. Cliquez et glissez pour mesurer.'
    : 'Touchez un point : hauteur. Glissez : mesure.';

  function dessinerMesure() {
    if (vise) {
      const [x, y] = ecran(vise[0], vise[1]);
      const pied = ecran(vise[0], vise[1] - vise[3])[1];
      dessin.strokeStyle = '#0a6cff';
      dessin.lineWidth = 1.5;
      dessin.beginPath(); dessin.moveTo(x, y); dessin.lineTo(x, pied); dessin.stroke();
      dessin.beginPath(); dessin.arc(x, y, 5, 0, 7); dessin.fillStyle = '#fff'; dessin.fill(); dessin.stroke();
    }
    if (mesure) {
      const [p, q] = mesure.map((m) => ecran(...m));
      dessin.strokeStyle = '#0a6cff';
      dessin.lineWidth = 2;
      dessin.beginPath(); dessin.moveTo(...p); dessin.lineTo(...q); dessin.stroke();
      for (const m of [p, q]) { dessin.beginPath(); dessin.arc(...m, 4.5, 0, 7); dessin.fillStyle = '#fff'; dessin.fill(); dessin.stroke(); }
    }
  }

  function redessiner() {
    if (!attente) attente = requestAnimationFrame(() => { attente = 0; dessiner(); });
  }

  // Le point le plus proche du doigt, à 16 pixels au plus.
  function viser(x, y) {
    let mieux = 16 ** 2, trouve = null;
    for (const p of affiches) {
      const [px, py] = ecran(p[0], p[1]);
      const d = (px - x) ** 2 + (py - y) ** 2;
      if (d <= mieux) { mieux = d; trouve = p; }
    }
    return trouve;
  }

  function decrireVise() {
    if (!vise) return;
    const [, z, c, h] = vise;
    const quoi = ARBRE(c) ? 'végétation' : NOMS[c] ?? 'non identifié';
    $('lecture').textContent = c === SOL ? `Sol, altitude ${nombre(z)} m`
      : `${nombre(Math.max(h, 0))} m au-dessus du sol (${quoi}), altitude ${nombre(z)} m`;
  }

  const lieu = (e) => { const r = toile.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const vers = ([x, y]) => [borner((x - echelle.x0) / echelle.k, 0, longueur()), echelle.bas + (echelle.y0 - y) / echelle.kz];
  let depart = null;
  toile.addEventListener('pointerdown', (e) => {
    if (!echelle) return;
    toile.setPointerCapture(e.pointerId);
    depart = lieu(e);
    mesure = null;
    vise = viser(...depart);
    decrireVise();
    redessiner();
    placer();
  });
  toile.addEventListener('pointermove', (e) => {
    if (!echelle) return;
    const ici = lieu(e);
    if (depart && Math.hypot(ici[0] - depart[0], ici[1] - depart[1]) > 6) {
      const accrocher = (p) => { const v = viser(...p); return v ? [v[0], v[1]] : vers(p); };
      vise = null;
      mesure = [accrocher(depart), accrocher(ici)];
      const du = Math.abs(mesure[1][0] - mesure[0][0]), dz = Math.abs(mesure[1][1] - mesure[0][1]);
      $('lecture').textContent = `Distance ${nombre(Math.hypot(du, dz))} m : ${nombre(du)} m à plat, ${nombre(dz)} m de haut`;
    } else if (!depart && !mesure && e.pointerType === 'mouse') {
      vise = viser(...ici);
      if (vise) decrireVise();
    } else return;
    redessiner();
    placer();
  });
  const lacher = () => { depart = null; };
  toile.addEventListener('pointerup', lacher);
  toile.addEventListener('pointercancel', lacher);
  toile.addEventListener('pointerleave', () => { if (!depart && vise) { vise = null; redessiner(); placer(); } });

  // Le trait et sa bande, posés sur le relief de la carte.
  function placer() {
    if (!ouverte) return;
    const L = longueur(), e = epaisseur() / 2;
    const dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L;
    const surEcran = (u, v = 0) => {
      const x = a[0] + dx * u - dy * v, y = a[1] + dy * u + dx * v;
      return map.project([x, y, map.groundHeight(x, y) ?? altitude(x, y)]);
    };
    const chemin = (v) => Array.from({ length: 33 }, (_, i) => surEcran(L * i / 32, v)).filter(Boolean);
    const d = (points) => points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
    const bords = [...chemin(e), ...chemin(-e).reverse()];
    trace.children[0].setAttribute('d', bords.length > 2 ? `M${d(bords)}Z` : '');
    const milieu = chemin(0);
    for (const i of [1, 2]) trace.children[i].setAttribute('d', milieu.length > 1 ? `M${d(milieu)}` : '');
    const curseur = vise && surEcran(vise[0], vise[4]);
    trace.children[3].style.display = curseur ? '' : 'none';
    if (curseur) { trace.children[3].setAttribute('cx', curseur[0]); trace.children[3].setAttribute('cy', curseur[1]); }
    for (const [nom, u] of [['a', 0], ['b', L], ['centre', L / 2]]) {
      const p = surEcran(u);
      poignees[nom].hidden = !p;
      if (p) poignees[nom].style.transform = `translate(${p[0]}px, ${p[1]}px)`;
    }
  }

  function changer() {
    mesure = null;
    vise = null;
    redessiner();
    placer();
  }

  // Point du sol sous un pixel, cherché de proche en proche depuis un point connu.
  function auSol(x, y, pres) {
    let [px, py] = pres;
    const p = (u, v) => map.project([u, v, map.groundHeight(u, v) ?? altitude(u, v)]);
    for (let i = 0; i < 12; i++) {
      const o = p(px, py), e = p(px + 1, py), n = p(px, py + 1);
      if (!o || !e || !n) return null;
      const m = [e[0] - o[0], n[0] - o[0], e[1] - o[1], n[1] - o[1]];
      const det = m[0] * m[3] - m[1] * m[2];
      if (Math.abs(det) < 1e-6) return null;
      const ex = x - o[0], ey = y - o[1];
      if (Math.hypot(ex, ey) < 0.5) break;
      let ux = (m[3] * ex - m[1] * ey) / det, uy = (m[0] * ey - m[2] * ex) / det;
      const f = Math.min(1, 40 / Math.hypot(ux, uy));
      px += ux * f; py += uy * f;
    }
    return [px, py];
  }

  for (const [nom, poignee] of Object.entries(poignees)) {
    let prise = null;
    poignee.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      poignee.setPointerCapture(e.pointerId);
      const r = map.canvas.getBoundingClientRect();
      const ancre = nom === 'a' ? a : nom === 'b' ? b : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const p = map.project([...ancre, map.groundHeight(...ancre) ?? altitude(...ancre)]);
      prise = p && { dx: p[0] + r.left - e.clientX, dy: p[1] + r.top - e.clientY, r };
    });
    poignee.addEventListener('pointermove', (e) => {
      if (!prise) return;
      const ancre = nom === 'a' ? a : nom === 'b' ? b : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const p = auSol(e.clientX + prise.dx - prise.r.left, e.clientY + prise.dy - prise.r.top, ancre);
      if (!p) return;
      if (nom === 'centre') return glisser(p[0] - ancre[0], p[1] - ancre[1]);
      const fixe = nom === 'a' ? b : a;
      const bout = dedans(p);
      const L = Math.hypot(bout[0] - fixe[0], bout[1] - fixe[1]);
      if (L < 0.1) return;
      const f = borner(L, LONGUEUR_MIN, LONGUEUR_MAX) / L;
      const final = [fixe[0] + (bout[0] - fixe[0]) * f, fixe[1] + (bout[1] - fixe[1]) * f];
      if (!couvert(final)) return;
      if (nom === 'a') a = final; else b = final;
      changer();
    });
    for (const type of ['pointerup', 'pointercancel']) poignee.addEventListener(type, () => { prise = null; });
  }

  function glisser(dx, dy) {
    const [na, nb] = [a, b].map(([x, y]) => [x + dx, y + dy]);
    if (!couvert(na) || !couvert(nb)) return;
    [a, b] = [na, nb];
    changer();
  }

  // Avancer ou reculer la tranche ; en gardant le bouton appuyé, elle balaie le terrain.
  for (const [id, sens] of [['avancer', 1], ['reculer', -1]]) {
    let minuterie = 0;
    const pas = () => {
      const L = longueur(), p = sens * Math.max(0.25, epaisseur() / 4);
      glisser(-(b[1] - a[1]) / L * p, (b[0] - a[0]) / L * p);
    };
    const arreter = () => { clearInterval(minuterie); minuterie = 0; };
    $(id).addEventListener('pointerdown', () => { arreter(); pas(); minuterie = setInterval(pas, 110); });
    for (const type of ['pointerup', 'pointercancel', 'pointerleave']) $(id).addEventListener(type, arreter);
    $(id).addEventListener('click', (e) => { if (!e.detail) pas(); }); // clavier
    $(id).addEventListener('contextmenu', (e) => e.preventDefault());
  }
  $('epaisseur').addEventListener('input', () => {
    $('epaisseur').nextElementSibling.textContent = `${nombre(epaisseur(), epaisseur() % 1 ? 1 : 0)} m`;
    changer();
  });
  for (const id of ['coupe-arbres', 'coupe-relief']) {
    $(id).addEventListener('click', () => { $(id).setAttribute('aria-pressed', String(!actif(id))); changer(); });
  }
  $('agrandir').addEventListener('click', () => {
    const grand = $('coupe').classList.toggle('grand');
    $('agrandir').setAttribute('aria-pressed', String(grand));
  });
  new ResizeObserver(redessiner).observe(toile);

  // `centre` : le point regardé. Hors de la zone relevée, le trait se pose sur `repli`.
  function ouvrir(centre, cap, repli) {
    const c = couvert(centre) ? centre : repli;
    const demi = innerWidth < 641 ? 12 : 20;
    [a, b] = [-demi, demi].map((d) => dedans([c[0] + Math.cos(cap) * d, c[1] - Math.sin(cap) * d]));
    ouverte = true;
    $('coupe').hidden = $('sur-carte').hidden = false;
    document.body.classList.add('coupe');
    if (!sol) {
      lire('sol').then((octets) => {
        const n = octets.length / 2;
        sol = cumuler(mots(octets, n, 0));
        changer();
      }).catch((e) => {
        console.error(e);
        $('lecture').textContent = "Le sol n'a pas pu être chargé. Fermez la coupe, puis rouvrez-la.";
      });
    }
    changer();
    surChangement(true);
    return c;
  }

  function fermer() {
    if (!ouverte) return;
    ouverte = false;
    $('coupe').hidden = $('sur-carte').hidden = true;
    document.body.classList.remove('coupe');
    surChangement(false);
  }

  $('fermer-coupe').addEventListener('click', fermer);
  map.on('render', placer);
  return { ouvrir, fermer, ouverte: () => ouverte, trait: () => ({ a, b }) };
}
