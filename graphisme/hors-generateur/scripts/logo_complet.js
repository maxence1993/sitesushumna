const { chromium } = require('playwright');
const path = require('path');
const R = '/home/user/sitesushumna/';
const L = R + 'graphisme/hors-generateur/livrables/';
const V = {
  couleurs: { logo: 'logo-hd.png', filtre: '', slogan: '#5c4330', sous: '#87601a' },
  or: { logo: 'logo-hd-or.png', filtre: '', slogan: '#d9a73b', sous: '#d9a73b' },
  blanc: { logo: 'logo-hd.png', filtre: 'brightness(0) invert(1)', slogan: '#ffffff', sous: '#ffffff' },
  brun: { logo: 'logo-hd.png', filtre: 'brightness(0) sepia(1) saturate(3) hue-rotate(-10deg) brightness(.32)', slogan: '#3d2a1b', sous: '#3d2a1b' },
};
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 700, height: 360 }, deviceScaleFactor: 4 });
  for (const [nom, v] of Object.entries(V).slice(0,1)) {
    const fs=require('fs');const h='/tmp/claude-0/s/154912386976/scratchpad/lc.html';fs.writeFileSync(h,`<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@1,500&family=Nunito:wght@800&display=swap" rel="stylesheet">
<style>html,body{margin:0;background:transparent}#b{display:inline-flex;flex-direction:column;align-items:center;padding:10px}
img{width:600px;filter:${v.filtre}}
.s{font-family:Lora,serif;font-style:italic;font-weight:500;font-size:25px;color:${v.slogan};margin:34px 0 0}
.m{font-family:Nunito,sans-serif;font-weight:800;font-size:18px;letter-spacing:.24em;color:${v.sous};margin:20px 0 0;padding-left:.24em}</style></head>
<body><div id="b"><img src="file://${R}graphisme/assets/${v.logo}"><p class="s">Le bonheur est en vous</p><p class="m">MASSAGES BIEN-ÊTRE · ORLÉANS</p></div></body></html>`);await p.goto('file://'+h,{waitUntil:'load'});
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    await p.locator('#b').screenshot({ path: L + `logo-sushumna-complet-${nom}-transparent.png`, omitBackground: true });
    console.log('ok', nom);
  }
  await b.close();
})();
