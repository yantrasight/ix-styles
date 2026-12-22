// The style master: colour roles, type scale, grid, background, imagery and eight slide layouts.
// Every style gets defaults worked out from its palette and fonts; MASTER below tunes single styles.
// It ships inside style.json (master) and tokens.css (variables and .ix-layout-* classes), the files
// the app, the tools and the website already read live, so no app release is needed.

const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => hex(rgb(a).map((v, k) => v + (rgb(b)[k] - v) * t)); // t of b into a
const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

const CAPS = ['Anton', 'Bebas Neue', 'Archivo Black', 'Bodoni Moda', 'Cinzel', 'Share Tech Mono'];
const LAYOUTS = {
  title: { slots: ['kicker', 'title', 'sub', 'caption'], use: 'Opening slide: one big title, one line under it.' },
  section: { slots: ['num', 'title', 'sub'], use: 'Chapter break: a big number and the chapter name.' },
  content: { slots: ['kicker', 'title', 'body'], use: 'One idea: a title and up to five short lines.' },
  'two-column': { slots: ['kicker', 'title', 'col', 'col'], use: 'Compare two things side by side.' },
  image: { slots: ['media', 'kicker', 'title', 'body'], use: 'A picture with a short caption block beside it.' },
  quote: { slots: ['quote', 'cite'], use: 'One quote, large, with who said it.' },
  data: { slots: ['kicker', 'title', 'chart', 'caption'], use: 'One chart and the one line that explains it.' },
  closing: { slots: ['title', 'sub', 'caption'], use: 'The ask or thank-you, centred.' },
};

export const MASTER = {
  'blueprint-night': {
    type: { title: { case: 'none' }, kicker: { tracking: '.3em' } },
    background: { texture: 'drafting grid, paper wash, dark vignette', css: 'radial-gradient(ellipse at 50% 45%,transparent 55%,rgba(10,33,64,.55)),linear-gradient(rgba(242,246,252,.12) 1px,transparent 1px) 0 0/8cqw 8cqw,linear-gradient(90deg,rgba(242,246,252,.12) 1px,transparent 1px) 0 0/8cqw 8cqw,linear-gradient(rgba(242,246,252,.06) 1px,transparent 1px) 0 0/1.6cqw 1.6cqw,linear-gradient(90deg,rgba(242,246,252,.06) 1px,transparent 1px) 0 0/1.6cqw 1.6cqw', frame: '1px solid rgba(242,246,252,.55)' },
    imagery: { crop: 'none', treatment: 'line drawing', note: 'No photos: draw the subject in white line with dimension lines. A photo, if needed, goes in a thin white frame at 70% opacity.' },
  },
  'ember-block': {
    type: { title: { weight: 900, case: 'uppercase', tracking: '.04em' }, num: { color: 'accent' } },
    background: { texture: 'flat charcoal', css: 'none' },
    imagery: { crop: 'rect', treatment: 'duotone', overlap: 'an accent block overlaps one corner of every picture', note: 'Pictures go cool duotone; an orange block slides over a third of the picture, and text may sit on the block, never on the picture.' },
  },
  'scrap-atlas': {
    type: { kicker: { family: 'display', style: 'italic', case: 'none', tracking: '0', color: 'accent', size: '3.4cqw' }, title: { weight: 700 } },
    background: { texture: 'paper grain', css: 'radial-gradient(ellipse at 20% 10%,rgba(255,255,255,.35),transparent 55%),radial-gradient(ellipse at 85% 90%,rgba(120,90,60,.10),transparent 60%)' },
    imagery: { crop: 'torn', treatment: 'warm, slightly faded', note: 'Pictures and map scraps are torn paper with a white deckle, collaged on the outer edge only; text keeps the clean paper.' },
    components: { pill: 'dark rounded pill with a small number and a bold word' },
  },
  'renaissance-folio': {
    type: { title: { case: 'uppercase', tracking: '.06em', weight: 400 }, body: { size: '1.9cqw' }, kicker: { color: 'accent' } },
    background: { texture: 'dark grain with a thin gold frame', css: 'radial-gradient(ellipse at 40% 40%,rgba(239,230,212,.05),transparent 60%),radial-gradient(ellipse at 50% 50%,transparent 60%,rgba(0,0,0,.45))', frame: '1px solid rgba(196,154,74,.35)' },
    imagery: { crop: 'torn', treatment: 'sepia', accent: 'one rust circle behind the main picture', note: 'Pictures are torn parchment or sepia sketches; one rust circle sits behind the main one; a gold rule with a small ornament closes the slide.' },
  },
  'studio-arc': {
    type: { title: { weight: 700 }, kicker: { color: 'accent', weight: 700 } },
    background: { texture: 'white with a navy quarter circle in the top-right corner and a pale circle bottom-left, kept clear of text', css: 'radial-gradient(circle at 100% 0,var(--ix-accent) 0 11cqw,transparent 11.1cqw),radial-gradient(circle at 4% 96%,var(--ix-glow) 0 5cqw,transparent 5.1cqw)' },
    imagery: { crop: 'circle', treatment: 'natural', ring: 'a white ring inside a navy arc', note: 'Pictures are circles with a white ring, half on the navy arc; a round arrow button sits on the ring.' },
  },
};

