// Batch 9 art: four looks inspired by Satish's reference boards (ideas only, no template text, photos or marks).
// Photo areas are drawn as simple illustrations, so the styles ship no photos.
import { T, R } from './art.mjs';

// Seeded jitter so every build draws the same torn edge.
const rnd = s => () => ((s = (s * 9301 + 49297) % 233280) / 233280);
// A torn-paper rectangle: each side broken into small uneven steps.
const torn = (x, y, w, h, seed, amp = 7, step = 18) => {
  const r = rnd(seed), p = [], j = () => (r() - .5) * 2 * amp;
  for (let t = 0; t < w; t += step) p.push([x + t, y + j()]);
  for (let t = 0; t < h; t += step) p.push([x + w + j(), y + t]);
  for (let t = w; t > 0; t -= step) p.push([x + t, y + h + j()]);
  for (let t = h; t > 0; t -= step) p.push([x + j(), y + t]);
  return 'M' + p.map(q => q.map(v => v.toFixed(1)).join(' ')).join(' L') + 'Z';
};
// Looking-up city towers, drawn as a duotone stand-in for a photo.
const towers = (x, y, w, h, sky, dark, lite) => {
  const cx = x + w / 2, tw = (a, b, c, d) => `<path d="M${a} ${y + h} L${b} ${y} L${c} ${y} L${d} ${y + h}Z"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/><g fill="${dark}">${tw(x - 40, cx - 120, cx - 60, x + w * .38)}${tw(x + w * .62, cx + 70, cx + 130, x + w + 40)}</g>
<g fill="${lite}" opacity=".85">${tw(x + w * .3, cx - 40, cx + 10, x + w * .55)}</g>
<g stroke="${sky}" stroke-opacity=".35" stroke-width="2">${[.2, .4, .6, .8].map(f => `<path d="M${x} ${y + h * f} L${x + w * .45} ${y + h * f - 30} M${x + w} ${y + h * f} L${x + w * .55} ${y + h * f - 30}"/>`).join('')}</g>`;
};

