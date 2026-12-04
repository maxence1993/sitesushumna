/* =====================================================================
   GÉNÉRATEUR DU PROGRAMME INSTAGRAM
   ---------------------------------------------------------------------
   Lit programme.js (les 17 semaines) et fabrique, dans contenus/ :
   - les carrousels (page d'accueil + slides + page contact), 1080 × 1080
   - les publications (page d'accueil + visuel), 1080 × 1080
   - les photos avec le logo, 1080 × 1080
   - les couvertures des réels, 1080 × 1920
   - un fichier legendes.txt par semaine (légendes prêtes à copier,
     et le scénario de chaque réel)
   - calendrier.json (utilisé pour le calendrier PDF et Excel)
   Lancer : node reseaux-sociaux/generer.js     (SEMAINE=3 pour une seule)
   ===================================================================== */
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { chromium } = require('playwright');
const P = require('./programme.js');

const ICI = __dirname;
const RACINE = path.join(ICI, '..');
const SORTIE = path.join(ICI, 'contenus');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'sushumna-rs-'));
const url = (rel) => 'file://' + path.join(RACINE, rel);

/* ---------- Données du site ---------- */
const lire = (fichier, nom) => vm.runInNewContext(fs.readFileSync(path.join(RACINE, 'mes-contenus', fichier), 'utf8') + ';' + nom, {});
const TARIFS = lire('massages-et-tarifs.js', 'TARIFS');
const FORMULES = lire('massages-et-tarifs.js', 'FORMULES');
const MASSAGES = lire('massages-et-tarifs.js', 'MASSAGES');
const AVIS = lire('avis.js', 'AVIS');
const euros = (n) => `${n} €`;
const SEANCES = TARIFS.filter((t) => !t.massage);
const prixDe = (duree) => SEANCES.find((t) => t.duree === duree).prix;
const CONTACT = { tel: '07 50 46 01 10', insta: '@massage_sushumna_orleans', site: 'massage-sushumna.com', adresse: '4 cours Victor Hugo, Orléans' };

/* ---------- Charte ---------- */
const POLICES = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;1,500;1,600&family=Nunito:wght@400;600;700;800&family=Great+Vibes&display=swap';
const ICONES = fs.readFileSync(path.join(RACINE, 'images', 'icones.svg'), 'utf8');
const SPRITE = ICONES.slice(ICONES.indexOf('>') + 1, ICONES.lastIndexOf('</svg>'));
const ico = (nom) => `<svg class="ico" aria-hidden="true"><use href="#${nom}"/></svg>`;

const THEMES = {
  base: { accent: '#d9a73b', accentTexte: '#3d2a1b', fonce: '#87601a' },
  noel: { accent: '#8c2a36', accentTexte: '#fffdf8', fonce: '#6f1f2a' },
  valentin: { accent: '#b8324f', accentTexte: '#fffdf8', fonce: '#8e2239' },
  paques: { accent: '#5f8f6b', accentTexte: '#fffdf8', fonce: '#456b50' },
};

const CHARTE = `
:root{--sable-2:#f3e8d3;--creme:#fffdf8;--bordure:#e6d5b5;--or:#d9a73b;--or-clair:#f6e3b4;--or-texte:#87601a;
--brun:#3d2a1b;--brun-doux:#5c4330;--titres:"Lora",Georgia,serif;--texte:"Nunito","Segoe UI",Arial,sans-serif;--script:"Great Vibes",cursive}
*{box-sizing:border-box}html,body{margin:0;padding:0}
body{width:var(--w);height:var(--h);overflow:hidden;background:var(--creme);color:var(--brun);font-family:var(--texte)}
.page{position:relative;width:var(--w);height:var(--h);overflow:hidden;background:radial-gradient(circle at 50% 42%,#fff 0,var(--creme) 55%,var(--sable-2) 100%)}
.page>*{position:absolute}
.ico{width:1em;height:1em;flex:none;color:var(--or-texte)}
.deco{pointer-events:none}
.rond{border-radius:50%;background:var(--or-clair);opacity:.5}
em{font-style:italic;color:var(--fonce)}
.surtitre{margin:0;font-weight:800;text-transform:uppercase;letter-spacing:.24em;color:var(--or-texte)}
.pilule{display:inline-block;background:var(--accent);color:var(--accent-texte);font-weight:800;border-radius:999px;white-space:nowrap;box-shadow:0 10px 22px rgba(92,67,48,.25)}
`;