const merge = (a, b) => { const o = { ...a }; for (const k in b || {}) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(a[k] || {}, b[k]) : b[k]; return o; };

export function master(id, { ground, ink, accent, glow }, disp, extra = {}) {
  const over = extra.master || MASTER[id] || {};
  let muted = mix(ink, ground, .3); for (let t = .3; contrast(muted, ground) < 4.5 && t > 0; t -= .05) muted = mix(ink, ground, t);
  const onAccent = ['#ffffff', '#111111', ground, ink].reduce((b, x) => contrast(x, accent) > contrast(b, accent) ? x : b, '#ffffff');
  let accentText = accent; for (let t = .1; contrast(accentText, ground) < 4.5 && t <= 1; t += .1) accentText = mix(accent, ink, t); // accent as text stays readable
  const colors = { ground, ink, muted, accent, accentText, onAccent, surface: mix(ground, ink, .07), rule: mix(ground, ink, .22), glow: glow || accent, series: [accent, glow || mix(accent, ground, .45), mix(ink, ground, .35), mix(accent, ink, .5)] };
  const caps = CAPS.includes(disp);
  const type = merge({
    display: { family: 'display', size: '7.4cqw', weight: caps ? 400 : 700, lineHeight: 1.02, tracking: caps ? '.02em' : '-.01em', case: caps ? 'uppercase' : 'none' },
    title: { family: 'display', size: '4.6cqw', weight: caps ? 400 : 700, lineHeight: 1.08, tracking: caps ? '.02em' : '0', case: caps ? 'uppercase' : 'none' },
    sub: { family: 'text', size: '2.1cqw', weight: 400, lineHeight: 1.35 },
    body: { family: 'text', size: '1.75cqw', weight: 400, lineHeight: 1.45, measure: '42ch' },
    caption: { family: 'text', size: '1.1cqw', weight: 400, lineHeight: 1.4, color: 'muted' },
    kicker: { family: 'text', size: '1.05cqw', weight: 600, tracking: '.22em', case: 'uppercase', color: 'accent' },
    num: { family: 'display', size: '12cqw', weight: caps ? 400 : 800, lineHeight: .9, color: 'accent' },
    quote: { family: 'display', size: '4cqw', weight: 400, lineHeight: 1.2, style: 'normal' },
  }, over.type);
  const grid = { margin: '6.2cqw', gutter: '2.6cqw', columns: 12, safe: 'keep text 5% inside every edge', align: 'left, top third for titles' };
  const background = merge({ texture: 'flat', css: 'none' }, over.background);
  const imagery = merge({ crop: 'rect', treatment: 'natural', note: 'Pictures fill their slot edge to edge; never put body text over a picture.' }, over.imagery);
  const layouts = Object.fromEntries(Object.entries(LAYOUTS).map(([k, v]) => [k, { class: `ix-layout-${k}`, ...v }]));
  const c = extra.content || {}, tempo = extra.tempo || '';
  const voice = /fast|snappy|bouncy|punch|rhythm|confident|stepped/.test(tempo) ? 'bright and quick, short lines, energy on the key word' : /slow|calm|measured|gentle|drift|floaty/.test(tempo) ? 'warm and unhurried, low pitch, pauses before the point' : 'clear and friendly, mid pace';
  const components = { card: 'panel on the surface colour for one grouped point', tag: 'small outlined label in the accent', stat: 'one big number with a caption under it', callout: 'a line with an accent bar on its left', rule: 'thin accent line to separate parts', pill: 'rounded label in ink on the ground colour', ...(over.components || {}) };
  const rules = { do: c.signature || [], dont: [...(c.pitfalls || []), ...String(extra.avoid || '').split(';').map(x => x.trim().replace(/\.$/, '')).filter(Boolean)] };
  // A style that bans centred text keeps its closing slide left-aligned too.
  const noCentre = rules.dont.some(x => /centr|center/i.test(x));
  layouts.closing = { ...layouts.closing, centred: !noCentre, use: noCentre ? 'The ask or thank-you, left-aligned like the rest.' : layouts.closing.use };
  const json = { version: 1, colors, type, grid, background, imagery, components, rules, sound: { music: c.sound || '', voice }, markup: 'On a slide: <section class="ix-style-ID"><div class="ix-layout-content"> with children .ix-kicker, .ix-title, .ix-sub, .ix-body, .ix-col, .ix-media, .ix-num, .ix-quote, .ix-cite, .ix-chart, .ix-caption. Sizes are cqw of the section, so they hold at any slide size.', layouts };
  return { json, css: css(id, json) };
}

