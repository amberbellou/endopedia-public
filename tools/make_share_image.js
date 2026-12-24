// Makes site/img/share.png, the picture people see when the Endopedia link is
// shared in a message or a post. 1200 x 630 pixels, light colors.
//
// Run:  node tools/make_share_image.js
// The words come from site/content.js and the drawing from site/index.html,
// so rerun it after changing the first page.
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");
const site = path.join(__dirname, "../site");
global.window = {};
require(path.join(site, "content.js"));
const C = window.CONTENT, index = fs.readFileSync(path.join(site, "index.html"), "utf8");
const hero = index.match(/const HERO = `([\s\S]*?)`;/)[1];
const logo = index.match(/id="brand" type="button">(<svg[\s\S]*?<\/svg>)/)[1];
const esc = t => String(t).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const line = C.welcome.who.split(/\.\s/)[0] + ".";

const page = `<!doctype html><meta charset="utf-8"><style>
:root{--accent:#9b3d6b;--accent-ink:#fff;--sun:#e9a23b;--surface:#fff;--line:#eadde3;--teal:#1f7a78;--t1:#f8e1ea;--t2:#dcf0ed;--t3:#fdebcb}
html,body{margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#2a2230;font-family:"Avenir Next","Helvetica Neue",Arial,sans-serif;
 background:radial-gradient(700px 520px at 100% 0,var(--t2),transparent 72%),radial-gradient(640px 480px at 0 0,var(--t1),transparent 72%),#fbf6f4}
.text{position:absolute;left:72px;top:0;height:630px;width:600px;display:flex;flex-direction:column;justify-content:center}
.brand{display:flex;align-items:center;gap:18px;color:var(--accent);font-size:46px;font-weight:700}
.brand svg{width:66px;height:66px}
h1{font-size:82px;line-height:1.06;letter-spacing:-1.2px;font-weight:700;margin:30px 0 24px}
p{font-size:34px;line-height:1.35;font-weight:500;color:#5f5364;margin:0}
.hero{position:absolute;right:34px;top:142px;width:510px;height:auto}
.hero .c1{fill:#f3d3e0}.hero .c2{fill:#cfe9e5}.hero .c3{fill:var(--t3)}
.hero .card{fill:#fff}.hero .ln{fill:var(--line)}.hero .ac{fill:var(--accent)}.hero .tl{fill:var(--teal)}.hero .sn{fill:var(--sun)}
</style><div class="text"><div class="brand">${logo}<span>${esc(C.meta.title)}</span></div><h1>${esc(C.welcome.heading)}</h1><p>${esc(line)}</p></div>${hero}`;

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "endopedia-share-")), html = path.join(dir, "share.html"), out = path.join(site, "img/share.png");
fs.writeFileSync(html, page);
execFileSync("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
  "--force-device-scale-factor=1", "--window-size=1200,630", "--user-data-dir=" + path.join(dir, "profile"), "--screenshot=" + out, "file://" + encodeURI(html)], { stdio: "ignore" });
fs.rmSync(dir, { recursive: true, force: true });
const png = fs.readFileSync(out);
console.log(`share.png ${png.readUInt32BE(16)} x ${png.readUInt32BE(20)}, ${Math.round(png.length / 1024)} KB`);
