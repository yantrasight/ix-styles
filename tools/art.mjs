// One bespoke composition per style, drawn as a 1280x720 SVG. The same drawing is the gallery preview (static) and the
// sample slide (animated by the style's own scoped classes in tokens.css). All original work; placeholder names only.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const FAM = {
  Anton: "Anton,Impact,'Arial Narrow Bold',sans-serif", 'Bebas Neue': "'Bebas Neue',Impact,'Arial Narrow',sans-serif", 'Archivo Black': "'Archivo Black','Arial Black',Impact,sans-serif",
  'Playfair Display': "'Playfair Display',Didot,'Bodoni MT',Georgia,serif", Lora: "Lora,Georgia,serif", Fraunces: "Fraunces,Georgia,'Times New Roman',serif",
  'Cormorant Garamond': "'Cormorant Garamond',Garamond,'EB Garamond',Georgia,serif", 'DM Serif Display': "'DM Serif Display',Georgia,serif", 'Yatra One': "'Yatra One',Georgia,serif",
  Caveat: "Caveat,'Segoe Print','Bradley Hand',cursive", 'Architects Daughter': "'Architects Daughter','Segoe Print','Bradley Hand',cursive", 'Patrick Hand': "'Patrick Hand','Segoe Print','Comic Sans MS',cursive",
  'JetBrains Mono': "'JetBrains Mono',Consolas,'SF Mono',monospace", 'Space Mono': "'Space Mono',Consolas,monospace", 'IBM Plex Mono': "'IBM Plex Mono',Consolas,monospace", 'Courier Prime': "'Courier Prime','Courier New',monospace",
  'Rozha One': "'Rozha One',Georgia,serif", Gotu: "Gotu,Georgia,serif", Amiri: "Amiri,Georgia,serif", Marcellus: "Marcellus,Georgia,serif", Bitter: "Bitter,Georgia,serif", 'Abril Fatface': "'Abril Fatface',Didot,Georgia,serif",
  'Shippori Mincho': "'Shippori Mincho','Yu Mincho',Georgia,serif", 'Noto Serif JP': "'Noto Serif JP','Yu Mincho',Georgia,serif", 'EB Garamond': "'EB Garamond',Garamond,Georgia,serif", 'Source Serif 4': "'Source Serif 4',Georgia,serif",
  'Poiret One': "'Poiret One','Century Gothic',sans-serif", Limelight: "Limelight,'Copperplate',Georgia,serif", Shrikhand: "Shrikhand,'Cooper Black',Georgia,serif", Righteous: "Righteous,'Arial Rounded MT Bold',sans-serif",
  Kalam: "Kalam,'Segoe Print','Comic Sans MS',cursive", 'Gochi Hand': "'Gochi Hand','Segoe Print','Comic Sans MS',cursive", 'Share Tech Mono': "'Share Tech Mono',Consolas,'Lucida Console',monospace",
  'Bodoni Moda': "'Bodoni Moda',Didot,'Bodoni MT',Georgia,serif", 'IBM Plex Serif': "'IBM Plex Serif',Georgia,serif", Cinzel: "Cinzel,Trajan,'Times New Roman',serif",
  'Baloo 2': "'Baloo 2','Arial Rounded MT Bold',sans-serif",
};
export const fam = n => FAM[n] || `'${n}','Segoe UI',system-ui,Helvetica,Arial,sans-serif`;
const T = (x, y, s, txt, o = {}) => `<text x="${x}" y="${y}" font-size="${s}"${o.f ? ` font-family="${o.f}"` : ''}${o.w ? ` font-weight="${o.w}"` : ''}${o.fill ? ` fill="${o.fill}"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.a ? ` text-anchor="${o.a}"` : ''}${o.st ? ` font-style="${o.st}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}${o.c ? ` class="${o.c}"` : ''}${o.d ? ` style="animation-delay:${o.d}ms"` : ''}>${esc(txt)}</text>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
let MODE = 'landscape'; export let phoneUsed = false;
export const setMode = m => { MODE = m; phoneUsed = false; };
// In portrait mode a phone style is drawn as the 9:16 frame itself (405x720), without the stage and notes.
const phone = (g, inner, notes, stage = '#0b0b0c') => (phoneUsed = true, MODE === 'portrait') ? `${R(0, 0, 405, 720, g)}${inner}` : `${R(0, 0, 1280, 720, stage)}<g transform="translate(437 0)"><clipPath id="ph"><rect width="405" height="720" rx="0"/></clipPath><g clip-path="url(#ph)">${R(0, 0, 405, 720, g)}${inner}</g></g>${notes}`;
const note = (x, y, t) => T(x, y, 15, t, { fill: '#8a8f98', f: fam('Inter'), ls: 1.5 });

export const ART = {
'blueprint-night': ({ g, i, a, w }, F) => `<defs><pattern id="gr" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${w}" stroke-opacity=".10"/></pattern></defs>${R(0, 0, 1280, 720, g)}${R(0, 0, 1280, 720, 'url(#gr)')}
${T(80, 96, 16, 'ARCHITECTURE  ·  01', { fill: a, f: F.t, ls: 4 })}${T(80, 160, 54, 'How a payment travels', { fill: i, f: F.d, w: 600, c: 'ix-enter' })}${T(80, 200, 22, 'Four hops, one signed record, under 300 ms end to end.', { fill: i, f: F.t, op: .75 })}
${[['App', 140], ['Gateway', 420], ['Ledger', 700], ['Bank', 980]].map(([n, x], k) => `<g class="ix-enter" style="animation-delay:${200 + k * 160}ms"><rect x="${x}" y="380" width="170" height="96" rx="10" fill="none" stroke="${i}" stroke-width="2"/>${T(x + 85, 436, 24, n, { fill: i, f: F.d, a: 'middle', w: 600 })}${T(x + 85, 500, 14, ['client', 'auth · 40 ms', 'write · 90 ms', 'settle · 120 ms'][k], { fill: w, f: "Consolas,monospace", a: 'middle' })}</g>`).join('')}
${[310, 590, 870].map((x, k) => `<path class="ix-draw" style="animation-delay:${700 + k * 250}ms" d="M${x} 428 H${x + 110}" stroke="${w}" stroke-width="3" fill="none"/><path d="M${x + 100} 420 l12 8 -12 8" stroke="${w}" stroke-width="3" fill="none"/>`).join('')}
<circle class="ix-travel" cx="320" cy="428" r="9" fill="${a}"/><path d="M80 600 H1200" stroke="${i}" stroke-opacity=".2"/>${T(80, 640, 16, 'Every hop is retried once; the ledger write is the source of truth.', { fill: i, f: F.t, op: .7 })}`,

'editorial-quiet': ({ g, i, a }, F) => `${R(0, 0, 1280, 720, g)}${T(96, 104, 15, 'THE QUARTER IN REVIEW', { fill: a, f: F.t, ls: 4, w: 600 })}
${T(96, 190, 70, 'What changed when we', { fill: i, f: F.d, c: 'ix-enter' })}${T(96, 268, 70, 'stopped guessing', { fill: i, f: F.d, st: 'italic', c: 'ix-enter', d: 120 })}
<path class="ix-draw" d="M96 316 H1184" stroke="${i}" stroke-width="1.5"/>${T(96, 432, 118, 'W', { fill: a, f: F.d })}
${['e asked every new customer one', 'question in week one, and wrote the', 'answers on a wall. Within a month the', 'same five problems covered most of the', 'calls our team had been taking.'].map((l, k) => T(k < 3 ? 214 : 96, 372 + k * 34, 21, l, { fill: i, f: F.t })).join('')}
${['Fixing those five took six weeks.', 'Support tickets fell by a third, and', 'renewals rose for the first time in', 'two years. Nothing else changed.'].map((l, k) => T(560, 372 + k * 34, 21, l, { fill: i, f: F.t })).join('')}
<path d="M906 352 V500" stroke="${a}" stroke-width="3"/>${T(930, 384, 30, '“The wall did more', { fill: i, f: F.d, st: 'italic' })}${T(930, 424, 30, 'than the roadmap.”', { fill: i, f: F.d, st: 'italic' })}${T(930, 466, 15, 'HEAD OF SUPPORT', { fill: a, f: F.t, ls: 3 })}
<path d="M96 640 H1184" stroke="${i}" stroke-opacity=".25"/>${T(96, 672, 14, '12', { fill: i, f: F.t })}${T(1184, 672, 14, 'ANNUAL REPORT 2027', { fill: i, f: F.t, a: 'end', ls: 3, op: .7 })}`,

'cinematic-noir': ({ g, i, a, w }, F) => `<defs><radialGradient id="lt" cx="78%" cy="40%" r="55%"><stop offset="0" stop-color="${w}" stop-opacity=".55"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient><filter id="gn"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .07 0"/></filter></defs>
${R(0, 0, 1280, 720, g)}<rect class="ix-push" width="1280" height="720" fill="url(#lt)"/>${R(0, 0, 1280, 720, '#fff', 'filter="url(#gn)"')}${R(0, 0, 1280, 84, '#000')}${R(0, 636, 1280, 84, '#000')}
${T(640, 268, 18, 'CHAPTER TWO', { fill: a, f: F.t, a: 'middle', ls: 8 })}${T(640, 412, 168, 'THE LONG NIGHT', { fill: i, f: F.d, a: 'middle', ls: 6, c: 'ix-enter' })}
${T(640, 470, 24, 'How a failing launch was turned around in nine days', { fill: i, f: F.t, a: 'middle', op: .75 })}${T(64, 614, 14, '01:04:22:11', { fill: i, f: 'Consolas,monospace', op: .5 })}${T(1216, 614, 14, 'CASE STUDY', { fill: i, f: F.t, a: 'end', ls: 4, op: .5 })}`,

'kinetic-type': ({ g, i, a }, F) => `${R(0, 0, 1280, 720, g)}<path d="M0 560 L1280 470 V560 L0 650Z" fill="${i}"/>${T(80, 84, 18, 'LAUNCH WEEK  ·  DAY 3', { fill: i, f: F.t, ls: 4, w: 700 })}
${T(70, 290, 230, 'SHIP', { fill: i, f: F.d, ls: -6, c: 'ix-slam' })}<g class="ix-slam" style="animation-delay:180ms"><rect x="690" y="118" width="300" height="196" fill="${a}"/>${T(708, 290, 230, 'IT', { fill: i, f: F.d, ls: -6 })}</g>
${T(70, 500, 200, 'TODAY.', { fill: 'none', f: F.d, ls: -4, c: 'ix-slam', d: 360 }).replace('fill="none"', `fill="none" stroke="${i}" stroke-width="4"`)}${T(1200, 610, 28, 'no more waiting', { fill: g, f: F.t, a: 'end', w: 700 })}`,

'heritage-ornate': ({ g, i, a, w }, F) => `<defs><radialGradient id="fl"><stop offset="0" stop-color="${w}"/><stop offset="1" stop-color="${w}" stop-opacity="0"/></radialGradient></defs>${R(0, 0, 1280, 720, g)}
<path class="ix-draw" d="M380 690 V300 A260 260 0 0 1 900 300 V690" fill="none" stroke="${a}" stroke-width="3"/><path d="M400 690 V304 A240 240 0 0 1 880 304 V690" fill="none" stroke="${a}" stroke-width="1" opacity=".7"/>
${[[640, 62]].map(([x, y]) => `<path d="M${x} ${y} l14 22 -14 22 -14 -22z" fill="${a}"/>`).join('')}${[1, -1].map(s => `<path d="M${640 + s * 30} 96 q${s * 40} -10 ${s * 70} 14 q${s * 20} 16 ${s * 4} 30" fill="none" stroke="${a}" stroke-width="2"/>`).join('')}
${T(640, 220, 15, 'TOGETHER WITH THEIR FAMILIES', { fill: a, f: F.t, a: 'middle', ls: 5 })}${T(640, 330, 92, 'Asha', { fill: i, f: F.d, a: 'middle', st: 'italic', c: 'ix-enter' })}${T(640, 392, 44, '&', { fill: a, f: F.d, a: 'middle', st: 'italic' })}${T(640, 478, 92, 'Rohan', { fill: i, f: F.d, a: 'middle', st: 'italic', c: 'ix-enter', d: 200 })}
<path d="M560 520 H720" stroke="${a}"/>${T(640, 566, 20, 'Saturday, 14 February 2027', { fill: i, f: F.t, a: 'middle', ls: 1 })}${T(640, 600, 17, 'LALITHA MAHAL  ·  MYSURU', { fill: a, f: F.t, a: 'middle', ls: 4 })}
${[200, 1080].map(x => `<circle class="ix-flicker" cx="${x}" cy="600" r="70" fill="url(#fl)" opacity=".5"/><path d="M${x - 46} 640 q46 34 92 0 z" fill="${a}"/><path d="M${x} 586 q-12 26 0 46 q12 -20 0 -46z" fill="${w}"/>`).join('')}`,

'soft-pastel': ({ g, i, a, w }, F) => `${R(0, 0, 1280, 720, g)}<path class="ix-breathe" d="M920 60 C1120 30 1260 180 1220 340 C1180 500 980 520 880 420 C780 320 760 90 920 60Z" fill="${w}" opacity=".7"/><g transform="translate(900 -10)"><path class="ix-breathe" style="animation-delay:1s" d="M60 560 C120 450 300 470 330 580 C360 690 200 740 120 700 C40 660 20 620 60 560Z" fill="${a}" opacity=".35"/></g>
<rect x="96" y="92" width="150" height="44" rx="22" fill="${a}" opacity=".25"/>${T(171, 122, 18, 'Lesson 4', { fill: i, f: F.t, a: 'middle', w: 700 })}
${T(96, 236, 62, 'Fractions are just', { fill: i, f: F.d, w: 600, c: 'ix-enter' })}${T(96, 312, 62, 'pizza slices', { fill: i, f: F.d, w: 600, c: 'ix-enter', d: 150 })}${T(96, 380, 26, 'Cut it into 8. Eat 3. You ate 3/8.', { fill: i, f: F.t })}
<g transform="translate(980 400)">${Array.from({ length: 8 }, (_, k) => { const a0 = k * Math.PI / 4 - Math.PI / 2, a1 = a0 + Math.PI / 4, r = 170; return `<path class="ix-pop" style="animation-delay:${k * 90}ms" d="M0 0 L${(r * Math.cos(a0)).toFixed(1)} ${(r * Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 1 ${(r * Math.cos(a1)).toFixed(1)} ${(r * Math.sin(a1)).toFixed(1)}Z" fill="${k < 3 ? a : '#fff'}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>`; }).join('')}</g>${T(96, 600, 84, '3/8', { fill: a, f: F.d, w: 700 })}${T(250, 596, 24, 'eaten', { fill: i, f: F.t })}`,

'glass-aurora': ({ g, i, a, w }, F) => `<defs><filter id="bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter></defs>${R(0, 0, 1280, 720, g)}
<circle class="ix-drift" cx="330" cy="250" r="230" fill="${a}" opacity=".55" filter="url(#bl)"/><circle class="ix-drift" style="animation-delay:-4s" cx="980" cy="500" r="260" fill="${w}" opacity=".55" filter="url(#bl)"/>
<rect x="300" y="150" width="680" height="420" rx="32" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-opacity=".28"/>${T(360, 230, 16, 'INTRODUCING', { fill: a, f: F.t, ls: 5 })}
${T(360, 330, 92, 'Lumen', { fill: i, f: F.d, w: 600, c: 'ix-enter' })}${T(360, 384, 28, 'Notes that find you when you need them.', { fill: i, f: F.t, op: .85 })}
${['Offline first', 'Private by default', 'Search by meaning'].map((t, k) => `<rect x="${360 + k * 196}" y="450" width="182" height="48" rx="24" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".25"/>${T(451 + k * 196, 481, 17, t, { fill: i, f: F.t, a: 'middle' })}`).join('')}`,

'paper-craft': ({ g, i, a }, F) => `<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#2b2118" flood-opacity=".22"/></filter></defs>${R(0, 0, 1280, 720, g)}
<circle cx="1060" cy="150" r="70" fill="${a}" filter="url(#sh)"/>${T(96, 130, 56, 'Compost in three layers', { fill: i, f: F.d, w: 700, c: 'ix-enter' })}${T(96, 178, 24, 'Stack them like a sandwich. Turn it every two weeks.', { fill: i, f: F.t, op: .8 })}
${[['#7a9a3a', 470, 'Greens', 'kitchen scraps, grass'], ['#a87b4f', 560, 'Browns', 'dry leaves, card'], ['#5b4131', 640, 'Soil', 'a handful to start']].map(([c, y, n, d], k) => `<g class="ix-slide" style="animation-delay:${k * 220}ms"><path d="M0 ${y} C260 ${y - 70} 520 ${y + 40} 800 ${y - 30} S1180 ${y - 50} 1280 ${y - 10} V720 H0Z" fill="${c}" filter="url(#sh)"/><circle cx="${190 + k * 300}" cy="${y + 4}" r="22" fill="#fff"/>${T(190 + k * 300, y + 12, 22, String(k + 1), { fill: i, f: F.d, a: 'middle', w: 700 })}${T(224 + k * 300, y + 8, 28, n, { fill: '#fff', f: F.d, w: 700 })}${T(224 + k * 300, y + 36, 19, d, { fill: '#fff', f: F.t, op: .9 })}</g>`).join('')}`,

'neon-terminal': ({ g, i, a, w }, F) => `${R(0, 0, 1280, 720, g)}${T(96, 110, 40, 'Ship from the terminal', { fill: i, f: F.d, w: 700 })}${T(96, 150, 20, '# one command builds, signs and publishes the deck', { fill: a, f: F.t, op: .8 })}
<rect x="96" y="200" width="1088" height="330" rx="12" fill="#0a0f14" stroke="${w}" stroke-width="2"/>${R(96, 200, 1088, 40, w, 'rx="12" opacity=".35"')}${['#ff5f57', '#febc2e', '#28c840'].map((c, k) => `<circle cx="${124 + k * 24}" cy="220" r="7" fill="${c}"/>`).join('')}
${[['$ ix deploy --deck launch --region ap-south', i], ['  building 42 slides ............ 1.8 s', i], ['  ✓ validated  ✓ signed  ✓ uploaded', a], ['  live → impress.link/launch', a], ['$ ', i]].map(([l, c], k) => T(128, 292 + k * 52, 26, l, { fill: c, f: F.t, c: 'ix-type', d: k * 350 })).join('')}
<rect class="ix-blink" x="162" y="478" width="16" height="30" fill="${a}"/><rect class="ix-scan" x="96" y="240" width="1088" height="3" fill="${a}" opacity=".18"/>`,

'storybook-paper': ({ g, i, a, w }, F) => `<defs><linearGradient id="gt" x1="0" x2="1"><stop offset=".44" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".16"/><stop offset=".56" stop-color="#000" stop-opacity="0"/></linearGradient><radialGradient id="lg"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
${R(0, 0, 1280, 720, '#e9dcc0')}<rect x="40" y="36" width="1200" height="648" rx="6" fill="${g}"/>${R(40, 36, 1200, 648, 'url(#gt)')}
<path d="M70 560 Q220 470 360 540 T610 520 V650 H70Z" fill="${w}" opacity=".55"/><path class="ix-draw" d="M70 560 Q220 470 360 540 T610 520" stroke="${i}" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M120 580 V420 H250 V580" fill="none" stroke="${i}" stroke-width="4" stroke-linejoin="round"/>${[440, 470, 500, 530].map(y => `<path d="M120 ${y} H250" stroke="${i}" stroke-width="2" opacity=".5"/>`).join('')}
<circle class="ix-flicker" cx="330" cy="430" r="80" fill="url(#lg)"/><path d="M318 400 h24 v40 h-24z" fill="${a}" stroke="${i}" stroke-width="3"/>
<g class="ix-pop" style="animation-delay:500ms"><path d="M560 520 q70 -10 90 -50 q-10 60 -70 70" fill="${a}" stroke="${i}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="500" cy="535" rx="70" ry="38" fill="${a}" stroke="${i}" stroke-width="4"/><circle cx="430" cy="490" r="34" fill="${a}" stroke="${i}" stroke-width="4"/><path d="M406 470 l-6 -40 26 24 M444 458 l14 -36 8 40" fill="${a}" stroke="${i}" stroke-width="4" stroke-linejoin="round"/><path d="M398 498 q-14 4 -18 -6 l20 -8" fill="#fff" stroke="${i}" stroke-width="3" stroke-linejoin="round"/><circle cx="420" cy="486" r="4" fill="${i}"/><path d="M470 568 v20 M530 568 v20" stroke="${i}" stroke-width="4" stroke-linecap="round"/></g>
${T(700, 236, 150, 'O', { fill: a, f: F.d })}${['nce, behind the old', 'stone wall, a little fox', 'found a lantern that', 'glowed all by itself.', '', 'She did not tell anyone.', 'Not yet.'].map((l, k) => T(k < 2 ? 810 : 700, 150 + k * 52 + (k > 1 ? 40 : 0), 34, l, { fill: i, f: F.d })).join('')}
${T(330, 662, 16, '6', { fill: i, f: F.t, a: 'middle', op: .6 })}${T(950, 662, 16, '7', { fill: i, f: F.t, a: 'middle', op: .6 })}`,

'kiosk-bold': ({ g, i, a }, F) => `${R(0, 0, 1280, 720, g)}${T(80, 120, 30, 'YOU ARE HERE  ·  LEVEL 1', { fill: i, f: F.t, ls: 5, w: 700, op: .8 })}
${T(70, 400, 280, 'HALL B', { fill: i, f: F.d, c: 'ix-enter' })}<g class="ix-nudge"><path d="M960 250 H1140 M1060 170 L1150 250 L1060 330" stroke="${a}" stroke-width="44" fill="none" stroke-linecap="square"/></g>
${T(80, 500, 56, 'Keynote starts 18:30', { fill: i, f: F.t, w: 700 })}${R(0, 600, 1280, 120, a)}${T(80, 676, 40, 'WELCOME TO DESIGN WEEK', { fill: '#000', f: F.d, ls: 3 })}`,

'marigold-festive': ({ g, i, a, w }, F) => `${R(0, 0, 1280, 720, g)}<g transform="translate(640 400)" opacity=".5"><g class="ix-bloom">${Array.from({ length: 12 }, (_, k) => `<path transform="rotate(${k * 30})" d="M0 -225 C46 -265 46 -320 0 -350 C-46 -320 -46 -265 0 -225Z" fill="${k % 2 ? a : w}" opacity=".7"/>`).join('')}${Array.from({ length: 24 }, (_, k) => `<circle transform="rotate(${k * 15})" cx="0" cy="-378" r="10" fill="${a}"/>`).join('')}<circle r="236" fill="none" stroke="${a}" stroke-width="3" stroke-dasharray="4 10"/></g></g>
<path d="M0 0 Q320 120 640 0 Q960 120 1280 0" fill="none" stroke="#3f7a2a" stroke-width="3"/>${Array.from({ length: 21 }, (_, k) => { const x = k * 64, y = 60 * Math.sin(Math.PI * (x % 640) / 640); return `<circle class="ix-sway" cx="${x}" cy="${y.toFixed(0)}" r="15" fill="${k % 2 ? a : w}"/>`; }).join('')}
<circle cx="640" cy="400" r="215" fill="${g}" opacity=".93"/>${T(640, 300, 20, "YOU'RE INVITED", { fill: a, f: F.t, a: 'middle', ls: 6, w: 700 })}${T(640, 390, 74, 'Griha Pravesh', { fill: i, f: F.d, a: 'middle', c: 'ix-enter' })}
${T(640, 440, 24, 'the Sharma family welcomes you home', { fill: i, f: F.t, a: 'middle' })}<path d="M560 472 H720" stroke="${a}" stroke-width="2"/>${T(640, 512, 22, 'Sunday 7 March  ·  10 am', { fill: i, f: F.t, a: 'middle', w: 600 })}`,

'watercolor-dusk': ({ g, i, a, w }, F) => `<defs><filter id="wc" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="60"/><feGaussianBlur stdDeviation="6"/></filter></defs>${R(0, 0, 1280, 720, g)}
<ellipse class="ix-bleed" cx="360" cy="190" rx="460" ry="150" fill="${w}" opacity=".55" filter="url(#wc)"/><ellipse class="ix-bleed" style="animation-delay:600ms" cx="1040" cy="250" rx="300" ry="150" fill="${a}" opacity=".35" filter="url(#wc)"/><ellipse cx="760" cy="330" rx="160" ry="60" fill="#e8b0a0" opacity=".45" filter="url(#wc)"/>
<path class="ix-draw" d="M60 470 C300 440 520 480 760 455 S1140 430 1230 450" stroke="${i}" stroke-width="1.6" fill="none" opacity=".6"/>${[[880, 230], [960, 190], [1010, 260]].map(([x, y]) => `<path d="M${x} ${y} l18 -22 l18 22 l-18 30z" fill="none" stroke="${i}" stroke-width="1.6" opacity=".7"/><path d="M${x + 18} ${y + 30} q10 60 -20 120" fill="none" stroke="${i}" stroke-width="1" opacity=".5"/>`).join('')}
${T(96, 590, 58, 'The evening the kites came home', { fill: i, f: F.d, c: 'ix-enter' })}${T(100, 628, 22, 'a bedtime story in six pages', { fill: i, f: F.t, op: .75 })}`,

'swiss-grid': ({ g, i, a }, F) => `${R(0, 0, 1280, 720, g)}${Array.from({ length: 13 }, (_, k) => `<path d="M${80 + k * 93.3} 60 V660" stroke="${i}" stroke-opacity=".07"/>`).join('')}
${R(80, 80, 36, 36, a, 'class="ix-snap"')}${T(70, 440, 330, '03', { fill: i, f: F.d, w: 800, ls: -18 })}
${['Cost per order fell', 'for the third quarter', 'running.'].map((l, k) => T(546, 140 + k * 62, 54, l, { fill: i, f: F.d, w: 700, c: 'ix-enter', d: k * 90 })).join('')}
<path class="ix-draw" d="M546 330 H1200" stroke="${i}" stroke-width="3"/>${[['Q1', '₹48', '—'], ['Q2', '₹44', '-8%'], ['Q3', '₹39', '-11%']].map((r, k) => `${T(546, 384 + k * 54, 26, r[0], { fill: i, f: F.t, w: 700 })}${T(826, 384 + k * 54, 26, r[1], { fill: i, f: F.t })}${T(1200, 384 + k * 54, 26, r[2], { fill: k === 2 ? a : i, f: F.t, a: 'end', w: 700 })}<path d="M546 ${398 + k * 54} H1200" stroke="${i}" stroke-opacity=".2"/>`).join('')}
${T(546, 640, 16, 'Packing moved next to dispatch in July; nothing else in the process changed.', { fill: i, f: F.t, op: .7 })}`,

'riso-duotone': ({ g, i, a }, F) => `<defs><pattern id="ht" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="4.2" fill="${i}"/></pattern><pattern id="ht2" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="9" cy="9" r="5.5" fill="${a}"/></pattern></defs>${R(0, 0, 1280, 720, g)}
<circle class="ix-stamp" cx="930" cy="360" r="250" fill="url(#ht2)" opacity=".9"/><circle class="ix-stamp" style="animation-delay:200ms;mix-blend-mode:multiply" cx="1010" cy="300" r="190" fill="url(#ht)" opacity=".85"/>
<g style="mix-blend-mode:multiply">${T(100, 330, 120, 'Noor', { fill: a, f: F.d, w: 800 }).replace('x="100" y="330"', 'x="106" y="335"')}${T(100, 330, 120, 'Noor', { fill: i, f: F.d, w: 800 })}${T(100, 460, 120, 'Kapoor', { fill: a, f: F.d, w: 800 }).replace('x="100" y="460"', 'x="106" y="465"')}${T(100, 460, 120, 'Kapoor', { fill: i, f: F.d, w: 800 })}</g>
${T(104, 530, 28, 'Illustrator & zine maker', { fill: i, f: F.t, w: 600 })}<g transform="rotate(-8 230 150)"><rect x="100" y="110" width="200" height="70" fill="none" stroke="${i}" stroke-width="3"/>${T(200, 157, 28, 'VOL. 07', { fill: i, f: F.d, a: 'middle', w: 800 })}</g>${T(104, 640, 18, 'Printed in two inks on cream stock', { fill: i, f: F.t, op: .7 })}`,

'departure-board': ({ g, i, a }, F) => { const tile = (x, y, ch, s = 46, h = 62) => `<rect x="${x}" y="${y}" width="${s - 6}" height="${h}" rx="4" fill="#16191e"/><path d="M${x} ${y + h / 2} h${s - 6}" stroke="#000" stroke-width="2"/>${T(x + (s - 6) / 2, y + h * .74, h * .72, ch, { fill: i, f: F.d, a: 'middle' })}`;
  return `${R(0, 0, 1280, 720, g)}${[...'DEPARTURES'].map((c, k) => `<g class="ix-flip" style="animation-delay:${k * 70}ms">${tile(80 + k * 56, 60, c, 56, 80)}</g>`).join('')}${T(1200, 118, 44, '10:45', { fill: a, f: F.t, a: 'end' })}
${T(80, 210, 17, 'TIME', { fill: a, f: F.t, ls: 3, op: .8 })}${T(250, 210, 17, 'DESTINATION', { fill: a, f: F.t, ls: 3, op: .8 })}${T(900, 210, 17, 'GATE', { fill: a, f: F.t, ls: 3, op: .8 })}${T(1200, 210, 17, 'STATUS', { fill: a, f: F.t, ls: 3, a: 'end', op: .8 })}
${[['11:05', 'CHENNAI', 'A4', 'BOARDING'], ['11:20', 'SINGAPORE', 'B12', 'ON TIME'], ['11:40', 'DUBAI', 'C2', 'ON TIME'], ['12:10', 'LONDON', 'D7', 'DELAYED']].map((r, k) => { const y = 236 + k * 96; return `<g class="ix-flip" style="animation-delay:${700 + k * 160}ms">${[...r[0]].map((c, j) => tile(80 + j * 30, y, c, 30, 52)).join('')}${[...r[1]].map((c, j) => tile(250 + j * 36, y, c, 36, 52)).join('')}${[...r[2]].map((c, j) => tile(900 + j * 36, y, c, 36, 52)).join('')}${T(1200, y + 38, 30, r[3], { fill: k === 0 ? a : i, f: F.t, a: 'end', c: k === 0 ? 'ix-blink' : '' })}</g>`; }).join('')}`; },

'whiteboard-marker': ({ g, i, a, w }, F) => `${R(0, 0, 1280, 720, '#d9dcdf')}<rect x="30" y="24" width="1220" height="672" rx="10" fill="${g}" stroke="#b8bcc2" stroke-width="6"/>
${T(90, 128, 64, 'How a vaccine teaches your body', { fill: i, f: F.d, c: 'ix-enter' }).replace('<text ', '<text textLength="900" lengthAdjust="spacingAndGlyphs" ')}<path class="ix-draw" d="M90 150 C380 140 700 156 990 146" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>
${[['Show it the', 'shape', 90], ['Body makes', 'a matching key', 470], ['Next time:', 'ready at once', 850]].map(([l1, l2, x], k) => `<g class="ix-enter" style="animation-delay:${400 + k * 500}ms"><path d="M${x} 262 C${x + 110} 254 ${x + 230} 266 ${x + 330} 258 C${x + 338} 330 ${x + 332} 420 ${x + 336} 470 C${x + 220} 478 ${x + 110} 466 ${x + 4} 474 C${x - 2} 400 ${x + 6} 330 ${x} 262Z" fill="none" stroke="${i}" stroke-width="5" stroke-linejoin="round"/>${T(x + 166, 350, 40, l1, { fill: i, f: F.d, a: 'middle' })}${T(x + 166, 400, 40, l2, { fill: k === 2 ? w : i, f: F.d, a: 'middle' })}</g>`).join('')}
${[420, 800].map((x, k) => `<path class="ix-draw" style="animation-delay:${700 + k * 500}ms" d="M${x + 4} 366 C${x + 20} 358 ${x + 34} 372 ${x + 46} 364" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${x + 30} 350 l18 14 -20 12" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
<path class="ix-draw" style="animation-delay:1900ms" d="M1110 520 l26 28 50 -64" stroke="${w}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(90, 600, 32, 'The vaccine is a wanted poster, not the criminal.', { fill: i, f: F.t })}`,

'data-ledger': ({ g, i, a }, F) => { const X = k => 140 + k * 200, Y = v => 600 - v * 3.2; const ser = (vs, c, wd, cl = '') => `<path class="${cl || 'ix-draw'}" d="M${vs.map((v, k) => `${X(k)} ${Y(v).toFixed(0)}`).join(' L')}" fill="none" stroke="${c}" stroke-width="${wd}" stroke-linejoin="round" stroke-linecap="round"/>`;
  return `${R(0, 0, 1280, 720, g)}${T(96, 92, 15, 'UNIT ECONOMICS  ·  FY25 TO FY27', { fill: a, f: F.t, ls: 4, w: 600 })}${T(96, 156, 50, 'Volume doubled; cost to serve fell by half', { fill: i, f: F.d, c: 'ix-enter' })}
${[0, 25, 50, 75, 100].map(v => `<path d="M140 ${Y(v)} H1140" stroke="${i}" stroke-opacity=".12"/>${T(124, Y(v) + 5, 14, String(v), { fill: i, f: F.t, a: 'end', op: .55 })}`).join('')}
${ser([60, 62, 58, 63, 61, 64], '#9a9a94', 3)}${ser([45, 50, 48, 52, 55, 53], '#9a9a94', 3)}${ser([78, 70, 58, 49, 41, 36], a, 6, 'ix-draw ix-late')}<circle cx="${X(5)}" cy="${Y(36)}" r="9" fill="${a}"/>
${T(X(5) + 18, Y(36) + 6, 22, '−54%', { fill: a, f: F.t, w: 700 })}${T(X(5) + 18, Y(64) + 6, 15, 'peer A', { fill: '#77776f', f: F.t })}${T(X(5) + 18, Y(53) + 6, 15, 'peer B', { fill: '#77776f', f: F.t })}
${['FY25 H1', 'H2', 'FY26 H1', 'H2', 'FY27 H1', 'H2'].map((t, k) => T(X(k), 632, 14, t, { fill: i, f: F.t, a: 'middle', op: .6 })).join('')}${T(96, 680, 13, 'Cost to serve per order, indexed. Source: company accounts.', { fill: i, f: F.t, op: .55 })}`; },

'luxe-minimal': ({ g, i, a }, F) => `<defs><linearGradient id="sm" x1="0" x2="1"><stop offset="0" stop-color="${a}" stop-opacity="0"/><stop offset=".5" stop-color="#fff3d4"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></linearGradient></defs>${R(0, 0, 1280, 720, g)}
<circle cx="200" cy="200" r="46" fill="none" stroke="${a}" stroke-width="1"/>${T(200, 210, 26, 'AR', { fill: a, f: F.d, a: 'middle', ls: 3 })}
${T(196, 410, 104, 'Aanya Rao', { fill: i, f: F.d, w: 300, ls: 2, c: 'ix-enter' })}<path d="M200 450 H620" stroke="${a}" stroke-width="1"/><rect class="ix-shimmer" x="200" y="449" width="120" height="3" fill="url(#sm)"/>
${T(200, 500, 17, 'ARCHITECT  ·  INTERIORS  ·  MUMBAI', { fill: a, f: F.t, ls: 6 })}${T(1080, 640, 14, 'PORTFOLIO 2027', { fill: i, f: F.t, a: 'end', ls: 5, op: .6 })}`,

'shorts-punch': ({ g, i, a }, F) => phone(g, `<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2b2b"/><stop offset="1" stop-color="#050505"/></linearGradient></defs>${R(0, 0, 405, 720, 'url(#fg)')}
${T(202, 300, 64, 'THIS ONE', { fill: i, f: F.d, a: 'middle', c: 'ix-slam' })}${T(202, 384, 64, 'SETTING', { fill: a, f: F.d, a: 'middle', c: 'ix-slam', d: 220 })}${T(202, 468, 64, 'SAVES HOURS', { fill: i, f: F.d, a: 'middle', c: 'ix-slam', d: 440 })}
${[300, 360, 420].map(y => `<circle cx="378" cy="${y + 220}" r="14" fill="#fff" opacity=".18"/>`).join('')}${R(0, 712, 405, 8, '#fff', 'opacity=".15"')}<rect class="ix-progress" x="0" y="712" width="405" height="8" fill="${a}"/>`,
  `${note(120, 300, 'HOOK LANDS IN 0.5 S')}${note(120, 330, 'ONE ACCENT WORD')}${note(890, 300, '9:16  ·  1080 × 1920')}${note(890, 330, 'CAPTIONS CLEAR OF APP BUTTONS')}`),

'reel-sunset': ({ g, i, a, w }, F) => phone(g, `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g}"/><stop offset=".62" stop-color="#8a2d6b"/><stop offset="1" stop-color="${a}"/></linearGradient><filter id="gb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>
<g class="ix-push">${R(0, 0, 405, 720, 'url(#sk)')}<circle class="ix-swell" cx="202" cy="380" r="120" fill="${w}" opacity=".7" filter="url(#gb)"/><circle cx="202" cy="400" r="62" fill="#ffd2a8"/><path d="M0 470 L90 400 160 450 250 380 330 440 405 410 V720 H0Z" fill="${g}" opacity=".85"/></g>
${R(0, 470, 405, 250, 'url(#bd)')}${T(32, 590, 36, '48 hours in Hampi', { fill: i, f: F.d, w: 700, c: 'ix-enter' })}${T(32, 628, 20, 'golden hour, every hour', { fill: i, f: F.t, op: .9 })}`,
  `${note(120, 300, 'SLOW 3% PUSH-IN')}${note(120, 330, 'ONE GLOW, BEHIND THE HERO')}${note(890, 300, 'CAPTION ON A SOFT DARK BAND')}${note(890, 330, 'WHIP CUTS ON THE BEAT')}`),

'caption-clean': ({ g, i, a }, F) => phone(g, `${T(32, 150, 44, '3 ways to', { fill: i, f: F.d, w: 700 })}${T(32, 206, 44, 'sleep better', { fill: i, f: F.d, w: 700 })}<path class="ix-draw" d="M32 222 H290" stroke="${a}" stroke-width="7" stroke-linecap="round"/>
${['Same wake time daily', 'Light before 10 am', 'No screens in bed'].map((t, k) => `<g class="ix-enter" style="animation-delay:${500 + k * 400}ms"><rect x="24" y="${290 + k * 96}" width="357" height="76" rx="18" fill="#fff" stroke="${i}" stroke-opacity=".08"/><circle cx="66" cy="${328 + k * 96}" r="20" fill="${a}"/>${T(66, 336 + k * 96, 20, String(k + 1), { fill: '#fff', f: F.d, a: 'middle', w: 700 })}${T(100, 336 + k * 96, 22, t, { fill: i, f: F.t, w: 600 })}</g>`).join('')}
<circle cx="52" cy="640" r="20" fill="${i}" opacity=".15"/>${T(84, 647, 17, '@dr.meera  ·  sleep tips', { fill: i, f: F.t, op: .7 })}`,
  `${note(120, 300, 'CAPTIONS RISE IN 250 MS')}${note(120, 330, 'BLUE MARKER ON THE KEY WORD')}${note(890, 300, 'ONE TIP PER BEAT OF SPEECH')}${note(890, 330, 'HOLD EACH CAPTION 1.2 S+')}`),
};

// Scoped motion vocabulary every style can use; names are per style, curve and tempo come from the style.
export function motionCss(id, ease, tempo) {
  const S = `.ix-style-${id}`, K = `ix-${id}`, sp = { fast: .6, snappy: .7, stepped: .8, steady: .9, exact: .9, human: 1, warm: 1, gentle: 1.1, measured: 1.2, calm: 1.2, tactile: 1, playful: 1, drift: 1.4, floaty: 1.3, slow: 1.5, 'very slow': 1.8 }[tempo] || 1;
  const d = s => `${Math.round(s * sp * 1000)}ms`, e = `cubic-bezier(${ease})`;
  return `${S} .ix-enter,${S} .ix-pop,${S} .ix-stamp,${S} .ix-slam,${S} .ix-slide,${S} .ix-flip,${S} .ix-snap,${S} .ix-breathe,${S} .ix-swell,${S} .ix-drift,${S} .ix-bloom,${S} .ix-sway,${S} .ix-push,${S} .ix-bleed,${S} .ix-nudge,${S} .ix-progress,${S} .ix-travel,${S} .ix-shimmer,${S} .ix-scan{transform-box:fill-box;transform-origin:center}
${S} .ix-draw{stroke-dasharray:1600;stroke-dashoffset:1600;animation:${K}-draw ${d(1.6)} ${e} both}
${S} .ix-late{animation-delay:${d(.9)}}
${S} .ix-pop,${S} .ix-stamp{animation:${K}-pop ${d(.6)} ${e} both}
${S} .ix-slam{animation:${K}-slam ${d(.35)} ${e} both}
${S} .ix-slide{animation:${K}-slide ${d(.8)} ${e} both}
${S} .ix-flip{animation:${K}-flip ${d(.5)} steps(4) both}
${S} .ix-type{animation:${K}-type ${d(.5)} steps(6) both}
${S} .ix-snap{animation:${K}-pop ${d(.3)} ${e} both}
${S} .ix-travel{animation:${K}-travel ${d(2.4)} ${e} infinite}
${S} .ix-pulse,${S} .ix-flicker{animation:${K}-flicker ${d(3)} ease-in-out infinite}
${S} .ix-blink{animation:${K}-blink 1s steps(2) infinite}
${S} .ix-breathe,${S} .ix-swell{animation:${K}-breathe ${d(6)} ease-in-out infinite}
${S} .ix-drift,${S} .ix-bloom{animation:${K}-drift ${d(14)} ease-in-out infinite alternate}
${S} .ix-sway{animation:${K}-sway ${d(5)} ease-in-out infinite alternate}
${S} .ix-push{animation:${K}-push ${d(12)} linear both}
${S} .ix-bleed{animation:${K}-bleed ${d(2.4)} ${e} both}
${S} .ix-shimmer{animation:${K}-shimmer ${d(4)} ${e} infinite}
${S} .ix-scan{animation:${K}-scan ${d(6)} linear infinite}
${S} .ix-flow{animation:${K}-flow ${d(1.2)} linear infinite}
${S} .ix-nudge{animation:${K}-nudge ${d(1.6)} ease-in-out infinite alternate}
${S} .ix-progress{transform-origin:left;animation:${K}-grow 12s linear infinite}
@keyframes ${K}-draw{to{stroke-dashoffset:0}}
@keyframes ${K}-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes ${K}-slam{from{opacity:0;transform:scale(1.5)}to{opacity:1;transform:none}}
@keyframes ${K}-slide{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
@keyframes ${K}-flip{from{opacity:0;transform:scaleY(.1)}to{opacity:1;transform:none}}
@keyframes ${K}-type{from{opacity:0}to{opacity:1}}
@keyframes ${K}-travel{from{transform:translateX(0)}to{transform:translateX(100px)}}
@keyframes ${K}-flicker{0%,100%{opacity:.45}50%{opacity:.7}}
@keyframes ${K}-blink{50%{opacity:0}}
@keyframes ${K}-breathe{50%{transform:scale(1.05)}}
@keyframes ${K}-drift{to{transform:translate(40px,-24px) rotate(4deg)}}
@keyframes ${K}-sway{to{transform:translateY(6px)}}
@keyframes ${K}-push{from{transform:scale(1)}to{transform:scale(1.03)}}
@keyframes ${K}-bleed{from{opacity:0;transform:scale(.85)}to{transform:none}}
@keyframes ${K}-shimmer{0%{transform:translateX(0);opacity:0}30%{opacity:1}70%{transform:translateX(300px);opacity:0}100%{opacity:0}}
@keyframes ${K}-scan{from{transform:translateY(0)}to{transform:translateY(280px)}}
@keyframes ${K}-flow{to{stroke-dashoffset:-48}}
@keyframes ${K}-nudge{to{transform:translateX(18px)}}
@keyframes ${K}-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){${S} svg *{animation:none}}
`;
}
export { T, R, phone, note, esc };
