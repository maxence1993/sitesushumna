/* Fabrique calendrier.pdf (vue d'ensemble + liste des vidéos à filmer)
   à partir de calendrier.json. Lancer après generer.js :
   node reseaux-sociaux/calendrier.js */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const C = require('./calendrier.json');

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const semaines = [...new Set(C.map((x) => x.semaine))];
const COUL = { Carrousel: '#d9a73b', 'Réel': '#8c2a36', Publication: '#5f8f6b', Photo: '#5c4330' };
const court = (iso) => { const [, m, j] = iso.split('-'); return `${j}/${m}`; };

const lignes = semaines.map((s) => {
  const l = C.filter((x) => x.semaine === s);
  return `<tr><td class="s"><b>S${s}</b><br><span>${court(l[0].date)} → ${court(l[3].date)}</span><br><i>${esc(l[0].theme)}</i></td>
${l.map((x) => `<td><span class="d">${court(x.date)} · ${x.heure}</span><br>${esc(x.titre)}${x.a_faire ? ' <b class="a">⚠</b>' : ''}</td>`).join('')}</tr>`;
}).join('');

const reels = C.filter((x) => x.type === 'Réel').map((x) => `<div class="reel">
<h3>S${x.semaine} · ${esc(x.jour)} · ${esc(x.titre)}</h3>
<p class="m">Durée : ${esc(x.duree)} · Son : ${esc(x.son)}</p>
${x.a_faire ? `<p class="a">⚠ ${esc(x.a_faire)}</p>` : ''}
<table class="plans">${x.plans.map(([t, p, e]) => `<tr><td class="t">${esc(t)}</td><td>${esc(p)}</td><td class="e">« ${esc(e)} »</td></tr>`).join('')}</table></div>`).join('');

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Lora:wght@600&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
<style>@page{size:297mm 210mm;margin:12mm}
body{font-family:Nunito,sans-serif;color:#3d2a1b;font-size:10.5px;margin:0}
h1,h2,h3{font-family:Lora,serif;font-weight:600;margin:0}
h1{font-size:26px}h2{font-size:18px;margin:14px 0 8px}
.intro{display:flex;gap:10px;margin:10px 0 12px}
.intro div{flex:1;border-radius:10px;padding:8px 10px;color:#fff}
.intro b{display:block;font-size:13px}
table{border-collapse:collapse;width:100%}
.cal td,.cal th{border:1px solid #e6d5b5;padding:4px 6px;vertical-align:top}
.cal th{color:#fff;font-size:11px}
.cal tr{page-break-inside:avoid}
.s{width:15%;background:#fbf6ec}.s span{color:#87601a;font-weight:700}.s i{color:#5c4330}
.d{color:#87601a;font-weight:800;font-size:9.5px}.a{color:#8c2a36}
.saut{page-break-before:always}
.reel{border:1px solid #e6d5b5;border-radius:10px;padding:8px 10px;margin-bottom:8px;page-break-inside:avoid}
.reel h3{font-size:13px;color:#8c2a36}.reel .m{margin:3px 0;color:#5c4330}
.plans td{border-top:1px solid #f3e8d3;padding:3px 6px;vertical-align:top}.t{width:60px;font-weight:800;color:#87601a}.e{width:35%;font-style:italic}
p.a{color:#8c2a36;font-weight:700;margin:3px 0}
</style></head><body>
<h1>Programme Instagram Sushumna · 7 décembre 2026 → 4 avril 2027</h1>
<div class="intro">
<div style="background:${COUL.Carrousel}"><b>Lundi · Carrousel</b>18h30 · page d’accueil + conseils</div>
<div style="background:${COUL['Réel']}"><b>Mercredi · Réel</b>12h30 · vidéo verticale de 12 à 25 s</div>
<div style="background:${COUL.Publication}"><b>Vendredi · Publication</b>18h30 · carrousel de 2 pages</div>
<div style="background:${COUL.Photo}"><b>Dimanche · Photo</b>10h00 · photo avec le logo</div>
</div>
<table class="cal"><tr><th style="background:#87601a">Semaine</th><th style="background:${COUL.Carrousel}">Lundi · Carrousel</th><th style="background:${COUL['Réel']}">Mercredi · Réel</th><th style="background:${COUL.Publication}">Vendredi · Publication</th><th style="background:${COUL.Photo}">Dimanche · Photo</th></tr>${lignes}</table>
<p>⚠ = une petite chose à compléter ou vérifier avant de publier (voir legendes.txt de la semaine). Les légendes complètes sont dans chaque dossier de semaine, et dans calendrier.xlsx.</p>
<div class="saut"></div><h2>Les vidéos à filmer pour les réels</h2>
<p>Filmez à la verticale, téléphone tenu debout, en 1080p, lumière douce. Plusieurs petits plans de 3 à 5 secondes suffisent : je les monte ensuite. Ne montrez jamais un visage de client sans son accord.</p>
${reels}
</body></html>`;

(async () => {
  const f = path.join(__dirname, 'calendrier.html');
  fs.writeFileSync(f, html);
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.goto('file://' + f, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(__dirname, 'calendrier.pdf'), width: '297mm', height: '210mm', printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' } });
  await b.close();
  fs.unlinkSync(f);
  console.log('ok calendrier.pdf');
})();
