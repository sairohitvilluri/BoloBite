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
  'classic burger': { veg: true, price: 149, aliases: ['classic burger', 'veg burger', 'plain burger', 'normal burger'] },
  'cheese burger': { veg: true, price: 179, aliases: ['cheese burger', 'cheeseburger', 'चीज़ बर्गर', 'చీజ్ బర్గర్'] },
  'chicken burger': { price: 199, aliases: ['chicken burger', 'चिकन बर्गर', 'చికెన్ బర్గర్'] },
  'french fries': { veg: true, price: 99, aliases: ['french fries', 'fries', 'finger chips', 'फ्राइज़', 'ఫ్రైస్'] },
  'chocolate shake': { veg: true, price: 129, aliases: ['chocolate shake', 'chocolate milkshake', 'milkshake', 'shake'] },
  'margherita pizza': { veg: true, price: 249, aliases: ['margherita pizza', 'margarita pizza', 'margherita', 'margarita', 'cheese pizza'] },
  'farmhouse pizza': { veg: true, price: 329, aliases: ['farmhouse pizza', 'farm house pizza', 'farmhouse', 'veg pizza'] },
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
const NUM = { irantu: 2, irendu: 2, moonu: 3, mundru: 3, tin: 3, mudu: 3, munu: 3, okati: 1, okka: 1, oru: 1, onnu: 1, randu: 2, don: 2, dui: 2, duto: 2, duti: 2, ekta: 1, ekti: 1, tinte: 3, tinta: 3, ondu: 1, eradu: 2, muru: 3, tran: 3, couple: 2, pair: 2, single: 1, double: 2,  five: 5, six: 6, panch: 5, aidu: 5, another: 1, more: 1, 'एक': 1, 'दो': 2, 'तीन': 3, 'ఒక': 1, 'ఒకటి': 1, 'రెండు': 2, 'మూడు': 3, won: 1, to: 2, too: 2, tu: 2, one: 1, a: 1, an: 1, ek: 1, oka: 1, okka: 1, onnu: 1, ondu: 1, two: 2, do: 2, rendu: 2, irandu: 2, eradu: 2, three: 3, teen: 3, moodu: 3, moonu: 3, four: 4, char: 4, naalugu: 4, '1': 1, '2': 2, '3': 3, '4': 4 };
// words that could mean more than one dish: ask which one instead of guessing
const GENERIC = {
  burger: { aliases: ['burger', 'burgers', 'बर्गर', 'బర్గర్'], dishes: ['classic burger', 'cheese burger', 'chicken burger'], q: 'Which burger would you like?' },
  pizza: { aliases: ['pizza', 'pizzas', 'पिज़्ज़ा', 'पिज्जा', 'పిజ్జా'], dishes: ['margherita pizza', 'farmhouse pizza'], q: 'Which pizza would you like?' },
};
const ORD = { first: 0, '1st': 0, pehla: 0, pehli: 0, pehle: 0, modati: 0, modatidi: 0, second: 1, '2nd': 1, dusra: 1, dusri: 1, doosra: 1, doosri: 1, rendava: 1, rendavadi: 1, third: 2, '3rd': 2, teesra: 2, teesri: 2, last: -1 };
const TITLE = s => s.replace(/\b\w/g, c => c.toUpperCase());

// ---------- state ----------
let S = { rest: null, branch: null, items: [], pending: null, stage: 'idle', last: null };

