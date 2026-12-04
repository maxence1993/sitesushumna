/* =====================================================================
   MONTAGE D'UN RÉEL À PARTIR DE VOS VIDÉOS (mes-videos/)
   ---------------------------------------------------------------------
   Chaque réel est décrit dans REELS ci-dessous : les plans (fichier,
   début, fin, vitesse), les textes à l'écran et la page de fin.
   Lancer : node reseaux-sociaux/reels/monter.js [nom-du-reel]
   Résultat : reseaux-sociaux/reels/<nom>.mp4 (1080 × 1920, sans musique :
   ajoutez-la dans Instagram) et <nom>-couverture.jpg
   ===================================================================== */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ICI = __dirname;
const RACINE = path.join(ICI, '..', '..');
const VIDEOS = path.join(ICI, '..', 'mes-videos');
const url = (rel) => 'file://' + path.join(RACINE, rel);

const REELS = {
  '15-secondes-de-calme': {
    semaine: 'S07 · mercredi 20 janvier 2027',
    plans: [{ fichier: '1205(1).mp4', debut: 0, fin: 8.06, vitesse: 0.62 }],
    textes: [
      { de: 0.4, a: 4.2, sur: '', titre: 'Respirez…' },
      { de: 4.6, a: 8.4, sur: '', titre: 'Relâchez…' },
      { de: 8.8, a: 12.6, sur: 'Massage relaxant', titre: 'Un vrai moment<br>pour vous' },
    ],
    fin: { duree: 3.2, sur: 'Orléans', titre: 'Massage <em>relaxant</em>' },
    couverture: { temps: 2.5, sur: 'Massage relaxant', titre: '15 secondes de calme' },
  },
};

const POLICES = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;1,600&family=Nunito:wght@700;800&display=swap';
const page_ = (body, fondTransparent = true) => `<!doctype html><html><head><meta charset="utf-8"><link href="${POLICES}" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:${fondTransparent ? 'transparent' : '#fffdf8'};font-family:Nunito,sans-serif}
em{font-style:italic;color:#87601a}</style></head><body>${body}</body></html>`;

/* texte à l'écran : centré, dans la zone visible de la grille */
const texte = ({ sur, titre }) => page_(`
<div style="position:absolute;left:0;right:0;top:640px;height:640px;background:radial-gradient(ellipse 70% 50% at 50% 50%,rgba(30,20,12,.55),rgba(30,20,12,0) 72%)"></div>
<div style="position:absolute;left:90px;right:90px;top:640px;height:640px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
${sur ? `<p style="margin:0 0 22px;font-weight:800;font-size:32px;letter-spacing:.28em;text-transform:uppercase;color:#f6e3b4;text-shadow:0 2px 10px rgba(0,0,0,.5)">${sur}</p>` : ''}
<h1 style="margin:0;font-family:Lora,serif;font-style:italic;font-weight:600;font-size:${sur ? 92 : 120}px;line-height:1.1;color:#fffdf8;text-shadow:0 4px 24px rgba(0,0,0,.55)">${titre}</h1>
<div style="width:120px;height:6px;border-radius:6px;background:#d9a73b;margin-top:34px"></div></div>`);

/* page de fin, fond crème */
const finale = ({ sur, titre }) => page_(`
<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#fff 0,#fffdf8 50%,#f3e8d3 100%)"></div>
<div style="position:absolute;width:520px;height:520px;border-radius:50%;background:#f6e3b4;opacity:.5;left:-200px;top:-140px"></div>
<div style="position:absolute;width:460px;height:460px;border-radius:50%;background:#f6e3b4;opacity:.5;right:-180px;bottom:-120px"></div>
<div style="position:absolute;left:80px;right:80px;top:420px;bottom:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#3d2a1b">
<img src="${url('graphisme/assets/logo-hd.png')}" style="width:440px;margin-bottom:50px">
<p style="margin:0 0 16px;font-weight:800;font-size:30px;letter-spacing:.3em;text-transform:uppercase;color:#87601a">${sur}</p>
<h1 style="margin:0 0 50px;font-family:Lora,serif;font-weight:600;font-size:96px;line-height:1.1">${titre}</h1>
<p style="margin:0 0 12px;font-weight:800;font-size:40px">Réservez sur massage-sushumna.com</p>
<p style="margin:0 0 12px;font-weight:700;font-size:36px;color:#5c4330">ou au 07 50 46 01 10</p>
<p style="margin:0;font-weight:700;font-size:30px;color:#87601a">4 cours Victor Hugo · Orléans</p></div>`, false);

