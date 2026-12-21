// node tools/build-index.mjs  -> index.json (+ index.json.sig when IX_STYLES_SIGNING_KEY holds an ed25519 PEM)
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { listStyles, sha256 } from './lib.mjs';
const root = path.resolve(process.argv[2] || '.');
const cats = JSON.parse(fs.readFileSync(path.join(root, 'categories.json'), 'utf8'));
const styles = listStyles(root).map(id => {
  const dir = path.join(root, 'styles', id), meta = JSON.parse(fs.readFileSync(path.join(dir, 'style.json'), 'utf8'));
  const files = fs.readdirSync(dir).sort().map(f => { const b = fs.readFileSync(path.join(dir, f)); return { path: `styles/${id}/${f}`, sha256: sha256(b), bytes: b.length }; });
  return { id, name: meta.name, aka: meta.aka || [], uses: meta.uses || [], category: meta.category, fits: meta.fits || [], frame: meta.frame, variants: meta.variants || {}, version: meta.version, tags: meta.tags, summary: meta.summary, palette: meta.palette, author: meta.author, status: meta.status || 'community',
    hash: sha256(files.map(f => `${f.path}:${f.sha256}`).join('\n')), files };
});
const index = { format: 'ix-styles-index/1', generated: new Date().toISOString(), keyId: 'ix-styles-2', categories: cats.categories, revoked: JSON.parse(fs.existsSync(path.join(root, 'revoked.json')) ? fs.readFileSync(path.join(root, 'revoked.json'), 'utf8') : '[]'), styles };
const out = JSON.stringify(index, null, 2) + '\n'; fs.writeFileSync(path.join(root, 'index.json'), out);
const pem = process.env.IX_STYLES_SIGNING_KEY;
if (pem) { fs.writeFileSync(path.join(root, 'index.json.sig'), crypto.sign(null, Buffer.from(out), pem).toString('base64') + '\n'); console.log('signed'); }
else console.warn('IX_STYLES_SIGNING_KEY not set: index.json is UNSIGNED (fine for local checks, never publish)');
console.log(`index: ${styles.length} styles`);
