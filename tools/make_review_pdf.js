// Builds review/Endopedia_medical_review.html (and a PDF through Chrome) from
// site/content.js, so a doctor can read every sentence the tool shows and
// point to any line by its number.
//
// Run:  node tools/make_review_pdf.js
// The text is read from content.js and never retyped, so the PDF always
// matches the site. Rerun after any wording change.
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "site/content.js"));
const C = window.CONTENT;

// Keys that are not words shown to a reader of the 14 to 18 version.
const SKIP = new Set(["img", "id", "url", "u", "creditUrl", "creditLinks", "credit", "src", "side", "alt",
  "younger", "pageDate", "agePrompt", "ages", "topicsFirst", "type", "ratio", "size", "dir", "alts", "group", "flag", "for", "born",
  "ref", "one", "hero", "off", "cdc", "consentRef", "studies"]);
// Sections in the order a reader meets them, with the name shown on the site.
const SECTIONS = [
  ["urgent", "Get help now (urgent signs)"], ["checklist", "Quiz: should I get this checked?"], ["result", "Quiz results"],
  ["welcome", "Welcome screen"], ["where", "Where does it hurt?"], ["whatIs", "What is endometriosis?"], ["typical", "Typical uterus picture (shown before endo, adenomyosis and fibroid pictures)"],
  ["story", "Told it was normal (patient quotes)"], ["why", "Why it takes so long to find"],
  ["cards", "In their own words (cards)"], ["symptomCard", "Symptom card"], ["whoToTell", "Who to tell"],
  ["body", "Topic: How your body works"],
  ["painPage", "Topic: Period pain"], ["periods", "Topic: Early and late periods"], ["endoPics", "Topic: What endo looks like"],
  ["gut", "Topic: Gut, bowel and diaphragm"], ["born", "Topic: Born with differences"], ["pmos", "Topic: PMOS (PCOS)"],
  ["fibroids", "Topic: Fibroids"], ["adeno", "Topic: Adenomyosis"], ["hormones", "Topic: Hormones"],
  ["bc", "Topic: Birth control"], ["tss", "Topic: Toxic shock syndrome"], ["vulva", "Topic: Vulva pain"], ["sexNote", "Note before pages about sex"], ["sexpain", "Topic: Pain during sex"], ["sti", "Topic: STIs and PID"], ["myths", "Topic: Myths and scams"], ["tests", "Topic: Tests and procedures"], ["explore", "Topic: Look inside (image explorer)"],
  ["check", "Myth or fact questions (end of each topic page)"], ["glossary", "Tap-to-define words"], ["quoteSources", "Where the quotes come from"],
  ["resources", "Learn more (trusted links)"], ["about", "About page"], ["end", "Last screen"]
];
const SRC_FOR = { adeno: ["adenoPage"], cards: ["bathroom", "deep", "adhesions", "pelvicfloor", "joints", "adeno", "didelphys", "bleeding", "shoulder", "imaging", "stigma", "fertility", "chronicpain", "mental", "treatment"] };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function walk(node, trail, out) {
  if (typeof node === "string") { if (node.trim()) out.push({ where: trail.join(" › "), text: node }); return; }
  if (Array.isArray(node)) { node.forEach((x, i) => walk(x, typeof x === "string" ? trail : trail.concat(label(x, i)), out)); return; }
  if (node && typeof node === "object") for (const k of Object.keys(node)) { if (!SKIP.has(k)) walk(node[k], trail.concat(k), out); }
}
// Name a list item by its own title when it has one, so the doctor sees "Hormonal IUD", not "3".
const label = (x, i) => (x && typeof x === "object" && (x.name || x.title || x.label || x.heading || x.who || x.place)) || String(i + 1);

