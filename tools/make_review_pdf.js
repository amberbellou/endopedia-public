// Builds review/Endopedia_medical_review.html (and a PDF through Chrome) from
// site/content.js, so a doctor can read every sentence the tool shows and
// point to any line by its number.
//
// Run:  node tools/make_review_pdf.js
// The text is read from content.js and never retyped, so the PDF always
// matches the site. Rerun after any wording change.
//
// Add --since <commit> to also make review/Endopedia_new_lines.pdf, which has
// only the lines that are new or changed since that commit:
//   node tools/make_review_pdf.js --since f0f84ab
// Add --name <file> to give that list its own file name, so an earlier list a
// doctor is reading keeps its numbers:
//   node tools/make_review_pdf.js --since d726e98 --name Endopedia_safety_lines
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
  ["body", "Topic: How your body works"], ["ways", "Words on every treatment card"],
  ["painPage", "Topic: Period pain"], ["periods", "Topic: Early and late periods"], ["endoPics", "Topic: What endo looks like"],
  ["gut", "Topic: Gut, bowel and diaphragm"], ["born", "Topic: Born with differences"], ["pmos", "Topic: PMOS (PCOS)"],
  ["fibroids", "Topic: Fibroids"], ["adeno", "Topic: Adenomyosis"], ["hormones", "Topic: Hormones"],
  ["bc", "Topic: Birth control"], ["tss", "Topic: Toxic shock syndrome"], ["vulva", "Topic: Vulva pain"], ["sexNote", "Note before pages about sex"], ["sexpain", "Topic: Pain during sex"], ["sti", "Topic: STIs and PID"], ["myths", "Topic: Myths and scams"], ["tests", "Topic: Tests and procedures"], ["explore", "Topic: Look inside (image explorer)"],
  ["learn", "Practice cards (end of each topic page)"], ["glossary", "Tap-to-define words"], ["quoteSources", "Where the quotes come from"],
  ["resources", "Learn more (trusted links)"], ["about", "About page"], ["end", "Last screen"]
];
const SRC_FOR = { adeno: ["adenoPage"], cards: ["bathroom", "deep", "adhesions", "pelvicfloor", "joints", "adeno", "didelphys", "bleeding", "shoulder", "imaging", "stigma", "fertility", "chronicpain", "mental", "treatment"] };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// A practice card has several lines in one box. The first is the question.
const box = t => String(t).includes("\n") ? String(t).split("\n").map(x => `<div class="l">${esc(x)}</div>`).join("") : esc(t);

function walk(node, trail, out) {
  if (typeof node === "string") { if (node.trim()) out.push({ where: trail.join(" › "), text: node }); return; }
  // A treatment card is one numbered box, with its lines in the order the site shows them.
  if (node && node.name && node.how && !node.has && C.ways) {
    out.push({ where: trail.join(" › "), text: [node.name + (node.med ? " (" + node.med + ")" : ""), ...["how", "help", "watch", "day"].filter(k => node[k]).map(k => C.ways[k] + ": " + [].concat(node[k]).join(" "))].join("\n") }); return;
  }
  if (Array.isArray(node)) { node.forEach((x, i) => walk(x, typeof x === "string" ? trail : trail.concat(label(x, i)), out)); return; }
  if (node && typeof node === "object") for (const k of Object.keys(node)) { if (!SKIP.has(k)) walk(node[k], trail.concat(k), out); }
}
// Name a list item by its own title when it has one, so the doctor sees "Hormonal IUD", not "3".
const label = (x, i) => (x && typeof x === "object" && (x.name || x.title || x.label || x.heading || x.who || x.place)) || String(i + 1);

