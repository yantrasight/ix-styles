// node tools/build-seed.mjs [root] [--top N] -> seed.json: the offline bundle an app embeds at release.
// Holds the signed index text + signature and the files of every style in each category's top N shortlist (default 3, always including the default).
import fs from 'node:fs'; import path from 'node:path';
const args = process.argv.slice(2), ti = args.indexOf('--top'), top = ti >= 0 ? +args[ti + 1] : 3;
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--top') || '.');
const indexText = fs.readFileSync(path.join(root, 'index.json'), 'utf8'), index = JSON.parse(indexText);
const sigPath = path.join(root, 'index.json.sig');
const want = new Set(index.categories.flatMap(c => c.shortlist.slice(0, Math.max(1, top))));
const files = {}; for (const s of index.styles) if (want.has(s.id)) for (const f of s.files) files[f.path] = fs.readFileSync(path.join(root, f.path), 'utf8');
const seed = { format: 'ix-styles-seed/1', keyId: index.keyId, index: indexText, sig: fs.existsSync(sigPath) ? fs.readFileSync(sigPath, 'utf8').trim() : null, styles: [...want].sort(), files };
fs.writeFileSync(path.join(root, 'seed.json'), JSON.stringify(seed)); console.log(`seed.json: ${want.size} styles, ${Object.keys(files).length} files, ${(fs.statSync(path.join(root, 'seed.json')).size / 1024).toFixed(0)} KB${seed.sig ? '' : ' (UNSIGNED)'}`);