function css(id, m) {
  const S = `.ix-style-${id}`, c = m.colors, ALL = Object.keys(m.layouts).map(k => `${S} .ix-layout-${k}`).join(','), col = n => ({ accent: 'var(--ix-accent-text)', muted: 'var(--ix-muted)', ink: 'var(--ix-ink)' })[n] || 'inherit';
  const fam = f => f === 'display' ? 'var(--ix-font-display)' : 'var(--ix-font-text)';
  const t = (sel, r) => `${S} ${sel}{font-family:${fam(r.family)};font-size:${r.size};font-weight:${r.weight || 400};line-height:${r.lineHeight || 1.3};letter-spacing:${r.tracking || '0'};text-transform:${r.case || 'none'};font-style:${r.style || 'normal'};color:${col(r.color)};margin:0}`;
  const crop = { circle: 'border-radius:50%;aspect-ratio:1;box-shadow:0 0 0 1cqw var(--ix-ground)', torn: 'clip-path:polygon(0 2%,8% 0,19% 3%,33% 0,47% 2%,61% 0,74% 3%,88% 0,100% 2%,98% 18%,100% 37%,97% 55%,100% 74%,98% 100%,82% 97%,66% 100%,50% 97%,34% 100%,18% 97%,3% 100%,0 82%,2% 63%,0 44%,3% 25%)', rect: 'border-radius:0', none: '' }[m.imagery.crop] || '';
  const treat = { duotone: 'filter:grayscale(1) contrast(1.1)', sepia: 'filter:sepia(.8) contrast(.95)', 'warm, slightly faded': 'filter:sepia(.35) saturate(.85)' }[m.imagery.treatment] || '';
  return `
/* master: colour roles, type scale, grid, background, imagery, layouts */
${S}{--ix-muted:${c.muted};--ix-accent-text:${c.accentText};--ix-on-accent:${c.onAccent};--ix-surface:${c.surface};--ix-rule:${c.rule};${c.series.map((v, k) => `--ix-series-${k + 1}:${v}`).join(';')};--ix-margin:${m.grid.margin};--ix-gutter:${m.grid.gutter};container-type:size;box-sizing:border-box}
${m.background.css !== 'none' ? `${S}.ix-bg,${ALL}{background:${m.background.css},var(--ix-ground)}\n` : ''}${m.background.frame ? `${ALL}{outline:${m.background.frame};outline-offset:-1.7cqw}\n` : ''}${ALL}{display:grid;gap:var(--ix-gutter);padding:var(--ix-margin);align-content:center;width:100%;height:100%;box-sizing:border-box}
${t('.ix-title', m.type.title)}
${S} .ix-layout-title .ix-title,${S} .ix-layout-closing .ix-title{font-size:${m.type.display.size};line-height:${m.type.display.lineHeight};letter-spacing:${m.type.display.tracking}}
${t('.ix-sub', m.type.sub)}
${t('.ix-body', m.type.body)}${S} .ix-body{max-width:${m.type.body.measure || '42ch'}}${S} .ix-body li{margin:.35em 0}
${t('.ix-caption', m.type.caption)}
${t('.ix-kicker', m.type.kicker)}
${t('.ix-num', m.type.num)}
${t('.ix-quote', m.type.quote)}${S} .ix-cite{font-family:var(--ix-font-text);font-size:${m.type.caption.size};letter-spacing:.18em;text-transform:uppercase;color:var(--ix-muted)}
${S} .ix-media{min-height:0;overflow:hidden;${crop}}${S} .ix-media>img,${S} .ix-media>svg,${S} .ix-media>video{width:100%;height:100%;object-fit:cover;display:block;${treat}}
${S} .ix-chart{min-height:0;border-top:1px solid var(--ix-rule)}
${S} .ix-card{background:var(--ix-surface);border-radius:.8cqw;padding:2cqw}${S} .ix-tag{display:inline-block;border:1px solid var(--ix-accent);color:var(--ix-accent-text);border-radius:.4cqw;padding:.2em .7em;font:600 1cqw var(--ix-font-text);letter-spacing:.12em;text-transform:uppercase}${S} .ix-stat{font:${m.type.num.weight} 6cqw/1 var(--ix-font-display);color:var(--ix-accent-text)}${S} .ix-callout{border-left:.4cqw solid var(--ix-accent);padding-left:1.6cqw}${S} .ix-rule{border:0;border-top:2px solid var(--ix-accent);width:6cqw;margin:0}
${S} .ix-pill{display:inline-block;padding:.5em 1.2em;border-radius:99em;background:var(--ix-ink);color:var(--ix-ground);font:600 1.2cqw var(--ix-font-text)}
${S} .ix-layout-title{align-content:end;padding-bottom:12cqh}
${S} .ix-layout-section{grid-template-columns:auto 1fr;align-items:end;column-gap:4cqw}${S} .ix-layout-section .ix-num{grid-row:span 2}
${S} .ix-layout-content{align-content:start;padding-top:9cqh}
${S} .ix-layout-two-column{grid-template-columns:1fr 1fr;align-content:start;padding-top:9cqh}${S} .ix-layout-two-column>:not(.ix-col){grid-column:1/-1}${S} .ix-col{border-top:2px solid var(--ix-accent);padding-top:1.4cqw;font:${m.type.body.weight} ${m.type.body.size}/${m.type.body.lineHeight} var(--ix-font-text)}
${S} .ix-layout-image{grid-template-columns:7fr 5fr;grid-template-rows:auto auto 1fr;align-content:stretch}${S} .ix-layout-image .ix-media{grid-row:1/-1;height:100%}${S} .ix-layout-image>:not(.ix-media){grid-column:2;align-self:end}${S} .ix-layout-image .ix-body{align-self:start}
${S} .ix-layout-quote{padding-inline:14cqw}${S} .ix-layout-quote .ix-quote{border-left:.5cqw solid var(--ix-accent);padding-left:3cqw}
${S} .ix-layout-data{grid-template-rows:auto auto 1fr auto;align-content:stretch}
${m.layouts.closing.centred ? `${S} .ix-layout-closing{text-align:center;justify-items:center}` : ''}
`;
}

