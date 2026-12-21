// node tools/validate.mjs [root]  -> exit 1 on any error
import fs from 'node:fs'; import path from 'node:path'; import { listStyles, validateStyle } from './lib.mjs';
const root = path.resolve(process.argv[2] || '.');
const cats = JSON.parse(fs.readFileSync(path.join(root, 'categories.json'), 'utf8')).categories;
const ids = cats.map(c => c.id), styles = listStyles(root); let bad = 0;
for (const c of cats) if (!styles.includes(c.defaultStyle)) { console.error(`categories.json: default ${c.defaultStyle} for ${c.id} has no style folder`); bad++; }
for (const s of styles) { const e = validateStyle(root, s, ids); if (e.length) { bad++; console.error(`FAIL ${s}\n  ` + e.join('\n  ')); } }
console.log(`${styles.length} styles, ${bad} failing`); process.exit(bad ? 1 : 0);
