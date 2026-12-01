/* Validates every Embyss data file against SCHEMA.md. Run from the project root: node game/tools/validate.js [--quiet] */
const fs = require('fs');
const path = require('path');
const dataDir = path.join(__dirname, '..', 'data');
globalThis.EmbyssData = undefined;
const order = ['core.js', 'items-extra.js', 'scenarios.js'];
const onlyIdx = process.argv.indexOf('--only'); const ONLY = onlyIdx > 0 ? process.argv[onlyIdx + 1] : null;
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js'));
const rest = files.filter(f => !order.includes(f)).sort();
const EXTRA = 'coconut fish meat berries fruit eggs cannedfood mre waterjug antibiotics herbs antidote firstaid machete pistol crowbar shovel net pickaxe lantern binoculars tent blanket signalmirror satphone fuel engine solar wire tarp jewelry tobacco liquor book photo key lifejacket'.split(' ');
const loaded = [];
for (const f of (ONLY ? ['core.js', ONLY] : order.concat(rest))) {
  if (!files.includes(f)) continue;
  try { require(path.join(dataDir, f)); loaded.push(f); } catch (e) { console.log('LOAD ERROR', f, e.message); process.exit(1); }
}
const D = globalThis.EmbyssData;
if (ONLY) { EXTRA.forEach(i => { if (!D.items[i]) D.items[i] = { cat: 'misc', icon: 'package', vi: i, en: i }; }); }
const ownsWorld = !ONLY || ONLY === 'scenarios.js'; const ownsItems = !ONLY || ONLY === 'items-extra.js';
const errs = [];
const err = (where, msg) => errs.push(where + ': ' + msg);
const isText = t => t && typeof t.vi === 'string' && typeof t.en === 'string' && t.vi.trim() && t.en.trim();
const LOCS = ['island', 'desert', 'jungle', 'snow', 'ruins', 'swamp', 'canyon', 'cave'];
const ACTS = ['food', 'water', 'mat', 'explore', 'rest', 'sleep', 'build', 'craft', 'signal'];
const FXK = ['items', 'stats', 'attack', 'crew', 'camp', 'flags', 'chain', 'signal', 'rescue', 'die'];
const WHENK = ['mode', 'loc', 'scen', 'tag', 'minDay', 'maxDay', 'act', 'weather', 'has', 'hasNot', 'crewMin', 'crewMax', 'trait', 'flag', 'noFlag', 'camp', 'campMax', 'lowHp', 'time'];
const NEEDK = ['items', 'anyOf', 'weapon', 'crewMin', 'trait', 'en', 'flag', 'camp'];
const evIds = new Set(); const dup = new Set();
const tokensOk = new Set(['crew', 'place', 'newcomer', 'trait', 'story', 'day', 'who', 'Who', 'whose']);

for (const [id, it] of Object.entries(D.items)) {
  if (!isText(it)) err('item ' + id, 'missing vi/en');
  if (!it.icon) err('item ' + id, 'missing icon');
  if (!['water', 'food', 'material', 'medicine', 'tool', 'weapon', 'signal', 'trade', 'misc'].includes(it.cat)) err('item ' + id, 'bad cat ' + it.cat);
}
const itemOk = (id, where) => { if (!D.items[id]) err(where, 'unknown item ' + id); };
for (const r of D.recipes) { if (!r.id || !isText(r)) err('recipe ' + r.id, 'text'); Object.keys(r.in).concat(Object.keys(r.out)).forEach(i => itemOk(i, 'recipe ' + r.id)); }

