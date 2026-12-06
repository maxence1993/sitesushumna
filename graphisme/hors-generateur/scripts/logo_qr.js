/* Logo avec slogan + QR code du site en dessous, fond transparent.
   node graphisme/hors-generateur/scripts/logo_qr.js */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium } = require('playwright');
const R = path.join(__dirname, '..', '..', '..');
const L = path.join(R, 'graphisme', 'hors-generateur', 'livrables');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1000, height: 700 }, deviceScaleFactor: 4 });
  const h = path.join(os.tmpdir(), 'logo-qr.html');
  fs.writeFileSync(h, `<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@800&display=swap" rel="stylesheet">
<style>html,body{margin:0;background:transparent}
#b{display:inline-flex;flex-direction:column;align-items:center;padding:4px}
.logo{width:967px}
.tuile{margin-top:34px;background:#fffdf8;border:4px solid #d9a73b;border-radius:28px;padding:20px}
.tuile img{display:block;width:190px;height:190px}
.site{font-family:Nunito,sans-serif;font-weight:800;font-size:27px;letter-spacing:.08em;color:#87601a;margin:16px 0 0}</style></head>
<body><div id="b"><img class="logo" src="file://${path.join(L, 'logo-sushumna-slogan-couleurs-transparent.png')}">
<div class="tuile"><img src="file://${path.join(R, 'graphisme', 'assets', 'qr-site-or.png')}"></div>
<p class="site">massage-sushumna.com</p></div></body></html>`);
  await p.goto('file://' + h, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(200);
  await p.locator('#b').screenshot({ path: path.join(L, 'logo-sushumna-slogan-qr-site-transparent.png'), omitBackground: true });
  await b.close();
  console.log('ok');
})();