// Every line of one part of the site, with the place it is shown.
function rowsFor(C, key) {
  const rows = []; if (key !== "learn" && key !== "ways") walk(C[key], [], rows);
  if (key === "ways") rows.push({ where: "Labels", text: Object.values(C.ways).join(" / ") });
  // Each practice card is one numbered box: the question, the right answer, why, and what a wrong pick is told.
  if (key === "learn") {
    const L = C.learn;
    for (const [id, t] of Object.entries(L.topics)) {
      const name = (C[{ pain: "painPage", endo: "endoPics" }[id] || id] || {}).link || id;
      t.cards.forEach((c, i) => {
        const story = c.kind === "story", opts = story ? c.opts.map((o, k) => [String(k), o.t]) : L[c.kind].map(o => [o.id, o.label]), right = story ? String(c.best) : c.is;
        const told = opts.filter(o => o[0] !== right).map(([k, label]) => [label, story ? c.opts[k].note : c.kind === "sort" ? (c.soft || {})[k] || L.soft[right + ":" + k] : ""]).filter(x => x[1]);
        rows.push({ where: name + " › card " + (i + 1) + " › " + L.tags[c.kind], text: [[...(c.story || []), c.say].join(" "), "Right answer: " + opts.find(o => o[0] === right)[1],
          "Why: " + [c.head || L.heads[c.is], ...c.why].join(" "), ...(c.tell ? [L.tell + " " + c.tell] : []), ...(c.go ? [L.go + " " + c.go] : []), ...(c.line ? [c.line.join(": ")] : []), ...told.map(([a, b]) => "If they pick \"" + a + "\": " + b)].join("\n") });
      });
      rows.push({ where: name + " › to remember", text: t.keep.join("\n") });
    }
    // The box on each topic page, then the words around the cards, without a line for every button.
    const { topics, panel, sort, fact, soft, heads, tags, yes, link, tell, go, ...rest } = L;
    rows.push({ where: "Box at the end of each topic page", text: [panel.heading, ...panel.lines, panel.start].join("\n") });
    rows.push({ where: "The three answers", text: sort.map(o => o.label + (o.sub ? " (" + o.sub + ")" : "")).join("\n") });
    rows.push({ where: "Buttons and small words", text: [link, ...Object.values(tags), ...fact.map(o => o.label), ...yes, ...Object.values(rest)].join(" / ") });
  }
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
  return rows;
}