// Eight sample slides, one per layout, with the style's own colours. No photos: the media slot is a drawn stand-in.
export function layoutsHtml(id, name, m) {
  const media = `<div class="ix-media"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${m.colors.surface}"/><circle cx="300" cy="80" r="40" fill="${m.colors.glow}"/><path d="M0 300 L120 150 L200 230 L270 170 L400 300Z" fill="${m.colors.accent}"/><path d="M0 300 L90 210 L170 300Z" fill="${m.colors.muted}"/></svg></div>`;
  const bars = `<div class="ix-chart"><svg viewBox="0 0 400 140" preserveAspectRatio="none" style="width:100%;height:100%">${[40, 62, 55, 90].map((h, k) => `<rect x="${30 + k * 95}" y="${140 - h * 1.4}" width="60" height="${h * 1.4}" fill="var(--ix-series-${k === 3 ? 1 : 3})"/>`).join('')}</svg></div>`;
  const S = l => `<section class="ix-style-${id}" style="width:1280px;height:720px" aria-label="${name}: ${l} layout"><div class="ix-layout-${l}">`;
  return [
    `${S('title')}<p class="ix-kicker">Layout · title</p><h1 class="ix-title">${name}</h1><p class="ix-sub">One line that says what this talk is for.</p><p class="ix-caption">Presenter name · date</p></div></section>`,
    `${S('section')}<p class="ix-num">02</p><h2 class="ix-title">The second chapter</h2><p class="ix-sub">What this part covers, in one line.</p></div></section>`,
    `${S('content')}<p class="ix-kicker">Layout · content</p><h2 class="ix-title">One idea per slide</h2><ul class="ix-body"><li>Short lines the speaker expands on.</li><li>Three to five of them at most.</li><li>Each one fits on a single line.</li></ul></div></section>`,
    `${S('two-column')}<p class="ix-kicker">Layout · two columns</p><h2 class="ix-title">Before and after</h2><div class="ix-col">How it worked before: slow, manual, hard to check.</div><div class="ix-col">How it works now: one step, checked as it happens.</div></div></section>`,
    `${S('image')}${media}<p class="ix-kicker">Layout · image</p><h2 class="ix-title">A picture with a point</h2><p class="ix-body">The caption says what to notice in the picture.</p></div></section>`,
    `${S('quote')}<p class="ix-quote">Make it simple, then make it beautiful.</p><p class="ix-cite">A sample quote</p></div></section>`,
    `${S('data')}<p class="ix-kicker">Layout · data</p><h2 class="ix-title">One chart, one message</h2>${bars}<p class="ix-caption">Sample numbers. The highlighted bar is the point.</p></div></section>`,
    `${S('closing')}<h2 class="ix-title">Thank you</h2><p class="ix-sub">The one thing to do next.</p><p class="ix-caption">name@example.com</p></div></section>`,
  ].join('\n') + '\n';
}