let html = "", total = 0;
SECTIONS.forEach(([key, name], si) => {
  if (!C[key]) return;
  const rows = []; walk(C[key], [], rows);
  // The birth control page shows CDC ratings as numbers in the file. Spell them out.
  if (key === "bc") C.bc.picks.filter(p => p.cdc).forEach(p => {
    const one = n => C.bc.rates[n], rate = n => Array.isArray(n) ? n.map(one).join(" / ") : one(n);
    rows.push({ where: "picks › " + p.label + " › " + C.bc.cdcLabel + (p.cdcFor ? " (" + p.cdcFor + ")" : ""),
      text: p.cdc.map((n, i) => C.bc.kindNames[i] + ": " + rate(n)).join("; ") });
  });
  // On the myths page, mark the lines that are not our own claims, so a doctor
  // who skims does not read a myth or a sales line as something the site says.
  if (key === "myths") rows.forEach(r => {
    if (/› myth$/.test(r.where)) r.text = C.myths.mythLabel + " " + r.text;
    if (/items › .*› say$/.test(r.where)) r.text = C.myths.products.labels.say + ": " + r.text;
  });
  // Cards for 14 to 18 only; resources show name, organisation and line.
  const n = si + 1;
  html += `<section><h2>${n}. ${esc(name)}</h2><table><thead><tr><th>No.</th><th>Where</th><th>Words on the site</th><th>Reviewer notes</th></tr></thead><tbody>`;
  rows.forEach((r, i) => { total++; html += `<tr><td class="n">${n}.${i + 1}</td><td class="w">${esc(r.where)}</td><td>${esc(r.text)}</td><td class="notes"></td></tr>`; });
  html += `</tbody></table>`;
  const keys = SRC_FOR[key] || [key];
  const src = keys.flatMap(k => C.sources[k] || []);
  if (src.length) html += `<h3>Sources given on the site for this part</h3><ol class="src">${src.map(s => `<li>${esc(s.cite)} <i>${esc(s.supports)}</i><br><span class="u">${esc(s.url)}</span></li>`).join("")}</ol>`;
  html += `</section>`;
});
// Any source list not printed above goes in one last block, so none is left out.
const used = new Set(SECTIONS.flatMap(([k]) => SRC_FOR[k] || [k]));
const rest = Object.keys(C.sources).filter(k => !used.has(k));
if (rest.length) html += `<section><h2>Other source lists</h2>${rest.map(k => `<h3>${esc(k)}</h3><ol class="src">${C.sources[k].map(s => `<li>${esc(s.cite)} <i>${esc(s.supports)}</i><br><span class="u">${esc(s.url)}</span></li>`).join("")}</ol>`).join("")}</section>`;

const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Endopedia: medical wording for review</title><style>
@page{size:Letter;margin:16mm 14mm}
body{font:10.5pt/1.4 -apple-system,"Helvetica Neue",Arial,sans-serif;color:#1d1a20}
h1{font-size:22pt;margin:0 0 4pt;color:#9b3d6b} h2{font-size:14pt;margin:18pt 0 6pt;color:#9b3d6b;break-after:avoid}
h3{font-size:10.5pt;margin:10pt 0 4pt;break-after:avoid}
.box{border:1px solid #d9c7d0;border-radius:6pt;padding:8pt 12pt;margin:10pt 0}
.box li{margin-bottom:3pt}
table{width:100%;border-collapse:collapse;table-layout:fixed} th,td{border:1px solid #cfc3ca;padding:4pt 6pt;vertical-align:top;text-align:left;overflow-wrap:anywhere}
th{background:#f6e3ec;font-size:9pt} thead{display:table-header-group} tr{break-inside:avoid}
th:nth-child(1){width:9%} th:nth-child(2){width:17%} th:nth-child(3){width:50%} th:nth-child(4){width:24%}
td.n{font-weight:700;white-space:nowrap} td.w{color:#6b5f70;font-size:8.5pt}
ol.src{font-size:8.5pt;padding-left:16pt;margin:0} ol.src li{margin-bottom:3pt} .u{color:#6b5f70}
</style></head><body>
<h1>Endopedia: medical wording for review</h1>
<p>Text as of ${esc(C.meta.updated)}. ${total} numbered lines.</p>
<div class="box"><p><b>What this is.</b> Endopedia is a free learning tool for ages 14 to 18 about period pain, endometriosis and related conditions. It helps a teen notice signs and take them to a doctor. It does not diagnose and does not tell anyone which medicine to take. It is online with a notice that no doctor has reviewed it yet, and it is hidden from search engines.</p>
<p><b>What is in this file.</b> Every sentence the tool shows, copied by a script from the tool's own text file, in the order below. Each line has a number, for example 1.3. The sources the tool gives are listed under each part.</p>
<p><b>What would help most.</b></p><ul>
<li>Anything that is wrong or out of date.</li>
<li>Anything that could lead a teen to wait when she should get care, or to treat herself.</li>
<li>Anything stated more strongly than the evidence allows.</li>
<li>Anything missing that you would expect to see, above all in part 1 (urgent signs), part 2 (the quiz) and part 3 (quiz results).</li>
<li>Words a 14-year-old would misread.</li></ul>
<p><b>How to answer.</b> Write in the notes column, add PDF comments, or reply with the line number and your note, for example "1.5: change to ...".</p>
<p><b>Not in this file.</b> The medical pictures, their captions' picture descriptions for screen readers, and an unused draft for ages 11 to 13.</p></div>
${html}</body></html>`;

const outDir = path.join(root, "review"); fs.mkdirSync(outDir, { recursive: true });
const htmlPath = path.join(outDir, "Endopedia_medical_review.html"), pdfPath = path.join(outDir, "Endopedia_medical_review.pdf");
fs.writeFileSync(htmlPath, page);
console.log(total + " lines written to " + htmlPath);
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (fs.existsSync(chrome)) {
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--print-to-pdf=" + pdfPath, "file://" + encodeURI(htmlPath)], { stdio: "ignore" });
  console.log("PDF written to " + pdfPath);
}