for (const l of (ownsWorld ? LOCS : [])) {
  const L = D.locations[l]; if (!L) { err('location ' + l, 'missing'); continue; }
  if (!isText(L)) err('location ' + l, 'text'); if (!L.icon) err('location ' + l, 'icon'); if (!(L.tags || []).length) err('location ' + l, 'tags');
  for (const k of ['food', 'water', 'mat', 'explore']) {
    const t = L.gather && L.gather[k]; if (!t || t.length < 3) err('location ' + l, 'gather.' + k + ' needs 3+ rows');
    else t.forEach(r => itemOk(r.item, 'location ' + l + ' gather.' + k));
  }
  Object.keys(L.weather || {}).forEach(w => { if (!D.weather[w]) err('location ' + l, 'bad weather ' + w); });
}
Object.keys(D.locations).forEach(l => { if (!LOCS.includes(l)) err('location ' + l, 'not in the allowed list'); });

const scIds = new Set();
for (const s of D.scenarios) {
  const w = 'scenario ' + s.id;
  if (scIds.has(s.id)) err(w, 'duplicate id'); scIds.add(s.id);
  if (!LOCS.includes(s.loc)) err(w, 'bad loc ' + s.loc);
  if (!isText(s.title) || !isText(s.intro) || !isText(s.hint)) err(w, 'title/intro/hint text');
  if (s.sev < 0.8 || s.sev > 1.3) err(w, 'sev out of 0.8 to 1.3');
  Object.keys(s.items || {}).forEach(i => itemOk(i, w));
  (s.crew || []).forEach(c => { if (c.trait && !D.traits[c.trait]) err(w, 'bad trait ' + c.trait); });
  if (/\d+\s*(ngày|days)/i.test(s.hint.vi + s.hint.en)) err(w, 'hint must not state a number of days');
}
const perLoc = {}; D.scenarios.forEach(s => perLoc[s.loc] = (perLoc[s.loc] || 0) + 1);
for (const l of (ownsWorld ? LOCS : [])) if ((perLoc[l] || 0) < 5) err('scenarios', l + ' has ' + (perLoc[l] || 0) + ', needs 5');

D.rescues.forEach((r, i) => {
  const w = 'rescue #' + i; if (!isText(r)) err(w, 'text');
  else { if (!/^Ngày \{day\}:/.test(r.vi) || !/^Day \{day\}:/.test(r.en)) err(w, 'must start with Ngày {day}: / Day {day}:'); }
  (r.when && r.when.loc || []).forEach(l => { if (!LOCS.includes(l)) err(w, 'bad loc ' + l); });
});
if (D.names.vi.length !== D.names.en.length) err('names', 'vi and en arrays differ in length');
D.backstories.forEach((b, i) => { if (!isText(b)) err('backstory #' + i, 'text'); });

