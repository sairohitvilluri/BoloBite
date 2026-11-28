// BoloBite — voice-only food ordering prototype (demo data, no real orders or payments)
'use strict';
const $ = s => document.querySelector(s);
const el = { mic: $('#mic'), say: $('#say'), heard: $('#heard'), hint: $('#hint'), card: $('#card'), hello: $('#hello'), track: $('#track'), wave: $('#wave'), lang: $('#lang') };

// ---------- demo data (fictional restaurants and prices) ----------
const RESTAURANTS = [
  { id: 'nawab', name: "Nawab's Biryani House", cuisine: 'Biryani · North Indian', aliases: ['nawab', 'nawabs', "nawab's", 'navab', 'navabs', 'nawaab', 'नवाब', 'నవాబ్'], branches: [{ area: 'Madhapur', km: 1.2, eta: 35 }, { area: 'Kondapur', km: 3.4, eta: 45 }],
    menu: ['chicken biryani', 'butter naan', 'paneer tikka roll'] },
  { id: 'udupi', name: 'Udupi Tiffin Corner', cuisine: 'South Indian · Tiffins', aliases: ['udupi', 'udipi', 'south indian', 'tiffin', 'tiffins', 'उडुपी', 'साउथ इंडियन', 'ఉడుపి', 'సౌత్ ఇండియన్', 'టిఫిన్'], branches: [{ area: 'Madhapur', km: 0.8, eta: 25 }],
    menu: ['masala dosa', 'filter coffee', 'parotta'] },
  { id: 'burger', name: 'Burger Heaven', cuisine: 'Burgers · Fries · Shakes', aliases: ['burger heaven', 'burger haven', 'burgerheaven', 'बर्गर हेवन', 'బర్గర్ హెవెన్'], branches: [{ area: 'Hitech City', km: 1.6, eta: 30 }],
    menu: ['classic burger', 'cheese burger', 'chicken burger', 'french fries', 'chocolate shake'] },
  { id: 'pizza', name: 'Slice of Naples', cuisine: 'Pizza · Pasta', aliases: ['slice of naples', 'naples', 'slice', 'pizza place'], branches: [{ area: 'Jubilee Hills', km: 2.9, eta: 40 }],
    menu: ['margherita pizza', 'farmhouse pizza', 'garlic bread', 'white sauce pasta'] },
  { id: 'wok', name: 'Wok Express', cuisine: 'Chinese · Indo-Chinese', aliases: ['wok express', 'wok', 'chinese'], branches: [{ area: 'Kondapur', km: 2.2, eta: 35 }],
    menu: ['veg fried rice', 'chicken noodles', 'gobi manchurian', 'chilli chicken'] },
  { id: 'chai', name: 'Chai Point Corner', cuisine: 'Chai · Snacks', aliases: ['chai point', 'chai corner', 'chai', 'chai point corner'], branches: [{ area: 'Madhapur', km: 0.6, eta: 20 }],
    menu: ['masala chai', 'samosa', 'vada pav', 'bun maska'] },
];
const DISHES = {
  'chicken biryani': { price: 280, aliases: ['chicken biryani', 'chicken biriyani', 'chicken biriani', 'biryani', 'biriyani', 'biriani', 'chicken briyani', 'briyani', 'चिकन बिरयानी', 'बिरयानी', 'बिर्यानी', 'చికెన్ బిర్యానీ', 'బిర్యానీ', 'బిరియాని'], options: { q: 'Regular or family pack?', choices: { regular: 0, 'family pack': 170 } } },
  'butter naan': { veg: true, price: 60, aliases: ['butter naan', 'butter nan', 'butter nann', 'naan', 'nan', 'बटर नान', 'नान', 'బటర్ నాన్', 'నాన్'] },
  'paneer tikka roll': { veg: true, price: 150, aliases: ['paneer tikka roll', 'panir tikka roll', 'paneer roll', 'panir roll', 'पनीर टिक्का रोल', 'पनीर रोल', 'పనీర్ రోల్'] },
  'masala dosa': { veg: true, price: 90, aliases: ['masala dosa', 'masala dosai', 'masala dose', 'dosa', 'dosai', 'dose', 'मसाला डोसा', 'डोसा', 'మసాలా దోస', 'దోస', 'దోశ'] },
  'filter coffee': { veg: true, price: 40, aliases: ['filter coffee', 'filter kaapi', 'filter kapi', 'coffee', 'kaapi', 'kapi', 'फ़िल्टर कॉफ़ी', 'फिल्टर कॉफी', 'कॉफ़ी', 'कॉफी', 'ఫిల్టర్ కాఫీ', 'కాఫీ'] },
  'parotta': { veg: true, price: 70, aliases: ['parotta', 'paratha', 'porotta', 'parota', 'पराठा', 'పరోటా'] },
  'classic burger': { veg: true, price: 149, aliases: ['classic burger', 'veg burger', 'burger', 'burgers', 'बर्गर', 'బర్గర్'] },
  'cheese burger': { veg: true, price: 179, aliases: ['cheese burger', 'cheeseburger', 'चीज़ बर्गर', 'చీజ్ బర్గర్'] },
  'chicken burger': { price: 199, aliases: ['chicken burger', 'चिकन बर्गर', 'చికెన్ బర్గర్'] },
  'french fries': { veg: true, price: 99, aliases: ['french fries', 'fries', 'finger chips', 'फ्राइज़', 'ఫ్రైస్'] },
  'chocolate shake': { veg: true, price: 129, aliases: ['chocolate shake', 'chocolate milkshake', 'milkshake', 'shake'] },
  'margherita pizza': { veg: true, price: 249, aliases: ['margherita pizza', 'margarita pizza', 'margherita', 'margarita', 'cheese pizza'] },
  'farmhouse pizza': { veg: true, price: 329, aliases: ['farmhouse pizza', 'farm house pizza', 'farmhouse', 'veg pizza', 'pizza'] },
  'garlic bread': { veg: true, price: 119, aliases: ['garlic bread', 'garlic breads'] },
  'white sauce pasta': { veg: true, price: 219, aliases: ['white sauce pasta', 'pasta', 'alfredo pasta'] },
  'veg fried rice': { veg: true, price: 160, aliases: ['veg fried rice', 'fried rice', 'vegetable fried rice', 'फ्राइड राइस', 'ఫ్రైడ్ రైస్'] },
  'chicken noodles': { price: 190, aliases: ['chicken noodles', 'chicken hakka noodles', 'noodles', 'hakka noodles', 'नूडल्स', 'నూడుల్స్'] },
  'gobi manchurian': { veg: true, price: 170, aliases: ['gobi manchurian', 'gobhi manchurian', 'manchurian', 'mancurian'] },
  'chilli chicken': { price: 220, aliases: ['chilli chicken', 'chili chicken', 'चिली चिकन', 'చిల్లీ చికెన్'] },
  'masala chai': { veg: true, price: 30, aliases: ['masala chai', 'chai', 'tea', 'masala tea', 'चाय', 'టీ', 'చాయ్'] },
  'samosa': { veg: true, price: 25, aliases: ['samosa', 'samosas', 'samoosa', 'समोसा', 'సమోసా'] },
  'vada pav': { veg: true, price: 40, aliases: ['vada pav', 'vada pao', 'wada pav', 'वड़ा पाव', 'వడా పావ్'] },
  'bun maska': { veg: true, price: 45, aliases: ['bun maska', 'bun maskaa', 'bun butter'] },
};
const NUM = { five: 5, six: 6, panch: 5, aidu: 5, another: 1, more: 1, 'एक': 1, 'दो': 2, 'तीन': 3, 'ఒక': 1, 'ఒకటి': 1, 'రెండు': 2, 'మూడు': 3, won: 1, to: 2, too: 2, tu: 2, one: 1, a: 1, an: 1, ek: 1, oka: 1, okka: 1, onnu: 1, ondu: 1, two: 2, do: 2, rendu: 2, irandu: 2, eradu: 2, three: 3, teen: 3, moodu: 3, moonu: 3, four: 4, char: 4, naalugu: 4, '1': 1, '2': 2, '3': 3, '4': 4 };
const TITLE = s => s.replace(/\b\w/g, c => c.toUpperCase());

