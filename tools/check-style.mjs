// Check one style the way a viewer sees it: validator, contrast of the master colours, then every
// layout drawn in headless Chrome with an overlap and overflow check, and a screenshot sheet.
// Usage: node tools/check-style.mjs <id> [--chrome <path>]   Output: out/check/<id>/sheet.png + report.json
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { validateStyle } from './lib.mjs'; import { contrast } from './master.mjs';

const id = process.argv[2]; if (!id) { console.error('usage: node tools/check-style.mjs <id>'); process.exit(2); }
const ci = process.argv.indexOf('--chrome');
const CHROME = ci > 0 ? process.argv[ci + 1] : [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
const root = process.cwd(), dir = path.join(root, 'styles', id), out = path.join(root, 'out', 'check', id);
const cats = JSON.parse(fs.readFileSync('categories.json', 'utf8')).categories;
const report = { id, errors: [], warnings: [] };

report.errors.push(...validateStyle(root, id, cats.map(c => c.id)));
const meta = JSON.parse(fs.readFileSync(path.join(dir, 'style.json'), 'utf8')), m = meta.master;
if (!m) report.errors.push('style.json: no master');
else {
  const c = m.colors, need = [['ink', 'ground', 4.5], ['muted', 'ground', 4.5], ['onAccent', 'accent', 4.5], ['accentText', 'ground', 4.5], ['accent', 'ground', 3]];
  for (const [a, b, min] of need) { const r = contrast(c[a], c[b]); if (r < min) (min > 3 && !(a === 'onAccent' && r >= 3) ? report.errors : report.warnings).push(`contrast ${a} on ${b} is ${r.toFixed(2)}:1, needs ${min}:1` + (a === 'onAccent' ? ' (fine for large or bold text on buttons and blocks only)' : '')); }
  if (!fs.existsSync(path.join(dir, 'layouts.html'))) report.errors.push('layouts.html: missing');
}

if (!CHROME) report.warnings.push('no Chrome or Edge found: layouts not drawn (pass --chrome <path>)');
else if (m) {
  fs.mkdirSync(out, { recursive: true });
  const fonts = JSON.parse(fs.readFileSync('fonts/fonts.json', 'utf8')).families;
  const face = [...new Set([meta.fonts.display, meta.fonts.text])].flatMap(f => (fonts[f] || { faces: [] }).faces.map(x => `@font-face{font-family:'${f}';font-weight:${x.weight};font-style:${x.style || 'normal'};src:url('${path.join(root, 'fonts', x.file).replace(/\\/g, '/')}') format('woff2');unicode-range:${x.range}}`)).join('');
  // The measuring script lives only in this local harness page, never in the style.
  const probe = `<script>setTimeout(()=>{const r=[];document.querySelectorAll('section').forEach(s=>{const b=s.getBoundingClientRect(),k=s.getAttribute('aria-label');const t=[...s.querySelectorAll('.ix-kicker,.ix-title,.ix-sub,.ix-body,.ix-caption,.ix-num,.ix-quote,.ix-cite,.ix-col')];for(const e of t){const q=e.getBoundingClientRect();if(q.right>b.right+1||q.bottom>b.bottom+1||q.left<b.left-1||q.top<b.top-1)r.push(k+': '+e.className+' runs off the slide');if(e.scrollWidth>e.clientWidth+2)r.push(k+': '+e.className+' text is wider than its box');}for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){const p=t[i].getBoundingClientRect(),q=t[j].getBoundingClientRect();const w=Math.min(p.right,q.right)-Math.max(p.left,q.left),h=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(w>4&&h>4)r.push(k+': '+t[i].className+' overlaps '+t[j].className);}});document.getElementById('rep').textContent=JSON.stringify(r);},1500)</script>`;
  const css = fs.readFileSync(path.join(dir, 'tokens.css'), 'utf8');
  const page = `<!doctype html><meta charset=utf-8><style>${face}${css}body{margin:0;background:#111;display:flex;flex-wrap:wrap;gap:8px;width:2600px}section{flex:none}section *{animation-delay:-30s!important}#rep{display:none}</style>${fs.readFileSync(path.join(dir, 'sample.slide.html'), 'utf8')}${fs.readFileSync(path.join(dir, 'layouts.html'), 'utf8')}<pre id="rep"></pre>${probe}`;
  const file = path.join(out, 'sheet.html'); fs.writeFileSync(file, page);
  const url = 'file:///' + file.replace(/\\/g, '/'), prof = path.join(out, 'profile');
  const run = extra => execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${prof}`, '--virtual-time-budget=6000', ...extra, url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 90000 });
  const dom = run(['--dump-dom']), found = (dom.match(/<pre id="rep">([^<]*)<\/pre>/) || [])[1];
  if (found == null) report.warnings.push('layout check did not finish'); else report.errors.push(...JSON.parse(found.replace(/&quot;/g, '"').replace(/&amp;/g, '&') || '[]'));
  run(['--force-device-scale-factor=0.25', '--window-size=2600,2300', `--screenshot=${path.join(out, 'sheet.png')}`]);
  fs.rmSync(prof, { recursive: true, force: true });
  report.sheet = path.join('out', 'check', id, 'sheet.png');
}
fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
console.log(report.errors.length ? `FAIL ${id}\n  ` + report.errors.join('\n  ') : `PASS ${id}`); if (report.warnings.length) console.log('  warn: ' + report.warnings.join('\n  warn: '));
if (report.sheet) console.log('  sheet: ' + report.sheet);
process.exit(report.errors.length ? 1 : 0);