// ---------- speech out ----------
const FAST = /[?&]fast\b/.test(location.search);
// no voice feedback: the order card shows everything. Only problems (and answers to "what do you suggest") appear in the bar.
const PROBLEM = /^(Sorry|That isn|I didn|I couldn|Your order is empty|Those dishes|Voice|Please allow|It sounds|There is no order|Popular|The .* menu is on screen)|doesn.t (serve|have)/;
function speak(text, cls) {
  const show = cls === 'warn' || PROBLEM.test(text);
  el.say.textContent = show ? text : ''; el.say.className = 'say' + (show && cls ? ' ' + cls : '');
  return new Promise(res => setTimeout(res, FAST ? 5 : 250));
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
// ---------- voice check log (what the browser actually does) ----------
const BUILD = '2026-11-28 j';
const VLOG = [];
function vlog(msg) { const d = new Date(); VLOG.push(d.toTimeString().slice(0, 8) + '  ' + msg); if (VLOG.length > 40) VLOG.shift(); const box = document.getElementById('vlog'); if (box) box.textContent = VLOG.join('\n'); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function hear(text) {
  micState('on'); wave(true); el.heard.textContent = '';
  const words = text.split(' ');
  for (let i = 0; i < words.length; i++) { el.heard.textContent = '“' + words.slice(0, i + 1).join(' ') + '”'; await sleep(170); }
  await sleep(350); wave(false); micState('');
  return text;
}

// ---------- understanding ----------
// ---- Indian scripts -> Latin letters, so every language matches the same menu ----
// Devanagari, Bengali, Gujarati, Tamil, Telugu and Kannada share one layout (offsets from each block start)
const IC = { 0x15: 'k', 0x16: 'kh', 0x17: 'g', 0x18: 'gh', 0x19: 'n', 0x1A: 'ch', 0x1B: 'chh', 0x1C: 'j', 0x1D: 'jh', 0x1E: 'n', 0x1F: 't', 0x20: 'th', 0x21: 'd', 0x22: 'dh', 0x23: 'n', 0x24: 't', 0x25: 'th', 0x26: 'd', 0x27: 'dh', 0x28: 'n', 0x29: 'n', 0x2A: 'p', 0x2B: 'ph', 0x2C: 'b', 0x2D: 'bh', 0x2E: 'm', 0x2F: 'y', 0x30: 'r', 0x31: 'r', 0x32: 'l', 0x33: 'l', 0x34: 'zh', 0x35: 'v', 0x36: 'sh', 0x37: 'sh', 0x38: 's', 0x39: 'h', 0x58: 'q', 0x59: 'kh', 0x5A: 'g', 0x5B: 'z', 0x5C: 'd', 0x5D: 'dh', 0x5E: 'f', 0x5F: 'y' };
const IV = { 0x05: 'a', 0x06: 'a', 0x07: 'i', 0x08: 'i', 0x09: 'u', 0x0A: 'u', 0x0B: 'ri', 0x0D: 'e', 0x0E: 'e', 0x0F: 'e', 0x10: 'ai', 0x11: 'o', 0x12: 'o', 0x13: 'o', 0x14: 'au' };
const IS = { 0x3E: 'a', 0x3F: 'i', 0x40: 'i', 0x41: 'u', 0x42: 'u', 0x43: 'ri', 0x45: 'e', 0x46: 'e', 0x47: 'e', 0x48: 'ai', 0x49: 'o', 0x4A: 'o', 0x4B: 'o', 0x4C: 'au', 0x57: 'au' };
const INDIC = /[ऀ-೿]/;
function translit(text) {
  if (!INDIC.test(text)) return text;
  const ch = [...text.normalize('NFC')]; let out = '';
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i].codePointAt(0);
    if (c < 0x0900 || c > 0x0CFF) { out += ch[i]; continue; }
    const base = c - (c % 0x80), o = c - base, schwaLang = base === 0x0900 || base === 0x0980 || base === 0x0A80;
    if (o === 0x64 || o === 0x65) { out += ' '; continue; }
    if (o >= 0x66 && o <= 0x6F) { out += String(o - 0x66); continue; }
    if (o === 0x01 || o === 0x02) { out += 'n'; continue; }
    if (o === 0x03) { out += 'h'; continue; }
    if (IV[o]) { out += IV[o]; continue; }
    if (IC[o]) {
      let cons = IC[o], j = i + 1;
      if (base === 0x0B80 && o === 0x1A && /[aeiou]$/.test(out)) cons = 's'; // Tamil ச is 's' between vowels (masala, dosai)
      if (ch[j] && ch[j].codePointAt(0) - base === 0x3C) { cons = { j: 'z', ph: 'f', k: 'q', d: 'r', dh: 'rh' }[cons] || cons; j++; }
      const nx = ch[j] ? ch[j].codePointAt(0) - base : -1;
      if (IS[nx]) { out += cons + IS[nx]; i = j; }
      else if (nx === 0x4D) { out += cons; i = j; }
      else { const endOfWord = !ch[j] || !INDIC.test(ch[j]); out += cons + (endOfWord && schwaLang ? '' : 'a'); i = j - 1; }
      continue;
    }
    if (IS[o]) { out += IS[o]; continue; }
  }
  return out;
}
// sound-alike key: "burger" and "bargar"/"parkar" (Hindi/Tamil spellings) both become "prkr"
function skey(w) {
  let k = w.toLowerCase().replace(/ph/g, 'f').replace(/h/g, '').replace(/ck/g, 'k').replace(/x/g, 'ks')
    .replace(/[cqg]/g, 'k').replace(/b/g, 'p').replace(/d/g, 't').replace(/[jz]/g, 's').replace(/[fvw]/g, 'p').replace(/y/g, '').replace(/[aeiou]/g, '').replace(/(.)\1+/g, '$1');
  return k.length >= 2 ? k : '#' + w;
}
let KEYMODE = false; // on when the person spoke in an Indian script
function norm(t) { return ' ' + translit(t).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{M}\p{N}' ]/gu, ' ').replace(/'s\b/g, 's').replace(/\s+/g, ' ').trim() + ' '; }// similarity 0..1 using edit distance, so near-misses like "biriyani", "nawabs", "dhosa" still match
function sim(a, b) {
  if (a === b) return 1; const m = a.length, n = b.length; if (!m || !n) return 0;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return 1 - p[n] / Math.max(m, n);
}
// find an alias in the words: exact first, then the closest window of the same length
function locate(words, alias, exactOnly) {
  const aw = norm(alias).trim().split(' '), k = aw.length, target = aw.join(' ');
  let best = { score: 0, at: -1 };
  for (let i = 0; i + k <= words.length; i++) {
    const win = words.slice(i, i + k).join(' ');
    let sc = win === target ? 1 : (target.length >= 4 && !exactOnly ? sim(win, target) : 0);
    if (sc < 1 && k > 1 && aw.some((x, j) => sim(x, words[i + j]) < 0.5)) sc = 0;
    if (KEYMODE && !exactOnly && sc < 0.8 && aw.every((x, j) => skey(x) === skey(words[i + j]))) sc = 0.9;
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
  // words that are part of a restaurant name ("burger heaven") are not dishes
  for (const r of RESTAURANTS) for (const a of r.aliases) if (a.includes(' ')) { const h = locate(words, a); if (h && h.score >= 0.85) for (let i = h.at; i < h.at + h.k; i++) used[i] = true; }
  const qtyAt = at => { for (let back = 1; back <= 3; back++) { const x = words[at - back]; if (x === undefined || used[at - back]) break; if (NUM[x]) return NUM[x]; if (KEYMODE && x === 'be') return 2; if (back >= 2 && !/^(family|pack|regular|large|small|plate|plates|of|the|more|extra|hot|big)$/.test(words[at - back + 1])) break; } return 1; };
  const keys = Object.keys(DISHES).flatMap(k => DISHES[k].aliases.map(a => [k, a])).sort((x, y) => y[1].length - x[1].length);
  for (const exact of [true, false]) for (const [k, a] of keys) {
    if (out.find(o => o.name === k)) continue;
    const h = locate(words, a, exact); if (!h) continue;
    if (used.slice(h.at, h.at + h.k).some(Boolean)) continue;
    for (let i = h.at; i < h.at + h.k; i++) used[i] = true;
    out.push({ name: k, qty: qtyAt(h.at), opt: null, at: h.at });
  }
  for (const [g, G] of Object.entries(GENERIC)) for (const a of G.aliases) {
    const h = locate(words, a); if (!h || used.slice(h.at, h.at + h.k).some(Boolean) || used[h.at - 1]) continue;
    for (let i = h.at; i < h.at + h.k; i++) used[i] = true;
    out.push({ name: G.dishes[0], qty: qtyAt(h.at), opt: null, pick: g, at: h.at }); break;
  }
  return out.sort((a, b) => a.at - b.at).map(({ at, ...o }) => o);
}

function total() {
  const sub = S.items.filter(i => !i.pick).reduce((s, i) => s + (DISHES[i.name].price + (i.opt ? DISHES[i.name].options.choices[i.opt] : 0)) * i.qty, 0);
  const tax = Math.round(sub * 0.05), del = 30; return { sub, tax, del, all: sub + tax + del };
}
const price = i => (DISHES[i.name].price + (i.opt ? DISHES[i.name].options.choices[i.opt] : 0)) * i.qty;
const vdot = n => `<span class="vd ${DISHES[n].veg ? 'v' : 'n'}" role="img" aria-label="${DISHES[n].veg ? 'Veg' : 'Non-veg'}"></span>`;
const initials = n => n.replace("'", '').split(' ').filter(w => /\w/.test(w) && !/^(of|the|and|&)$/i.test(w)).map(w => w[0].toUpperCase()).join('').slice(0, 2);
const altsFor = (i, ix) => {
  const rows = [];
  if (i.from) rows.push(`<span class="alts" role="group" aria-label="Choose ${i.from}">${GENERIC[i.from].dishes.map(d => `<button type="button" data-alt="${ix}|${d}" aria-pressed="${d === i.name}">${TITLE(d.replace(' ' + i.from, ''))}</button>`).join('')}</span>`);
  if (DISHES[i.name]?.options) rows.push(`<span class="alts" role="group" aria-label="Size">${Object.entries(DISHES[i.name].options.choices).map(([o, p]) => `<button type="button" data-optset="${ix}|${o}" aria-pressed="${o === i.opt}">${TITLE(o)}${p ? ' +₹' + p : ''}</button>`).join('')}</span>`);
  return rows.join('');
};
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
    el.card.innerHTML = head + `<div class="mbody"><h3 class="mtitle">Your order</h3>${S.rest.branches.length > 1 && S.branch ? `<div class="alts brow" role="group" aria-label="Branch"><span>Branch</span>${S.rest.branches.map(b => `<button type="button" data-branch="${b.area}" aria-pressed="${b === S.branch}">${b.area} · ${b.km} km</button>`).join('')}</div>` : ''}<ul class="cart">${S.items.map((i, ix) => `<li><span class="dish"><span class="mthumb sm">${dishArt(i.name)}</span>${vdot(i.name)}<span>${i.qty} × ${i.pick ? TITLE(i.pick) : TITLE(i.name)}${altsFor(i, ix)}</span></span><b>${i.pick ? '' : '₹' + price(i)}</b></li>`).join('')}</ul>
  <div class="tot"><span>Total</span><span>₹${t.all}</span></div><div class="subtot">Items ₹${t.sub} · GST ₹${t.tax} · Delivery ₹${t.del}</div><span class="pay">Cash on Delivery</span>
  ${S.pending ? `<div class="ask">${S.pending.q}<div class="choices">${S.pending.choices.map(c => `<button type="button" data-choice="${c.split(' · ')[0].replace('Yes, switch', 'yes switch').replace('Keep my order', 'no keep')}">${c}</button>`).join('')}</div></div>` : ''}
  ${S.stage === 'confirm' && !S.pending ? `<div class="confirm" role="group" aria-label="Confirm your order"><p>All set? Say “place order” or tap below.</p><button class="placeb" type="button" data-act="place">Place order · ₹${t.all}</button><button class="editb" type="button" data-act="edit">Edit order</button></div>` : ''}${S.stage === 'confirm' ? '' : '<div class="more">' + MENU + '</div>'}</div>`;
  }
  if (flash) { el.card.classList.remove('flash'); void el.card.offsetWidth; el.card.classList.add('flash'); }
}
const plural = (n, name) => `${n} ${TITLE(name)}${n > 1 && !/s$/.test(name) ? 's' : ''}`;
function summary() {
  const t = total(); const list = S.items.map(i => plural(i.qty, i.name) + (i.opt ? ' (' + i.opt + ')' : '')).join(', ');
  return `${list} from ${S.rest.name} · ₹${t.all} · ${S.branch.eta} min. Check it and tap Place order to confirm.`;
}
function pickQ(item) { const G = GENERIC[item.pick]; return { kind: 'pick', item, q: (item.qty > 1 ? `${item.qty} ${item.pick}s. ` : '') + G.q, choices: G.dishes.map(d => TITLE(d.replace(' ' + item.pick, ''))) }; }
async function askNext(pre = '') {
  const picked = [];
  // pick sensible defaults straight away; the person can change them with one tap or word
  if (!S.branch) { S.branch = S.rest.branches.slice().sort((x, y) => x.km - y.km)[0]; if (S.rest.branches.length > 1) picked.push(`the ${S.branch.area} branch (nearest)`); }
  for (const i of S.items.slice()) {
    if (i.pick) { const g = i.pick, d = GENERIC[g].dishes[0]; delete i.pick; const same = S.items.find(x => x !== i && x.name === d); if (same) { same.qty += i.qty; same.from = g; S.items = S.items.filter(x => x !== i); } else { i.name = d; i.from = g; i.fresh = true; } picked.push(TITLE(d)); }
    if (DISHES[i.name] && DISHES[i.name].options && !i.opt) { i.opt = Object.keys(DISHES[i.name].options.choices)[0]; picked.push(`${i.opt} ${TITLE(i.name)}`); }
  }
  if (S.pending?.kind !== 'switch') S.pending = null;
  S.stage = 'confirm'; render(true);
  requestAnimationFrame(() => document.querySelector('.confirm')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  const note = picked.length ? ` I picked ${picked.join(' and ')}; tap to change.` : '';
  return speak((pre ? pre + ' ' : '') + summary().replace(' Check it and tap Place order to confirm.', '') + note + ' Say “place order” or tap the button.');
}
// fill in any open question (branch, which dish, size) from what was said
function answer(t, fresh) {
  const w = t.trim().split(' '); const ord = w.map(x => ORD[x]).find(x => x !== undefined);
  let filled = false; answer.resolved = [];
  if (S.rest && S.rest.branches.length > 1) {
    const b = S.rest.branches.find(x => locate(w, x.area.toLowerCase())) || (/ (nearest|closest|paas wala|dagara) /.test(t) ? S.rest.branches.slice().sort((a, b) => a.km - b.km)[0] : null);
    if (b && b !== S.branch) { S.branch = b; filled = true; }
  }
  const specific = findItems(t).filter(o => !o.pick), adding = / (add|and|also|aur|bhi|kuda|plus|more|another|extra) /.test(t);
  for (const it of S.items.filter(i => i.from)) {
    const G = GENERIC[it.from];
    // "cheese", "the chicken one", "make it margherita", or (right after it was auto-picked) "cheese burger"
    let hit = !specific.length ? G.dishes.find(d => d.replace(' ' + it.from, '').split(' ').every(x => w.some(y => sim(x, y) >= 0.75))) : null;
    if (!hit && !specific.length && ord !== undefined && it === S.items.filter(i => i.from).slice(-1)[0]) hit = G.dishes[ord < 0 ? G.dishes.length - 1 : ord] || null;
    if (!hit && it === fresh && !adding && specific.length === 1 && G.dishes.includes(specific[0].name) && w.length <= 4) hit = specific[0].name;
    if (hit && hit !== it.name) { const same = S.items.find(x => x !== it && x.name === hit); if (same) { same.qty += it.qty; same.from = it.from; S.items = S.items.filter(x => x !== it); } else it.name = hit; S.last = hit; answer.resolved.push(hit); filled = true; break; }
    if (hit) { answer.resolved.push(hit); filled = true; break; }
  }
  for (const it of S.items.filter(i => DISHES[i.name].options)) {
    const ch = Object.keys(DISHES[it.name].options.choices);
    const o = ch.find(c => t.includes(' ' + c + ' ')) || (/ (family|large|big|bada|badi|pedda) /.test(t) ? 'family pack' : / (regular|normal|small|single|chhota|chinna) /.test(t) ? 'regular' : null);
    if (o) { if (o !== it.opt) filled = true; it.opt = o; filled = filled || !specific.length; }
  }
  return filled;
}
const PLACE = / (place( the| my| this| an)? order|place it|order (it|now|kar|kardo|kar do|karo|pettu|cheyyi|cheyyandi|chey|please)|please order|confirm( the| my)? (order|it)|confirm|book (it|order|the order)|check ?out|send it|ऑर्डर कर दो|ऑर्डर करो|ఆర్డర్ చేయి|ఆర్డర్ పెట్టు) /;
const ORDER_W = /^(order|orders|odor|older|oder|ordr|ऑर्डर|आर्डर|ऑडर|ओर्डर|ఆర్డర్|ఆర్డరు|ఆర్డర్ను)$/;
const ACT_W = /^(pannunka|pannunga|pannu|seyyunka|kodi|kodu|thaa|ples|pales|pleks|plesa|pannu|pannunga|pannung|sei|seyyi|seyyunga|chey|cheyi|cheyandi|cheyyandi|madi|madu|maadi|kara|karun|karen|kore|koro|kariye|kijiye|karjo|karvo|place|plays|please|lace|plays|complete|finish|submit|finalize|final|confirm|proceed|book|send|do|kar|karo|kardo|karde|karna|pettu|petti|cheyyi|chey|cheyyandi|chesey|प्लेस|प्लेज|कर|करो|करदो|करें|दो|दे|कन्फर्म|कंफर्म|ప్లేస్|చేయి|చెయ్యి|చేయండి|పెట్టు|పెట్టండి|కన్ఫర్మ్)$/;
const NOT_PLACE = / (cancel|change|edit|remove|clear|new|another|track|where|status|delete|nahi|mat|vaddu|dont|wrong|stop|रद्द|कैंसिल|మార్చు|క్యాన్సిల్) /;
const isPlace = t => { if (NOT_PLACE.test(t)) return false; if (PLACE.test(t)) return true; const w = t.trim().split(' '); return w.length <= 6 && w.some(x => ORDER_W.test(x) || sim(x, 'order') >= 0.75 || (KEYMODE && skey(x) === 'rtr')) && w.some(x => ACT_W.test(x) || sim(x, 'place') >= 0.6); };
const DONE = / (avunu|sari|haudu|hyan|ha|ho gaya|itna hi|bas itna hi|that is it|thats all|its fine|thats fine|that is all|nothing else|no thanks|no thank you|bas|itna hi|bas itna|chalu|chaalu|ade|anthe|go ahead|sure|yes|yeah|yep|yup|ok|okay|alright|fine|correct|right|perfect|place it|place (the |my )?order|please order|confirm( it| order)?|done|haan|han|ha ji|order (kar|kardo|kar do|pettu|cheyyi|cheyyandi)|pettu|हाँ|हां|ऑर्डर कर दो|అవును|ఆర్డర్ చేయి) /;
const ASKS = / (suggest|recommend|recommendation|hungry|popular|best|what do you have|whats good|options|kya hai|kya milega|emi undi|menu) /;
async function handle(text) {
  vlog('understood input: "' + text + '"');
  KEYMODE = INDIC.test(text);
  if (/[\u0980-\u09FF]/.test(text)) text = text.replace(/\s*চাই\s*$/, ''); // Bengali 'chai' = 'want'
  const t = norm(text).replace(/'/g, ''); const w = t.trim().split(' ');
  const fresh = S.items.find(i => i.fresh); S.items.forEach(i => delete i.fresh);
  const wantPlace = isPlace(t);
  if (!t.trim()) return speak("I didn't catch that. Tap the mic and try again.");
  if (S.stage === 'tracking' && !findItems(t).length) return speak('Your order is on its way. Updates are shown on screen.');
  // greetings
  if (/^ (hi|hello|hey|namaste|namaskar|namaskaram|hai|hii|hola)( there| bolobite| bhai| bhaiya| anna)? $/.test(t)) return speak("Hi! Tell me what you'd like to eat, like “two cheese burgers”.");
  // clear everything
  if (/ (cancel|clear|start over|reset)( the| my)?( order| everything| all| it)? $/.test(t) || /^ (cancel|start over) $/.test(t)) { reset(); return speak("Okay, I cleared your order. What would you like to eat?"); }
  // answering an open question (also works if they answer before being asked)
  if (S.pending?.kind === 'switch') {
    const p = S.pending;
    if (/ (yes|yeah|ok|okay|sure|switch|haan|han|new order|start new|avunu) /.test(t)) { S.rest = p.to; S.branch = findBranch(p.to, p.t); S.items = p.items; S.pending = null; S.last = p.items[p.items.length - 1].name; answer(p.t); return askNext(`Started a new order from ${p.to.name}.`); }
    if (/ (no|nope|keep|nahi|ledu|vaddu|cancel|stay) /.test(t)) { S.pending = null; return askNext(`Okay, keeping your ${S.rest.name} order.`); }
  }
  const hadQ = false;
  // "place order" places it straight away
  if (wantPlace && S.items.length && S.pending?.kind !== 'switch' && !findItems(t).length) { if (S.stage !== 'confirm') await askNext(); return place(); }
  if (S.rest && S.stage !== 'tracking' && answer(t, fresh) && !findItems(t).filter(i => !i.pick && !answer.resolved.includes(i.name)).length) { const r = await askNext(); if (wantPlace) return place(); return r; }
  // finished ordering: the order is only placed from the on-screen button
  if (DONE.test(t) && !findItems(t).length) {
    if (S.stage === 'confirm') { flashConfirm(); return speak('Great. Say “place order” or tap Place order to get it on the way.'); }
    if (hadQ) return speak('Sorry, ' + S.pending.q.charAt(0).toLowerCase() + S.pending.q.slice(1));
    if (S.items.length) return askNext();
    return speak("Your order is empty. Tell me a dish, like “a masala dosa”.");
  }
  if (/^ (no|nope|nahi|ledu|vaddu|wait|change|edit|ruko|aagu|badlo)( it| order| the order| my order| thanks)? $/.test(t) && S.items.length) { S.stage = 'build'; render(); return speak('Sure. Say what to add, remove or change.'); }
  // swap: "replace the fries with a shake", "change burger to cheese burger", "shake instead of fries"
  let sw = t.match(/ (?:replace|swap|change|switch) (?:the |my )?(.+?) (?:with|for|to|into) (.+) $/);
  if (!sw && t.includes(' instead of ')) {
    const [bef, aft] = t.split(' instead of '); const aw = aft.trim().split(' ');
    // what's being replaced: a cart item named (even partly, "the classic") after "instead of"
    const gone = S.items.find(i => findItems(' ' + aft + ' ').some(o => o.name === i.name)) || S.items.find(i => i.name.split(' ').some(x => !/^(burger|pizza)$/.test(x) && aw.some(y => sim(x, y) >= 0.8)));
    const inn = findItems(' ' + bef + ' ' + aft + ' ').filter(o => !gone || o.name !== gone.name);
    if (gone && inn.length) sw = [null, ' ' + gone.name + ' ', ' ' + inn.map(o => (o.qty > 1 ? o.qty + ' ' : '') + (o.pick || o.name)).join(' and ') + ' '];
  }
  if (sw && S.items.length) {
    const out = findItems(' ' + sw[1] + ' '), inn = findItems(' ' + sw[2] + ' ').filter(i => !out.some(o => o.name === i.name && !o.pick));
    const gone = S.items.find(i => out.some(o => o.name === i.name || (o.pick && GENERIC[o.pick].dishes.includes(i.name))));
    if (gone && inn.length && !NUM[sw[2].trim()]) {
      const r = S.rest; if (!inn.every(i => r.menu.includes(i.name))) return speak(`${r.name} doesn't have ${TITLE(inn[0].name)}. Try something from the menu on screen.`);
      S.items = S.items.filter(i => i !== gone); for (const i of inn) { i.qty = i.qty === 1 ? gone.qty : i.qty; const f = S.items.find(x => x.name === i.name && !i.pick); f ? (f.qty += i.qty) : S.items.push(i); }
      S.last = inn[inn.length - 1].name; return askNext(`Swapped ${TITLE(gone.name)} for ${TITLE(inn[0].pick ? inn[0].pick : inn[0].name)}.`);
    }
  }
  // remove / reduce: "remove one samosa", "I don't want the pasta", "no fries", "fries hatao"
  const rm = t.match(/ (?:remove|delete|drop|skip|cancel|take off|take out|minus|less|dont want|do not want|dont need|no more|without|no) (.+) $/) || t.match(/ (.+) (?:hatao|hata do|hatado|nikalo|nikal do|vaddu|teeseyi|teesey|remove|cancel|nahi chahiye) $/);
  if (rm && S.items.length) {
    const its = findItems(' ' + rm[1] + ' ');
    const hits = S.items.filter(i => its.some(o => o.name === i.name || (o.pick && GENERIC[o.pick].dishes.includes(i.name))));
    if (hits.length) {
      const dec = / (one|ek|oka|a single|1) /.test(' ' + rm[1] + ' ') || / (one less|ek kam) /.test(t);
      const msg = [];
      for (const h of hits) { const n = dec ? 1 : (its.find(o => o.name === h.name)?.qty > 1 ? its.find(o => o.name === h.name).qty : h.qty); if (n >= h.qty) { S.items = S.items.filter(x => x !== h); msg.push(`Removed ${TITLE(h.name)}.`); } else { h.qty -= n; msg.push(`Now ${plural(h.qty, h.name)}.`); } }
      if (!S.items.length) { S.stage = 'build'; render(true); return speak(msg.join(' ') + " Your order is empty. What would you like?"); }
      return askNext(msg.join(' '));
    }
    if (/ (remove|delete|dont want|without|hatao|vaddu) /.test(t)) return speak(`That isn't in your order. You have ${S.items.map(i => plural(i.qty, i.name)).join(', ')}.`);
  }
  // quantity: "make it two", "make the chai three", "change it to 2", "fries two"
  const mk = t.match(/ (?:make|change|set|update|increase|reduce) (.+) $/);
  if (mk && S.items.length) {
    const toks = mk[1].split(' ').filter(x => !/^(it|that|them|the|my|to|into|instead|please|actually|order|just)$/.test(x) || /^(to)$/.test(x));
    const strong = toks.filter(x => NUM[x] && !/^(a|an|to|too|tu|won|another|more)$/.test(x)), weak = toks.filter(x => /^(to|too|tu)$/.test(x));
    const numTok = strong[strong.length - 1] || (weak.length && !findItems(' ' + mk[1] + ' ').length || weak.length && strong.length === 0 && / (make|change) (it|that|them) (to|too|tu) /.test(t) ? weak[weak.length - 1] : null);
    if (numTok) {
      const n = NUM[numTok], rest = ' ' + toks.filter(x => x !== numTok && !/^(to|too|tu)$/.test(x)).join(' ') + ' ';
      const named = findItems(rest)[0];
      const stem = rest.trim().split(' ').map(x => x.replace(/(es|s)$/, '')).filter(x => x.length > 2);
      const f = (named && S.items.find(i => i.name === named.name || (named.pick && GENERIC[named.pick].dishes.includes(i.name)))) || (stem.length && S.items.find(i => stem.some(x => i.name.includes(x)))) || S.items.find(i => i.name === S.last) || S.items[S.items.length - 1];
      f.qty = n; S.last = f.name; return askNext(`Now ${plural(n, f.pick || f.name)}.`);
    }
  }
  if (/ (one more|another one|add one more|ek aur|inko okati|inkoti) /.test(t) && S.items.length && !findItems(t).length) { const f = S.items.find(i => i.name === S.last) || S.items[S.items.length - 1]; f.qty += 1; return askNext(`Now ${plural(f.qty, f.name)}.`); }
  // new order, or adding to the current one
  const items = findItems(t);
  const named = findRestaurant(t);
  if (!items.length) {
    if (named) { S.rest = named; S.branch = findBranch(named, t); S.items = []; S.pending = null; S.stage = 'build'; render(true); return speak(`Here's the ${named.name} menu. Say a dish or tap Add.`); }
    if (ASKS.test(t)) return speak(S.rest ? `The ${S.rest.name} menu is on screen. Popular here: ${S.rest.menu.slice(0, 2).map(TITLE).join(' and ')}.` : 'Popular near you: Chicken Biryani from Nawab’s, Masala Dosa from Udupi and Cheese Burger from Burger Heaven. Say one, or tap a restaurant.');
    if (hadQ) return speak("Sorry, I didn't get that. " + S.pending.q);
    return speak("Sorry, that isn't on a menu nearby. Try a dish like masala dosa, cheese burger or chicken biryani, or tap a restaurant.");
  }
  const serves = x => items.every(i => x.menu.includes(i.name));
  const rr = (named && serves(named) ? named : null) || (S.rest && S.stage !== 'tracking' && serves(S.rest) ? S.rest : null) || RESTAURANTS.find(serves) || named;
  if (!rr) return speak("Those dishes are from different restaurants. Please order from one restaurant at a time.");
  const bad = items.filter(i => !rr.menu.includes(i.name));
  if (bad.length) return speak(`${rr.name} doesn't serve ${TITLE(bad[0].pick || bad[0].name)}. You can get it from ${(RESTAURANTS.find(x => x.menu.includes(bad[0].name)) || {}).name || 'another restaurant'}.`);
  let pre = '';
  if (S.rest && S.rest.id === rr.id && S.stage !== 'tracking') { for (const i of items) { const f = !i.pick && S.items.find(x => x.name === i.name && !x.pick); f ? (f.qty += i.qty) : S.items.push(i); } }
  else if (S.items.length && S.rest && S.rest.id !== rr.id && S.stage !== 'tracking') {
    S.pending = { kind: 'switch', to: rr, items, t, q: `${TITLE(items[0].pick || items[0].name)} is from ${rr.name}, and your order is from ${S.rest.name}. Start a new order from ${rr.name}?`, choices: [`Yes, switch`, `Keep my order`] };
    render(true); return speak(S.pending.q);
  } else { S.rest = rr; S.branch = findBranch(rr, t); S.items = items; }
  answer(t); // "two biryani from Nawab's Kondapur, family pack" in one go
  S.last = items[items.length - 1].name;
  const r = await askNext(pre);
  if (wantPlace && S.stage === 'confirm' && !S.pending) return place();
  return r;
}
function flashConfirm() { const c = document.querySelector('.confirm'); if (!c) return; c.scrollIntoView({ block: 'center', behavior: 'smooth' }); c.classList.remove('pulse'); void c.offsetWidth; c.classList.add('pulse'); }

const SCOOTER = `<svg class="ride" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9C2"/><stop offset="1" stop-color="#FFF8F1"/></linearGradient></defs>
  <rect width="320" height="160" fill="url(#sky)"/>
  <circle cx="262" cy="34" r="16" fill="#FFD166"/>
  <g class="far"><g fill="#F0D2B4"><rect x="10" y="62" width="34" height="62" rx="3"/><rect x="50" y="78" width="26" height="46" rx="3"/><rect x="120" y="70" width="30" height="54" rx="3"/><rect x="186" y="56" width="36" height="68" rx="3"/><rect x="236" y="80" width="28" height="44" rx="3"/><rect x="290" y="66" width="34" height="58" rx="3"/><rect x="330" y="62" width="34" height="62" rx="3"/><rect x="370" y="78" width="26" height="46" rx="3"/><rect x="440" y="70" width="30" height="54" rx="3"/><rect x="506" y="56" width="36" height="68" rx="3"/><rect x="556" y="80" width="28" height="44" rx="3"/><rect x="610" y="66" width="34" height="58" rx="3"/></g>
    <g fill="#E3B98F"><rect x="18" y="72" width="6" height="8"/><rect x="30" y="72" width="6" height="8"/><rect x="194" y="66" width="6" height="8"/><rect x="208" y="66" width="6" height="8"/><rect x="338" y="72" width="6" height="8"/><rect x="350" y="72" width="6" height="8"/><rect x="514" y="66" width="6" height="8"/><rect x="528" y="66" width="6" height="8"/></g></g>
  <rect y="124" width="320" height="36" fill="#3A2A24"/>
  <g class="dash"><rect x="0" y="140" width="22" height="4" rx="2" fill="#FFD166"/><rect x="44" y="140" width="22" height="4" rx="2" fill="#FFD166"/><rect x="88" y="140" width="22" height="4" rx="2" fill="#FFD166"/><rect x="132" y="140" width="22" height="4" rx="2" fill="#FFD166"/><rect x="176" y="140" width="22" height="4" rx="2" fill="#FFD166"/><rect x="220" y="140" width="22" height="4" rx="2" fill="#FFD166"/><rect x="264" y="140" width="22" height="4" rx="2" fill="#FFD166"/><rect x="308" y="140" width="22" height="4" rx="2" fill="#FFD166"/><rect x="352" y="140" width="22" height="4" rx="2" fill="#FFD166"/></g>
  <g class="wind" stroke="#B52B14" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M70 82h-26"/><path d="M76 96h-34"/><path d="M68 110h-20"/></g>
  <g class="bike" transform="translate(84 46)">
    <ellipse cx="72" cy="80" rx="64" ry="5" fill="#000" opacity=".18"/>
    <rect x="4" y="6" width="44" height="38" rx="7" fill="#FFD166" stroke="#8E1F0C" stroke-width="2.5"/>
    <path d="M14 22h24c0 8-5 13-12 13s-12-5-12-13z" fill="#B52B14"/><path d="M18 18c0-4 4-4 4-8M26 18c0-4 4-4 4-8" stroke="#B52B14" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M10 46h62l10-6h26l10-30h8l-10 36c-2 8-8 14-18 16H22c-8 0-14-6-12-16z" fill="#B52B14"/>
    <path d="M30 40h40" stroke="#1F1410" stroke-width="7" stroke-linecap="round"/>
    <path d="M118 10l6-4M116 10h12" stroke="#1F1410" stroke-width="4" stroke-linecap="round"/>
    <circle cx="124" cy="22" r="3.5" fill="#FFD166"/>
    <path d="M52 38l14-22h14l-8 22z" fill="#1F7A3A"/>
    <path d="M70 18l26 0 14-6" stroke="#1F7A3A" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="72" cy="2" r="11" fill="#B52B14"/><path d="M72 2h11a11 11 0 0 1-3 7h-8z" fill="#1F1410"/><rect x="61" y="-1" width="22" height="3" rx="1.5" fill="#8E1F0C"/>
    <g class="wheel"><circle cx="28" cy="66" r="14" fill="#1F1410"/><circle cx="28" cy="66" r="6" fill="#D9D2CC"/><path d="M28 54v24M16 66h24" stroke="#5C4A42" stroke-width="2"/></g>
    <g class="wheel"><circle cx="116" cy="66" r="14" fill="#1F1410"/><circle cx="116" cy="66" r="6" fill="#D9D2CC"/><path d="M116 54v24M104 66h24" stroke="#5C4A42" stroke-width="2"/></g>
  </g>
</svg>`;
async function place() {
  if (S.stage !== 'confirm' || !S.items.length) return;
  vlog('ORDER PLACED'); S.stage = 'tracking'; S.pending = null; el.card.hidden = true; el.track.hidden = false; window.scrollTo(0, 0);
  const n = S.items.reduce((a, i) => a + i.qty, 0), t = total();
  const labels = ['Order confirmed', `${S.rest.name} is preparing it`, 'Rider picked up your food', 'Arriving now'];
  el.track.innerHTML = `<div class="thanks"><div class="scene">${SCOOTER}</div>
    <p class="ok">✓ Order placed</p><h2>Thank you, Sai!</h2><p class="otw">Your order is on the way.</p>
    <p class="osum">${n} item${n > 1 ? 's' : ''} from ${S.rest.name} · ₹${t.all} · Cash on Delivery</p>
    <div class="eta2"><b id="etaMin">${S.branch.eta} min</b><span>to your door · Home, Madhapur</span></div>
    <div class="prog" role="progressbar" aria-label="Delivery progress" aria-valuemin="0" aria-valuemax="3" aria-valuenow="0"><i></i></div>
    <ol class="steps">${labels.map((s, i) => `<li data-s="${i}"><i>${i + 1}</i>${s}</li>`).join('')}</ol>
    <button class="rgo again" type="button" data-act="home">Order something else</button></div>`;
  const step = k => { el.track.querySelectorAll('.steps li').forEach((li, i) => { li.className = i < k ? 'done' : i === k ? 'now' : ''; li.querySelector('i').textContent = i < k ? '✓' : i + 1; });
    const pg = el.track.querySelector('.prog'); pg.setAttribute('aria-valuenow', Math.min(k, 3)); pg.querySelector('i').style.width = Math.min(100, k / 3 * 100) + '%';
    const m = el.track.querySelector('#etaMin'); if (m) m.textContent = k >= 3 ? 'Almost there' : Math.max(5, Math.round(S.branch.eta * (1 - k / 3))) + ' min'; };
  const id = S.rest.id; step(1); speak('Thank you! Your order is on the way.');
  for (let k = 2; k <= 3; k++) { await sleep(FAST ? 20 : 3500); if (S.stage !== 'tracking' || S.rest?.id !== id) return; step(k); speak(labels[k] + '.'); }
}
function reset() { S = { rest: null, branch: null, items: [], pending: null, stage: 'idle', last: null }; el.track.hidden = true; el.heard.textContent = ''; el.say.textContent = ''; el.say.className = 'say'; render(); }

// ---------- noise ----------
async function noisy(text) {
  micState('on'); wave(true); el.heard.textContent = '“' + text + '”'; await sleep(1600); wave(false); micState('amber');
  await speak('It sounds a little noisy around you. Please move to a quieter spot or hold the phone closer and repeat your order.', 'warn');
  micState('');
}

// ---------- real microphone (where the browser supports it) ----------
var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, viaVoice = false, lastEnd = Promise.resolve(), lastEnded = true;
const understood = txt => { KEYMODE = INDIC.test(txt); const t = norm(txt); return findItems(t).length * 2 + (findRestaurant(t) ? 1 : 0) + (isPlace(t) ? 2 : 0) + (DONE.test(t) ? 1 : 0); };
function listenAgain() {}
// Android Chrome repeats earlier words in later results ("two burgers two burgers from ..."); keep one clean sentence
function joinResults(results) {
  let acc = '';
  for (const r of Array.from(results)) { const x = r[0].transcript.trim(); const a = acc.toLowerCase(), b = x.toLowerCase();
    if (!acc || b.startsWith(a)) acc = x; else if (!a.includes(b)) acc = acc + ' ' + x; }
  return acc.trim();
}
function startListening(retry) {
  if (!SR) { speak("Voice isn't supported in this browser. Please open BoloBite in Chrome or Safari.", 'warn'); return; }
  const r = new SR(); rec = r; const t0 = Date.now(); let gotAny = false, endedRes; lastEnded = false; lastEnd = new Promise(res => endedRes = () => { lastEnded = true; res(); });
  r.lang = el.lang.value; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
  let done = false, quiet = null, lastInterim = '';
  micState('on'); wave(true); el.heard.textContent = ''; el.hint.textContent = 'Listening… tap to stop';
  // never leave the mic stuck "on" (some browsers never fire onend)
  const watchdog = setTimeout(() => { if (!done) { lastInterim ? finish(lastInterim, 0, true) : end(); try { r.abort(); } catch (_) {} } endedRes(); }, 15000);
  const end = () => { done = true; clearTimeout(quiet); clearTimeout(watchdog); if (rec === r) rec = null; wave(false); micState(''); };
  r.onaudiostart = () => vlog('mic audio started'); r.onspeechstart = () => vlog('speech detected'); r.onspeechend = () => vlog('speech ended');
  const finish = (text, conf, early) => {
    vlog('finish' + (early ? ' (early)' : '') + ': "' + text + '" conf=' + (conf || 0).toFixed(2));
    if (done) return; end(); viaVoice = true;
    if (early) { try { r.abort(); } catch (_) {} }
    text = (text || '').trim(); if (!text) return speak("I didn't hear anything. Tap the mic and speak a little closer.", 'warn');
    el.heard.textContent = '“' + text + '”';
    if (conf && conf < 0.3 && !understood(text)) return noisy(text);
    handle(text);
  };
  r.onresult = e => {
    vlog('result ' + (e.results[e.results.length - 1].isFinal ? 'FINAL' : 'interim') + ': "' + joinResults(e.results) + '"');
    gotAny = true; const last = e.results[e.results.length - 1]; const said = joinResults(e.results);
    el.heard.textContent = '“' + said + '”';
    if (last.isFinal) {
      // pick the version the app understands best (e.g. "biryani" over "be Ryan")
      const alts = Array.from(last).map(a => ({ text: e.results.length > 1 ? said.replace(last[0].transcript.trim(), a.transcript.trim()) : a.transcript, conf: a.confidence || 0 }));
      const best = alts.slice().sort((x, y) => understood(y.text) - understood(x.text) || y.conf - x.conf)[0];
      return finish(best.text, best.conf);
    }
    lastInterim = said; clearTimeout(quiet);
    const t = norm(said); const short = t.trim().split(' ').length <= 3 && (isPlace(t) || DONE.test(t));
    quiet = setTimeout(() => finish(lastInterim, 0, true), short ? 900 : 2000);
  };
  r.onerror = ev => {
    vlog('ERROR: ' + ev.error + (ev.message ? ' - ' + ev.message : ''));
    if (done) return; if (lastInterim && ev.error !== 'not-allowed') return finish(lastInterim, 0); 
    // some phones end a new session instantly right after the last one; try once more quietly
    if (!retry && !gotAny && Date.now() - t0 < 700 && /aborted|no-speech|network/.test(ev.error)) { done = true; clearTimeout(watchdog); if (rec === r) rec = null; return setTimeout(() => startListening(true), 250); }
    end();
    const msg = { 'not-allowed': 'Microphone is blocked. Allow it for this site (tap the lock icon by the address), then tap the mic again.', 'service-not-allowed': 'Voice is turned off on this device. On iPhone, turn on Dictation in Settings › General › Keyboard.', 'no-speech': "I didn't hear anything. Tap the mic and speak a little closer.", 'audio-capture': 'No microphone found. Please check it is connected.', network: 'Voice needs an internet connection. Please check it and try again.', 'language-not-supported': 'This language isn’t supported here. Switch to English and try again.' }[ev.error] || "I couldn't hear you. Please tap the mic and try again.";
    if (ev.error !== 'aborted') speak(msg, 'warn');
  };
  r.onend = () => { endedRes(); vlog('session ended');
    if (done) return;
    if (lastInterim) return finish(lastInterim, 0);
    if (!retry && !gotAny && Date.now() - t0 < 700) { done = true; clearTimeout(watchdog); if (rec === r) rec = null; return setTimeout(() => startListening(true), 250); }
    end(); speak("I didn't hear anything. Tap the mic and speak a little closer.", 'warn'); };
  vlog('start listening (lang ' + r.lang + (retry ? ', retry' : '') + ')');
  try { r.start(); } catch (err) { vlog('START FAILED: ' + err.message); end(); speak("The mic couldn't start. Please tap it again.", 'warn'); }
}
// ---------- iPhone / Safari: WebKit speech has a known bug (WebKit #321436) where later sessions go "deaf".
// Workarounds: reuse one recognizer, never stop/abort a session, continuous=false, and run a silent
// speech-synthesis cycle before each new session.
const WEBKIT = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || (/Safari/.test(navigator.userAgent) && !/Chrome|Chromium|CriOS|Android|Edg/.test(navigator.userAgent));
const WK = { rec: null, alive: false, sessions: 0, cur: null };
function wkSession() {
  const S0 = { done: false, got: false, interim: '', quiet: null, deaf: null };
  WK.cur = S0;
  const r = WK.rec || (WK.rec = new SR());
  r.lang = el.lang.value; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  const stopUI = () => { clearTimeout(S0.quiet); clearTimeout(S0.deaf); wave(false); micState(''); };
  const finish = (text) => {
    if (S0.done) return; S0.done = true; stopUI(); viaVoice = true;
    text = (text || '').trim(); vlog('finish: "' + text + '"');
    if (!text) return speak("I didn't catch that. Tap the mic and speak right after it turns dark red.", 'warn');
    el.heard.textContent = '“' + text + '”'; handle(text);
  };
  r.onstart = () => vlog('session started');
  r.onaudiostart = () => { vlog('mic audio started'); clearTimeout(S0.deaf);
    S0.deaf = setTimeout(() => { if (!S0.got && !S0.done) { vlog('no words after 8s (iPhone speech service not responding)'); S0.done = true; stopUI(); speak("Your iPhone didn't send any words. Tap the mic and try again.", 'warn'); } }, 8000); };
  r.onspeechstart = () => vlog('speech detected');
  r.onresult = e => {
    S0.got = true; clearTimeout(S0.deaf);
    const said = joinResults(e.results); const fin = e.results[e.results.length - 1].isFinal;
    vlog('result ' + (fin ? 'FINAL' : 'interim') + ': "' + said + '"');
    if (S0.done) return; el.heard.textContent = '“' + said + '”'; S0.interim = said;
    if (fin) return finish(said);
    // process after a short pause, but let the session end by itself (never cut it off on WebKit)
    clearTimeout(S0.quiet); const t = norm(said); const short = t.trim().split(' ').length <= 3 && (isPlace(t) || DONE.test(t));
    S0.quiet = setTimeout(() => finish(S0.interim), short ? 1000 : 1800);
  };
  r.onerror = ev => { vlog('ERROR: ' + ev.error); if (S0.done) return;
    if (S0.interim) return finish(S0.interim);
    S0.done = true; stopUI();
    const msg = { 'not-allowed': 'Microphone is blocked. In Settings › Safari › Microphone choose Allow, then tap the mic again.', 'service-not-allowed': 'Voice is off on this iPhone. Turn on Dictation in Settings › General › Keyboard, then try again.', 'no-speech': "I didn't hear anything. Tap the mic and speak a little closer.", network: 'Voice needs an internet connection. Please check it and try again.' }[ev.error];
    if (ev.error !== 'aborted') speak(msg || "I couldn't hear you. Please tap the mic and try again.", 'warn'); };
  r.onend = () => { vlog('session ended'); WK.alive = false; if (!S0.done) { S0.interim ? finish(S0.interim) : (S0.done = true, stopUI(), speak("I didn't catch that. Tap the mic and speak right after it turns dark red.", 'warn')); } };
  try { r.start(); WK.alive = true; WK.sessions++; vlog('start listening (iPhone/Safari mode, lang ' + r.lang + ', session ' + WK.sessions + ')'); }
  catch (err) { vlog('start failed: ' + err.message + ' - using a new recognizer'); try { WK.rec = new SR(); return wkSession(); } catch (_) { stopUI(); speak("The mic couldn't start. Please close the tab, reopen BoloBite and try again.", 'warn'); } }
}
function startWebKit() {
  // tapping while a session is running = "I'm done": use what was heard, let the session close by itself
  if (WK.alive && WK.cur && !WK.cur.done) { vlog('tap while listening -> use what was heard'); const c = WK.cur; c.done = true; clearTimeout(c.quiet); clearTimeout(c.deaf); wave(false); micState(''); if (c.interim) { viaVoice = true; el.heard.textContent = '“' + c.interim + '”'; handle(c.interim); } return; }
  micState('on'); wave(true); el.heard.textContent = ''; el.say.textContent = ''; el.say.className = 'say'; el.hint.textContent = 'Listening… speak now';
  const go = () => { if (go.ran) return; go.ran = true; wkSession(); };
  if (WK.alive) { vlog('waiting for the last session to close'); const t0 = Date.now(); const iv = setInterval(() => { if (!WK.alive || Date.now() - t0 > 1500) { clearInterval(iv); if (WK.alive) { WK.rec = null; WK.alive = false; } go(); } }, 100); return; }
  // silent speech-synthesis cycle wakes up iOS audio before every session after the first
  if (WK.sessions > 0 && 'speechSynthesis' in window) {
    try { const u = new SpeechSynthesisUtterance('.'); u.volume = 0; u.rate = 2; u.lang = 'en-US'; u.onend = go; u.onerror = go; speechSynthesis.cancel(); speechSynthesis.speak(u); vlog('silent wake-up cycle'); } catch (_) {}
    setTimeout(go, 700);
  } else go();
}
el.mic.addEventListener('click', () => {
  if (SR && WEBKIT) { vlog('mic tapped'); return startWebKit(); }
  vlog('mic tapped' + (rec ? ' (was listening -> stop)' : ''));
  if (!SR) return startListening();
  if (rec) { const r = rec; try { r.stop(); } catch (_) {} setTimeout(() => { if (rec === r) { try { r.abort(); } catch (_) {} rec = null; wave(false); micState(''); } }, 1500); return; }
  el.say.textContent = ''; el.say.className = 'say';
  micState('on'); el.hint.textContent = 'Listening… tap to stop';
  // wait (briefly) for the previous session to fully close, or the phone may refuse to start a new one
  if (lastEnded) startListening(); else Promise.race([lastEnd, sleep(700)]).then(() => startListening());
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
  if (e.target.closest('button') && !e.target.closest('#mic')) viaVoice = false;
  const go = e.target.closest('[data-rest]'), add = e.target.closest('[data-add]'), home = e.target.closest('[data-act="home"]');
  if (go) { const r = RESTAURANTS.find(x => x.id === go.dataset.rest); reset(); S.rest = r; S.branch = r.branches.length === 1 ? r.branches[0] : null; S.stage = 'build'; render(true);
    return speak(`${r.name}. Say what you'd like, like “two ${r.menu[0]}”, or tap a dish.`); }
  const choice = e.target.closest('[data-choice]'), act = e.target.closest('[data-act]');
  if (add) { const n = add.dataset.add; const f = S.items.find(i => i.name === n); f ? f.qty++ : S.items.push({ name: n, qty: 1, opt: null }); S.last = n; S.stage = 'build'; render(true); return askNext(); }
  if (choice) return handle(choice.dataset.choice);
  const alt = e.target.closest('[data-alt]'), os = e.target.closest('[data-optset]'), br = e.target.closest('[data-branch]');
  if (alt) { const [ix, d] = alt.dataset.alt.split('|'); const it = S.items[+ix]; if (it && it.name !== d) { const same = S.items.find(x => x !== it && x.name === d); if (same) { same.qty += it.qty; same.from = it.from; S.items = S.items.filter(x => x !== it); } else it.name = d; } return askNext(); }
  if (os) { const [ix, o] = os.dataset.optset.split('|'); if (S.items[+ix]) S.items[+ix].opt = o; return askNext(); }
  if (br) { S.branch = S.rest.branches.find(b => b.area === br.dataset.branch) || S.branch; return askNext(); }
  if (act?.dataset.act === 'place' && S.stage === 'confirm') { return place(); }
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
  place: async () => { if (S.stage !== 'confirm') return speak('There is no order to confirm yet. Say your order first.'); await handle(await hear('Haan, place order')); },
  reset: async () => { reset(); },
};
let busy = false;
document.querySelectorAll('.presets button').forEach(b => b.addEventListener('click', async () => { if (busy) return; busy = true; try { await PRESETS[b.dataset.p](); } finally { busy = false; } }));
window.BoloBite = { PRESETS, handle, state: () => S };

// ---------- voice check panel ----------
async function voiceCheck() {
  const ua = navigator.userAgent;
  const br = /CriOS/.test(ua) ? 'Chrome on iPhone' : /EdgA|Edg\//.test(ua) ? 'Edge' : /FBAN|FBAV|Instagram|LinkedIn|Line\//.test(ua) ? 'In-app browser (open in Chrome/Safari instead)' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Unknown';
  const os = /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iPhone/iPad' : /Mac/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : 'Other';
  let perm = 'unknown'; try { perm = (await navigator.permissions.query({ name: 'microphone' })).state; } catch (_) {}
  vlog(`CHECK build ${BUILD} | mode: ${WEBKIT ? 'iPhone/Safari' : 'standard'} | ${br} on ${os} | voice API: ${SR ? 'yes' : 'NO'} | secure: ${isSecureContext} | mic permission: ${perm} | online: ${navigator.onLine} | language: ${el.lang.value}`);
}
document.getElementById('vcheck')?.addEventListener('toggle', e => { if (e.target.open) voiceCheck(); });
vlog('page loaded, build ' + BUILD);