// ---------- state ----------
let S = { rest: null, branch: null, items: [], pending: null, stage: 'idle', last: null };

// ---------- speech out ----------
function speak(text, cls) {
  el.say.textContent = text; el.say.className = 'say' + (cls ? ' ' + cls : '');
  return new Promise(res => {
    const est = Math.max(1400, text.length * 58);
    if (!('speechSynthesis' in window) || !speechSynthesis.getVoices().length) return setTimeout(res, est);
    const u = new SpeechSynthesisUtterance(text); u.lang = el.lang.value; u.rate = 1;
    u.onend = res; u.onerror = () => setTimeout(res, est); speechSynthesis.cancel(); speechSynthesis.speak(u);
  });
}

// ---------- waveform ----------
let waveOn = false;
function wave(on) {
  waveOn = on; el.wave.classList.toggle('on', on);
  const c = el.wave.getContext('2d'); let t = 0;
  (function draw() {
    c.clearRect(0, 0, 300, 40); if (!waveOn) return;
    c.fillStyle = '#B52B14';
    for (let i = 0; i < 30; i++) { const h = 6 + Math.abs(Math.sin(t / 6 + i * 0.7) * Math.cos(t / 9 + i)) * 28; c.fillRect(i * 10 + 2, 20 - h / 2, 5, h); }
    t++; requestAnimationFrame(draw);
  })();
}
function micState(s) { el.mic.classList.toggle('on', s === 'on'); el.mic.classList.toggle('amber', s === 'amber'); el.hint.textContent = s === 'on' ? 'Listening…' : s === 'amber' ? 'Too noisy — try again' : 'Tap to speak'; }

