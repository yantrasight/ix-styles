// One-off: writes the first ten styles (ported from the ImpressDeck skill's craft/styles.md, our own text).
import C1 from './content.mjs'; import C2 from './content2.mjs'; import C3 from './content3.mjs'; import C4 from './content4.mjs'; const C = { ...C1, ...C2, ...C3, ...C4 }; import { ART as ART1, fam, motionCss } from './art.mjs'; import { ART2 } from './art2.mjs'; import B5 from './batch5.mjs'; const ART = { ...ART1, ...ART2 }; import fs from 'node:fs'; import path from 'node:path';
const SHORT = {"occasion":["heritage-ornate","marigold-festive","soft-pastel","luxe-minimal","storybook-paper"],"story-book":["storybook-paper","watercolor-dusk","paper-craft","soft-pastel","heritage-ornate"],"document":["editorial-quiet","swiss-grid","luxe-minimal","paper-craft"],"identity":["luxe-minimal","riso-duotone","editorial-quiet","cinematic-noir","glass-aurora"],"kiosk":["kiosk-bold","departure-board","glass-aurora","kinetic-type","neon-terminal"],"teach":["whiteboard-marker","soft-pastel","paper-craft","blueprint-night","neon-terminal"],"social":["shorts-punch","reel-sunset","caption-clean","kinetic-type"],"present":["blueprint-night","data-ledger","cinematic-noir","kinetic-type","glass-aurora","neon-terminal","editorial-quiet"]};
for (const [id, , cat, fits] of B5) for (const k of [cat, ...fits]) SHORT[k].push(id);
const cats = [
  ['occasion', 'Occasion', 'Weddings, invitations, certificates, cards, celebrations.', 'heritage-ornate'],
  ['story-book', 'Story book', 'Picture-book narratives: cream paper, hand-drawn line, flat colour.', 'storybook-paper'],
  ['document', 'Document', 'Reports, recaps, briefings, brochures that are read.', 'editorial-quiet'],
  ['identity', 'Identity', 'Talking resumes, portfolios, personal and brand showcases.', 'luxe-minimal'],
  ['kiosk', 'Kiosk', 'Unattended looping displays: high contrast, dark, huge type.', 'kiosk-bold'],
  ['teach', 'Teach', 'Explainers and lessons: friendly, step by step.', 'whiteboard-marker'],
  ['social', 'Social', 'Vertical short video: YouTube Shorts, Reels, TikTok. Big captions, fast hooks, thumb-safe.', 'shorts-punch'],
  ['present', 'Present', 'Live talks, pitches and launches with a presenter.', 'blueprint-night'],
];
fs.writeFileSync('categories.json', JSON.stringify({ version: 1, note: 'Category ids match the skill rework (Occasion, Story book, Document, Identity, Kiosk, Teach, Social, Present).', categories: cats.map(([id, name, about, defaultStyle]) => ({ id, name, about, uses: {"occasion":"wedding invitation, birthday, certificate, greeting card","story-book":"children's story, picture book, fable, illustrated tale","document":"meeting recap, report, briefing, brochure","identity":"talking resume, portfolio, personal brand, about me","kiosk":"lobby screen, stand display, signage, event loop","teach":"lesson, explainer, how it works, training","social":"YouTube Shorts, Instagram Reels, TikTok, vertical promo, tip clip","present":"investor pitch, product launch, keynote, strategy talk"}[id], defaultStyle, shortlist: SHORT[id] })) }, null, 2) + '\n');
// id, name, category, ground, ink, accent, glow, display, text, ease, tempo, motion, avoid, tags
const S = [
 ['shorts-punch','Shorts Punch','social','#101010','#ffffff','#ffdd00',null,'Anton','Inter','.2,.9,.3,1.2','fast','Huge captions snap in on the beat, one yellow word carries the point.','Small type; a second accent; captions in the app button zones.',['dark','vertical','captions','shorts','high-contrast']],
 ['reel-sunset','Reel Sunset','social','#2a0a3d','#fff4ea','#ff7a59','#ff3d81','Poppins','Inter','.22,1,.36,1','drift','Slow push-in, a glow that swells on the key line, soft whip cuts.','Text on the brightest light; two glows.',['dark','vertical','gradient','lifestyle','warm']],
 ['caption-clean','Caption Clean','social','#f7f5f0','#141414','#0a5bd8',null,'Montserrat','Inter','.3,0,.2,1','snappy','Captions rise in quietly, a blue marker draws under the key word.','Emoji walls; more than two lines; one-second captions.',['light','vertical','captions','explainer','clean']],
 ['blueprint-night','Blueprint Night','present','#0d1321','#f1ead8','#f2b84b','#5ec8c0','Poppins','Inter','.45,0,.25,1','calm','Lines draw, nodes pop, one pulse rides along.','Glow on everything; filled boxes.',['technical','dark','diagram','trust']],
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
const X = {}; for (const r of B5) { const [id,name,category,,ground,ink,accent,glow,disp,text,ease,tempo,summary,avoid,tags,uses,aka] = r; S.push([id,name,category,ground,ink,accent,glow,disp,text,ease,tempo,summary,avoid,tags]); X[id] = { uses, aka }; }
for (const [id,name,category,ground,ink,accent,glow,disp,text,ease,tempo,motion,avoid,tags] of S) {
  const d = path.join('styles', id); fs.mkdirSync(d, { recursive: true });
  const scope = `.ix-style-${id}`;
  const USES = {'shorts-punch':['Hook clip','Tip in 30 seconds','Promo teaser'],'reel-sunset':['Travel reel','Lifestyle story','Behind the scenes'],'caption-clean':['Quick tip','Talking-head explainer','How-to short'],'marigold-festive':['Wedding invitation','Festival greeting','Housewarming'],'watercolor-dusk':['Bedtime story','Memoir','Illustrated tale'],'swiss-grid':['Report','Briefing','Quarterly review'],'riso-duotone':['Portfolio','Personal intro','Creative profile'],'departure-board':['Event schedule','Lobby info','Venue loop'],'whiteboard-marker':['Onboarding','Training','Concept explainer'],'data-ledger':['Investor update','Strategy review','Evidence-led talk'],"blueprint-night":["Technical pitch","Architecture walk-through","Trust-building strategy"],"editorial-quiet":["Meeting recap","Annual report","Briefing"],"cinematic-noir":["Keynote opener","Mood piece","Case study"],"kinetic-type":["Launch teaser","Feature slam","Event promo"],"heritage-ornate":["Wedding invitation","Certificate","Anniversary"],"soft-pastel":["Kids lesson","Friendly explainer","Onboarding"],"glass-aurora":["Product tour","App launch","Lobby loop"],"paper-craft":["How it works","Workshop","Step-by-step lesson"],"neon-terminal":["Developer talk","API launch","Hackathon demo"],"luxe-minimal":["Talking resume","Portfolio","Luxury brand"],"storybook-paper":["Children's story","Fable","Illustrated tale"],"kiosk-bold":["Lobby screen","Event loop","Signage"]};
  const AKA = {'shorts-punch':['shorts','punch','tiktok-caption'],'reel-sunset':['reel','sunset','lifestyle-reel'],'caption-clean':['captions','clean-vertical','tip-card'],'marigold-festive':['marigold','rangoli','festive'],'watercolor-dusk':['watercolor','watercolour','dusk'],'swiss-grid':['swiss','international-style','grid'],'riso-duotone':['riso','risograph','zine'],'departure-board':['flipboard','split-flap','station'],'whiteboard-marker':['whiteboard','marker','sketch-explainer'],'data-ledger':['ledger','data-story','annual-report'],"blueprint-night":["blueprint","technical-dark"],"editorial-quiet":["editorial","magazine"],"cinematic-noir":["noir","film-dark"],"kinetic-type":["kinetic","typographic"],"heritage-ornate":["ornate","royal"],"soft-pastel":["pastel","soft"],"glass-aurora":["aurora","glassmorphism"],"paper-craft":["papercraft","cutout"],"neon-terminal":["terminal","hacker"],"luxe-minimal":["luxe","luxury"],"storybook-paper":["storybook","picture-book"],"kiosk-bold":["kiosk","signage"]};
  if (X[id]) { USES[id] = X[id].uses; AKA[id] = X[id].aka; }
  const meta = { id, name, aka: AKA[id], uses: USES[id], fits: Object.keys(SHORT).filter(k => k !== category && SHORT[k].includes(id)), category, version: '1.0.0', status: 'verified', license: 'CC-BY-4.0', author: { name: 'Yantrasight' }, tags,
    summary: motion, palette: { ground, ink, accent, glow }, fonts: { display: disp, text, license: 'OFL (bundle the files in the deck media)' },
    motion: { ease: `cubic-bezier(${ease})`, tempo }, avoid: avoid, requires: { ix: '0.3' } };
  fs.writeFileSync(path.join(d, 'style.json'), JSON.stringify(meta, null, 2) + '\n');
  fs.writeFileSync(path.join(d, 'tokens.css'), `${scope}{--ix-ground:${ground};--ix-ink:${ink};--ix-accent:${accent};--ix-glow:${glow || 'transparent'};--ix-font-display:${fam(disp)};--ix-font-text:${fam(text)};--ix-ease:cubic-bezier(${ease});background:var(--ix-ground);color:var(--ix-ink);font-family:var(--ix-font-text)}
${scope} h1,${scope} h2{font-family:var(--ix-font-display);color:var(--ix-ink)}
${scope} .ix-accent{color:var(--ix-accent)}
${scope} .ix-enter{animation:ix-${id}-enter 700ms var(--ix-ease) both}
@keyframes ix-${id}-enter{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){${scope} .ix-enter{animation:none}}
` + motionCss(id, ease, tempo));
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
  const F = { d: fam(disp).replace(/"/g, "'"), t: fam(text).replace(/"/g, "'") };
  const art = ART[id]({ g: ground, i: ink, a: accent, w: glow || accent }, F);
  fs.writeFileSync(path.join(d, 'sample.slide.html'), `<section class="ix-style-${id}" style="width:1280px;height:720px;margin:0;overflow:hidden"><svg viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${name}: ${category} sample">${art}</svg></section>\n`);
  fs.writeFileSync(path.join(d, 'preview.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="640" height="360">${art}</svg>\n`);
}
