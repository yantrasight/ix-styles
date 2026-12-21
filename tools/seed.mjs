// One-off: writes the first ten styles (ported from the ImpressDeck skill's craft/styles.md, our own text).
import C from './content.mjs'; import fs from 'node:fs'; import path from 'node:path';
const SHORT = {"occasion":["heritage-ornate","soft-pastel","luxe-minimal","storybook-paper"],"story-book":["storybook-paper","paper-craft","soft-pastel","heritage-ornate"],"document":["editorial-quiet","luxe-minimal","paper-craft"],"identity":["luxe-minimal","editorial-quiet","cinematic-noir","glass-aurora"],"kiosk":["kiosk-bold","glass-aurora","kinetic-type","neon-terminal"],"teach":["soft-pastel","paper-craft","blueprint-night","neon-terminal"],"present":["blueprint-night","cinematic-noir","kinetic-type","glass-aurora","neon-terminal","editorial-quiet"]};
const cats = [
  ['occasion', 'Occasion', 'Weddings, invitations, certificates, cards, celebrations.', 'heritage-ornate'],
  ['story-book', 'Story book', 'Picture-book narratives: cream paper, hand-drawn line, flat colour.', 'storybook-paper'],
  ['document', 'Document', 'Reports, recaps, briefings, brochures that are read.', 'editorial-quiet'],
  ['identity', 'Identity', 'Talking resumes, portfolios, personal and brand showcases.', 'luxe-minimal'],
  ['kiosk', 'Kiosk', 'Unattended looping displays: high contrast, dark, huge type.', 'kiosk-bold'],
  ['teach', 'Teach', 'Explainers and lessons: friendly, step by step.', 'soft-pastel'],
  ['present', 'Present', 'Live talks, pitches and launches with a presenter.', 'blueprint-night'],
];
fs.writeFileSync('categories.json', JSON.stringify({ version: 1, note: 'Category ids match the skill rework (Occasion, Story book, Document, Identity, Kiosk, Teach, Present).', categories: cats.map(([id, name, about, defaultStyle]) => ({ id, name, about, uses: {"occasion":"wedding invitation, birthday, certificate, greeting card","story-book":"children's story, picture book, fable, illustrated tale","document":"meeting recap, report, briefing, brochure","identity":"talking resume, portfolio, personal brand, about me","kiosk":"lobby screen, stand display, signage, event loop","teach":"lesson, explainer, how it works, training","present":"investor pitch, product launch, keynote, strategy talk"}[id], defaultStyle, shortlist: SHORT[id] })) }, null, 2) + '\n');
// id, name, category, ground, ink, accent, glow, display, text, ease, tempo, motion, avoid, tags
const S = [
 ['blueprint-night','Blueprint Night','present','#0d1321','#f1ead8','#f2b84b','#5ec8c0','Poppins','Inter','.45,0,.25,1','calm','Lines draw, nodes pop, one pulse rides along.','Glow on everything; filled boxes.',['technical','dark','diagram','trust']],
 ['editorial-quiet','Editorial Quiet','document','#f6f1e7','#1c1b19','#b3402a',null,'Fraunces','Inter','.33,0,.15,1','slow','Rules draw, headlines settle from a few pixels below.','Shadows, gradients, icons.',['light','serif','calm','print']],
 ['cinematic-noir','Cinematic Noir','present','#0a0a0c','#ece6da','#e0a458','#3f6f7a','Bebas Neue','Inter','.65,0,.35,1','measured','Slow dolly pushes, film grain overlay, long holds.','Bright fills; bounce.',['dark','film','moody','camera']],
 ['kinetic-type','Kinetic Type','present','#ffd400','#111111','#ff3b30',null,'Archivo Black','Archivo','.7,0,.2,1','fast','Words slam and stretch, hard cuts every 0.4 s.','More than two colours; soft easing.',['bold','type','energy','light']],
 ['heritage-ornate','Heritage Ornate','occasion','#3a0f1c','#f5e6c8','#d9a441','#ffcf70','Playfair Display','Lora','.4,0,.2,1','slow','Borders unfurl, lamps flicker softly.','Neon; sans display faces.',['warm','serif','ornament','wedding']],
 ['soft-pastel','Soft Pastel','teach','#fdf0ee','#4a3b47','#e58aa0','#b9e0d0','Fredoka','Nunito','.34,1.4,.64,1','floaty','Blobs breathe, shapes settle with a small overshoot.','Hard black; sharp angles.',['friendly','light','rounded','playful']],
 ['glass-aurora','Glass Aurora','kiosk','#0b1030','#eef2ff','#6ee7f9','#c084fc','Sora','Inter','.22,1,.36,1','drift','Refraction sweeps, slow parallax, two glows at most.','Flat colour; a third glow.',['dark','glass','gradient','modern']],
 ['paper-craft','Paper Craft','teach','#f4e9d8','#2b2118','#e4572e',null,'Rubik','Rubik','.3,1.3,.5,1','tactile','Paper layers fold and slide with a soft shadow.','Gradients; glow.',['light','tactile','playful','layers']],
 ['neon-terminal','Neon Terminal','present','#05070a','#c9f4d0','#39ff88','#0f5132','JetBrains Mono','JetBrains Mono','.45,0,.25,1','stepped','Type-on in steps, a single scan line.','Glitch longer than 3 s; gradients.',['dark','mono','developer','retro']],
 ['storybook-paper','Storybook Paper','story-book','#f7efdc','#3b2f2a','#d9623b','#7fb7a4','Patrick Hand','Nunito','.34,1.3,.64,1','gentle','Lines draw as if inked by hand, flat colour shapes pop in, pages turn.','Gradients; glow; photographic textures.',['light','hand-drawn','flat','children','narrative']],
 ['kiosk-bold','Kiosk Bold','kiosk','#000000','#ffffff','#ffe600',null,'Anton','Inter','.2,0,0,1','steady','Huge words cut in and hold; a slow loop keeps the screen alive from across a room.','Small type; low contrast; more than one accent.',['dark','huge-type','high-contrast','signage','loop']],
 ['luxe-minimal','Luxe Minimal','identity','#0c0b0a','#efe7d8','#c9a96a',null,'Cormorant Garamond','Inter','.25,.1,.25,1','very slow','One shimmer sweeps once, long holds, nothing busy.','Extra colour; busy motion.',['dark','serif','luxury','minimal']],
];
for (const [id,name,category,ground,ink,accent,glow,disp,text,ease,tempo,motion,avoid,tags] of S) {
  const d = path.join('styles', id); fs.mkdirSync(d, { recursive: true });
  const scope = `.ix-style-${id}`;
  const USES = {"blueprint-night":["Technical pitch","Architecture walk-through","Trust-building strategy"],"editorial-quiet":["Meeting recap","Annual report","Briefing"],"cinematic-noir":["Keynote opener","Mood piece","Case study"],"kinetic-type":["Launch teaser","Feature slam","Event promo"],"heritage-ornate":["Wedding invitation","Certificate","Anniversary"],"soft-pastel":["Kids lesson","Friendly explainer","Onboarding"],"glass-aurora":["Product tour","App launch","Lobby loop"],"paper-craft":["How it works","Workshop","Step-by-step lesson"],"neon-terminal":["Developer talk","API launch","Hackathon demo"],"luxe-minimal":["Talking resume","Portfolio","Luxury brand"],"storybook-paper":["Children's story","Fable","Illustrated tale"],"kiosk-bold":["Lobby screen","Event loop","Signage"]};
  const AKA = {"blueprint-night":["blueprint","technical-dark"],"editorial-quiet":["editorial","magazine"],"cinematic-noir":["noir","film-dark"],"kinetic-type":["kinetic","typographic"],"heritage-ornate":["ornate","royal"],"soft-pastel":["pastel","soft"],"glass-aurora":["aurora","glassmorphism"],"paper-craft":["papercraft","cutout"],"neon-terminal":["terminal","hacker"],"luxe-minimal":["luxe","luxury"],"storybook-paper":["storybook","picture-book"],"kiosk-bold":["kiosk","signage"]};
  const meta = { id, name, aka: AKA[id], uses: USES[id], fits: Object.keys(SHORT).filter(k => k !== category && SHORT[k].includes(id)), category, version: '1.0.0', license: 'CC-BY-4.0', author: { name: 'Yantrasight' }, tags,
    summary: motion, palette: { ground, ink, accent, glow }, fonts: { display: disp, text, license: 'OFL (bundle the files in the deck media)' },
    motion: { ease: `cubic-bezier(${ease})`, tempo }, avoid: avoid, requires: { ix: '0.3' } };
  fs.writeFileSync(path.join(d, 'style.json'), JSON.stringify(meta, null, 2) + '\n');
  fs.writeFileSync(path.join(d, 'tokens.css'), `${scope}{--ix-ground:${ground};--ix-ink:${ink};--ix-accent:${accent};--ix-glow:${glow || 'transparent'};--ix-font-display:"${disp}",serif;--ix-font-text:"${text}",sans-serif;--ix-ease:cubic-bezier(${ease});background:var(--ix-ground);color:var(--ix-ink);font-family:var(--ix-font-text)}
${scope} h1,${scope} h2{font-family:var(--ix-font-display);color:var(--ix-ink)}
${scope} .ix-accent{color:var(--ix-accent)}
${scope} .ix-enter{animation:ix-${id}-enter 700ms var(--ix-ease) both}
@keyframes ix-${id}-enter{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){${scope} .ix-enter{animation:none}}
`);
  const c = C[id]; const list = a => a.map(x => '- ' + x).join('\n');
  fs.writeFileSync(path.join(d, 'art-direction.md'), [
    `# ${name}`,
    `## Essence\n${c.essence} Tempo: ${tempo}. Good for: ${USES[id].join(', ').toLowerCase()}. It sets the mood; it does not tell the story, so write the story separately.`,
    `## Not this\n${c.notThis}`,
    `## Colour\nGround ${ground}, ink ${ink}, accent ${accent}${glow ? `, glow ${glow}` : ', no glow'}. ${c.colour} Ink on ground must stay at least 4.5:1.`,
    `## Type\nDisplay ${disp}, text ${text}, both OFL, so bundle the files in the deck. ${c.type}`,
    `## Motion\nCurve cubic-bezier(${ease}), ${tempo} tempo. ${c.motion} Give the single hero moment a different curve. Reduced motion is honoured by the tokens.`,
    `## Sound\n${c.sound}`,
    `## Signature moves\n${list(c.signature)}`,
    `## Pitfalls\n${list(c.pitfalls)}`,
    `## Variation\n${c.variation}`,
  ].join('\n\n') + '\n');
  fs.writeFileSync(path.join(d, 'sample.slide.html'), `<section class="ix-style-${id}" style="width:1280px;height:720px;display:flex;flex-direction:column;justify-content:center;padding:96px;box-sizing:border-box"><p class="ix-accent ix-enter" style="letter-spacing:.2em;text-transform:uppercase;font-size:20px">${category}</p><h1 class="ix-enter" style="font-size:96px;margin:16px 0">${name}</h1><h2 class="ix-enter" style="font-size:32px;font-weight:400;opacity:.8">${motion}</h2></section>\n`);
  fs.writeFileSync(path.join(d, 'preview.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="${ground}"/><rect x="48" y="56" width="64" height="6" fill="${accent}"/><text x="48" y="180" font-size="52" fill="${ink}" font-family="serif">${name}</text><text x="48" y="224" font-size="18" fill="${accent}" font-family="sans-serif">${category}</text>${glow ? `<circle cx="560" cy="80" r="36" fill="${glow}" opacity=".55"/>` : ''}</svg>\n`);
}