// ---------- simulated listening (types the transcript live) ----------
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function hear(text) {
  micState('on'); wave(true); el.heard.textContent = '';
  const words = text.split(' ');
  for (let i = 0; i < words.length; i++) { el.heard.textContent = '“' + words.slice(0, i + 1).join(' ') + '”'; await sleep(170); }
  await sleep(350); wave(false); micState('');
  return text;
}

// ---------- understanding ----------
function norm(t) { return ' ' + t.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{M}\p{N}' ]/gu, ' ').replace(/'s\b/g, 's').replace(/\s+/g, ' ').trim() + ' '; }
// similarity 0..1 using edit distance, so near-misses like "biriyani", "nawabs", "dhosa" still match
function sim(a, b) {
  if (a === b) return 1; const m = a.length, n = b.length; if (!m || !n) return 0;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return 1 - p[n] / Math.max(m, n);
}
// find an alias in the words: exact first, then the closest window of the same length
function locate(words, alias) {
  const aw = norm(alias).trim().split(' '), k = aw.length, target = aw.join(' ');
  let best = { score: 0, at: -1 };
  for (let i = 0; i + k <= words.length; i++) {
    const win = words.slice(i, i + k).join(' ');
    const sc = win === target ? 1 : (target.length >= 4 ? sim(win, target) : 0);
    if (sc > best.score) best = { score: sc, at: i, k };
  }
  return best.score >= (target.length >= 7 ? 0.74 : 0.8) ? best : null;
}
function findRestaurant(t) {
  const w = t.trim().split(' '); let best = null;
  for (const r of RESTAURANTS) for (const a of r.aliases) { const h = locate(w, a); if (h && (!best || h.score > best.score)) best = { r, score: h.score }; }
  return best && best.r;
}
function findBranch(r, t) { const w = t.trim().split(' '); return r.branches.find(b => locate(w, b.area.toLowerCase())) || (r.branches.length === 1 ? r.branches[0] : null); }
function findItems(t) {
  const words = t.trim().split(' '); const used = new Array(words.length).fill(false); const out = [];
  const keys = Object.keys(DISHES).flatMap(k => DISHES[k].aliases.map(a => [k, a])).sort((x, y) => y[1].length - x[1].length);
  for (const [k, a] of keys) {
    if (out.find(o => o.name === k)) continue;
    const h = locate(words, a); if (!h) continue;
    if (used.slice(h.at, h.at + h.k).some(Boolean)) continue;
    for (let i = h.at; i < h.at + h.k; i++) used[i] = true;
    let qty = 1; for (let back = 1; back <= 2; back++) { const q = NUM[words[h.at - back]]; if (q) { qty = q; break; } }
    out.push({ name: k, qty, opt: null });
  }
  return out;
}
function isConfirm(t) { return / (place( the| my)? order|please order|order (kar|kardo|kar do|pettu|cheyyi|cheyyandi)|confirm|yes|yeah|ok|okay|done|haan|han|pettu|हाँ|हां|ऑर्डर कर दो|అవును|ఆర్డర్ చేయి) /u.test(' ' + t.trim() + ' '); }