let html = "", total = 0;
SECTIONS.forEach(([key, name], si) => {
  if (!C[key]) return;
  const rows = rowsFor(C, key);
  // Cards for 14 to 18 only; resources show name, organisation and line.
  const n = si + 1;
  html += `<section><h2>${n}. ${esc(name)}</h2><table><thead><tr><th>No.</th><th>Where</th><th>Words on the site</th><th>Reviewer notes</th></tr></thead><tbody>`;
  rows.forEach((r, i) => { total++; html += `<tr><td class="n">${n}.${i + 1}</td><td class="w">${esc(r.where)}</td><td>${box(r.text)}</td><td class="notes"></td></tr>`; });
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

const CSS = `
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
.l+.l{margin-top:3pt}
ol.src{font-size:8.5pt;padding-left:16pt;margin:0} ol.src li{margin-bottom:3pt} .u{color:#6b5f70}
`;
const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Endopedia: medical wording for review</title><style>${CSS}</style></head><body>
<h1>Endopedia: medical wording for review</h1>
<p>Text as of ${esc(C.meta.updated)}. ${total} numbered lines.</p>
<div class="box"><p><b>What this is.</b> Endopedia is a free learning tool for ages 14 to 18 about period pain, endometriosis and related conditions. It helps a teen notice signs and take them to a doctor. It does not diagnose and does not tell anyone which medicine to take. It is online with a notice that a doctor has reviewed it, and it is hidden from search engines.</p>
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
const print = (from, to) => { execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--print-to-pdf=" + to, "file://" + encodeURI(from)], { stdio: "ignore" }); console.log("PDF written to " + to); };
if (fs.existsSync(chrome)) print(htmlPath, pdfPath);

// The short version: only lines that are new or changed since a commit.
const si = process.argv.indexOf("--since");
if (si > 0) {
  const ref = process.argv[si + 1], os = require("os"), ni = process.argv.indexOf("--name");
  const name = ni > 0 ? process.argv[ni + 1].replace(/[^\w-]/g, "") : "Endopedia_new_lines";
  const when = execFileSync("git", ["show", "-s", "--format=%cd", "--date=format:%d %b %Y", ref], { cwd: root }).toString().trim().replace(/^0/, "");
  const oldFile = path.join(os.tmpdir(), "endopedia-content-" + ref + ".js");
  fs.writeFileSync(oldFile, execFileSync("git", ["show", ref + ":site/content.js"], { cwd: root, maxBuffer: 1e8 }));
  global.window = {}; require(oldFile); const O = window.CONTENT;
  const words = s => new Set(s.toLowerCase().match(/[a-z0-9]+/g) || []);
  const alike = (a, b) => { const x = words(a), y = words(b), both = [...x].filter(w => y.has(w)).length; return both / Math.max(1, Math.min(x.size, y.size)); };
  let out = "", count = 0, boxes = 0; const first = { fine: [], now: [] };
  SECTIONS.forEach(([key, name]) => {
    const now = C[key] ? rowsFor(C, key) : [], was = O[key] ? rowsFor(O, key) : [];
    const nowSet = new Set(now.map(r => r.text)), wasSet = new Set(was.map(r => r.text));
    const fresh = now.filter(r => !wasSet.has(r.text)), gone = was.filter(r => !nowSet.has(r.text));
    const keys = SRC_FOR[key] || [key], list = c => keys.flatMap(k => c.sources[k] || []);
    const had = new Set(list(O).map(s => s.url)), src = list(C).filter(s => !had.has(s.url));
    if (!fresh.length && !gone.length && !src.length) return;
    // Pair each new line with the old line it replaces: same place, or most words in common.
    // Very short lines, like headings, share words with too many others, so they are not paired.
    const rows = fresh.map(r => {
      if (r.text.includes("\n" + (C.ways || {}).how + ": ")) boxes++;
      const near = gone.filter(g => !g.used).map(g => ({ g, s: alike(g.text, r.text) + (g.where === r.where ? .15 : 0) })).sort((a, b) => b.s - a.s)[0];
      if (near && near.s >= .55 && words(r.text).size > 5) { near.g.used = true; return { ...r, before: near.g.text }; }
      return r;
    });
    out += `<section><h2>${esc(name)}</h2>`;
    const allNew = !was.length;
    if (allNew) out += `<table><thead><tr><th>No.</th><th>Where</th><th>New words</th><th>Reviewer notes</th></tr></thead><tbody>${rows.map(r => {
      count++; if (/\nRight answer: Usually fine/.test(r.text)) first.fine.push(count); if (/\nRight answer: Get help right away/.test(r.text)) first.now.push(count);
      return `<tr><td class="n">${count}</td><td class="w">${esc(r.where)}</td><td>${box(r.text)}</td><td></td></tr>`; }).join("")}</tbody></table>`;
    else if (rows.length || gone.some(g => !g.used)) out += `<table class="new"><thead><tr><th>No.</th><th>Where</th><th>New words</th><th>Before</th><th>Reviewer notes</th></tr></thead><tbody>`
      + rows.map(r => `<tr><td class="n">${++count}</td><td class="w">${esc(r.where)}</td><td>${box(r.text)}</td><td class="old">${r.before ? esc(r.before) : "(new line)"}</td><td></td></tr>`).join("")
      + gone.filter(g => !g.used).map(g => `<tr><td class="n">${++count}</td><td class="w">${esc(g.where)}</td><td>(taken out)</td><td class="old">${esc(g.text)}</td><td></td></tr>`).join("") + `</tbody></table>`;
    if (src.length) out += `<h3>New sources for this part</h3><ol class="src">${src.map(s => `<li>${esc(s.cite)} <i>${esc(s.supports)}</i><br><span class="u">${esc(s.url)}</span></li>`).join("")}</ol>`;
    out += `</section>`;
  });
  const short = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Endopedia: new and changed lines</title><style>${CSS}
table.new th:nth-child(1){width:6%} table.new th:nth-child(2){width:15%} table.new th:nth-child(3){width:36%} table.new th:nth-child(4){width:25%} table.new th:nth-child(5){width:18%} td.old{color:#6b5f70}
</style></head><body><h1>Endopedia: new and changed lines</h1>
<p>Text as of ${esc(C.meta.updated)}. ${count} lines.</p>
<div class="box"><p><b>What this is.</b> Only the lines that are new or changed since the version of ${esc(when)}. The tool is written for ages 14 to 18.</p>
<p><b>How to answer.</b> Write in the notes column, or reply with the number and your note, for example "5: change to ...".</p>${first.fine.length ? `
<p><b>If time is short.</b> The practice cards are a short quiz at the end of each topic page. Please check these answers first. Marked "usually fine": lines ${first.fine.join(", ")}. Marked "get help right away": lines ${first.now.join(", ")}.</p>` : ""}${boxes ? `
<p><b>If time is short.</b> The ${boxes} boxes with "How it works" are treatment cards. Please check what they say under "What to watch for" first, and then the parts called "If you wait".</p>` : ""}</div>
${out}</body></html>`;
  const tmp = path.join(os.tmpdir(), "endopedia-new-lines.html"), to = path.join(outDir, name + ".pdf");
  fs.writeFileSync(tmp, short); console.log(count + " new or changed lines since " + ref);
  if (fs.existsSync(chrome)) print(tmp, to);
  fs.rmSync(tmp); fs.rmSync(oldFile);
}
