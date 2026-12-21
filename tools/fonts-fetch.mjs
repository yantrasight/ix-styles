// Fetch the open-licence fonts the styles name, as woff2, into fonts/. Run by a maintainer; the result is committed and
// signed like everything else. Source: Google Fonts (files) and github.com/google/fonts (licence and credits).
//   node tools/fonts-fetch.mjs            fetch every family named in styles/*/style.json that is not in fonts/ yet
// Subsets: latin always; devanagari and arabic when the family has them (Indian and Arabic styles). Weights 400 and 700
// where they exist (a variable font gives one file for both). CJK families are cut to latin: their full files are megabytes.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const OUT = path.join(ROOT, 'fonts');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const SUBSETS = new Set(['latin', 'devanagari', 'arabic']);
const MAX = 400 * 1024; // per file; anything bigger is refused

const families = new Set();
for (const d of fs.readdirSync(path.join(ROOT, 'styles'))) {
  try { const s = JSON.parse(fs.readFileSync(path.join(ROOT, 'styles', d, 'style.json'), 'utf8')); for (const v of Object.values(s.fonts || {})) if (typeof v === 'string' && v) families.add(v); } catch {}
}
const slug = (f) => f.toLowerCase().replace(/[^a-z0-9]/g, '');
const manifestPath = path.join(OUT, 'fonts.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { format: 'ix-styles-fonts/1', families: {} };

async function get(url, bin) {
  const r = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow' });
  if (!r.ok) throw new Error(r.status + ' ' + url);
  return bin ? Buffer.from(await r.arrayBuffer()) : r.text();
}
async function css(family) {
  const q = encodeURIComponent(family).replace(/%20/g, '+');
  for (const axis of [':wght@400;700', ':wght@400', '']) {
    try { return await get(`https://fonts.googleapis.com/css2?family=${q}${axis}&display=swap`); } catch {}
  }
  throw new Error('not on Google Fonts: ' + family);
}
async function licence(s) {
  for (const [dir, file, id] of [['ofl', 'OFL.txt', 'OFL-1.1'], ['apache', 'LICENSE.txt', 'Apache-2.0'], ['ufl', 'UFL.txt', 'UFL-1.0']]) {
    try {
      const text = await get(`https://raw.githubusercontent.com/google/fonts/main/${dir}/${s}/${file}`);
      let meta = ''; try { meta = await get(`https://raw.githubusercontent.com/google/fonts/main/${dir}/${s}/METADATA.pb`); } catch {}
      const designer = (meta.match(/^designer:\s*"([^"]+)"/m) || [])[1] || '';
      const copyright = (meta.match(/copyright:\s*"([^"]+)"/) || [])[1] || (text.split('\n')[0] || '').trim();
      return { id, text, designer, copyright };
    } catch {}
  }
  throw new Error('no licence found for ' + s);
}

for (const family of [...families].sort()) {
  const s = slug(family);
  if (manifest.families[family]) continue;
  try {
    const sheet = await css(family);
    const lic = await licence(s);
    const dir = path.join(OUT, s); fs.mkdirSync(dir, { recursive: true });
    const faces = [], seen = new Map();
    for (const m of sheet.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*{([^}]*)}/g)) {
      const subset = m[1], body = m[2];
      if (!SUBSETS.has(subset)) continue;
      const weight = (body.match(/font-weight:\s*(\d+)/) || [])[1] || '400', style = (body.match(/font-style:\s*(\w+)/) || [])[1] || 'normal';
      const url = (body.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2)\)/) || [])[1];
      const range = (body.match(/unicode-range:\s*([^;]+);/) || [])[1] || '';
      if (!url || style !== 'normal') continue;
      let file = seen.get(url);
      if (!file) {
        const buf = await get(url, true);
        if (buf.length > MAX || buf.subarray(0, 4).toString('latin1') !== 'wOF2') throw new Error('bad or too large file for ' + family);
        file = `${s}/${subset}-${weight}.woff2`; fs.writeFileSync(path.join(OUT, file), buf); seen.set(url, file);
      }
      faces.push({ subset, weight: Number(weight), range: range.trim(), file });
    }
    if (!faces.some((f) => f.subset === 'latin')) throw new Error('no latin face for ' + family);
    fs.writeFileSync(path.join(dir, lic.id === 'OFL-1.1' ? 'OFL.txt' : 'LICENSE.txt'), lic.text);
    manifest.families[family] = { slug: s, license: lic.id, designer: lic.designer, copyright: lic.copyright, source: 'https://fonts.google.com/specimen/' + family.replace(/ /g, '+'), faces };
    console.log('ok', family, faces.length, 'faces');
  } catch (e) { console.log('SKIP', family, e.message); }
}
fs.mkdirSync(OUT, { recursive: true });
const sorted = Object.fromEntries(Object.entries(manifest.families).sort(([a], [b]) => a.localeCompare(b)));
manifest.families = sorted;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
const rows = Object.entries(sorted).map(([f, m]) => `| ${f} | ${m.designer || 'see licence'} | ${m.license} | ${m.copyright.replace(/\|/g, '/')} |`);
fs.writeFileSync(path.join(OUT, 'CREDITS.md'), `# Font credits\n\nThese fonts ship with the styles so decks look right offline. Each is free to use, embed and redistribute under its own licence, which sits next to its files (\`OFL.txt\` or \`LICENSE.txt\`). Files come from Google Fonts, cut to the Latin, Devanagari and Arabic scripts, regular and bold. The fonts are not covered by this repo's CC BY 4.0 licence.\n\n| Family | Designer | Licence | Copyright |\n|---|---|---|---|\n${rows.join('\n')}\n`);
console.log(Object.keys(sorted).length, 'families in fonts/');
