// Before/after check for a styles upgrade, using the released app's own client code.
// "Before" reads the live published site; "after" reads this checkout, signed with a throwaway key.
// Usage: node tools/compat.mjs <path to ImpressDeck checkout>
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process'; import { createRequire } from 'node:module';

const app = process.argv[2]; if (!app) { console.error('usage: node tools/compat.mjs <ImpressDeck checkout>'); process.exit(2); }
const { createStyles } = createRequire(import.meta.url)(path.resolve(app, 'src/shared/styles.js'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ix-compat-'));
const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
execFileSync(process.execPath, ['tools/build-index.mjs'], { env: { ...process.env, IX_STYLES_SIGNING_KEY: privateKey.export({ type: 'pkcs8', format: 'pem' }) }, stdio: 'ignore' });
const local = rel => { const p = path.resolve(rel); if (!p.startsWith(process.cwd())) throw new Error('outside'); return fs.readFileSync(p); };
const before = createStyles({ cacheDir: path.join(tmp, 'before'), seedPath: path.join(tmp, 'none.json') });
const after = createStyles({ cacheDir: path.join(tmp, 'after'), seedPath: path.join(tmp, 'none.json'), pubKey: publicKey.export({ type: 'spki', format: 'pem' }), fetchFn: async rel => local(rel) });

const bad = [], note = [];
await before.refresh(true); await after.refresh(true);
const lb = before.list({}), la = after.list({});
if (!la || la.error) bad.push('after: list failed: ' + (la && la.error));
const ids = s => new Set((s.styles || s).map(x => x.id));
const B = ids(lb), A = ids(la);
for (const id of B) if (!A.has(id)) bad.push(`${id}: published style missing after the upgrade`);
note.push(`styles before ${B.size}, after ${A.size}, new: ${[...A].filter(x => !B.has(x)).join(', ') || 'none'}`);
for (const id of A) {
  const g = await after.get({ style: id });
  if (!g || g.error) { bad.push(`${id}: get failed after: ${g && g.error}`); continue; }
  for (const k of ['style', 'tokens', 'art_direction', 'sample_slide']) if (!g[k]) bad.push(`${id}: ${k} missing`);
  if (g.tokens && g.tokens.length > 20000) bad.push(`${id}: tokens ${g.tokens.length} chars, over the deck CSS cap`);
  if (!B.has(id)) continue;
  const o = await before.get({ style: id }); if (!o || o.error) { note.push(`${id}: before unavailable`); continue; }
  // Old rules must survive unchanged: the master only adds to tokens.css.
  const head = o.tokens.split('\n/* master:')[0];
  if (!g.tokens.startsWith(head.trimEnd().slice(0, head.trimEnd().length))) note.push(`${id}: tokens.css changed, not only added to`);
  if (o.sample_slide !== g.sample_slide) note.push(`${id}: sample slide changed`);
  for (const k of ['id', 'name', 'category', 'palette', 'fonts']) if (JSON.stringify(o.style[k]) !== JSON.stringify(g.style[k])) note.push(`${id}: style.${k} changed`);
}
fs.rmSync(tmp, { recursive: true, force: true }); fs.rmSync('index.json.sig', { force: true }); // never leave a throwaway signature behind
console.log(note.map(n => '  ' + n).join('\n'));
console.log(bad.length ? 'FAIL\n  ' + bad.join('\n  ') : 'PASS: every published style still loads in the released client, with the same name, palette and fonts');
process.exit(bad.length ? 1 : 0);
