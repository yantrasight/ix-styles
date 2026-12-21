// node tools/validate.mjs [root]  -> exit 1 on any error
import fs from 'node:fs'; import path from 'node:path'; import { listStyles, validateStyle } from './lib.mjs';
const root = path.resolve(process.argv[2] || '.');
const cats = JSON.parse(fs.readFileSync(path.join(root, 'categories.json'), 'utf8')).categories;
const ids = cats.map(c => c.id), styles = listStyles(root); let bad = 0;
const meta = Object.fromEntries(styles.map(x => [x, JSON.parse(fs.readFileSync(path.join(root, 'styles', x, 'style.json'), 'utf8'))]));
for (const c of cats) {
  const sl = c.shortlist || [];
  if (!sl.length) { console.error(`categories.json: ${c.id} has no shortlist`); bad++; }
  if (sl[0] !== c.defaultStyle) { console.error(`categories.json: ${c.id} defaultStyle must be the first shortlist entry`); bad++; }
  if (new Set(sl).size !== sl.length) { console.error(`categories.json: ${c.id} shortlist has duplicates`); bad++; }
  for (const id of sl) if (!meta[id]) { console.error(`categories.json: ${c.id} shortlist names unknown style ${id}`); bad++; }
}
const lum = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map(c => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }).reduce((a, c, i) => a + c * [.2126, .7152, .0722][i], 0); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
for (const [id, m] of Object.entries(meta)) { const p = m.palette || {}; if (p.ink && p.ground && ratio(p.ink, p.ground) < 4.5) { console.error(`${id}: ink on ground contrast ${ratio(p.ink, p.ground).toFixed(2)} is below 4.5`); bad++; } }
for (const [id, m] of Object.entries(meta)) {
  const sl = cats.find(c => c.id === m.category)?.shortlist || [];
  if (!sl.includes(id)) { console.error(`${id}: not in the shortlist of its primary category ${m.category}`); bad++; }
  for (const f of m.fits || []) { const c = cats.find(c => c.id === f); if (!c) { console.error(`${id}: fits names unknown category ${f}`); bad++; } else if (!c.shortlist.includes(id)) { console.error(`${id}: fits ${f} but is not in its shortlist`); bad++; } }
  for (const c of cats) if (c.shortlist.includes(id) && c.id !== m.category && !(m.fits || []).includes(c.id)) { console.error(`${id}: in shortlist of ${c.id} but fits does not list it`); bad++; }
}
for (const c of cats) if (!styles.includes(c.defaultStyle)) { console.error(`categories.json: default ${c.defaultStyle} for ${c.id} has no style folder`); bad++; }
for (const s of styles) { const e = validateStyle(root, s, ids, Object.fromEntries(cats.map(c => [c.id, c.frames]))); if (e.length) { bad++; console.error(`FAIL ${s}\n  ` + e.join('\n  ')); } }
console.log(`${styles.length} styles, ${bad} failing`); process.exit(bad ? 1 : 0);