const couverture = ({ sur, titre }, image) => page_(`
<img src="file://${image}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
<div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(46,32,22,.15) 0%,rgba(46,32,22,.55) 35%,rgba(46,32,22,.62) 62%,rgba(46,32,22,.2) 100%)"></div>
<div style="position:absolute;left:90px;right:90px;top:620px;height:680px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
<img src="${url('graphisme/assets/logo-hd-or.png')}" style="width:250px;margin-bottom:34px">
<p style="margin:0 0 22px;font-weight:800;font-size:30px;letter-spacing:.24em;text-transform:uppercase;color:#f6e3b4">${sur}</p>
<h1 style="margin:0;font-family:Lora,serif;font-weight:600;font-size:${titre.length > 24 ? 92 : 108}px;line-height:1.08;color:#fffdf8;text-shadow:0 4px 20px rgba(0,0,0,.35)">${titre}</h1>
<div style="width:130px;height:6px;border-radius:6px;background:#d9a73b;margin-top:36px"></div></div>`, false);

const ff = (args) => execFileSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...args], { stdio: 'inherit' });

(async () => {
  const noms = process.argv[2] ? [process.argv[2]] : Object.keys(REELS);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
  const nav = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await nav.newContext({ viewport: { width: 1080, height: 1920 } });
  const png = async (html, sortie, type = 'png') => {
    const h = path.join(tmp, path.basename(sortie) + '.html');
    fs.writeFileSync(h, html);
    const p = await ctx.newPage();
    await p.goto('file://' + h, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(150);
    await p.screenshot({ path: sortie, type, omitBackground: type === 'png', ...(type === 'jpeg' ? { quality: 92 } : {}) });
    await p.close();
  };
  try {
    for (const nom of noms) {
      const R = REELS[nom];
      // 1. Plans : recadrage 1080 × 1920, vitesse, 30 i/s
      const morceaux = [];
      for (const [k, pl] of R.plans.entries()) {
        const m = path.join(tmp, `plan${k}.mp4`);
        ff(['-ss', String(pl.debut), '-to', String(pl.fin), '-i', path.join(VIDEOS, pl.fichier), '-an',
          '-vf', `scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setpts=PTS/${pl.vitesse},fps=30,eq=saturation=1.05`,
          '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', m]);
        morceaux.push(m);
      }
      const liste = path.join(tmp, 'liste.txt');
      fs.writeFileSync(liste, morceaux.map((m) => `file '${m}'`).join('\n'));
      const brut = path.join(tmp, 'brut.mp4');
      ff(['-f', 'concat', '-safe', '0', '-i', liste, '-c', 'copy', brut]);
      const duree = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', brut]).toString());

      // 2. Images des textes et de la page de fin
      const calques = [];
      for (const [k, t] of R.textes.entries()) { const f = path.join(tmp, `t${k}.png`); await png(texte(t), f); calques.push({ f, ...t }); }
      const fFin = path.join(tmp, 'fin.png');
      await png(finale(R.fin), fFin);

      // 3. Assemblage : vidéo + textes en fondu + page de fin en fondu enchaîné
      const total = duree + R.fin.duree - 0.6;
      const entrees = ['-i', brut, ...calques.flatMap((c) => ['-loop', '1', '-t', String(total), '-i', c.f]), '-loop', '1', '-t', String(R.fin.duree), '-i', fFin,
        '-f', 'lavfi', '-t', String(total), '-i', 'anullsrc=r=44100:cl=stereo'];
      let filtre = `[0:v]tpad=stop_mode=clone:stop_duration=${R.fin.duree}[v0];`;
      calques.forEach((c, k) => {
        filtre += `[${k + 1}:v]format=rgba,fade=t=in:st=${c.de}:d=0.5:alpha=1,fade=t=out:st=${c.a - 0.5}:d=0.5:alpha=1[c${k}];`;
        filtre += `[v${k}][c${k}]overlay=0:0:shortest=1[v${k + 1}];`;
      });
      const n = calques.length;
      filtre += `[${n + 1}:v]format=yuv420p,fps=30,settb=AVTB[fin];[v${n}]trim=0:${duree},fps=30,settb=AVTB,format=yuv420p[vid];`;
      filtre += `[vid][fin]xfade=transition=fade:duration=0.6:offset=${(duree - 0.6).toFixed(2)}[out]`;
      const sortie = path.join(ICI, `${nom}.mp4`);
      ff([...entrees, '-filter_complex', filtre, '-map', '[out]', '-map', `${n + 2}:a`, '-shortest',
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', sortie]);

      // 4. Couverture à partir d'une image de la vidéo
      const img = path.join(tmp, 'cadre.jpg');
      ff(['-ss', String(R.couverture.temps), '-i', brut, '-frames:v', '1', '-q:v', '2', img]);
      await png(couverture(R.couverture, img), path.join(ICI, `${nom}-couverture.jpg`), 'jpeg');
      console.log('ok', nom, `${total.toFixed(1)} s`);
    }
  } finally {
    await nav.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