export const ART7 = {
'ember-block': ({ g, i, a, w }, F) => `${R(0, 0, 1280, 720, g)}
<defs><linearGradient id="ebk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${w}"/></linearGradient><clipPath id="ebp"><rect x="660" y="120" width="460" height="330"/></clipPath></defs>
<g clip-path="url(#ebp)" class="ix-push">${towers(660, 120, 460, 330, '#c9d3de', '#3a4352', '#6b7686')}</g>
<rect class="ix-slide" x="580" y="210" width="420" height="330" fill="url(#ebk)" opacity=".9"/>
${T(150, 196, 64, '01.', { fill: a, f: F.d, c: 'ix-enter' })}
${T(152, 252, 19, 'Three moves that grow the business', { fill: i, f: F.t, op: .82, c: 'ix-enter', d: 200 })}${T(152, 280, 19, 'this year, and what each one needs.', { fill: i, f: F.t, op: .82, c: 'ix-enter', d: 260 })}
${T(140, 470, 116, 'MOMENTUM', { fill: i, f: F.d, ls: 4, c: 'ix-slam', d: 400 })}
${T(152, 528, 18, 'STRATEGY REVIEW', { fill: i, f: F.t, ls: 9, st: 'italic', c: 'ix-enter', d: 700 })}
<path d="M1196 92 h28 M1210 78 v28" stroke="${i}" stroke-width="6"/>
${T(1210, 160, 14, 'GROWTH PLAN', { fill: i, f: F.t, ls: 10, op: .7 }).replace('<text ', '<text transform="rotate(90 1210 160)" ')}
<rect x="150" y="610" width="60" height="6" fill="${a}" class="ix-progress"/>${T(226, 618, 14, 'SECTION ONE OF FOUR', { fill: i, f: F.t, ls: 4, op: .6 })}`,

'scrap-atlas': ({ g, i, a, w }, F) => {
  const map = (d, fill, sd, lines) => `<path d="${d}" fill="#fff" transform="translate(3 3)" opacity=".9"/><path d="${d}" fill="${fill}"/>${lines}`;
  const coast = (dx, dy, c) => `<g fill="none" stroke="${c}" stroke-width="1.4" opacity=".7"><path d="M${dx} ${dy + 60} C${dx + 40} ${dy + 20} ${dx + 90} ${dy + 90} ${dx + 140} ${dy + 50} S${dx + 220} ${dy + 10} ${dx + 260} ${dy + 70}"/><path d="M${dx + 20} ${dy + 130} C${dx + 70} ${dy + 110} ${dx + 120} ${dy + 160} ${dx + 190} ${dy + 130}"/><path d="M${dx} ${dy + 30} H${dx + 280} M${dx} ${dy + 100} H${dx + 280} M${dx + 70} ${dy} V${dy + 180} M${dx + 170} ${dy} V${dy + 180}" stroke-dasharray="3 5" opacity=".6"/></g>`;
  const roof = (cx, y, hw, c) => `<path d="M${cx - hw - 26} ${y + 6} Q${cx - hw} ${y + 2} ${cx - hw + 10} ${y - 18} H${cx + hw - 10} Q${cx + hw} ${y + 2} ${cx + hw + 26} ${y + 6} Z" fill="${c}"/>`;
  const tier = (cx, y, hw, c) => `<rect x="${cx - hw + 14}" y="${y + 6}" width="${(hw - 14) * 2}" height="44" fill="#6b4a36"/>${[...Array(Math.floor((hw - 14) / 16))].map((_, k) => `<rect x="${cx - hw + 22 + k * 32}" y="${y + 14}" width="14" height="30" fill="#2e211a"/>`).join('')}${roof(cx, y, hw, c)}`;
  return `${R(0, 0, 1280, 720, g)}
<defs><filter id="sag"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3"/><feColorMatrix values="0 0 0 0 .3 0 0 0 0 .2 0 0 0 0 .1 0 0 0 .08 0"/></filter></defs><rect width="1280" height="720" filter="url(#sag)"/>
<g class="ix-enter" style="animation-delay:200ms">${map(torn(760, -20, 340, 300, 11), '#e8dcc0', 11, coast(790, 40, '#8a6a44'))}</g>
<g class="ix-enter" style="animation-delay:350ms">${map(torn(1010, 40, 300, 330, 23), w, 23, coast(1030, 90, '#2f4a4a'))}<path d="M1060 150 c40 -30 90 10 70 50 c-20 40 -80 30 -70 -50Z" fill="#c9a66b" opacity=".8"/></g>
<g class="ix-enter" style="animation-delay:500ms"><path d="${torn(640, 470, 680, 280, 37, 10, 22)}" fill="#fff"/><path d="${torn(648, 478, 664, 270, 41, 8, 22)}" fill="#d9cdb6"/>
<path d="M660 640 H1280 V720 H660Z" fill="#8c7a66"/>${[...Array(16)].map((_, k) => `<path d="M${660 + k * 40} 640 v80" stroke="#6e5e4d"/>`).join('')}<path d="M660 670 H1280 M660 700 H1280" stroke="#6e5e4d"/>
<g>${tier(990, 590, 230, '#3b2a22')}${tier(990, 520, 180, '#3b2a22')}${tier(990, 452, 130, '#3b2a22')}${roof(990, 400, 80, '#3b2a22')}<path d="M990 360 v22" stroke="#3b2a22" stroke-width="5"/>
${[860, 940, 1040, 1120].map(x => `<circle class="ix-sway" cx="${x}" cy="636" r="7" fill="#a8452f"/>`).join('')}</g></g>
${T(96, 150, 58, 'the story of', { fill: a, f: F.d, st: 'italic', c: 'ix-enter' })}
${T(92, 250, 104, 'Silk Roads', { fill: i, f: F.d, w: 700, c: 'ix-enter', d: 150 })}
${T(98, 304, 19, 'How traders, ideas and recipes crossed a continent.', { fill: i, f: F.t, op: .85, c: 'ix-enter', d: 300 })}
${[['01', 'Routes'], ['02', 'Traders'], ['03', 'Cities'], ['04', 'Legacy']].map(([n, t], k) => `<g class="ix-snap" style="animation-delay:${500 + k * 120}ms"><rect x="${98 + (k % 2) * 220}" y="${360 + Math.floor(k / 2) * 52}" width="200" height="38" rx="19" fill="${i}"/>${T(122 + (k % 2) * 220, 385 + Math.floor(k / 2) * 52, 15, n, { fill: g, f: F.t, op: .7 })}${T(158 + (k % 2) * 220, 385 + Math.floor(k / 2) * 52, 16, t, { fill: g, f: F.t, w: 600 })}</g>`).join('')}
${T(98, 610, 17, 'Presented by', { fill: i, f: F.t, op: .7 })}${T(98, 638, 20, 'Class 8, History Club', { fill: i, f: F.t, w: 700 })}`;
},

'renaissance-folio': ({ g, i, a, w }, F) => {
  const scrib = (x, y, n, c) => `<g stroke="${c}" stroke-width="1" fill="none" opacity=".45">${[...Array(n)].map((_, k) => `<path d="M${x} ${y + k * 14} q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/>`).join('')}</g>`;
  const fleur = (x, y) => `<g fill="${w}" transform="translate(${x} ${y})"><path d="M0 -16 C6 -8 6 0 0 6 C-6 0 -6 -8 0 -16Z"/><path d="M-2 2 C-10 -6 -18 -2 -14 6 C-12 10 -6 8 -2 4Z"/><path d="M2 2 C10 -6 18 -2 14 6 C12 10 6 8 2 4Z"/><rect x="-8" y="6" width="16" height="3"/></g>`;
  return `${R(0, 0, 1280, 720, g)}
<defs><filter id="rfg"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .9 0 0 0 0 .8 0 0 0 0 .6 0 0 0 .06 0"/></filter></defs><rect width="1280" height="720" filter="url(#rfg)"/>
<rect x="22" y="22" width="1236" height="676" fill="none" stroke="${w}" stroke-opacity=".35"/>
<circle class="ix-bloom" cx="880" cy="470" r="120" fill="${a}" opacity=".9"/>
<g class="ix-enter" style="animation-delay:250ms"><path d="${torn(640, 90, 330, 420, 7, 8, 20)}" fill="#d8c6a2"/><rect x="640" y="90" width="330" height="420" fill="#000" opacity="0" filter="url(#rfg)"/>
<g stroke="#5a4330" stroke-width="1.6" fill="none" class="ix-draw"><path d="M690 380 A115 115 0 0 1 920 380"/><path d="M710 380 A95 110 0 0 1 900 380" opacity=".6"/>${[730, 760, 790, 835, 865, 895].map(x => `<path d="M${x} 382 Q805 ${270} 805 268" opacity=".7"/>`).join('')}<rect x="785" y="236" width="40" height="32"/><path d="M790 236 Q805 214 820 236 M805 214 v-14"/><path d="M670 380 H940 V440 H670Z M700 440 V380 M760 440 V380 M850 440 V380 M910 440 V380"/></g>
${scrib(670, 140, 4, '#5a4330')}${scrib(800, 460, 2, '#5a4330')}</g>
<g class="ix-enter" style="animation-delay:450ms"><path d="${torn(930, 170, 300, 380, 19, 9, 22)}" fill="#2a2420"/>
<g stroke="${i}" stroke-opacity=".35" stroke-width="1">${[200, 260, 320, 380, 440, 500].map(y => `<path d="M1080 350 L940 ${y}"/><path d="M1080 350 L1220 ${y}"/>`).join('')}</g>
<g fill="#cdbb98" stroke="#5a4330" class="ix-draw"><rect x="1050" y="250" width="60" height="230"/><path d="M1060 250 V480 M1070 250 V480 M1080 250 V480 M1090 250 V480 M1100 250 V480" stroke-opacity=".6"/><path d="M1035 236 H1125 V250 H1035Z M1040 480 H1120 V496 H1040Z"/></g></g>
${T(96, 140, 15, '03', { fill: a, f: F.t, ls: 3 })}<path d="M96 156 h26" stroke="${a}" stroke-width="2"/>
${T(92, 250, 64, 'A NEW WAY', { fill: i, f: F.d, ls: 3, c: 'ix-enter', d: 100 })}${T(92, 322, 64, 'OF SEEING', { fill: i, f: F.d, ls: 3, c: 'ix-enter', d: 220 })}
${['Painters turned toward the real world:', 'light, faces and depth that the eye', 'could believe.'].map((s, k) => T(96, 392 + k * 30, 22, s, { fill: i, f: F.t, op: .82, c: 'ix-enter', d: 400 + k * 80 })).join('')}
${T(96, 510, 22, 'The way of looking was changing.', { fill: a, f: F.t, st: 'italic', c: 'ix-enter', d: 700 })}
<g class="ix-enter" style="animation-delay:900ms"><path d="M520 640 H612 M668 640 H760" stroke="${w}" stroke-width="1"/>${fleur(640, 644)}</g>
${T(640, 680, 13, 'ITALY · 14TH TO 16TH CENTURY', { fill: i, f: F.t, ls: 5, a: 'middle', op: .6 })}`;
},

'studio-arc': ({ g, i, a, w }, F) => `${R(0, 0, 1280, 720, g)}
<defs><clipPath id="sac"><circle cx="420" cy="330" r="200"/></clipPath><linearGradient id="sas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6ecf5"/><stop offset="1" stop-color="#b9c6da"/></linearGradient></defs>
<path class="ix-slide" d="M0 0 H560 C480 220 470 500 600 720 H0Z" fill="${a}"/>
<circle class="ix-bloom" cx="160" cy="640" r="60" fill="${w}" opacity=".5"/><circle cx="1180" cy="660" r="90" fill="${w}" opacity=".35"/><circle cx="1230" cy="60" r="22" fill="${a}"/>
<g clip-path="url(#sac)" class="ix-push"><rect x="200" y="110" width="440" height="440" fill="url(#sas)"/>
${[[240, 330, 60], [300, 230, 70], [370, 170, 64], [440, 250, 56], [500, 200, 70], [570, 300, 60], [210, 400, 90], [330, 380, 80], [450, 360, 90], [540, 410, 100]].map(([x, y, bw], k) => `<rect x="${x}" y="${y}" width="${bw}" height="${560 - y}" fill="${k < 6 ? '#7d8ea8' : '#4f6283'}"/><g fill="#e6ecf5" opacity=".55">${[...Array(Math.floor((560 - y) / 26))].map((_, r) => `<rect x="${x + 8}" y="${y + 10 + r * 26}" width="${bw - 16}" height="6"/>`).join('')}</g>`).join('')}</g>
<circle cx="420" cy="330" r="200" fill="none" stroke="${g}" stroke-width="10"/>
<g class="ix-snap" style="animation-delay:600ms"><circle cx="620" cy="330" r="34" fill="${a}" stroke="${g}" stroke-width="6"/><path d="M612 314 L628 330 L612 346" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
${T(740, 230, 15, 'ANNUAL REVIEW', { fill: a, f: F.t, ls: 6, w: 700, c: 'ix-enter' })}
${T(736, 300, 58, 'DESIGN', { fill: i, f: F.d, w: 700, c: 'ix-enter', d: 150 })}${T(736, 360, 46, 'Creative Studio', { fill: i, f: F.d, c: 'ix-enter', d: 250 })}
${['A year of brands, spaces and screens,', 'and the three things we learned.'].map((s, k) => T(740, 420 + k * 30, 19, s, { fill: i, f: F.t, op: .75, c: 'ix-enter', d: 400 + k * 80 })).join('')}
<g class="ix-slide" style="animation-delay:700ms"><rect x="1130" y="470" width="190" height="52" rx="26" fill="${a}"/>${T(1168, 503, 16, 'START', { fill: g, f: F.t, ls: 6, w: 700 })}</g>`,
};
