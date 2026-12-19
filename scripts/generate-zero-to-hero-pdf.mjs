// Regenerate public/zero-to-hero-ielts-guide.pdf from src/lib/zero-to-hero.ts
// Run: node scripts/generate-zero-to-hero-pdf.mjs
import { readFileSync, writeFileSync } from "fs";
import { jsPDF } from "jspdf";

const src = readFileSync("src/lib/zero-to-hero.ts", "utf8");
const guidesSrc = src.slice(src.indexOf("GUIDES"), src.indexOf("export const DISCLAIMER"));
const GUIDES = new Function(guidesSrc.replace("GUIDES: ModuleGuide[] =", "return") )();
const DISCLAIMER = src.match(/DISCLAIMER =\s*\n?\s*"([^"]+)"/)[1];

const doc = new jsPDF({ unit: "mm", format: "a4" });
const W = 190, X = 10;
let y = 15;
function need(h) { if (y + h > 282) { doc.addPage(); y = 15; } }
function text(t, size = 11, bold = false, gap = 2) {
  doc.setFont("helvetica", bold ? "bold" : "normal");
  doc.setFontSize(size);
  for (const line of doc.splitTextToSize(t, W)) { need(6); doc.text(line, X, y); y += size * 0.52; }
  y += gap;
}
function bullets(items) { for (const i of items) text("- " + i, 11, false, 1); y += 2; }

text("IELTS Zero to Hero", 26, true, 2);
text("Beginner start, daily practice and Band 5 to 7.5 step path for Listening, Reading, Writing and Speaking.", 12, false, 4);
text("Daily routine: Morning 30 min Listening/Reading, daytime 30 min Writing, evening 30 min Speaking + 10 vocabulary words. Saturday: full timed mock. Sunday: review mistakes only.", 11, false, 4);
text(DISCLAIMER, 10, false, 6);

for (const g of GUIDES) {
  doc.addPage(); y = 15;
  text(g.title + ": Zero to Hero", 22, true, 2);
  text(g.format, 11, false, 4);
  text("1. Beginner start - your first week", 15, true); bullets(g.beginnerStart);
  text("2. Daily practice - 30 minutes", 15, true); bullets(g.daily30);
  text("Daily practice - 60 minutes", 13, true); bullets(g.daily60);
  text("3. Step path: Band 5 to 6.5 to 7.5", 15, true);
  for (const p of g.path) { text(p.band + " - " + p.goal, 12, true, 1); bullets(p.actions); }
  text("4. Strategies that work", 15, true); bullets(g.strategies);
  text("5. Mistakes that cost bands", 15, true); bullets(g.mistakes);
  text("6. Weekly plan", 15, true); bullets(g.weekly);
  text("Practise free: https://ielts-pro-practice.vercel.app" + g.practiceHref, 11, true, 2);
  text(DISCLAIMER, 9, false, 2);
}
const pages = doc.getNumberOfPages();
for (let i = 1; i <= pages; i++) {
  doc.setPage(i); doc.setFontSize(9); doc.setFont("helvetica", "normal");
  doc.text("IELTS Pro Practice - Zero to Hero Guide - page " + i + " of " + pages, X, 292);
}
writeFileSync("public/zero-to-hero-ielts-guide.pdf", Buffer.from(doc.output("arraybuffer")));
console.log("PDF written, pages:", pages);
