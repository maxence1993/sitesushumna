/* =====================================================================
   FLYER 3 VOLETS (dépliant A4 à l'italienne, pli roulé)
   ---------------------------------------------------------------------
   Page 1 = extérieur : [volet rabattu | dos | couverture]
   Page 2 = intérieur : [volet 1 | volet 2 | volet 3]
   Les textes des massages et les prix sont lus dans mes-contenus/.
   Lancer : node graphisme/hors-generateur/scripts/flyer.js
   Sorties (graphisme/hors-generateur/livrables/) :
   - flyer-3-volets.pdf             A4 exact (impression maison)
   - flyer-3-volets-fond-perdu.pdf  303 × 216 mm, 3 mm de fond perdu (imprimeur)
   - flyer-3-volets-exterieur.jpg / -interieur.jpg (aperçus)
   ===================================================================== */
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { chromium } = require('playwright');

const RACINE = path.join(__dirname, '..', '..', '..');
const SORTIE = path.join(RACINE, 'graphisme', 'hors-generateur', 'livrables');
const url = (rel) => 'file://' + path.join(RACINE, rel);
const lire = (nom) => vm.runInNewContext(fs.readFileSync(path.join(RACINE, 'mes-contenus', 'massages-et-tarifs.js'), 'utf8') + ';' + nom, {});
const TARIFS = lire('TARIFS');
const FORMULES = lire('FORMULES');
const MASSAGES = lire('MASSAGES');
const euros = (n) => `${n} €`;
const ICONES = fs.readFileSync(path.join(RACINE, 'images', 'icones.svg'), 'utf8');
const SPRITE = ICONES.slice(ICONES.indexOf('>') + 1, ICONES.lastIndexOf('</svg>'));
const ico = (n) => `<svg class="ico"><use href="#${n}"/></svg>`;

const nomCourt = (n) => n.replace(/\s*\((.*)\)/, '');

