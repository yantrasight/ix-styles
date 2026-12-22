// Shared checks. Allowlist validator: anything not listed is rejected.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
export const CAPS = { file: 200 * 1024, style: 1024 * 1024, note: 5000, noteWords: 700 };
export const FILE_OK = new Set(['style.json', 'tokens.css', 'art-direction.md', 'sample.slide.html', 'preview.svg', 'preview.webp', 'preview.png', 'layouts.html']);
export const VARIANT_RE = /^preview\.[a-z0-9]+(-[a-z0-9]+)*\.svg$/; // one preview per extra category the style fits, in that category's frame
const FRAME_KINDS = new Set(['card', 'greeting-card', 'spread', 'page', 'business-card', 'signage', 'slide', 'vertical-video']);
export function validateFrame(f, where) {
  const errs = [];
  if (!f || typeof f !== 'object') return [`${where}: missing frame`];
  if (!FRAME_KINDS.has(f.kind)) errs.push(`${where}: unknown frame kind ${f.kind}`);
  if (!(Number.isInteger(f.width) && Number.isInteger(f.height) && f.width > 0 && f.height > 0 && f.width <= 8000 && f.height <= 8000)) errs.push(`${where}: width and height must be whole pixels up to 8000`);
  if (f.orientation !== (f.width > f.height ? 'landscape' : f.width < f.height ? 'portrait' : 'square')) errs.push(`${where}: orientation does not match width and height`);
  return errs;
}
const AT_OK = new Set(['keyframes', 'media', 'supports']);
const PROP_OK = /^(--[\w-]+|color|background(-[a-z]+)?|border(-[a-z]+)*|outline(-[a-z]+)*|box-shadow|text-shadow|opacity|filter|backdrop-filter|mix-blend-mode|transform(-[a-z]+)?|translate|rotate|scale|transition(-[a-z]+)?|animation(-[a-z]+)?|font(-[a-z]+)*|letter-spacing|line-height|text-(align|transform|decoration|indent|wrap)|word-spacing|white-space|margin(-[a-z]+)*|padding(-[a-z]+)*|display|box-sizing|container(-[a-z]+)?|list-style(-[a-z]+)?|flex(-[a-z]+)*|grid(-[a-z]+)*|gap|row-gap|column-gap|align-[a-z]+|justify-[a-z]+|place-[a-z]+|width|height|min-(width|height)|max-(width|height)|aspect-ratio|border-radius|clip-path|stroke(-[a-z]+)*|fill(-[a-z]+)?|stop-color|object-fit|overflow|z-index|stroke-dash(array|offset)|will-change)$/;
const BAD_VALUE = [/url\s*\((?!\s*['"]?#)/i, /@import/i, /expression\s*\(/i, /behavior\s*:/i, /-moz-binding/i, /image-set\s*\(/i, /\bsrc\s*\(/i, /element\s*\(/i, /cross-fade\s*\(/i, /attr\s*\(/i, /javascript:/i, /<\s*\/?\s*(script|style|iframe|object|embed|link|meta)/i, /\\[0-9a-f]{1,6}\s?/i /* css escapes hide tokens */];
const INJECT = /(ignore (all |any )?(previous|prior|above)|disregard|system prompt|you are now|new instructions|call (the )?(tool|function)|ix_[a-z_]+|run (this )?(command|script)|curl |https?:\/\/|<[a-z!\/])/i;
export function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, ''); }
// minimal block parser: returns [{prelude, body|null(decl list)}]
function blocks(css) {
  const out = []; let i = 0, depth = 0, start = 0, pre = '';
  for (; i < css.length; i++) {
    const c = css[i];
    if (c === '{') { if (depth === 0) { pre = css.slice(start, i).trim(); start = i + 1; } depth++; }
    else if (c === '}') { depth--; if (depth < 0) throw new Error('unbalanced }'); if (depth === 0) { out.push({ pre, body: css.slice(start, i) }); start = i + 1; } }
  }
  if (depth !== 0) throw new Error('unbalanced {');
  if (css.slice(start).trim()) throw new Error('stray text outside a rule');
  return out;
}
function checkDecls(body, where, errs) {
  for (const d of body.split(';').map(x => x.trim()).filter(Boolean)) {
    const k = d.indexOf(':'); if (k < 1) { errs.push(`${where}: bad declaration "${d.slice(0, 40)}"`); continue; }
    const prop = d.slice(0, k).trim().toLowerCase(), val = d.slice(k + 1);
    if (!PROP_OK.test(prop)) errs.push(`${where}: property not allowed: ${prop}`);
    for (const re of BAD_VALUE) if (re.test(val) || re.test(prop)) errs.push(`${where}: forbidden value in ${prop}: ${val.trim().slice(0, 40)}`);
    if (prop === 'position' ) errs.push(`${where}: position not allowed`);
    if (prop === 'z-index' && Math.abs(parseInt(val, 10)) > 10) errs.push(`${where}: z-index above 10`);
  }
}
export function validateCss(css, id) {
  const errs = []; css = stripComments(css); const scope = `.ix-style-${id}`;
  let list; try { list = blocks(css); } catch (e) { return [e.message]; }
  const walk = (list, inKeyframes) => {
    for (const { pre, body } of list) {
      if (pre.startsWith('@')) {
        const name = pre.slice(1).split(/[\s(]/)[0].toLowerCase();
        if (!AT_OK.has(name)) { errs.push(`at-rule not allowed: @${name}`); continue; }
        if (name === 'keyframes') { if (!new RegExp(`^@keyframes\\s+ix-${id}-[a-z0-9-]+$`).test(pre)) errs.push(`keyframes must be named ix-${id}-*`); walk(blocks(body), true); }
        else walk(blocks(body), false);
        continue;
      }
      if (inKeyframes) { if (!/^(from|to|\d+(\.\d+)?%)(\s*,\s*(from|to|\d+(\.\d+)?%))*$/.test(pre)) errs.push(`bad keyframe selector: ${pre}`); }
      else for (const sel of pre.split(',').map(s => s.trim())) {
        if (!(sel === scope || sel.startsWith(scope + ' ') || sel.startsWith(scope + '.') || sel.startsWith(scope + ':') || sel.startsWith(scope + '>'))) errs.push(`selector outside scope ${scope}: ${sel.slice(0, 50)}`);
        if (/\[[^\]]*(=|\^=|\$=|\*=|~=|\|=)/.test(sel)) errs.push(`attribute value selector not allowed: ${sel.slice(0, 50)}`);
        if (/:(visited|has)\b/.test(sel)) errs.push(`pseudo-class not allowed: ${sel.slice(0, 50)}`);
      }
      checkDecls(body, pre.slice(0, 40), errs);
    }
  };
  walk(list, false); return errs;
}
export function validateNote(md) {
  const errs = [];
  if (md.length > CAPS.note) errs.push(`art-direction.md over ${CAPS.note} chars`);
  if (md.split(/\s+/).length > CAPS.noteWords) errs.push(`art-direction.md over ${CAPS.noteWords} words`);
  if (/```/.test(md)) errs.push('art-direction.md: no code blocks');
  if (/\]\(/.test(md)) errs.push('art-direction.md: no links');
  const m = md.match(INJECT); if (m) errs.push(`art-direction.md: flagged phrase "${m[0]}"`);
  return errs;
}
const HEADINGS = ['Essence', 'Not this', 'Colour', 'Type', 'Motion', 'Sound', 'Signature moves', 'Pitfalls', 'Variation'];
const REQUIRED = ['Essence', 'Colour', 'Type', 'Motion', 'Pitfalls'];
export function validateSections(md) {
  const errs = [], found = [...md.matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
  for (const h of found) if (!HEADINGS.includes(h)) errs.push(`art-direction.md: heading not allowed: ## ${h}`);
  for (const h of REQUIRED) if (!found.includes(h)) errs.push(`art-direction.md: missing section ## ${h}`);
  if (!/^# .+/m.test(md)) errs.push('art-direction.md: missing title line');
  return errs;
}
export function validateSample(html) {
  const errs = [];
  if (/<\s*(script|iframe|object|embed|link|meta|base|form)\b/i.test(html)) errs.push('sample: tag not allowed');
  if (/\son[a-z]+\s*=/i.test(html)) errs.push('sample: event handler attribute');
  if (/(https?:)?\/\/[^\s"')]+/i.test(html.replace(/xmlns="[^"]*"/g, ''))) errs.push('sample: external reference');
  if (/javascript:/i.test(html)) errs.push('sample: javascript: url');
  return errs;
}
export function validateSvg(svg) {
  const errs = []; if (/<\s*(script|foreignObject|iframe|image|use)\b/i.test(svg) || /\son[a-z]+\s*=/i.test(svg) || /(https?:)?\/\/(?!www\.w3\.org)/i.test(svg.replace(/xmlns(:\w+)?="[^"]*"/g, ''))) errs.push('preview.svg: script, image, use or external reference'); if (/&(?!(?:[a-zA-Z]+|#\d+|#x[0-9a-fA-F]+);)/.test(svg)) errs.push('preview.svg: bare & (not well-formed XML; write &amp;)');
  return errs;
}
export function sha256(buf) { return crypto.createHash('sha256').update(buf).digest('hex'); }
export function listStyles(root) { const d = path.join(root, 'styles'); return fs.existsSync(d) ? fs.readdirSync(d).filter(n => !n.startsWith('_') && fs.statSync(path.join(d, n)).isDirectory()).sort() : []; }
export function validateStyle(root, id, categoryIds, categoryFrames) {
  const errs = [], dir = path.join(root, 'styles', id);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) errs.push('id must be lowercase letters, digits, hyphens');
  let total = 0;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f), st = fs.lstatSync(p);
    if (st.isSymbolicLink() || !st.isFile()) errs.push(`${f}: not a plain file`);
    else if (!FILE_OK.has(f) && !VARIANT_RE.test(f)) errs.push(`${f}: file type not allowed`);
    else { total += st.size; if (st.size > CAPS.file) errs.push(`${f}: over ${CAPS.file} bytes`); }
  }
  if (total > CAPS.style) errs.push('style over 1 MB');
  for (const f of ['style.json', 'tokens.css', 'art-direction.md', 'sample.slide.html']) if (!fs.existsSync(path.join(dir, f))) errs.push(`${f}: missing`);
  if (errs.length) return errs;
  const rd = f => fs.readFileSync(path.join(dir, f), 'utf8');
  let meta; try { meta = JSON.parse(rd('style.json')); } catch (e) { return [...errs, 'style.json: ' + e.message]; }
  for (const k of ['id', 'name', 'category', 'version', 'license', 'author', 'tags', 'palette', 'fonts', 'motion', 'summary']) if (meta[k] == null) errs.push(`style.json: missing ${k}`);
  if (meta.id !== id) errs.push('style.json: id must equal folder name');
  if (meta.license !== 'CC-BY-4.0') errs.push('style.json: license must be CC-BY-4.0');
  if (categoryIds && !categoryIds.includes(meta.category)) errs.push(`style.json: unknown category ${meta.category}`);
  if (!/^\d+\.\d+\.\d+$/.test(meta.version || '')) errs.push('style.json: version must be x.y.z');
  if (meta.aka != null && !(Array.isArray(meta.aka) && meta.aka.length <= 8 && meta.aka.every(a => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(a)))) errs.push('style.json: aka must be up to 8 lowercase names');
  if (!Array.isArray(meta.tags) || meta.tags.length > 12) errs.push('style.json: tags must be a list of at most 12');
  errs.push(...validateFrame(meta.frame, 'style.json frame'));
  if (meta.frame && categoryFrames && !(categoryFrames[meta.category] || []).includes(meta.frame.kind)) errs.push(`style.json: frame kind ${meta.frame.kind} does not suit ${meta.category}`);
  for (const [k, f] of Object.entries(meta.variants || {})) {
    if (!(meta.fits || []).includes(k)) errs.push(`style.json: variant ${k} is not in fits`);
    errs.push(...validateFrame(f, `style.json variant ${k}`));
    if (!fs.existsSync(path.join(dir, `preview.${k}.svg`))) errs.push(`preview.${k}.svg: missing for variant ${k}`);
  }
  for (const f of fs.readdirSync(dir).filter(n => VARIANT_RE.test(n))) { const k = f.slice(8, -4); if (!(meta.variants || {})[k]) errs.push(`${f}: no matching variant in style.json`); else errs.push(...validateSvg(rd(f)).map(e => `${f}: ` + e)); }
  errs.push(...validateCss(rd('tokens.css'), id).map(e => 'tokens.css: ' + e));
  errs.push(...validateNote(rd('art-direction.md')), ...validateSections(rd('art-direction.md')), ...validateSample(rd('sample.slide.html')));
  if (fs.existsSync(path.join(dir, 'layouts.html'))) errs.push(...validateSample(rd('layouts.html')).map(e => 'layouts.html: ' + e));
  if (fs.existsSync(path.join(dir, 'preview.svg'))) errs.push(...validateSvg(rd('preview.svg')));
  return errs;
}
