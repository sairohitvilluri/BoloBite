// BoloBite — voice-only food ordering prototype (demo data, no real orders or payments)
'use strict';
const $ = s => document.querySelector(s);
const el = { mic: $('#mic'), say: $('#say'), heard: $('#heard'), hint: $('#hint'), card: $('#card'), hello: $('#hello'), track: $('#track'), wave: $('#wave'), lang: $('#lang') };

// ---------- demo data (fictional restaurants and prices) ----------
const RESTAURANTS = [
  { id: 'nawab', name: "Nawab's Biryani House", aliases: ['nawab', 'nawabs', "nawab's", 'navab'], branches: [{ area: 'Madhapur', km: 1.2, eta: 35 }, { area: 'Kondapur', km: 3.4, eta: 45 }],
    menu: ['chicken biryani', 'butter naan', 'paneer tikka roll'] },
  { id: 'udupi', name: 'Udupi Tiffin Corner', aliases: ['udupi', 'south indian', 'tiffin'], branches: [{ area: 'Madhapur', km: 0.8, eta: 25 }],
    menu: ['masala dosa', 'filter coffee', 'parotta'] },
];
const DISHES = {
  'chicken biryani': { price: 280, aliases: ['chicken biryani', 'chicken biriyani', 'chicken biriani', 'biryani', 'biriyani'], options: { q: 'Regular or family pack?', choices: { regular: 0, 'family pack': 170 } } },
  'butter naan': { veg: true, price: 60, aliases: ['butter naan', 'butter nan', 'naan', 'nan'] },
  'paneer tikka roll': { veg: true, price: 150, aliases: ['paneer tikka roll', 'panir tikka roll', 'paneer roll', 'panir roll'] },
  'masala dosa': { veg: true, price: 90, aliases: ['masala dosa', 'masala dosai', 'dosa', 'dosai'] },
  'filter coffee': { veg: true, price: 40, aliases: ['filter coffee', 'filter kaapi', 'coffee', 'kaapi'] },
  'parotta': { veg: true, price: 70, aliases: ['parotta', 'paratha', 'porotta'] },
};
const NUM = { one: 1, a: 1, an: 1, ek: 1, oka: 1, okka: 1, onnu: 1, ondu: 1, two: 2, do: 2, rendu: 2, irandu: 2, eradu: 2, three: 3, teen: 3, moodu: 3, moonu: 3, four: 4, char: 4, naalugu: 4, '1': 1, '2': 2, '3': 3, '4': 4 };
const TITLE = s => s.replace(/\b\w/g, c => c.toUpperCase());