const doc = ({ w = 1080, h = 1080, theme = 'base', css = '', body }) => {
  const t = THEMES[theme] || THEMES.base;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link href="${POLICES}" rel="stylesheet">
<style>${CHARTE}:root{--accent:${t.accent};--accent-texte:${t.accentTexte};--fonce:${t.fonce}}${css}</style></head>
<body style="--w:${w}px;--h:${h}px"><svg width="0" height="0" style="position:absolute">${SPRITE}</svg>
<div class="page">${body}</div></body></html>`;
};

/* ---------- Décors (SVG) ---------- */
const svg = (w, h, vb, inner, style) => `<svg class="deco" style="${style}" width="${w}" height="${h}" viewBox="${vb}">${inner}</svg>`;
const flocon = (x, y, t, op = .55) => svg(t, t, '-50 -50 100 100',
  `<g stroke="#d9a73b" stroke-width="5" stroke-linecap="round" fill="none">${[0, 60, 120].map((a) => `<g transform="rotate(${a})"><line x1="0" y1="-44" x2="0" y2="44"/><polyline points="-12,-32 0,-22 12,-32"/><polyline points="-12,32 0,22 12,32"/></g>`).join('')}</g>`,
  `left:${x}px;top:${y}px;opacity:${op}`);
const boule = (x, fil, t) => svg(t, fil + t * 1.15, `0 0 100 ${((fil + t * 1.15) * 100) / t}`,
  `<line x1="50" y1="0" x2="50" y2="${(fil * 100) / t + 4}" stroke="#d9a73b" stroke-width="3"/>
<rect x="38" y="${(fil * 100) / t}" width="24" height="14" rx="3" fill="#d9a73b"/>
<circle cx="50" cy="${(fil * 100) / t + 58}" r="45" fill="#8c2a36"/>
<path d="M20 ${(fil * 100) / t + 50} q30 -18 60 0" stroke="#d9a73b" stroke-width="4" fill="none" opacity=".8"/>
<circle cx="33" cy="${(fil * 100) / t + 40}" r="9" fill="#fff" opacity=".35"/>`,
  `left:${x}px;top:0`);
const houx = (x, y, t, rot = 0) => svg(t, t, '0 0 120 120',
  `<g transform="rotate(${rot} 60 60)"><path d="M60 62 C40 40 18 44 6 30 C18 30 22 20 20 10 C34 22 48 22 60 62Z" fill="#4f7a55"/>
<path d="M60 62 C80 40 102 44 114 30 C102 30 98 20 100 10 C86 22 72 22 60 62Z" fill="#456b50"/>
<circle cx="52" cy="68" r="10" fill="#8c2a36"/><circle cx="68" cy="68" r="10" fill="#8c2a36"/><circle cx="60" cy="80" r="10" fill="#a23542"/></g>`,
  `left:${x}px;top:${y}px`);
const coeur = (x, y, t, couleur = '#b8324f', op = .85, rot = 0) => svg(t, t, '0 0 100 100',
  `<path transform="rotate(${rot} 50 50)" d="M50 88 C20 66 4 50 4 30 C4 14 16 4 30 4 C40 4 47 10 50 18 C53 10 60 4 70 4 C84 4 96 14 96 30 C96 50 80 66 50 88Z" fill="${couleur}"/>`,
  `left:${x}px;top:${y}px;opacity:${op}`);
const oeuf = (x, y, t, couleur, rot = 0) => svg(t * .8, t, '0 0 80 100',
  `<g transform="rotate(${rot} 40 50)"><ellipse cx="40" cy="54" rx="36" ry="44" fill="${couleur}"/>
<path d="M6 50 q8 -8 17 0 t17 0 t17 0 t17 0" stroke="#fffdf8" stroke-width="5" fill="none"/>
<path d="M8 66 q8 -8 16 0 t16 0 t16 0 t16 0" stroke="#d9a73b" stroke-width="4" fill="none"/></g>`,
  `left:${x}px;top:${y}px`);
const fleur = (x, y, t, couleur = '#f6e3b4') => svg(t, t, '-50 -50 100 100',
  `${[0, 72, 144, 216, 288].map((a) => `<ellipse transform="rotate(${a})" cx="0" cy="-24" rx="16" ry="24" fill="${couleur}"/>`).join('')}<circle r="13" fill="#d9a73b"/>`,
  `left:${x}px;top:${y}px`);
const ronds = (W, H) => `<div class="deco rond" style="width:${W * .4}px;height:${W * .4}px;left:${-W * .13}px;top:${-W * .11}px"></div>
<div class="deco rond" style="width:${W * .34}px;height:${W * .34}px;right:${-W * .11}px;bottom:${-W * .1}px"></div>`;

/* décor complet selon le thème ; « fort » = page d'accueil */
function decor(theme, W = 1080, H = 1080, fort = true) {
  if (theme === 'noel') {
    return ronds(W, H) + (fort
      ? boule(80, 120, 74) + boule(190, 50, 56) + boule(W - 160, 90, 70) + boule(W - 260, 30, 50)
        + flocon(60, H - 330, 60) + flocon(W - 140, H / 2 - 40, 54) + flocon(70, H / 2 - 60, 40, .4) + flocon(W - 230, H - 120, 44, .4)
        + houx(W - 250, H - 210, 190, 8) + houx(40, H - 190, 150, -14)
      : flocon(W - 130, 70, 56) + flocon(W - 200, 160, 32, .4) + houx(W - 200, H - 190, 150, 10));
  }
  if (theme === 'valentin') {
    return ronds(W, H) + (fort
      ? coeur(80, 90, 110, '#b8324f', .9, -14) + coeur(220, 60, 60, '#d9a73b', .8, 10) + coeur(W - 190, 120, 96, '#b8324f', .85, 14)
        + coeur(W - 170, H - 230, 120, '#b8324f', .9, 10) + coeur(70, H - 220, 80, '#d9a73b', .8, -10) + coeur(W - 290, H - 120, 50, '#e7a0b0', .9, 0)
      : coeur(W - 150, 70, 76, '#b8324f', .85, 12) + coeur(W - 210, 160, 40, '#d9a73b', .8, -8));
  }
  if (theme === 'paques') {
    return ronds(W, H) + (fort
      ? oeuf(60, H - 250, 150, '#5f8f6b', -12) + oeuf(170, H - 170, 100, '#d9a73b', 14) + oeuf(W - 200, H - 230, 140, '#e7a0b0', 10)
        + fleur(80, 80, 110) + fleur(210, 60, 60, '#cfe2d3') + fleur(W - 190, 90, 100, '#cfe2d3') + fleur(W - 280, 150, 50)
      : oeuf(W - 170, 60, 110, '#5f8f6b', 12) + fleur(W - 240, 170, 60));
  }
  return ronds(W, H);
}

/* ---------- Pied de slide ---------- */
const pied = (n, total) => `<img src="${url('graphisme/assets/logo-hd.png')}" style="left:50%;transform:translateX(-50%);bottom:40px;width:190px" alt="">
${total ? `<span style="left:60px;bottom:52px;font-weight:800;font-size:24px;color:var(--or-texte);letter-spacing:.1em">${n} / ${total}</span>` : ''}`;

/* ---------- 1. Page d'accueil (cercle doré) ---------- */
function accueil({ sur, titre, badge }, theme, glissez = true) {
  const long = titre.replace(/<[^>]+>/g, '').length;
  const taille = long > 32 ? 66 : long > 22 ? 76 : 88;
  return doc({ theme, css: `
.anneau{left:140px;top:140px;width:800px;height:800px;border-radius:50%;border:10px solid var(--or);background:radial-gradient(circle,var(--creme) 0,#fbf3e2 100%);
display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 24px 60px rgba(92,67,48,.18);padding:0 90px}
.anneau .surtitre{font-size:30px;margin:0 0 28px;letter-spacing:.3em}
.anneau h1{font-family:var(--titres);font-weight:600;font-size:${taille}px;line-height:1.1;margin:0 0 36px;color:var(--brun)}
.anneau .pilule{font-size:34px;padding:12px 36px}
.glissez{left:0;right:0;text-align:center;bottom:44px;font-weight:800;font-size:26px;color:var(--or-texte);letter-spacing:.12em}`,
  body: `${decor(theme)}
<div class="anneau"><p class="surtitre">${sur}</p><h1>${titre}</h1>${badge ? `<span class="pilule">${badge}</span>` : ''}</div>
${glissez ? '<span class="glissez">GLISSEZ ›</span>' : ''}` });
}

/* ---------- 2. Slide de contenu ---------- */
const CSS_SLIDE = `
.cadre{left:80px;right:80px;top:110px;bottom:150px;display:flex;flex-direction:column}
.cadre .surtitre{font-size:24px;margin-bottom:14px}
.cadre h2{font-family:var(--titres);font-weight:600;font-size:64px;line-height:1.1;margin:0 0 18px;color:var(--brun)}
.filet{width:120px;height:5px;border-radius:5px;background:var(--or);margin-bottom:40px}
.corps{flex:1;display:flex;flex-direction:column;justify-content:center}
ul{list-style:none;margin:0;padding:0}
li{position:relative;padding-left:52px;font-size:var(--fs,40px);line-height:1.36;margin-bottom:22px}
li::before{content:'✦';position:absolute;left:0;top:0;color:var(--or);font-size:.8em;line-height:1.7}
p.texte{font-size:38px;line-height:1.45;margin:0}
.etape{display:flex;align-items:center;gap:32px;margin-bottom:34px;text-align:left}
.etape b.n{flex:none;width:86px;height:86px;border-radius:50%;background:var(--accent);color:var(--accent-texte);font-family:var(--titres);font-size:46px;display:flex;align-items:center;justify-content:center}
.etape strong{display:block;font-size:38px;margin-bottom:4px}
.etape span{font-size:32px;line-height:1.35;color:var(--brun-doux)}
.prix{display:flex;justify-content:space-between;align-items:center;background:#fff8e6;border:3px solid var(--or);border-radius:30px;padding:16px 44px;margin-bottom:22px}
.prix span{font-size:42px;font-weight:700}
.prix b{font-family:var(--titres);font-weight:600;font-size:60px;color:var(--or-texte)}
.note{font-size:30px;line-height:1.4;color:var(--brun-doux);text-align:center;margin:18px 0 0}
.attention{background:#fff8e6;border:3px solid var(--or);border-radius:30px;padding:34px 40px;font-size:32px;line-height:1.45;margin:0}
.citation{font-family:var(--titres);font-style:italic;font-size:46px;line-height:1.4;margin:0;text-align:center}
.guillemet{font-family:var(--titres);font-size:180px;line-height:.6;color:var(--or);text-align:center;height:90px}
.etoiles{color:#b9801a;letter-spacing:.14em;font-size:44px;text-align:center;margin:30px 0 6px}
.auteur{font-weight:800;font-size:32px;text-align:center;color:var(--or-texte)}`;

const prixSeances = () => SEANCES.map((t) => `<div class="prix"><span>${t.duree}</span><b>${euros(t.prix)}</b></div>`).join('')
  + '<p class="note">Tous les massages sont au même prix :<br>seule la durée change.</p>';

function slide(s, { sur, theme, n, total }) {
  let corps = '';
  let titre = s.titre;
  if (s.points) {
    const fs_ = s.points.length >= 6 ? 31 : s.points.length >= 5 ? 34 : s.points.join('').length > 260 ? 36 : 41;
    corps = `<ul style="--fs:${fs_}px">${s.points.map((p) => `<li>${p}</li>`).join('')}</ul>`;
  } else if (s.etapes) {
    corps = s.etapes.map(([t, d], i) => `<div class="etape"><b class="n">${i + 1}</b><div><strong>${t}</strong><span>${d}</span></div></div>`).join('');
  } else if (s.prix) {
    corps = s.prix === true ? prixSeances() : s.prix;
  } else if (s.texte) {
    corps = `<p class="texte" style="font-size:${s.texte.length > 330 ? 33 : 38}px">${s.texte}</p>`;
  } else if (s.attention) {
    corps = `<p class="attention" style="font-size:${s.attention.length > 380 ? 29 : 33}px">${s.attention}</p>`;
  } else if (s.avis) {
    titre = '';
    corps = `<div class="guillemet">“</div><p class="citation">${s.extrait}</p><p class="etoiles">★★★★★</p><p class="auteur">${s.avis} · Avis Google</p>`;
  }
  return doc({ theme, css: CSS_SLIDE, body: `${decor(theme, 1080, 1080, false)}
<div class="cadre"><p class="surtitre">${sur}</p>${titre ? `<h2>${titre}</h2><div class="filet"></div>` : ''}<div class="corps">${corps}</div></div>
${pied(n, total)}` });
}

/* slide photo plein cadre */
const slidePhoto = (fichier, position = 'center', legende = '') => doc({ css: `
.fond{inset:0;width:100%;height:100%;object-fit:cover}
.voile{inset:0;background:linear-gradient(to top,rgba(46,32,22,.75) 0%,rgba(46,32,22,0) 40%)}
.leg{left:70px;right:70px;bottom:70px;font-family:var(--titres);font-style:italic;font-size:44px;color:var(--creme);text-align:left}
.logo{right:56px;top:50px;width:210px}`,
body: `<img class="fond" src="${url(fichier)}" style="object-position:${position}" alt="">
${legende ? `<div class="voile"></div><p class="leg">${legende}</p>` : ''}
<img class="logo" src="${url('graphisme/assets/logo-hd-or.png')}" alt="">` });

/* ---------- 3. Page contact (fin de carrousel) ---------- */
function contact(fin, theme, n, total) {
  const cadeau = fin === 'cadeau';
  const lignes = cadeau
    ? [['tel', `${CONTACT.tel}`, 'Par téléphone ou WhatsApp'], ['calendrier', CONTACT.site, 'Avec le formulaire du site'], ['instagram', CONTACT.insta, 'Par message privé']]
    : [['calendrier', CONTACT.site, 'Réservation en ligne immédiate'], ['tel', CONTACT.tel, 'Par téléphone ou WhatsApp'], ['instagram', CONTACT.insta, 'Par message privé']];
  return doc({ theme, css: `
.bloc{left:110px;right:110px;top:110px;bottom:150px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.bloc .surtitre{font-size:26px;margin-bottom:16px}
.bloc h2{font-family:var(--titres);font-weight:600;font-size:70px;line-height:1.1;margin:0 0 46px}
.ligne{display:flex;align-items:center;gap:28px;width:100%;background:#fffaf0;border:3px solid var(--bordure);border-radius:28px;padding:20px 34px;margin-bottom:20px;text-align:left}
.ligne .ico{font-size:54px;color:var(--fonce)}
.ligne strong{display:block;font-size:38px}
.ligne span{font-size:27px;color:var(--brun-doux)}
.adresse{margin-top:22px;font-size:28px;font-weight:700;color:var(--or-texte)}`,
  body: `${decor(theme, 1080, 1080, false)}
<div class="bloc"><p class="surtitre">${cadeau ? 'Carte cadeau' : 'Prendre rendez-vous'}</p><h2>${cadeau ? 'Commandez votre <em>carte cadeau</em>' : 'Réservez votre <em>massage</em>'}</h2>
${lignes.map(([i, t, s]) => `<div class="ligne">${ico(i)}<div><strong>${t}</strong><span>${s}</span></div></div>`).join('')}
<p class="adresse">Studio Sushumna · ${CONTACT.adresse}</p></div>
${pied(n, total)}` });
}

/* ---------- 4. Visuels des publications ---------- */
const carteCadeau = (largeur) => {
  const k = largeur / 946;
  return `<div class="carte" style="width:946px;height:432px;transform:scale(${k});transform-origin:top left;display:flex;background:var(--creme);border-radius:22px;overflow:hidden;box-shadow:0 30px 60px rgba(61,42,27,.3)">
<div style="width:34%;background:#e8cb91 url('${url('images/carte-fond.jpg')}') bottom / 100% auto no-repeat;display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:40px 26px">
<img src="${url('graphisme/assets/logo-hd.png')}" style="width:250px" alt=""><span style="font-family:var(--script);font-size:50px;line-height:1">${CONTACT.tel}</span></div>
<div style="position:relative;width:66%;display:flex;flex-direction:column;justify-content:space-between;padding:38px 48px;text-align:center">
<h1 style="font-family:var(--script);font-weight:400;font-size:88px;line-height:1;margin:0;color:#111">Carte cadeau</h1>
${['Pour :', 'De la part de :', 'Pour un massage :', 'Valable jusqu’à :'].map((l, i) => `<p style="font-family:var(--script);font-size:38px;margin:0;padding-bottom:4px;border-bottom:3px solid #222;line-height:1.3;text-align:left;${i ? 'width:calc(100% - 170px)' : ''}">${l}</p>`).join('')}
<div style="position:absolute;right:48px;bottom:34px;width:150px;display:flex;flex-direction:column;align-items:center"><span style="font-family:var(--script);font-size:42px;line-height:1;color:#9a712f">Instagram</span><img src="${url('graphisme/assets/qr-instagram-or.png')}" style="width:150px;height:150px" alt=""></div>
</div></div>`;
};

const VISUELS = {
  carteCadeau: (v, theme) => doc({ theme, css: `
.haut{left:150px;right:150px;top:90px;text-align:center}
.haut .surtitre{font-size:26px}
.haut h1{font-family:var(--titres);font-weight:600;font-size:56px;line-height:1.12;margin:16px 0 0}
.porte{left:${(1080 - 860) / 2}px;top:300px;width:860px;height:393px;transform:rotate(-2.5deg)}
.tarifs{left:0;right:0;top:760px;display:flex;justify-content:center;gap:22px}
.tarifs span{background:#fffaf0;border:3px solid var(--or);border-radius:999px;padding:10px 30px;font-size:32px;font-weight:800}
.tarifs b{color:var(--fonce)}
.cta{left:0;right:0;top:850px;text-align:center;font-family:var(--script);font-size:64px;color:var(--fonce)}
.tel{left:0;right:0;top:948px;text-align:center;font-weight:800;font-size:30px;color:var(--brun-doux)}`,
  body: `${decor(theme, 1080, 1080, false)}
<div class="haut"><p class="surtitre">${v.sur}</p><h1>${v.sous}</h1></div>
<div class="porte">${carteCadeau(860)}</div>
<div class="tarifs">${SEANCES.map((t) => `<span>${t.duree} · <b>${euros(t.prix)}</b></span>`).join('')}</div>
<p class="cta" style="margin:0">${v.cta}</p>
<p class="tel" style="margin:0">${CONTACT.tel} · téléphone ou WhatsApp</p>` }),

  annonce: (v, theme) => doc({ theme, css: `
.bloc{left:150px;right:150px;top:150px;bottom:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.bloc .surtitre{font-size:28px}
.bloc h1{font-family:var(--script);font-weight:400;font-size:${v.titre.length > 14 ? 120 : 150}px;line-height:1.05;margin:24px 0 30px;color:var(--fonce)}
.bloc p.t{font-family:var(--titres);font-style:italic;font-size:40px;line-height:1.45;margin:0 0 40px}
.bloc .pilule{font-size:30px;padding:12px 34px}`,
  body: `${decor(theme)}
<div class="bloc"><p class="surtitre">${v.sur}</p><h1>${v.titre}</h1><p class="t">${v.texte}</p><span class="pilule">${v.bas}</span></div>
${pied()}` }),

  formules: (v, theme) => doc({ theme, css: `
.haut{left:0;right:0;top:90px;text-align:center}
.haut .surtitre{font-size:26px}.haut h1{font-family:var(--titres);font-weight:600;font-size:66px;margin:14px 0 0}
.cartes{left:80px;right:80px;top:290px;display:flex;gap:40px}
.f{flex:1;background:#fffaf0;border:4px solid var(--or);border-radius:40px;padding:40px 20px;text-align:center}
.f h3{font-family:var(--titres);font-weight:600;font-size:42px;margin:0 0 14px;line-height:1.15}
.f .p{font-family:var(--titres);font-weight:600;font-size:92px;color:var(--or-texte);line-height:1;margin:10px 0}
.f .u{font-size:32px;font-weight:800;margin:0 0 22px}
.f .pilule{font-size:28px;padding:10px 26px}
.bas{left:80px;right:80px;top:770px;text-align:center;font-size:30px;line-height:1.55;color:var(--brun-doux);margin:0}`,
  body: `${decor(theme, 1080, 1080, false)}
<div class="haut"><p class="surtitre">Nos formules</p><h1>Formules 4 massages</h1></div>
<div class="cartes">${FORMULES.map((f) => `<div class="f"><h3>4 massages<br>${f.minutes === 60 ? 'd’1h' : 'de 2h'}</h3><p class="p">${euros(f.prix)}</p><p class="u">soit ${euros(f.prix / 4)} le massage</p><span class="pilule">${f.avantage.replace("'", '’')}</span></div>`).join('')}</div>
<p class="bas">4 séances à utiliser sur 2 mois<br>Les 4 rendez-vous sont pris ensemble · Règlement en espèces</p>
${pied()}` }),

  tarifs: (v, theme) => doc({ theme, css: CSS_SLIDE + `.cadre{top:100px}`, body: `${decor(theme, 1080, 1080, false)}
<div class="cadre"><p class="surtitre">Tarifs</p><h2>Mes tarifs</h2><div class="filet"></div><div class="corps">
${SEANCES.map((t) => `<div class="prix"><span>${t.duree}</span><b>${euros(t.prix)}</b></div>`).join('')}
${TARIFS.filter((t) => t.massage).map((t) => `<div class="prix" style="background:#fffdf8;border-style:dashed"><span style="font-size:34px">${t.massage} · ${t.duree}</span><b style="font-size:50px">${euros(t.prix)}</b></div>`).join('')}
<p class="note">Tous les massages sont au même prix : seule la durée change.<br>Formules 4 massages : jusqu’à 120 € d’économie.</p></div></div>
${pied()}` }),

  massage: (v, theme) => {
    const m = MASSAGES.find((x) => x.nom === v.nom);
    return doc({ theme, css: `
.ph{left:0;top:0;width:450px;height:1080px;object-fit:cover;-webkit-mask-image:linear-gradient(to right,#000 70%,transparent 100%)}
.txt{left:470px;right:60px;top:70px;bottom:150px;display:flex;flex-direction:column;justify-content:center}
.txt .surtitre{font-size:22px}
.txt h1{font-family:var(--titres);font-weight:600;font-size:62px;line-height:1.08;margin:10px 0 8px}
.acc{font-family:var(--titres);font-style:italic;font-size:34px;color:var(--or-texte);margin:0 0 26px}
.txt p.c{font-size:30px;line-height:1.42;margin:0 0 24px}
ul{list-style:none;margin:0;padding:0}
li{position:relative;padding-left:38px;font-size:29px;line-height:1.38;margin-bottom:12px}
li::before{content:'✦';position:absolute;left:0;color:var(--or);font-size:22px;line-height:1.7}
.logo{left:${470 + (1080 - 470 - 64) / 2 - 95}px;bottom:40px;width:190px}`,
    body: `<img class="ph" src="${url('photos/' + m.photo)}" alt="">
<div class="txt"><p class="surtitre">Massage bien-être</p><h1>${m.nom}</h1><p class="acc">${m.accroche}</p>
<p class="c">${m.consiste}</p><ul>${m.apporte.map((a) => `<li>${a}</li>`).join('')}</ul></div>
<img class="logo" src="${url('graphisme/assets/logo-hd.png')}" alt="">` });
  },

  avis: (v, theme) => {
    const a = AVIS.find((x) => x.nom === v.nom);
    const t = a.texte.replace(/\n+/g, ' ');
    return doc({ theme, css: CSS_SLIDE + `.cadre{top:120px;bottom:170px}.citation{font-size:${t.length > 260 ? 38 : 44}px}`, body: `${decor(theme, 1080, 1080, false)}
<div class="cadre"><div class="corps"><div class="guillemet">“</div><p class="citation">${t}</p><p class="etoiles">★★★★★</p><p class="auteur">${a.nom} · Avis Google</p></div></div>
${pied()}` });
  },

  reserver: (v, theme) => doc({ theme, css: `
.haut{left:0;right:0;top:86px;text-align:center}.haut .surtitre{font-size:26px}
.haut h1{font-family:var(--titres);font-weight:600;font-size:64px;margin:12px 0 0}
.grille{left:80px;right:80px;top:270px;display:grid;grid-template-columns:1fr 1fr;gap:30px}
.c{background:#fffaf0;border:3px solid var(--bordure);border-radius:34px;padding:30px 30px;text-align:left;height:300px}
.c .ico{font-size:58px;color:var(--fonce)}
.c h3{font-family:var(--titres);font-weight:600;font-size:38px;margin:12px 0 8px}
.c p{font-size:25px;line-height:1.38;margin:0;color:var(--brun-doux)}`,
  body: `${decor(theme, 1080, 1080, false)}
<div class="haut"><p class="surtitre">Prendre rendez-vous</p><h1>Comment réserver ?</h1></div>
<div class="grille">
<div class="c">${ico('calendrier')}<h3>Sur le site</h3><p>${CONTACT.site} : choisissez la durée et un horaire libre. C’est réservé tout de suite.</p></div>
<div class="c">${ico('whatsapp')}<h3>Par WhatsApp</h3><p>Écrivez-moi au ${CONTACT.tel}, on choisit ensemble le jour et l’heure.</p></div>
<div class="c">${ico('tel')}<h3>Par téléphone</h3><p>Appelez-moi au ${CONTACT.tel}.</p></div>
<div class="c">${ico('instagram')}<h3>Sur Instagram</h3><p>Envoyez-moi un message privé sur ${CONTACT.insta}.</p></div>
</div>
${pied()}` }),

  huitMassages: (v, theme) => doc({ theme, css: `
.haut{left:0;right:0;top:70px;text-align:center}.haut .surtitre{font-size:24px}
.haut h1{font-family:var(--titres);font-weight:600;font-size:58px;margin:10px 0 0}
.grille{left:50px;right:50px;top:220px;display:grid;grid-template-columns:repeat(4,1fr);row-gap:26px}
.m{display:flex;flex-direction:column;align-items:center;text-align:center}
.m img{width:200px;height:200px;border-radius:50%;object-fit:cover;border:6px solid var(--or);box-shadow:0 10px 24px rgba(92,67,48,.2)}
.m span{font-family:var(--titres);font-weight:600;font-size:27px;line-height:1.15;margin-top:12px;height:64px;display:flex;align-items:flex-start;justify-content:center}`,
  body: `${decor(theme, 1080, 1080, false)}
<div class="haut"><p class="surtitre">Prestations</p><h1>Mes 8 massages</h1></div>
<div class="grille">${MASSAGES.map((m) => `<div class="m"><img src="${url('photos/' + m.photo)}" alt=""><span>${m.nom.replace(/^Massage (au )?/, '').replace(/\s*\(.*\)/, '').replace(/^./, (c) => c.toUpperCase())}</span></div>`).join('')}</div>
${pied()}` }),
};

/* ---------- 5. Photo avec logo ---------- */
const photoLogo = (f, position) => doc({ css: `
.fond{inset:0;width:100%;height:100%;object-fit:cover}
.voile{left:0;right:0;bottom:0;height:300px;background:linear-gradient(to top,rgba(46,32,22,.55),rgba(46,32,22,0))}
.logo{right:50px;bottom:42px;width:220px;filter:drop-shadow(0 2px 6px rgba(0,0,0,.35))}`,
body: `<img class="fond" src="${url(f)}" style="object-position:${position || 'center'}" alt=""><div class="voile"></div>
<img class="logo" src="${url('graphisme/assets/logo-hd-or.png')}" alt="">` });

/* ---------- 6. Couverture de réel (texte dans la zone visible de la grille) ---------- */
const couvReel = ({ sur, titre }, f, theme) => doc({ w: 1080, h: 1920, theme, css: `
.fond{inset:0;width:100%;height:100%;object-fit:cover}
.voile{inset:0;background:linear-gradient(to bottom,rgba(46,32,22,.15) 0%,rgba(46,32,22,.55) 35%,rgba(46,32,22,.62) 62%,rgba(46,32,22,.2) 100%)}
.bloc{left:90px;right:90px;top:620px;height:680px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.bloc img{width:250px;margin-bottom:34px}
.bloc .surtitre{font-size:30px;color:var(--or-clair);margin-bottom:22px}
.bloc h1{font-family:var(--titres);font-weight:600;font-size:${titre.length > 24 ? 92 : 108}px;line-height:1.08;margin:0;color:var(--creme);text-shadow:0 4px 20px rgba(0,0,0,.35)}
.bloc .trait{width:130px;height:6px;border-radius:6px;background:var(--accent);margin-top:36px}`,
body: `<img class="fond" src="${url(f)}" alt=""><div class="voile"></div>
<div class="bloc"><img src="${url('graphisme/assets/logo-hd-or.png')}" alt=""><p class="surtitre">${sur}</p><h1>${titre}</h1><div class="trait"></div></div>` });

/* ---------- Construction des carrousels ---------- */
function slidesCarrousel(c) {
  if (c.massage) {
    const m = MASSAGES.find((x) => x.nom === c.massage);
    const s = [
      { photo: 'photos/' + m.photo, legende: m.accroche },
      { titre: 'En quoi ça consiste ?', texte: m.consiste },
      { titre: 'Pour qui ?', texte: m.pourQui },
      { titre: 'Ce qu’il peut apporter', points: m.apporte },
    ];
    if (m.bonASavoir) s.push({ titre: 'Bon à savoir', attention: m.bonASavoir });
    const special = TARIFS.find((t) => t.massage === m.nom);
    s.push(special
      ? { titre: 'Durée et tarif', prix: `<div class="prix"><span>${special.duree}</span><b>${euros(special.prix)}</b></div><p class="note">Une durée unique pour ce massage.</p>` }
      : { titre: 'Durée et tarif', prix: true });
    return s;
  }
  return c.slides;
}

const sansBalises = (t) => t.replace(/<[^>]+>/g, '');
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOIS_ASCII = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];
const date = (i, decalage) => { const d = new Date(P.DEBUT + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + i * 7 + decalage); return d; };
const dateFr = (d) => `${JOURS[d.getUTCDay()]} ${d.getUTCDate()} ${MOIS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
const jj = (d) => `${String(d.getUTCDate()).padStart(2, '0')}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
const nomSemaine = (i) => { const a = date(i, 0); const b = date(i, 6);
  return `S${String(i + 1).padStart(2, '0')}-${a.getUTCDate()}-${a.getUTCMonth() === b.getUTCMonth() ? '' : MOIS_ASCII[a.getUTCMonth()] + '-'}au-${b.getUTCDate()}-${MOIS_ASCII[b.getUTCMonth()]}`; };

function legendeComplete(o) {
  const fin = o.fin === 'cadeau' ? `${P.CADEAU}\n${P.RESA}\n${P.LIEU}` : o.fin === 'resa' ? `${P.RESA}\n${P.LIEU}` : P.LIEU;
  return `${o.legende}\n\n${fin}\n\n${P.TAGS[o.tags || 'base']}`;
}

const TYPES = [
  ['carrousel', 'Carrousel', 1], ['reel', 'Réel', 2], ['publication', 'Publication', 3], ['photo', 'Photo', 4],
];

/* ---------- Rendu ---------- */
(async () => {
  const seule = process.env.SEMAINE ? Number(process.env.SEMAINE) : 0;
  const navigateur = await chromium.launch({ args: ['--no-sandbox'] });
  const ctxCarre = await navigateur.newContext({ viewport: { width: 1080, height: 1080 } });
  const ctxStory = await navigateur.newContext({ viewport: { width: 1080, height: 1920 } });
  let compteur = 0;
  const rendu = async (html, fichier, story = false) => {
    const h = path.join(TMP, `p${compteur++}.html`);
    fs.writeFileSync(h, html);
    const page = await (story ? ctxStory : ctxCarre).newPage();
    await page.goto('file://' + h, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    fs.mkdirSync(path.dirname(fichier), { recursive: true });
    await page.screenshot({ path: fichier, type: 'jpeg', quality: 90 });
    await page.close();
  };

  const calendrier = [];
  try {
    for (const [i, S] of P.SEMAINES.entries()) {
      const dossier = path.join(SORTIE, nomSemaine(i));
      const txt = [`SEMAINE ${i + 1} · ${dateFr(date(i, 0))} → ${dateFr(date(i, 6))}`, `Thème : ${S.theme}`, ''];
      for (const [type, libelle, ordre] of TYPES) {
        const o = S[type];
        const d = date(i, P.DECALAGE[type]);
        const base = `${ordre}-${JOURS[d.getUTCDay()]}-${jj(d)}-${type}-${o.slug}`;
        const theme = o.deco || 'base';
        let fichiers = [];
        if (!seule || seule === i + 1) {
          if (type === 'carrousel') {
            const s = slidesCarrousel(o);
            const total = s.length + 2;
            await rendu(accueil(o.couverture, theme), path.join(dossier, base, '01.jpg'));
            for (const [k, x] of s.entries()) {
              const html = x.photo ? slidePhoto(x.photo, x.position, x.legende) : slide(x, { sur: sansBalises(o.couverture.sur), theme, n: k + 2, total });
              await rendu(html, path.join(dossier, base, `${String(k + 2).padStart(2, '0')}.jpg`));
            }
            await rendu(contact(o.fin, theme, total, total), path.join(dossier, base, `${String(total).padStart(2, '0')}.jpg`));
          } else if (type === 'publication') {
            await rendu(accueil(o.couverture, theme), path.join(dossier, base, '01.jpg'));
            const v = o.visuel;
            if (v.type === 'image') fs.copyFileSync(path.join(RACINE, v.fichier), path.join(dossier, base, '02.jpg'));
            else await rendu(VISUELS[v.type](v, theme), path.join(dossier, base, '02.jpg'));
          } else if (type === 'photo') {
            await rendu(photoLogo(o.photo, o.position), path.join(dossier, `${base}.jpg`));
          } else {
            await rendu(couvReel(o.couverture, o.photo, theme), path.join(dossier, `${base}-couverture.jpg`), true);
          }
          console.log('ok', nomSemaine(i), base);
        }
        fichiers = type === 'photo' ? [`${base}.jpg`] : type === 'reel' ? [`${base}-couverture.jpg`] : [base + '/'];

        const legende = legendeComplete(o);
        txt.push('═'.repeat(60), `${libelle.toUpperCase()} · ${dateFr(d)} à ${P.HEURES[type]}`, `Fichier : ${fichiers[0]}`);
        if (o.a_faire) txt.push(`⚠️ À FAIRE AVANT DE PUBLIER : ${o.a_faire}`);
        if (type === 'reel') {
          txt.push('', `Durée : ${o.duree}`, `Son : ${o.son}`, 'Plans à filmer (vidéo verticale, téléphone tenu debout) :');
          o.plans.forEach(([t, plan, ecran]) => txt.push(`  • ${t} : ${plan}`, `      Texte à l’écran : ${ecran}`));
          txt.push(`Couverture : ${fichiers[0]} (à choisir dans « Modifier la couverture » → « Ajouter depuis la pellicule »)`);
        }
        txt.push('', '--- LÉGENDE ---', legende, '');
        calendrier.push({ semaine: i + 1, theme: S.theme, date: d.toISOString().slice(0, 10), jour: dateFr(d), heure: P.HEURES[type], type: libelle,
          titre: sansBalises((o.couverture && o.couverture.titre) || o.legende.split('\n')[0].replace(/^[^A-Za-zÀ-ÿ«]+/u, '')), fichier: `${nomSemaine(i)}/${fichiers[0]}`,
          a_faire: o.a_faire || '', legende, plans: o.plans || null, duree: o.duree || '', son: o.son || '' });
      }
      fs.mkdirSync(dossier, { recursive: true });
      fs.writeFileSync(path.join(dossier, 'legendes.txt'), txt.join('\n'));
    }
  } finally {
    await navigateur.close();
    fs.rmSync(TMP, { recursive: true, force: true });
  }
  fs.writeFileSync(path.join(ICI, 'calendrier.json'), JSON.stringify(calendrier, null, 1));
})();
