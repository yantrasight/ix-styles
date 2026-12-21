// node tools/verify-index.mjs <dir> <public.pem>  -> checks signature and every file hash (what the app does)
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { sha256 } from './lib.mjs';
const [dir, pubPath] = [path.resolve(process.argv[2] || '.'), process.argv[3] || 'keys/ix-styles-2.pub.pem'];
const raw = fs.readFileSync(path.join(dir, 'index.json')), sig = Buffer.from(fs.readFileSync(path.join(dir, 'index.json.sig'), 'utf8').trim(), 'base64');
if (!crypto.verify(null, raw, fs.readFileSync(pubPath, 'utf8'), sig)) { console.error('BAD SIGNATURE'); process.exit(1); }
let bad = 0; for (const s of JSON.parse(raw).styles) for (const f of s.files) if (sha256(fs.readFileSync(path.join(dir, f.path))) !== f.sha256) { console.error('HASH MISMATCH', f.path); bad++; }
for (const m of Object.values(JSON.parse(raw).fonts || {})) for (const f of m.faces) if (sha256(fs.readFileSync(path.join(dir, f.path))) !== f.sha256) { console.error('HASH MISMATCH', f.path); bad++; }
console.log(bad ? `${bad} mismatches` : 'signature and hashes OK'); process.exit(bad ? 1 : 0);