// ---------- state ----------
let S = { rest: null, branch: null, items: [], pending: null, stage: 'idle' };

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
function norm(t) { return ' ' + t.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ') + ' '; }
function findRestaurant(t) {
  for (const r of RESTAURANTS) if (r.aliases.some(a => t.includes(' ' + a))) return r;
  return null;
}
function findBranch(r, t) { return r.branches.find(b => t.includes(' ' + b.area.toLowerCase())) || (r.branches.length === 1 ? r.branches[0] : null); }
function findItems(t) {
  const out = []; let rest = t;
  const keys = Object.keys(DISHES).flatMap(k => DISHES[k].aliases.map(a => [k, a])).sort((x, y) => y[1].length - x[1].length);
  for (const [k, a] of keys) {
    const re = new RegExp('(?:\\b(\\w+)\\s+)?' + a.replace(/ /g, '\\s+') + 's?\\b');
    const m = rest.match(re);
    if (m && !out.find(o => o.name === k)) { out.push({ name: k, qty: NUM[m[1]] || 1, opt: null }); rest = rest.replace(m[0], ' '); }
  }
  return out;
}
function isConfirm(t) { return /(place( the)? order|order kar do|haan|confirm|yes|pettu|pannunga|order cheyyi)/.test(t); }

function total() {
  const sub = S.items.reduce((s, i) => s + (DISHES[i.name].price + (i.opt ? DISHES[i.name].options.choices[i.opt] : 0)) * i.qty, 0);
  const tax = Math.round(sub * 0.05), del = 30; return { sub, tax, del, all: sub + tax + del };
}
function render(flash) {
  if (!S.rest) { el.card.hidden = true; el.hello.hidden = false; return; }
  el.hello.hidden = true; el.track.hidden = true; el.card.hidden = false;
  const b = S.branch, t = total();
  const ini = S.rest.name.split(' ').map(w => w[0]).join('').slice(0, 2).replace("'", '');
  el.card.innerHTML = `<div class="rhead"><div class="ravatar" aria-hidden="true">${ini}</div><div><div class="rest">${S.rest.name}</div><div class="meta">${b ? b.area + ' · ' + b.km + ' km' : 'Choose a branch'}</div></div>${b ? `<span class="eta">${b.eta} min</span>` : ''}</div>
  <ul>${S.items.map(i => `<li><span class="dish"><span class="vd ${DISHES[i.name].veg ? 'v' : 'n'}" role="img" aria-label="${DISHES[i.name].veg ? 'Veg' : 'Non-veg'}"></span><span>${i.qty} × ${TITLE(i.name)}${i.opt ? `<span class="opt">${TITLE(i.opt)}</span>` : ''}</span></span><b>₹${(DISHES[i.name].price + (i.opt ? DISHES[i.name].options.choices[i.opt] : 0)) * i.qty}</b></li>`).join('')}</ul>
  <div class="tot"><span>Total</span><span>₹${t.all}</span></div><div class="subtot">Items ₹${t.sub} · GST ₹${t.tax} · Delivery ₹${t.del}</div><span class="pay">Cash on Delivery</span>
  ${S.pending ? `<div class="ask">${S.pending.q}<div class="choices">${S.pending.choices.map(c => `<span>${c}</span>`).join('')}</div></div>` : ''}`;
  if (flash) { el.card.classList.remove('flash'); void el.card.offsetWidth; el.card.classList.add('flash'); }
}
function summary() {
  const t = total(); const list = S.items.map(i => `${i.qty} ${TITLE(i.name)}${i.qty > 1 ? 's' : ''}${i.opt ? ' (' + i.opt + ')' : ''}`).join(' and ');
  return `Adding ${list} from ${S.rest.name}. Total is ${t.all} rupees, arriving in ${S.branch.eta} minutes.`;
}
async function askNext() {
  const need = S.items.find(i => DISHES[i.name].options && !i.opt);
  if (!S.branch) { S.pending = { kind: 'branch', q: `Did you mean ${S.rest.name} ${S.rest.branches[0].area} or ${S.rest.branches[1].area}?`, choices: S.rest.branches.map(b => `${b.area} · ${b.km} km`) }; render(); return speak(S.pending.q); }
  if (need) { S.pending = { kind: 'opt', item: need, q: `${TITLE(need.name)}: ${DISHES[need.name].options.q}`, choices: Object.keys(DISHES[need.name].options.choices).map(TITLE) }; render(); return speak(S.pending.q); }
  S.pending = null; S.stage = 'confirm'; render(true);
  await speak(summary());
  return speak("Say 'Place order' to confirm with Cash on Delivery, or say 'Change' to edit.");
}

async function handle(text) {
  const t = norm(text);
  // answers to a pending question
  if (S.pending?.kind === 'branch') { const b = S.rest.branches.find(x => t.includes(x.area.toLowerCase())); if (b) { S.branch = b; S.pending = null; render(true); return askNext(); } return speak(S.pending.q); }
  if (S.pending?.kind === 'opt') { const o = Object.keys(DISHES[S.pending.item.name].options.choices).find(c => t.includes(c) || (c === 'family pack' && t.includes('family'))); if (o) { S.pending.item.opt = o; S.pending = null; render(true); return askNext(); } return speak(S.pending.q); }
  // edits and commands
  if (/\b(cancel|start over)\b/.test(t)) { reset(); return speak('Okay, I cleared your order. What would you like to eat?'); }
  if (S.stage === 'confirm' && isConfirm(t)) return place();
  const rem = t.match(/remove (the )?(.+)/);
  if (rem && S.items.length) { const it = findItems(' ' + rem[2]); const k = it[0]?.name; if (k && S.items.find(i => i.name === k)) { S.items = S.items.filter(i => i.name !== k); render(true); await speak(`Removed ${TITLE(k)}.`); return askNext(); } }
  const mk = t.match(/make it (\w+) (.+?)( instead)? $/);
  if (mk && S.items.length) { const it = findItems(' ' + mk[1] + ' ' + mk[2]); const f = it[0] && S.items.find(i => i.name === it[0].name); if (f) { f.qty = it[0].qty; render(true); await speak(`Changed to ${f.qty} ${TITLE(f.name)}${f.qty > 1 ? 's' : ''}.`); return askNext(); } }
  // new order
  const r = findRestaurant(t) || (S.rest && findItems(t).length ? S.rest : null);
  const items = findItems(t);
  if (!items.length) return speak("Sorry, I didn't catch a dish. Please say the dish and the restaurant again.");
  const rr = r || RESTAURANTS.find(x => items.every(i => x.menu.includes(i.name)));
  if (!rr) return speak("I couldn't find one restaurant with all of that. Please name the restaurant.");
  const bad = items.filter(i => !rr.menu.includes(i.name));
  if (bad.length) return speak(`${rr.name} doesn't serve ${TITLE(bad[0].name)}. Please choose another dish.`);
  if (S.rest && S.rest.id === rr.id) { for (const i of items) { const f = S.items.find(x => x.name === i.name); f ? (f.qty += i.qty) : S.items.push(i); } }
  else { S.rest = rr; S.branch = findBranch(rr, t); S.items = items; }
  S.stage = 'build'; render(true); return askNext();
}

async function place() {
  S.stage = 'tracking'; el.card.hidden = true; el.track.hidden = false;
  const steps = [`Your order is accepted by ${S.rest.name}`, 'Rider has picked up your food', 'Arriving at your door in 5 minutes'];
  const draw = n => { el.track.innerHTML = `<span class="ok">✓ Order placed</span><h2>${S.rest.name}</h2><p>₹${total().all} · Cash on Delivery · ${S.branch.eta} min</p><ol class="steps">${['Accepted', 'Picked up', 'Arriving'].map((s, i) => `<li class="${i < n ? 'done' : i === n ? 'now' : ''}"><i>${i < n ? '✓' : i + 1}</i>${s}</li>`).join('')}</ol>`; };
  draw(0); await speak('Order placed. I will tell you each update.');
  for (let i = 0; i < 3; i++) { draw(i + 1); await speak(steps[i]); await sleep(700); }
}
function reset() { S = { rest: null, branch: null, items: [], pending: null, stage: 'idle' }; el.track.hidden = true; el.heard.textContent = ''; el.say.textContent = ''; el.say.className = 'say'; render(); }

// ---------- noise ----------
async function noisy(text) {
  micState('on'); wave(true); el.heard.textContent = '“' + text + '”'; await sleep(1600); wave(false); micState('amber');
  await speak('It sounds a little noisy around you. Please move to a quieter spot or hold the phone closer and repeat your order.', 'warn');
  micState('');
}

// ---------- real microphone (where the browser supports it) ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
el.mic.addEventListener('click', () => {
  if (!SR) return speak("Voice input isn't available in this browser. Try Chrome, or use the demo presets below.", 'warn');
  const rec = new SR(); rec.lang = el.lang.value; rec.interimResults = true;
  micState('on'); wave(true);
  rec.onresult = e => { const r = e.results[e.results.length - 1]; el.heard.textContent = '“' + r[0].transcript + '”';
    if (r.isFinal) { wave(false); micState(''); if (r[0].confidence && r[0].confidence < 0.45) return noisy(r[0].transcript); handle(r[0].transcript); } };
  rec.onerror = () => { wave(false); micState(''); speak("I couldn't hear you. Please tap and try again.", 'warn'); };
  rec.onend = () => { wave(false); if (el.mic.classList.contains('on')) micState(''); };
  rec.start();
});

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
