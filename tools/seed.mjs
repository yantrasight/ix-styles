// One-off: writes the first ten styles (ported from the ImpressDeck skill's craft/styles.md, our own text).
import C1 from './content.mjs'; import C2 from './content2.mjs'; import C3 from './content3.mjs'; import C4 from './content4.mjs'; import C5 from './content5.mjs'; import C6 from './content6.mjs'; import C7 from './content7.mjs'; const C = { ...C1, ...C2, ...C3, ...C4, ...C5, ...C6, ...C7 }; import { ART6 } from './art6.mjs'; import { ART7 } from './art7.mjs'; import { master, layoutsHtml } from './master.mjs'; import { GREET, OCC5, RESUME } from './art5.mjs'; import * as A1 from './art.mjs'; const { fam, motionCss } = A1; import { ART2 } from './art2.mjs'; import { ART3 } from './art3.mjs'; import { ART4 } from './art4.mjs'; import B5a from './batch5.mjs'; import B6 from './batch6.mjs'; import B7 from './batch7.mjs'; import B8 from './batch8.mjs'; const B5 = [...B5a, ...B6, ...B7, ...B8]; const ART = { ...A1.ART, ...ART2, ...ART3, ...ART6, ...ART7 }; import fs from 'node:fs'; import path from 'node:path';
const SHORT = {"greetings":[],"occasion":["heritage-ornate","marigold-festive","soft-pastel","luxe-minimal","storybook-paper"],"story-book":["storybook-paper","watercolor-dusk","paper-craft","soft-pastel","heritage-ornate"],"document":["editorial-quiet","swiss-grid","luxe-minimal","paper-craft"],"identity":["luxe-minimal","riso-duotone","editorial-quiet","cinematic-noir","glass-aurora"],"kiosk":["kiosk-bold","departure-board","glass-aurora","kinetic-type","neon-terminal"],"teach":["whiteboard-marker","soft-pastel","paper-craft","blueprint-night","neon-terminal"],"social":["shorts-punch","reel-sunset","caption-clean","kinetic-type"],"present":["blueprint-night","data-ledger","cinematic-noir","kinetic-type","glass-aurora","neon-terminal","editorial-quiet"]};
for (const [id, , cat, fits] of B5) for (const k of [cat, ...fits]) SHORT[k].push(id);
for (const [k, id] of [['identity', 'talking-resume'], ['greetings', 'birthday-confetti']]) SHORT[k] = [id, ...SHORT[k].filter(x => x !== id)];
// The real shape each category is made in. kinds lists the frames a style in that category may use; the first is the default.
const FR = { card45: { kind: 'card', label: 'Card 4:5', width: 1080, height: 1350, orientation: 'portrait' }, card916: { kind: 'card', label: 'Phone card 9:16', width: 1080, height: 1920, orientation: 'portrait' },
  spread: { kind: 'spread', label: 'Picture-book spread, two 8 x 8 in pages', width: 2400, height: 1200, orientation: 'landscape' }, a4: { kind: 'page', label: 'A4 page', width: 2480, height: 3508, orientation: 'portrait' },
  bcard: { kind: 'business-card', label: 'Business card 3.5 x 2 in', width: 1050, height: 600, orientation: 'landscape' }, sign: { kind: 'signage', label: 'Signage 1080p landscape', width: 1920, height: 1080, orientation: 'landscape' },
  slide: { kind: 'slide', label: 'Slide 16:9', width: 1920, height: 1080, orientation: 'landscape' }, greet: { kind: 'greeting-card', label: 'Greeting card 5 x 7 in', width: 1500, height: 2100, orientation: 'portrait' }, resume: { kind: 'page', label: 'A4 resume page', width: 2480, height: 3508, orientation: 'portrait' },
  v916: { kind: 'vertical-video', label: 'Vertical video 9:16', width: 1080, height: 1920, orientation: 'portrait' } };