function total() {
  const sub = S.items.reduce((s, i) => s + (DISHES[i.name].price + (i.opt ? DISHES[i.name].options.choices[i.opt] : 0)) * i.qty, 0);
  const tax = Math.round(sub * 0.05), del = 30; return { sub, tax, del, all: sub + tax + del };
}
const price = i => (DISHES[i.name].price + (i.opt ? DISHES[i.name].options.choices[i.opt] : 0)) * i.qty;
const vdot = n => `<span class="vd ${DISHES[n].veg ? 'v' : 'n'}" role="img" aria-label="${DISHES[n].veg ? 'Veg' : 'Non-veg'}"></span>`;
const initials = n => n.replace("'", '').split(' ').filter(w => /\w/.test(w) && !/^(of|the|and|&)$/i.test(w)).map(w => w[0].toUpperCase()).join('').slice(0, 2);
let shownRest = null;
function render(flash) {
  if ((S.rest?.id || null) !== shownRest) { shownRest = S.rest?.id || null; window.scrollTo(0, 0); }
  if (!S.rest) { el.card.hidden = true; el.hello.hidden = false; return; }
  el.hello.hidden = true; el.track.hidden = true; el.card.hidden = false;
  const b = S.branch, t = total();
  const th = THEME[S.rest.id] || '';
  const head = `<div class="mhero ${th}"><button class="back" type="button" data-act="home" aria-label="Back to all restaurants">‹</button>${dishArt(S.rest.menu[0], 'mart')}<div class="mtxt"><h2 class="rest">${S.rest.name}</h2><p class="meta">${S.rest.cuisine} · ${b ? b.area + ' · ' + b.km + ' km' : 'Choose a branch'}</p></div>${b ? `<span class="eta">${b.eta} min</span>` : ''}</div>`;
  el.card.className = 'card ' + th;
  const MENU = `<h3 class="mtitle">${S.items.length ? 'Add more' : 'Menu'}</h3>${S.items.length ? '' : `<p class="empty">Say what you'd like, or tap Add.</p>`}<ul class="menu">${S.rest.menu.map(n => `<li><span class="mthumb">${dishArt(n)}</span><span class="minfo"><span class="mname">${vdot(n)}${TITLE(n)}</span><span class="mdesc">${DESC[n] || ''}</span><b class="mprice">₹${DISHES[n].price}</b></span><button class="addb" type="button" data-add="${n}" aria-label="Add ${TITLE(n)}">Add</button></li>`).join('')}</ul>`;
  if (!S.items.length) {
    el.card.innerHTML = head + `<div class="mbody">${MENU}</div>`;
  } else {
    el.card.innerHTML = head + `<div class="mbody"><h3 class="mtitle">Your order</h3><ul class="cart">${S.items.map(i => `<li><span class="dish"><span class="mthumb sm">${dishArt(i.name)}</span>${vdot(i.name)}<span>${i.qty} × ${TITLE(i.name)}${i.opt ? `<span class="opt">${TITLE(i.opt)}</span>` : ''}</span></span><b>₹${price(i)}</b></li>`).join('')}</ul>
  <div class="tot"><span>Total</span><span>₹${t.all}</span></div><div class="subtot">Items ₹${t.sub} · GST ₹${t.tax} · Delivery ₹${t.del}</div><span class="pay">Cash on Delivery</span>
  ${S.pending ? `<div class="ask">${S.pending.q}<div class="choices">${S.pending.choices.map(c => `<button type="button" data-choice="${c.split(' · ')[0]}">${c}</button>`).join('')}</div></div>` : ''}
  ${S.stage === 'confirm' ? `<div class="confirm" role="group" aria-label="Confirm your order"><p>Ready to order? Check your items, then confirm.</p><button class="placeb" type="button" data-act="place">Place order · ₹${t.all}</button><button class="editb" type="button" data-act="edit">Edit order</button></div>` : ''}${S.stage === 'confirm' ? '' : '<div class="more">' + MENU + '</div>'}</div>`;
  }
  if (flash) { el.card.classList.remove('flash'); void el.card.offsetWidth; el.card.classList.add('flash'); }
}
function summary() {
  const t = total(); const list = S.items.map(i => `${i.qty} ${TITLE(i.name)}${i.qty > 1 && !/s$/.test(i.name) ? 's' : ''}${i.opt ? ' (' + i.opt + ')' : ''}`).join(' and ');
  return `${list} from ${S.rest.name}. ${t.all} rupees, ${S.branch.eta} minutes. Tap or say Place order.`;
}
async function askNext(pre = '') {
  const P = x => (pre ? pre + ' ' : '') + x;
  const need = S.items.find(i => DISHES[i.name].options && !i.opt);
  if (!S.branch) { S.pending = { kind: 'branch', q: `Did you mean ${S.rest.name} ${S.rest.branches[0].area} or ${S.rest.branches[1].area}?`, choices: S.rest.branches.map(b => `${b.area} · ${b.km} km`) }; render(); return speak(P(S.pending.q)); }
  if (need) { S.pending = { kind: 'opt', item: need, q: `${TITLE(need.name)}: ${DISHES[need.name].options.q}`, choices: Object.keys(DISHES[need.name].options.choices).map(TITLE) }; render(); return speak(P(S.pending.q)); }
  S.pending = null; S.stage = 'confirm'; render(true);
  requestAnimationFrame(() => document.querySelector('.confirm')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  return speak(P(summary()));
}

async function handle(text) {
  const t = norm(text);
  // answers to a pending question
  if (S.pending?.kind === 'branch') { const b = S.rest.branches.find(x => t.includes(x.area.toLowerCase())); if (b) { S.branch = b; S.pending = null; render(true); return askNext(); } return speak(S.pending.q); }
  if (S.pending?.kind === 'opt') { const o = Object.keys(DISHES[S.pending.item.name].options.choices).find(c => t.includes(c) || (c === 'family pack' && t.includes('family'))); if (o) { S.pending.item.opt = o; S.pending = null; render(true); return askNext(); } return speak(S.pending.q); }
  // edits and commands
  if (/\b(cancel|start over)\b/.test(t)) { reset(); return speak('Okay, I cleared your order. What would you like to eat?'); }
  if (S.stage === 'confirm' && isConfirm(t)) return place();
  if (/^ (change|edit|wait|ruko|aagu|badlo)( it| order| the order| my order)? $/.test(t) && S.items.length) { S.stage = 'build'; render(); return speak('Sure. Say what to add, remove or change.'); }
  const rem = t.match(/(?:remove|delete|no) (?:the )?(.+)/);
  if (rem && S.items.length) { const it = findItems(' ' + rem[1] + ' '); const k = it[0]?.name; if (k && S.items.find(i => i.name === k)) { S.items = S.items.filter(i => i.name !== k); render(true); if (!S.items.length) { S.stage = 'build'; return speak(`Removed ${TITLE(k)}. Your order is empty, so say what you'd like.`); } return askNext(`Removed ${TITLE(k)}.`); } }
  // "make it two", "make it three cheese burgers", "change it to 2"
  const mk = t.match(/(?:make it|make that|change it to|change to) (\w+)\s*(.*?)\s*(?:instead)?\s*$/);
  if (mk && S.items.length && NUM[mk[1]]) {
    const n = NUM[mk[1]]; const named = mk[2] ? findItems(' ' + mk[2] + ' ')[0] : null;
    const word = (mk[2] || '').split(' ').map(w => w.replace(/(es|s)$/, '')).filter(w => w.length > 2);
    const f = (named && S.items.find(i => i.name === named.name)) || (word.length && S.items.find(i => word.some(w => i.name.includes(w)))) || S.items.find(i => i.name === S.last) || S.items[S.items.length - 1];
    f.qty = n; S.last = f.name; render(true); return askNext(`Changed to ${n} ${TITLE(f.name)}${n > 1 && !/s$/.test(f.name) ? 's' : ''}.`);
  }
  if (/\b(one more|another one|add one more|ek aur|inko okati)\b/.test(t) && S.items.length && !findItems(t).length) { const f = S.items.find(i => i.name === S.last) || S.items[S.items.length - 1]; f.qty += 1; render(true); return askNext(`Added one more ${TITLE(f.name)}.`); }
  // new order or adding to the current one
  const items = findItems(t);
  const named = findRestaurant(t);
  if (!items.length) {
    if (named) { S.rest = named; S.branch = findBranch(named, t); S.items = []; S.stage = 'build'; render(true); return speak(`Opening ${named.name}. What would you like?`); }
    return speak(`I heard “${text.trim()}” but couldn't find a dish in it. Try a dish name, like “a cheese burger from Burger Heaven”.`);
  }
  const serves = x => items.every(i => x.menu.includes(i.name));
  const rr = (named && serves(named) ? named : null) || (S.rest && serves(S.rest) ? S.rest : null) || RESTAURANTS.find(serves) || named;
  if (!rr) return speak("I couldn't find one restaurant that has all of that. Try ordering from one restaurant at a time.");
  const bad = items.filter(i => !rr.menu.includes(i.name));
  if (bad.length) return speak(`${rr.name} doesn't serve ${TITLE(bad[0].name)}. You can get it from ${(RESTAURANTS.find(x => x.menu.includes(bad[0].name)) || {}).name || 'another restaurant'}.`);
  if (S.rest && S.rest.id === rr.id && S.stage !== 'tracking') { for (const i of items) { const f = S.items.find(x => x.name === i.name); f ? (f.qty += i.qty) : S.items.push(i); } }
  else { if (S.items.length && S.rest && S.rest.id !== rr.id) el.say.textContent = `Starting a new order from ${rr.name}.`; S.rest = rr; S.branch = findBranch(rr, t); S.items = items; }
  S.last = items[items.length - 1].name;
  S.stage = 'build'; render(true); return askNext();
}

async function place() {
  S.stage = 'tracking'; el.card.hidden = true; el.track.hidden = false;
  const steps = [`Your order is accepted by ${S.rest.name}`, 'Rider has picked up your food', 'Arriving at your door in 5 minutes'];
  const draw = n => { el.track.innerHTML = `<span class="ok">✓ Order placed</span><h2>${S.rest.name}</h2><p>₹${total().all} · Cash on Delivery · ${S.branch.eta} min</p><ol class="steps">${['Accepted', 'Picked up', 'Arriving'].map((s, i) => `<li class="${i < n ? 'done' : i === n ? 'now' : ''}"><i>${i < n ? '✓' : i + 1}</i>${s}</li>`).join('')}</ol>`; };
  const id = S.rest.id; draw(0); await speak('Order placed. I will tell you each update.');
  for (let i = 0; i < 3; i++) { await sleep(1800); if (S.stage !== 'tracking' || S.rest?.id !== id) return; draw(i + 1); speak(steps[i]); }
}
function reset() { S = { rest: null, branch: null, items: [], pending: null, stage: 'idle', last: null }; el.track.hidden = true; el.heard.textContent = ''; el.say.textContent = ''; el.say.className = 'say'; render(); }

// ---------- noise ----------
async function noisy(text) {
  micState('on'); wave(true); el.heard.textContent = '“' + text + '”'; await sleep(1600); wave(false); micState('amber');
  await speak('It sounds a little noisy around you. Please move to a quieter spot or hold the phone closer and repeat your order.', 'warn');
  micState('');
}

// ---------- real microphone (where the browser supports it) ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
const understood = txt => { const t = norm(txt); return findItems(t).length * 2 + (findRestaurant(t) ? 1 : 0) + (isConfirm(t) && S.stage === 'confirm' ? 2 : 0) + (S.pending ? 1 : 0); };
el.mic.addEventListener('click', () => {
  if (!SR) return speak("Voice input isn't available in this browser. Try Chrome, or use the demo presets below.", 'warn');
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (rec) { rec.stop(); return; }
  rec = new SR(); rec.lang = el.lang.value; rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = false;
  let done = false, quiet = null, lastInterim = '';
  micState('on'); wave(true); el.say.textContent = ''; el.say.className = 'say';
  const finish = (text, conf) => {
    if (done) return; done = true; clearTimeout(quiet); wave(false); micState('');
    el.heard.textContent = '“' + text + '”'; el.hint.textContent = 'Got it';
    try { rec && rec.abort(); } catch (_) {}
    if (conf && conf < 0.35 && !understood(text)) return noisy(text);
    handle(text);
  };
  rec.onresult = e => {
    const r = e.results[e.results.length - 1]; const said = Array.from(e.results).map(x => x[0].transcript).join(' ').trim();
    el.heard.textContent = '“' + said + '”';
    if (r.isFinal) {
      const alts = Array.from(r).map(a => ({ text: a.transcript, conf: a.confidence || 0 }));
      const best = alts.slice().sort((x, y) => understood(y.text) - understood(x.text) || y.conf - x.conf)[0];
      return finish(best.text, best.conf);
    }
    // speed-up: if what we heard so far already makes sense, stop after a short pause instead of waiting for the browser
    lastInterim = said; clearTimeout(quiet);
    if (understood(said)) quiet = setTimeout(() => finish(lastInterim, 0), 900);
  };
  rec.onerror = ev => { if (done) return; done = true; clearTimeout(quiet); wave(false); micState('');
    if (ev.error === 'aborted') return;
    const msg = ev.error === 'not-allowed' ? 'Please allow the microphone for this site, then tap the mic again.' : ev.error === 'no-speech' ? "I didn't hear anything. Tap the mic and speak a little closer to the phone." : ev.error === 'network' ? 'Voice needs an internet connection. Please check it and try again.' : "I couldn't hear you. Please tap and try again.";
    speak(msg, 'warn'); };
  rec.onend = () => { rec = null; if (!done) { if (lastInterim) return finish(lastInterim, 0); wave(false); micState(''); } };
  rec.start();
});

// ---------- home carousel: every restaurant with its dishes ----------
function carousel() {
  const box = document.getElementById('rails'); if (!box) return;
  box.innerHTML = RESTAURANTS.map(r => { const b = r.branches[0], veg = r.menu.every(n => DISHES[n].veg);
    return `<li class="rcard ${THEME[r.id] || ''}"><div class="rban">${dishArt(r.menu[0], 'rart')}<span class="rchips"><span class="rchip">${b.eta} min</span>${veg ? '<span class="rchip veg">Pure veg</span>' : ''}</span><div class="rtxt"><h3>${r.name}</h3><p>${r.cuisine}</p></div></div>
    <div class="rbody"><p class="rmeta">${b.area} · ${b.km} km${r.branches.length > 1 ? ` · ${r.branches.length} branches` : ''}</p>
    <ul class="ritems">${r.menu.slice(0, 4).map(n => `<li><span class="mthumb sm">${dishArt(n)}</span><span class="rn">${vdot(n)}${TITLE(n)}</span><b>₹${DISHES[n].price}</b></li>`).join('')}</ul>
    <button class="rgo" type="button" data-rest="${r.id}" aria-label="Order from ${r.name}">Order from here</button></div></li>`; }).join('');
}
document.addEventListener('click', async e => {
  const go = e.target.closest('[data-rest]'), add = e.target.closest('[data-add]'), home = e.target.closest('[data-act="home"]');
  if (go) { const r = RESTAURANTS.find(x => x.id === go.dataset.rest); reset(); S.rest = r; S.branch = r.branches.length === 1 ? r.branches[0] : null; S.stage = 'build'; render(true);
    return speak(`${r.name}. Say what you'd like, like “two ${r.menu[0]}”, or tap a dish.`); }
  const choice = e.target.closest('[data-choice]'), act = e.target.closest('[data-act]');
  if (add) { const n = add.dataset.add; const f = S.items.find(i => i.name === n); f ? f.qty++ : S.items.push({ name: n, qty: 1, opt: null }); S.last = n; S.stage = 'build'; render(true); return askNext(); }
  if (choice) return handle(choice.dataset.choice);
  if (act?.dataset.act === 'place' && S.stage === 'confirm') { if ('speechSynthesis' in window) speechSynthesis.cancel(); return place(); }
  if (act?.dataset.act === 'edit') { S.stage = 'build'; render(); return speak('Sure. Say what to add, remove or change, or tap Add.'); }
  if (home) { reset(); }
});
carousel();

// ---------- demo presets ----------
const PRESETS = {
  hinglish: async () => { reset(); el.lang.value = 'hi-IN'; await handle(await hear('Bhaiya, ek masala dosa aur filter coffee order kar do pass wale South Indian restaurant se')); },
  tenglish: async () => { reset(); el.lang.value = 'te-IN'; await handle(await hear("Nawab's Madhapur nundi rendu chicken biryani, oka butter naan pampu")); await sleep(500); await handle(await hear('Regular')); },
  noisy: async () => { el.lang.value = 'en-IN'; await noisy('… two … biry… from … [traffic horns]'); },
  branch: async () => { reset(); el.lang.value = 'en-IN'; await handle(await hear("Get me two chicken biryani from Nawab's")); await sleep(500); await handle(await hear('Madhapur')); await sleep(400); await handle(await hear('Family pack')); },
  edit: async () => { if (!S.items.length || S.stage === 'tracking') { await PRESETS.hinglish(); await sleep(400); } await handle(await hear('Make it two filter coffee instead')); },
  place: async () => { if (S.stage !== 'confirm') return speak('There is no order to confirm yet. Say your order first.'); await handle(await hear('Haan, order kar do')); },
  reset: async () => { reset(); },
};
let busy = false;
document.querySelectorAll('.presets button').forEach(b => b.addEventListener('click', async () => { if (busy) return; busy = true; try { await PRESETS[b.dataset.p](); } finally { busy = false; } }));
window.BoloBite = { PRESETS, handle, state: () => S };
