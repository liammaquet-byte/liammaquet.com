import fs from 'node:fs';
import path from 'node:path';

const required = [
  'src/pages/index.astro','src/pages/cv.astro','src/pages/education.astro',
  'src/pages/research.astro','src/pages/teaching.astro',
  'src/pages/graphics/index.astro','src/pages/graphics/orthographic-projection-auxiliary-views.astro',
  'src/components/GraphicsQuiz.astro','src/data/teaching-evaluations.json',
  'src/pages/qca-calculator.astro','src/pages/qr-code-generator.astro',
  'public/downloads/Liam-Maquet-CV.pdf','public/assets/qrcode.min.js',
  '.github/workflows/deploy.yml','.github/workflows/refresh-research.yml'
];
const missing = required.filter(p => !fs.existsSync(p));
if (missing.length) throw new Error(`Missing required files: ${missing.join(', ')}`);

if (fs.existsSync('src/layouts/package.json')) {
  throw new Error('Unexpected src/layouts/package.json detected. Remove this duplicate dependency manifest before deployment.');
}

const publicFiles = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, {withFileTypes:true})) {
    const p = path.join(dir,e.name);
    e.isDirectory() ? walk(p) : publicFiles.push(p);
  }
}
walk('public');
const pdfs = publicFiles.filter(p => p.toLowerCase().endsWith('.pdf'));
if (pdfs.some(p => !p.endsWith('Liam-Maquet-CV.pdf'))) {
  throw new Error(`Unexpected public PDF(s): ${pdfs.join(', ')}`);
}

const research = JSON.parse(fs.readFileSync('src/data/research.json','utf8'));
if (!Array.isArray(research) || research.length < 1) throw new Error('Research cache is empty.');

const teaching = JSON.parse(fs.readFileSync('src/data/teaching-evaluations.json','utf8'));
if (!Array.isArray(teaching.set) || !Array.isArray(teaching.trustEm)) throw new Error('Teaching evaluation data is malformed.');

const diagramDir = 'public/assets/graphics/orthographic-auxiliary';
const expectedDiagrams = [
  '01-overview-image.png','02-orthographic-projection.png','03-first-angle-projection.png',
  '04-projection-foreshortening.png','05-principal-view-limitations.png','06-first-auxiliary-view.png',
  '07-true-length-line.png','08-true-length-to-point-view.png','09-edge-view-plane.png',
  '10-second-auxiliary-view.png','11-true-shape-oblique-surface.png'
];
const missingDiagrams = expectedDiagrams.filter(name => !fs.existsSync(path.join(diagramDir,name)));

console.log('Smoke test passed.');
console.log(`Research records: ${research.length}`);
console.log(`Teaching evaluations: ${teaching.set.length + teaching.trustEm.length}`);
console.log(`Public PDFs: ${pdfs.join(', ')}`);
if (missingDiagrams.length) {
  console.log(`Graphics diagrams awaiting upload: ${missingDiagrams.length}`);
} else {
  console.log('Graphics diagrams: all 11 present.');
}

const quotes = JSON.parse(fs.readFileSync('src/data/student-quotes.json','utf8'));
if (!Array.isArray(quotes) || !quotes.every(q => ['SET','EM'].includes(q.kind) && q.quote && q.module && q.academicYear && q.theme)) throw new Error('Invalid quote data');
for (const kind of ['SET','EM']) {
  if (quotes.filter(q=>q.kind===kind && q.featured).length !== 1) throw new Error(`Expected one featured ${kind} quote`);
}
for (const [items,key] of [[teaching.set,'effectivenessHigh'],[teaching.trustEm,'relevanceHigh']]) {
  const seen = new Set();
  for (const i of items) {
    const id = `${i.academicYear}/${i.semester ?? ''}/${i.module}`;
    if (seen.has(id)) throw new Error(`Duplicate evaluation: ${id}`);
    seen.add(id);
    if (i[key] !== undefined && (!Number.isInteger(i[key]) || i[key]<0 || i[key]>i.responses || i.scale!==6)) throw new Error(`Invalid high rating count: ${id}`);
    for (const value of [...Object.values(i.metrics ?? {}),...Object.values(i.indicators ?? {})]) if (value<1 || value>i.scale) throw new Error(`Invalid rating: ${id}`);
  }
}
console.log(`Selected student quotations: ${quotes.length}`);