const CATFRAME = { greetings: ['greet', 'card45'], occasion: ['card45', 'card916'], 'story-book': ['spread'], document: ['a4'], identity: ['resume', 'bcard'], kiosk: ['sign'], teach: ['slide'], social: ['v916'], present: ['slide'] };
const cats = [
  ['greetings', 'Greetings', 'Cards to send: birthdays, festivals, thank-you, get-well, congratulations.', 'birthday-confetti'],
  ['occasion', 'Occasion', 'Weddings, invitations, parties, certificates, celebrations.', 'heritage-ornate'],
  ['story-book', 'Story book', 'Picture-book narratives: cream paper, hand-drawn line, flat colour.', 'storybook-paper'],
  ['document', 'Document', 'Reports, recaps, briefings, brochures that are read.', 'editorial-quiet'],
  ['identity', 'Identity', 'Talking resumes, portfolios, personal and brand showcases.', 'talking-resume'],
  ['kiosk', 'Kiosk', 'Unattended looping displays: high contrast, dark, huge type.', 'kiosk-bold'],
  ['teach', 'Teach', 'Explainers and lessons: friendly, step by step.', 'whiteboard-marker'],
  ['social', 'Social', 'Vertical short video: YouTube Shorts, Reels, TikTok. Big captions, fast hooks, thumb-safe.', 'shorts-punch'],
  ['present', 'Present', 'Live talks, pitches and launches with a presenter.', 'blueprint-night'],
];
// id, name, category, ground, ink, accent, glow, display, text, ease, tempo, motion, avoid, tags
const S = [
 ['shorts-punch','Shorts Punch','social','#101010','#ffffff','#ffdd00',null,'Anton','Inter','.2,.9,.3,1.2','fast','Huge captions snap in on the beat, one yellow word carries the point.','Small type; a second accent; captions in the app button zones.',['dark','vertical','captions','shorts','high-contrast']],
 ['reel-sunset','Reel Sunset','social','#2a0a3d','#fff4ea','#ff7a59','#ff3d81','Poppins','Inter','.22,1,.36,1','drift','Slow push-in, a glow that swells on the key line, soft whip cuts.','Text on the brightest light; two glows.',['dark','vertical','gradient','lifestyle','warm']],
 ['caption-clean','Caption Clean','social','#f7f5f0','#141414','#0a5bd8',null,'Montserrat','Inter','.3,0,.2,1','snappy','Captions rise in quietly, a blue marker draws under the key word.','Emoji walls; more than two lines; one-second captions.',['light','vertical','captions','explainer','clean']],
 ['blueprint-night','Blueprint','present','#1f4f8f','#f2f6fc','#ffe9a8','#a9c4e6','Architects Daughter','Courier Prime','.45,0,.25,1','calm','Prussian-blue drafting paper; white hand-drafted lines draw themselves, with dimension lines and hand-lettered notes.','Neon glow; dark navy dashboards; clean vector icons.',['technical','retro','architecture','diagram','trust']],
 ['editorial-quiet','Editorial Quiet','document','#f6f1e7','#1c1b19','#b3402a',null,'Fraunces','Inter','.33,0,.15,1','slow','Rules draw, headlines settle from a few pixels below.','Shadows, gradients, icons.',['light','serif','calm','print']],
 ['cinematic-noir','Cinematic Noir','present','#0a0a0c','#ece6da','#e0a458','#3f6f7a','Bebas Neue','Inter','.65,0,.35,1','measured','Slow dolly pushes, film grain overlay, long holds.','Bright fills; bounce.',['dark','film','moody','camera']],
 ['kinetic-type','Kinetic Type','present','#ffd400','#111111','#ff3b30',null,'Archivo Black','Archivo','.7,0,.2,1','fast','Words slam and stretch, hard cuts every 0.4 s.','More than two colours; soft easing.',['bold','type','energy','light']],
 ['heritage-ornate','Heritage Ornate','occasion','#3a0f1c','#f5e6c8','#d9a441','#ffcf70','Playfair Display','Lora','.4,0,.2,1','slow','Borders unfurl, lamps flicker softly.','Neon; sans display faces.',['warm','serif','ornament','wedding']],
 ['soft-pastel','Soft Pastel','teach','#fdf0ee','#4a3b47','#e58aa0','#b9e0d0','Fredoka','Nunito','.34,1.4,.64,1','floaty','Blobs breathe, shapes settle with a small overshoot.','Hard black; sharp angles.',['friendly','light','rounded','playful']],
 ['glass-aurora','Glass Aurora','present','#0b1030','#eef2ff','#6ee7f9','#c084fc','Sora','Inter','.22,1,.36,1','drift','Refraction sweeps, slow parallax, two glows at most.','Flat colour; a third glow.',['dark','glass','gradient','modern']],
 ['paper-craft','Paper Craft','teach','#f4e9d8','#2b2118','#e4572e',null,'Rubik','Rubik','.3,1.3,.5,1','tactile','Paper layers fold and slide with a soft shadow.','Gradients; glow.',['light','tactile','playful','layers']],
 ['neon-terminal','Neon Terminal','present','#05070a','#c9f4d0','#39ff88','#0f5132','JetBrains Mono','JetBrains Mono','.45,0,.25,1','stepped','Type-on in steps, a single scan line.','Glitch longer than 3 s; gradients.',['dark','mono','developer','retro']],
 ['storybook-paper','Storybook Paper','story-book','#f7efdc','#3b2f2a','#d9623b','#7fb7a4','Patrick Hand','Nunito','.34,1.3,.64,1','gentle','Lines draw as if inked by hand, flat colour shapes pop in, pages turn.','Gradients; glow; photographic textures.',['light','hand-drawn','flat','children','narrative']],
 ['kiosk-bold','Kiosk Bold','kiosk','#000000','#ffffff','#ffe600',null,'Anton','Inter','.2,0,0,1','steady','Huge words cut in and hold; a slow loop keeps the screen alive from across a room.','Small type; low contrast; more than one accent.',['dark','huge-type','high-contrast','signage','loop']],
 ['marigold-festive','Marigold Festive','occasion','#fff3d6','#4a1d0a','#e8590c','#f2a900','Yatra One','Mukta','.4,0,.2,1','warm','Rangoli motifs bloom outward, garlands sway, lamps light one by one.','Random clip-art motifs; cold blues.',['warm','festive','saffron','wedding','ornament']],
 ['watercolor-dusk','Watercolor Dusk','story-book','#f4f1ea','#2f3a4a','#c4577a','#7aa6c9','Caveat','Quicksand','.3,0,.2,1','slow','Washes of colour spread on paper, pencil lines draw first, scenes dissolve into each other.','Crisp vector outlines; fast cuts.',['light','painted','dreamy','narrative','soft']],
 ['swiss-grid','Swiss Grid','document','#f2f2ee','#111111','#d4001a',null,'Archivo','Inter','.5,0,.1,1','exact','Rules draw the grid, content snaps to columns, one red flag marks the finding.','Centred text; a second accent; off-grid placement.',['light','grid','sans','precise','report']],
 ['riso-duotone','Riso Duotone','identity','#f5efe3','#1f2a7a','#ff4f64',null,'Bricolage Grotesque','DM Sans','.3,1.2,.5,1','playful','Two inks stamp on cream stock with a small misregistration; halftone dots grow into images.','A third ink; smooth gradients.',['light','print','zine','playful','duotone']],
 ['departure-board','Departure Board','kiosk','#0b0d10','#ffb000','#ffffff',null,'Share Tech Mono','Share Tech Mono','.4,0,.2,1','stepped','Rows flip character by character, hold, then reset on a clean loop.','Proportional fonts; heavy glow; more than eight rows.',['dark','board','signage','loop','mono']],
 ['whiteboard-marker','Whiteboard Marker','teach','#fbfbf8','#1d2b3a','#1f77d0','#2e9e5b','Caveat','Nunito','.4,0,.2,1','human','Lines draw as the voice explains, arrows follow, an eraser wipe clears the board.','Perfect vector lines; more than three marker colours.',['light','explainer','hand-drawn','teaching','friendly']],
 ['data-ledger','Data Ledger','present','#f7f4ec','#1b1f27','#0b6e4f',null,'DM Serif Display','IBM Plex Sans','.3,0,.2,1','measured','Context draws in grey, the highlighted series draws in green, numbers count up.','3D charts; more than one highlight colour.',['light','data','serif','investor','charts']],
 ['luxe-minimal','Luxe Minimal','identity','#0c0b0a','#efe7d8','#c9a96a',null,'Cormorant Garamond','Inter','.25,.1,.25,1','very slow','One shimmer sweeps once, long holds, nothing busy.','Extra colour; busy motion.',['dark','serif','luxury','minimal']],
];
// Styles made with the style creator: one specs/<id>.json (+ specs/<id>.svg art) each, no code edits.
const SPEC = {}; for (const f of fs.existsSync('specs') ? fs.readdirSync('specs').filter(n => n.endsWith('.json')).sort() : []) {
  const p = JSON.parse(fs.readFileSync(path.join('specs', f), 'utf8')), { ground, ink, accent, glow } = p.palette;
  B5.push([p.id, p.name, p.category, [], ground, ink, accent, glow || null, p.fonts.display, p.fonts.text, p.ease || '.3,0,.2,1', p.tempo || 'calm', p.summary, p.avoid, p.tags, p.uses, p.aka]);
  C[p.id] = p.art_direction; SPEC[p.id] = p; SHORT[p.category].push(p.id);
  const svg = fs.readFileSync(path.join('specs', p.id + '.svg'), 'utf8');
  ART[p.id] = (col, F) => svg.replace(/\{\{(ground|ink|accent|glow|display|text)\}\}/g, (_, k) => ({ ground: col.g, ink: col.i, accent: col.a, glow: col.w, display: F.d, text: F.t })[k]);
}
const X = {}; for (const r of B5) { const [id,name,category,,ground,ink,accent,glow,disp,text,ease,tempo,summary,avoid,tags,uses,aka] = r; S.push([id,name,category,ground,ink,accent,glow,disp,text,ease,tempo,summary,avoid,tags]); X[id] = { uses, aka }; }
// Draw a style in a category's frame. Returns null when there is no honest drawing for that shape.
function render(id, cat, col, F) {
  const kinds = CATFRAME[cat], out = (fk, vb, svg) => ({ frame: FR[fk], vb, svg });
  if (GREET[id]) return cat === 'greetings' ? out('greet', [0, 0, 1000, 1400], GREET[id](col, F)) : null;
  if (OCC5[id]) return cat === 'occasion' || cat === 'greetings' ? out('card45', [0, 0, 1080, 1350], OCC5[id](col, F)) : null;
  if (RESUME[id]) return cat === 'identity' ? out('resume', [0, 0, 840, 1188], RESUME[id](col, F)) : null;
  if (cat === 'greetings') return null;
  if (cat === 'occasion' || cat === 'document') {
    if (ART4[id]) return out(cat === 'occasion' ? 'card45' : 'a4', cat === 'occasion' ? [0, 0, 1080, 1350] : [0, 0, 840, 1188], ART4[id](col, F));
    if (cat === 'occasion' && ART[id]) { A1.setMode('portrait'); const svg = ART[id](col, F); const used = A1.phoneUsed; A1.setMode('landscape'); if (used) return out('card916', [0, 0, 405, 720], svg); }
    return null;
  }
  if (cat === 'social') {
    if (ART4[id]) return out('v916', [0, 0, 405, 720], ART4[id](col, F));
    A1.setMode('portrait'); const svg = ART[id](col, F); const used = A1.phoneUsed; A1.setMode('landscape');
    return used ? out('v916', [0, 0, 405, 720], svg) : null;
  }
  A1.setMode('landscape'); const svg = ART[id](col, F); if (A1.phoneUsed) return null; // a phone drawing has no honest landscape form
  if (cat === 'story-book') return out('spread', [-80, 0, 1440, 720], `<rect x="-80" y="0" width="1440" height="720" fill="${col.g}"/>${svg}<defs><linearGradient id="gut" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect x="610" y="0" width="60" height="720" fill="url(#gut)"/>`);
  if (cat === 'identity') return out('bcard', [10, 0, 1260, 720], svg);
  return out(kinds[0], [0, 0, 1280, 720], svg);
}
const svgFile = r => { const [, , w, h] = r.vb, sc = Math.min(640 / w, 640 / h); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r.vb.join(' ')}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}">${r.svg}</svg>\n`; };
for (const [id,name,category,ground,ink,accent,glow,disp,text,ease,tempo,motion,avoid,tags] of S) {
  const d = path.join('styles', id); fs.mkdirSync(d, { recursive: true });
  const scope = `.ix-style-${id}`;
  const USES = {'shorts-punch':['Hook clip','Tip in 30 seconds','Promo teaser'],'reel-sunset':['Travel reel','Lifestyle story','Behind the scenes'],'caption-clean':['Quick tip','Talking-head explainer','How-to short'],'marigold-festive':['Wedding invitation','Festival greeting','Housewarming'],'watercolor-dusk':['Bedtime story','Memoir','Illustrated tale'],'swiss-grid':['Report','Briefing','Quarterly review'],'riso-duotone':['Portfolio','Personal intro','Creative profile'],'departure-board':['Event schedule','Lobby info','Venue loop'],'whiteboard-marker':['Onboarding','Training','Concept explainer'],'data-ledger':['Investor update','Strategy review','Evidence-led talk'],"blueprint-night":["Architecture and property pitch","Engineering walk-through","How it is built"],"editorial-quiet":["Meeting recap","Annual report","Briefing"],"cinematic-noir":["Keynote opener","Mood piece","Case study"],"kinetic-type":["Launch teaser","Feature slam","Event promo"],"heritage-ornate":["Wedding invitation","Certificate","Anniversary"],"soft-pastel":["Kids lesson","Friendly explainer","Onboarding"],"glass-aurora":["Product tour","App launch","Lobby loop"],"paper-craft":["How it works","Workshop","Step-by-step lesson"],"neon-terminal":["Developer talk","API launch","Hackathon demo"],"luxe-minimal":["Talking resume","Portfolio","Luxury brand"],"storybook-paper":["Children's story","Fable","Illustrated tale"],"kiosk-bold":["Lobby screen","Event loop","Signage"]};
  const AKA = {'shorts-punch':['shorts','punch','tiktok-caption'],'reel-sunset':['reel','sunset','lifestyle-reel'],'caption-clean':['captions','clean-vertical','tip-card'],'marigold-festive':['marigold','rangoli','festive'],'watercolor-dusk':['watercolor','watercolour','dusk'],'swiss-grid':['swiss','international-style','grid'],'riso-duotone':['riso','risograph','zine'],'departure-board':['flipboard','split-flap','station'],'whiteboard-marker':['whiteboard','marker','sketch-explainer'],'data-ledger':['ledger','data-story','annual-report'],"blueprint-night":["blueprint","blueprint-night","cyanotype","retro-blueprint","architect"],"editorial-quiet":["editorial","magazine"],"cinematic-noir":["noir","film-dark"],"kinetic-type":["kinetic","typographic"],"heritage-ornate":["ornate","royal"],"soft-pastel":["pastel","soft"],"glass-aurora":["aurora","glassmorphism"],"paper-craft":["papercraft","cutout"],"neon-terminal":["terminal","hacker"],"luxe-minimal":["luxe","luxury"],"storybook-paper":["storybook","picture-book"],"kiosk-bold":["kiosk","signage"]};
  if (X[id]) { USES[id] = X[id].uses; AKA[id] = X[id].aka; }
  const meta = { id, name, aka: AKA[id], uses: USES[id], fits: Object.keys(SHORT).filter(k => k !== category && SHORT[k].includes(id)), category, version: ({ 'blueprint-night': '1.1.0' })[id] || '1.0.0', status: 'verified', license: 'CC-BY-4.0', author: { name: 'Yantrasight' }, tags,
    summary: motion, palette: { ground, ink, accent, glow }, fonts: { display: disp, text, license: 'OFL, bundled in fonts/' },
    motion: { ease: `cubic-bezier(${ease})`, tempo }, avoid: avoid, requires: { ix: '0.3' } };
  const M = master(id, { ground, ink, accent, glow }, disp, { content: C[id], tempo, avoid, master: SPEC[id] && SPEC[id].master }); meta.master = M.json;
  fs.writeFileSync(path.join(d, 'tokens.css'), `${scope}{--ix-ground:${ground};--ix-ink:${ink};--ix-accent:${accent};--ix-glow:${glow || 'transparent'};--ix-font-display:${fam(disp)};--ix-font-text:${fam(text)};--ix-ease:cubic-bezier(${ease});background:var(--ix-ground);color:var(--ix-ink);font-family:var(--ix-font-text)}
${scope} h1,${scope} h2{font-family:var(--ix-font-display);color:var(--ix-ink)}
${scope} .ix-accent{color:var(--ix-accent)}
${scope} .ix-enter{animation:ix-${id}-enter 700ms var(--ix-ease) both}
@keyframes ix-${id}-enter{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){${scope} .ix-enter{animation:none}}
` + motionCss(id, ease, tempo) + M.css);
  fs.writeFileSync(path.join(d, 'layouts.html'), layoutsHtml(id, name, M.json));
  const c = C[id]; const list = a => a.map(x => '- ' + x).join('\n');
  fs.writeFileSync(path.join(d, 'art-direction.md'), [
    `# ${name}`,
    `## Essence\n${c.essence} Tempo: ${tempo}. Good for: ${USES[id].join(', ').toLowerCase()}. It sets the mood; it does not tell the story, so write the story separately.`,
    `## Not this\n${c.notThis}`,
    `## Colour\nGround ${ground}, ink ${ink}, accent ${accent}${glow ? `, glow ${glow}` : ', no glow'}. ${c.colour} Ink on ground must stay at least 4.5:1.`,
    `## Type\nDisplay ${disp}, text ${text}, both OFL and bundled with the style, so they show offline. ${c.type}`,
    `## Motion\nCurve cubic-bezier(${ease}), ${tempo} tempo. ${c.motion} Give the single hero moment a different curve. Reduced motion is honoured by the tokens.`,
    `## Sound\n${c.sound}`,
    `## Signature moves\n${list(c.signature)}`,
    `## Pitfalls\n${list(c.pitfalls)}`,
    `## Variation\n${c.variation}`,
  ].join('\n\n') + '\n');
  const F = { d: fam(disp).replace(/"/g, "'"), t: fam(text).replace(/"/g, "'") }, col = { g: ground, i: ink, a: accent, w: glow || accent };
  const prim = render(id, category, col, F);
  if (!prim) throw new Error(`${id}: no drawing in the ${category} frame`);
  const variants = {};
  for (const k of meta.fits) { const v = render(id, k, col, F); if (v) { variants[k] = v.frame; fs.writeFileSync(path.join(d, `preview.${k}.svg`), svgFile(v)); } else SHORT[k] = SHORT[k].filter(x => x !== id); }
  meta.fits = meta.fits.filter(k => variants[k]);
  for (const f of fs.readdirSync(d)) if (/^preview\..+\.svg$/.test(f) && !variants[f.slice(8, -4)]) fs.rmSync(path.join(d, f));
  meta.frame = prim.frame; if (Object.keys(variants).length) meta.variants = variants;
  fs.writeFileSync(path.join(d, 'style.json'), JSON.stringify(meta, null, 2) + '\n');
  const [, , vw, vh] = prim.vb, sc = Math.min(1280 / vw, 1280 / vh), W = Math.round(vw * sc), H = Math.round(vh * sc);
  fs.writeFileSync(path.join(d, 'sample.slide.html'), `<section class="ix-style-${id}" style="width:${W}px;height:${H}px;margin:0;overflow:hidden"><svg viewBox="${prim.vb.join(' ')}" width="${W}" height="${H}" role="img" aria-label="${name}: ${category} sample, ${prim.frame.label}">${prim.svg}</svg></section>\n`);
  fs.writeFileSync(path.join(d, 'preview.svg'), svgFile(prim));
}
fs.writeFileSync('categories.json', JSON.stringify({ version: 1, note: 'Category ids match the skill rework (Greetings, Occasion, Story book, Document, Identity, Kiosk, Teach, Social, Present).', categories: cats.map(([id, name, about, defaultStyle]) => ({ id, name, about, frame: FR[CATFRAME[id][0]], frames: [...new Set(CATFRAME[id].map(k => FR[k].kind))], uses: {"greetings":"birthday card, Diwali, Eid, Christmas, Pongal, thank-you, get-well, congratulations","occasion":"wedding invitation, party invite, certificate, save the date","story-book":"children's story, picture book, fable, illustrated tale","document":"meeting recap, report, briefing, brochure","identity":"talking resume, portfolio, personal brand, about me","kiosk":"lobby screen, stand display, signage, event loop","teach":"lesson, explainer, how it works, training","social":"YouTube Shorts, Instagram Reels, TikTok, vertical promo, tip clip","present":"investor pitch, product launch, keynote, strategy talk"}[id], defaultStyle, shortlist: SHORT[id] })) }, null, 2) + '\n');