function html(fp) {
  const B = fp ? 3 : 0; // fond perdu en mm
  const W = 297 + 2 * B, H = 210 + 2 * B;
  // largeurs des volets : le volet qui se rabat à l'intérieur est 3 mm plus étroit
  const ext = [97, 100, 100], int = [100, 100, 97];
  const volets = (larg, contenus) => {
    let x = B;
    return contenus.map((c, i) => {
      const g = i === 0 ? 0 : x; const w = larg[i] + (i === 0 ? B : 0) + (i === 2 ? B : 0);
      const left = i === 0 ? 0 : x; x += larg[i];
      const padL = (i === 0 ? B : 0) + 8, padR = (i === 2 ? B : 0) + 8;
      return `<section class="volet ${c.cls || ''}" style="left:${left}mm;width:${w}mm;padding:${B + 9}mm ${padR}mm ${B + 9}mm ${padL}mm">${c.html}</section>`;
    }).join('');
  };

  const seances = TARIFS.filter((t) => !t.massage);
  const special = TARIFS.filter((t) => t.massage);

  /* ---------- Extérieur ---------- */
  const rabat = `
<p class="sur">Tarifs</p><h2>Mes <em>tarifs</em></h2><div class="filet"></div>
<p class="petit">Tous les massages sont au même prix : seule la durée change.</p>
${seances.map((t) => `<div class="prix"><span>${t.duree}</span><b>${euros(t.prix)}</b></div>`).join('')}
${special.map((t) => `<div class="prix pointille"><span>${nomCourt(t.massage)} · ${t.duree}</span><b>${euros(t.prix)}</b></div>`).join('')}
<h3>Formules 4 massages</h3>
<div class="formules">${FORMULES.map((f) => `<div class="f"><span>4 × ${f.minutes === 60 ? '1h' : '2h'}</span><b>${euros(f.prix)}</b><i>soit ${euros(f.prix / 4)} le massage</i></div>`).join('')}</div>
<p class="petit">À utiliser sur 2 mois. Les 4 rendez-vous sont pris ensemble.</p>
<h3>Carte cadeau</h3>
<p class="txt">Offrez un massage : vous choisissez la durée, je prépare la carte avec vous.</p>
<h3>Parrainage</h3>
<p class="txt">Vous me recommandez à un proche : <b>20 € de réduction pour lui, et 20 € pour vous</b> sur votre prochain massage (valable 2 mois).</p>
<img class="photo-bas" src="${url('graphisme/assets/photos-carrousels/photo-1.jpg')}" style="object-position:center 45%">`;

  const dos = `
<p class="sur">Prendre rendez-vous</p><h2>Réservez <em>votre massage</em></h2><div class="filet"></div>
<div class="contact">${ico('calendrier')}<div><b>massage-sushumna.com</b><span>Réservation en ligne, confirmée tout de suite</span></div></div>
<div class="contact">${ico('tel')}<div><b>07 50 46 01 10</b><span>Par téléphone ou WhatsApp</span></div></div>
<div class="contact">${ico('instagram')}<div><b>@massage_sushumna_orleans</b><span>Par message privé</span></div></div>
<div class="contact">${ico('lieu')}<div><b>Studio Sushumna</b><span>4 cours Victor Hugo, 45100 Orléans</span></div></div>
<div class="qrs"><figure><img src="${url('graphisme/assets/qr-site-or.png')}"><figcaption>Le site</figcaption></figure>
<figure><img src="${url('graphisme/assets/qr-whatsapp-or.png')}"><figcaption>WhatsApp</figcaption></figure>
<figure><img src="${url('graphisme/assets/qr-instagram-or.png')}"><figcaption>Instagram</figcaption></figure></div>
<h3>Infos pratiques</h3>
<ul>
<li>Uniquement sur rendez-vous.</li>
<li>Arrivez 5 minutes avant l’heure du rendez-vous.</li>
<li>Paiement sur place, uniquement en espèces.</li>
<li>Annulation ou changement sans frais en me prévenant au moins 24 h à l’avance.</li>
</ul>`;

  const couverture = `
<div class="rond r1"></div><div class="rond r2"></div>
<img class="logo-couv" src="${url('graphisme/assets/logo-hd.png')}">
<div class="cercle"><img src="${url('photos/ambiance-1.jpg')}"></div>
<p class="slogan">Le bonheur est en vous</p>
<p class="sur" style="text-align:center;margin-top:3mm">Massages bien-être à l’huile</p>
<p class="ville">Orléans</p>
<span class="pilule">Sur rendez-vous · dès 70 €</span>`;

  /* ---------- Intérieur ---------- */
  const bienvenue = `
<p class="sur">Bienvenue</p><h2>Pensé <em>pour vous</em></h2><div class="filet"></div>
<div class="portrait"><img src="${url('photos/portrait.jpg')}"><p>Je suis <b>Maxence</b>. Dans mon studio, chaque massage est adapté à la personne que j’accueille, à son corps et à son état du moment, pour qu’elle reparte apaisée et détendue.</p></div>
<h3>Votre séance</h3>
<ol class="etapes">
<li><b>On échange</b> quelques minutes : vos envies, vos zones de tension, votre santé.</li>
<li><b>Vous vous installez</b> sur la table, recouvert(e) d’une serviette : seule la zone massée est découverte.</li>
<li><b>Le massage</b> : pression, rythme, température, vous pouvez tout me dire à tout moment.</li>
</ol>
<h3>Comment m’habiller ?</h3>
<p class="txt">Aucune tenue particulière n’est demandée. Pour un massage à l’huile, vous pouvez être nu(e) si vous le souhaitez, ou garder vos sous-vêtements. Vous êtes recouvert(e) d’une serviette, et votre pudeur est toujours respectée.</p>
<h3>Bon à savoir</h3>
<p class="txt">Le massage bien-être est un moment de détente : ce n’est pas un acte médical. Signalez-moi tout problème de santé ou traitement. En cas de doute, demandez l’avis de votre médecin. Je ne pratique pas le massage de la femme enceinte.</p>`;

  const fiche = (m) => `<div class="massage"><img src="${url('photos/' + m.photo)}"><div>
<h4>${nomCourt(m.nom)}</h4><p class="acc">${m.accroche}</p><p class="desc">${m.consiste}</p></div></div>`;
  const colonne = (liste, titre) => `${titre ? `<p class="sur">Mes massages</p><h2>Mes <em>8 massages</em></h2><div class="filet"></div>` : '<div style="height:3mm"></div>'}
${liste.map(fiche).join('')}`;

  return `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;1,500;1,600&family=Nunito:wght@400;600;700;800&family=Great+Vibes&display=swap" rel="stylesheet">
<style>
@page{size:${W}mm ${H}mm;margin:0}
*{box-sizing:border-box}html,body{margin:0;padding:0}
body{font-family:Nunito,sans-serif;color:#3d2a1b;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.feuille{position:relative;width:${W}mm;height:${H}mm;overflow:hidden;page-break-after:always;background:#fffdf8}
.volet{position:absolute;top:0;height:${H}mm;display:flex;flex-direction:column;overflow:hidden}
.volet+.volet{border-left:0}
.fond-sable{background:linear-gradient(180deg,#fbf6ec 0%,#f3e8d3 100%)}
.fond-creme{background:radial-gradient(circle at 50% 40%,#fff 0,#fffdf8 55%,#f3e8d3 100%)}
.ico{width:1em;height:1em;flex:none;color:#87601a}
em{font-style:italic;color:#87601a}
.sur{margin:0;font-weight:800;font-size:6.6pt;letter-spacing:.24em;text-transform:uppercase;color:#87601a}
h2{font-family:Lora,serif;font-weight:600;font-size:19pt;line-height:1.12;margin:1.5mm 0 2.4mm}
.filet{width:14mm;height:.9mm;border-radius:1mm;background:#d9a73b;margin-bottom:3.5mm}
h3{font-family:Lora,serif;font-weight:600;font-size:12.5pt;margin:5mm 0 1.8mm;color:#3d2a1b}
.txt{font-size:9pt;line-height:1.45;margin:0}
.petit{font-size:8pt;line-height:1.4;margin:0 0 2mm;color:#5c4330}
.prix{display:flex;justify-content:space-between;align-items:center;background:#fff8e6;border:.45mm solid #d9a73b;border-radius:3mm;padding:1.9mm 4.5mm;margin-bottom:2mm}
.prix span{font-weight:700;font-size:10.5pt}.prix b{font-family:Lora,serif;font-weight:600;font-size:15pt;color:#87601a}
.prix.pointille{background:#fffdf8;border-style:dashed}.prix.pointille span{font-size:9pt}
.formules{display:flex;gap:2.5mm;margin-bottom:1.5mm}
.f{flex:1;background:#fffaf0;border:.45mm solid #d9a73b;border-radius:3mm;padding:2mm 1mm;text-align:center;display:flex;flex-direction:column}
.f span{font-weight:800;font-size:9.5pt}.f b{font-family:Lora,serif;font-weight:600;font-size:17pt;color:#87601a;line-height:1.15}.f i{font-size:7.4pt;color:#5c4330;font-style:normal;font-weight:700}
.contact{display:flex;align-items:center;gap:3mm;background:#fffaf0;border:.35mm solid #e6d5b5;border-radius:3mm;padding:2.4mm 3.5mm;margin-bottom:2.4mm}
.contact .ico{font-size:16pt}.contact b{display:block;font-size:10pt}.contact span{font-size:8pt;color:#5c4330}
.qrs{display:flex;justify-content:center;gap:5mm;margin:2.5mm 0 0}
.qrs figure{margin:0;text-align:center}.qrs img{width:23mm;height:23mm;background:#fffdf8;padding:1.5mm;border-radius:2mm;border:.35mm solid #e6d5b5}
.qrs figcaption{font-family:"Great Vibes",cursive;font-size:14pt;color:#87601a;line-height:1}
ul{list-style:none;margin:0;padding:0}
ul li{position:relative;padding-left:4.4mm;font-size:8.8pt;line-height:1.4;margin-bottom:1.5mm}
ul li::before{content:'✦';position:absolute;left:0;color:#d9a73b;font-size:6.5pt;line-height:1.9}
/* couverture */
.couv{align-items:center;text-align:center;justify-content:center}
.photo-bas{margin-top:4mm;flex:1 1 auto;min-height:0;width:100%;border-radius:4mm;object-fit:cover;border:.8mm solid #d9a73b}
.rond{position:absolute;border-radius:50%;background:#f6e3b4;opacity:.5}
.r1{width:62mm;height:62mm;left:-18mm;top:-16mm}.r2{width:56mm;height:56mm;right:-18mm;bottom:-16mm}
.logo-couv{position:relative;width:66mm;margin-top:2mm}
.cercle{position:relative;width:72mm;height:72mm;border-radius:50%;overflow:hidden;border:1.6mm solid #d9a73b;margin:7mm 0 5mm;box-shadow:0 3mm 8mm rgba(92,67,48,.22)}
.cercle img{width:100%;height:100%;object-fit:cover;object-position:center 48%}
.slogan{position:relative;font-family:"Great Vibes",cursive;font-size:25pt;color:#87601a;margin:0;line-height:1}
.ville{position:relative;font-family:Lora,serif;font-weight:600;font-size:17pt;margin:1mm 0 4mm}
.pilule{position:relative;display:inline-block;background:#d9a73b;color:#3d2a1b;font-weight:800;font-size:9pt;padding:1.8mm 5mm;border-radius:10mm}
/* intérieur */
.portrait{display:flex;gap:3.5mm;align-items:center}
.portrait img{width:24mm;height:24mm;border-radius:50%;object-fit:cover;object-position:center 25%;border:.9mm solid #d9a73b;flex:none}
.portrait p{font-size:9pt;line-height:1.45;margin:0}
.etapes{margin:0;padding:0;list-style:none;counter-reset:e}
.etapes li{counter-increment:e;position:relative;padding-left:7.5mm;font-size:8.8pt;line-height:1.4;margin-bottom:2.2mm}
.etapes li::before{content:counter(e);position:absolute;left:0;top:.2mm;width:5mm;height:5mm;border-radius:50%;background:#d9a73b;color:#3d2a1b;font-family:Lora,serif;font-weight:600;font-size:8pt;display:flex;align-items:center;justify-content:center}
.massage{display:flex;gap:3.5mm;margin-bottom:5mm;align-items:flex-start}
.massage img{width:21mm;height:21mm;border-radius:50%;object-fit:cover;border:.7mm solid #d9a73b;flex:none;margin-top:.5mm}
.massage h4{font-family:Lora,serif;font-weight:600;font-size:12.5pt;margin:0;line-height:1.15}
.massage .acc{font-family:Lora,serif;font-style:italic;font-size:8.8pt;color:#87601a;margin:.4mm 0 .8mm;line-height:1.25}
.massage .desc{font-size:8.1pt;line-height:1.4;margin:0}
.pied{margin-top:auto;display:flex;justify-content:center}.pied img{width:30mm}
</style></head><body><svg width="0" height="0" style="position:absolute">${SPRITE}</svg>
<div class="feuille">${volets(ext, [
    { cls: 'fond-sable', html: rabat },
    { cls: 'fond-creme', html: dos + `<div class="pied"><img src="${url('graphisme/assets/logo-hd.png')}"></div>` },
    { cls: 'fond-creme couv', html: couverture },
  ])}</div>
<div class="feuille">${volets(int, [
    { cls: 'fond-creme', html: bienvenue },
    { cls: 'fond-creme', html: colonne(MASSAGES.slice(0, 4), true) },
    { cls: 'fond-sable', html: colonne(MASSAGES.slice(4), false) + `<div class="pied"><img src="${url('graphisme/assets/logo-hd.png')}"></div>` },
  ])}</div>
</body></html>`;
}

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'flyer-'));
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  try {
    for (const fp of [false, true]) {
      const f = path.join(tmp, `f${fp}.html`);
      fs.writeFileSync(f, html(fp));
      const p = await b.newPage();
      await p.goto('file://' + f, { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(300);
      const nom = fp ? 'flyer-3-volets-fond-perdu.pdf' : 'flyer-3-volets.pdf';
      const W = fp ? 303 : 297, H = fp ? 216 : 210;
      await p.pdf({ path: path.join(SORTIE, nom), width: `${W}mm`, height: `${H}mm`, printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
      if (!fp) {
        // vérification : un volet dont le contenu déborde est signalé
        const deb = await p.evaluate(() => [...document.querySelectorAll('.volet')].map((v, i) => v.scrollHeight > v.clientHeight + 1 ? i : -1).filter((i) => i >= 0));
        if (deb.length) console.log('⚠ contenu qui déborde dans les volets', deb);
      }
      await p.close();
      console.log('ok', nom);
    }
  } finally {
    await b.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