for (const e of D.events) { if (evIds.has(e.id)) dup.add(e.id); evIds.add(e.id); }
dup.forEach(id => err('event ' + id, 'duplicate id'));
const checkText = (t, where, slots, allowNew) => {
  if (!isText(t)) { err(where, 'missing vi/en'); return; }
  for (const lang of ['vi', 'en']) {
    if (t[lang].includes('!')) err(where, 'exclamation mark in ' + lang);
    (t[lang].match(/\{(\w+)\}/g) || []).forEach(m => { const k = m.slice(1, -1); if (!tokensOk.has(k) && !slots.has(k)) err(where, 'unknown token ' + m); });
  }
};
const checkFx = (fx, where) => {
  if (!fx) return;
  Object.keys(fx).forEach(k => { if (!FXK.includes(k)) err(where, 'unknown fx key ' + k); });
  Object.keys(fx.items || {}).forEach(i => itemOk(i, where + ' fx.items'));
  Object.keys(fx.stats || {}).forEach(k => { if (!['hp', 'en', 'mo'].includes(k)) err(where, 'bad stat ' + k); });
  Object.keys(fx.camp || {}).forEach(k => { if (!D.structures[k]) err(where, 'bad structure ' + k); });
  (fx.chain || []).forEach(c => { if (!evIds.has(c.id)) err(where, 'chain to unknown event ' + c.id); });
  if (fx.die) checkText(fx.die, where + ' die', new Set());
};
for (const e of D.events) {
  const w = 'event ' + e.id; const slots = new Set(Object.keys(e.slots || {}));
  checkText(e, w, slots);
  if (e.title) checkText(e.title, w + ' title', slots);
  const wh = e.when || {};
  Object.keys(wh).forEach(k => { if (!WHENK.includes(k)) err(w, 'unknown when key ' + k); });
  if (wh.time !== undefined && wh.time !== 'day' && wh.time !== 'night') err(w, 'when.time must be day or night');
  (wh.loc || []).forEach(l => { if (!LOCS.includes(l)) err(w, 'bad loc ' + l); });
  (wh.scen || []).forEach(s => { if (!scIds.has(s) && !ONLY) err(w, 'bad scen ' + s); });
  (wh.act || []).forEach(a => { if (!ACTS.includes(a)) err(w, 'bad act ' + a); });
  (wh.weather || []).forEach(x => { if (!D.weather[x]) err(w, 'bad weather ' + x); });
  (wh.has || []).concat(wh.hasNot || []).forEach(i => itemOk(i, w + ' when'));
  if (wh.trait && !D.traits[wh.trait]) err(w, 'bad trait');
  Object.keys(wh.camp || {}).concat(Object.keys(wh.campMax || {})).forEach(k => { if (!D.structures[k]) err(w, 'bad structure ' + k); });
  if (e.trait && !D.traits[e.trait]) err(w, 'bad trait');
  if (!!e.opts === !!e.outs) err(w, 'needs exactly one of opts or outs');
  const checkOuts = (outs, ww) => {
    if (!outs || !outs.length) { err(ww, 'no outs'); return; }
    outs.forEach((o, j) => { checkText(o, ww + ' out' + j, slots); checkFx(o.fx, ww + ' out' + j); if (o.cause) checkText(o.cause, ww + ' cause', slots); if (o.p !== undefined && !(o.p > 0)) err(ww, 'p must be > 0'); });
  };
  if (e.opts) {
    if (e.opts.length < 2 || e.opts.length > 4) err(w, 'needs 2 to 4 options');
    if (!e.opts.some(o => !o.need)) err(w, 'needs one option without need');
    e.opts.forEach((o, i) => {
      const ww = w + ' opt' + i; checkText(o, ww, slots);
      Object.keys(o.need || {}).forEach(k => { if (!NEEDK.includes(k)) err(ww, 'unknown need key ' + k); });
      Object.keys((o.need || {}).items || {}).forEach(it => itemOk(it, ww + ' need'));
      (o.need && o.need.anyOf || []).forEach(it => itemOk(it, ww + ' need'));
      if (o.hint) checkText(o.hint, ww + ' hint', slots);
      checkOuts(o.outs, ww);
    });
  } else checkOuts(e.outs, w);
  if (JSON.stringify(e).includes('"add"') && !/\{newcomer\}/.test(JSON.stringify(e))) err(w, 'recruit event should mention {newcomer}');
  if (/\{crew\}/.test(JSON.stringify(e)) && !(wh.crewMin >= 1)) err(w, 'uses {crew} but when.crewMin is not 1+');
}
const stat = {
  files: loaded.join(', '), items: Object.keys(D.items).length, recipes: D.recipes.length, locations: Object.keys(D.locations).length,
  scenarios: D.scenarios.length, rescues: D.rescues.length, names: D.names.vi.length, backstories: D.backstories.length, events: D.events.length,
  chainOnly: D.events.filter(e => e.chainOnly).length, endless: D.events.filter(e => e.when && e.when.mode === 'endless').length
};
console.log(JSON.stringify(stat));
if (errs.length) { const n = process.argv.includes('--quiet') ? 30 : errs.length; console.log(errs.length + ' problem(s):'); errs.slice(0, n).forEach(e => console.log(' - ' + e)); if (errs.length > n) console.log(' ... and ' + (errs.length - n) + ' more'); process.exit(1); }
console.log('OK');
