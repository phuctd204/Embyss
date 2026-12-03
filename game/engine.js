/* Embyss engine v3: pure rules, no DOM. Needs window.EmbyssData (data/*.js) loaded first.
   A run is plain JSON (saved to localStorage). Text is { vi, en }. See data/SCHEMA.md.

   Time: a day is two sessions of 12 hours, 05:00 to 17:00 (day) and 17:00 to 05:00 (night). Internally the clock counts
   units of 2 hours (`pos`, 0 to 12). Each session the player plans a list of actions for every person, fills every
   person's 12 hours, then confirms; the plans then play out in time order, events interrupt, and the next session
   starts. Every person has their own health, energy, morale and clock. */
(function (root) {
  'use strict';
  var D = root.EmbyssData;
  var DAY = 12, NIGHT = 6, SESS = 6, SLEEP_FULL = 3;
  var ACTIONS = ['explore', 'water', 'food', 'mat', 'rest', 'sleep', 'build', 'craft', 'signal'];
  var BLOCKS = { explore: 2, water: 1, food: 2, mat: 2, rest: 1, craft: 1, signal: 1 };
  var EN = { explore: 6, water: 3, food: 4, mat: 5, build: 5, signal: 2, craft: 0, rest: 0, sleep: 0 };
  var BASE_EVT = { explore: 0.85, water: 0.38, food: 0.46, mat: 0.42, rest: 0.14, sleep: 0.08, build: 0.22, craft: 0.1, signal: 0.28 };
  var UNLOCK_ACT = { explore: 1, water: 1, build: 1, sleep: 1, food: 2, mat: 2, rest: 2, craft: 3, signal: 6 };
  var UNLOCK_STRUCT = { shelter: 1, fire: 2, catcher: 3, garden: 4, trap: 4, palisade: 5, tower: 6, workshop: 6, well: 5, smoker: 5, beacon: 7 };
  var STRUCT_T = { shelter: 3, fire: 1, catcher: 2, garden: 3, trap: 2, palisade: 4, tower: 4, workshop: 3, well: 4, smoker: 3, beacon: 4 };
  var CREW_DAY = 4, ITEM_DAY = 3, EVENT_DAY = 2, RECIPE_DAY = 3, WORKSHOP_DAY = 6;
  var MSG = {
    food:    { vi: 'đi tìm thức ăn.', en: 'goes looking for food.' },
    water:   { vi: 'đi tìm nước.', en: 'goes looking for water.' },
    mat:     { vi: 'thu nhặt vật liệu.', en: 'gathers materials.' },
    explore: { vi: 'thám hiểm xung quanh.', en: 'explores the surroundings.' },
    rest:    { vi: 'nghỉ ngơi lấy lại sức.', en: 'rests and recovers.' },
    none:    { vi: 'không tìm được gì đáng kể.', en: 'finds nothing worth taking.' }
  };

  /* ---------- rng ---------- */
  function rnd(st) {
    st.rs = (st.rs + 0x6D2B79F5) | 0;
    var t = Math.imul(st.rs ^ (st.rs >>> 15), 1 | st.rs);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function ri(st, a, b) { return a + Math.floor(rnd(st) * (b - a + 1)); }
  function pick(st, arr) { return arr[Math.floor(rnd(st) * arr.length)]; }
  function wpick(st, list, wf) {
    var tot = 0, i;
    for (i = 0; i < list.length; i++) tot += Math.max(0, wf(list[i]));
    if (tot <= 0) return null;
    var r = rnd(st) * tot, acc = 0;
    for (i = 0; i < list.length; i++) { acc += Math.max(0, wf(list[i])); if (r <= acc) return list[i]; }
    return list[list.length - 1];
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function amt(st, v) { return Array.isArray(v) ? ri(st, v[0], v[1]) : v; }

  /* ---------- people ---------- */
  function you(st) { return st.people[0]; }
  function crew(st) { return st.people.slice(1); }
  function byId(st, id) { for (var i = 0; i < st.people.length; i++) if (st.people[i].id === id) return st.people[i]; return null; }
  function crewActive(st) { return st.day >= CREW_DAY; }
  /* the camp holds at most four people, however high the shelter goes; higher levels unlock more buildings and a bigger store */
  var MAX_CREW = 4;
  function capacity(st) { return Math.min(MAX_CREW, st.capBase + 1 + (st.camp.shelter || 0)); }
  /* the shelter level a building needs (the shelter is the camp's floor space) */
  var SHELTER_REQ = { shelter: 0, fire: 0, catcher: 1, trap: 1, garden: 2, well: 2, workshop: 3, palisade: 3, smoker: 3, tower: 4, beacon: 5 };
  /* the store: food and water together, and raw materials, each with a cap that grows with the shelter (gear is unlimited) */
  var STORE_BASE = { food: 10, mat: 30 }, STORE_STEP = { food: 6, mat: 15 };
  var CRATE_STEP = { food: 6, mat: 12 };   /* each storage crate in the bag (3 at most) */
  var STORE_KIND = { water: 'food', food: 'food', material: 'mat' };
  function storeKind(id) { var it = D.items[id]; return it ? STORE_KIND[it.cat] || null : null; }
  function storeCap(st, kind) { return STORE_BASE[kind] + STORE_STEP[kind] * (st.camp.shelter || 0) + Math.min(3, st.items.storecrate || 0) * CRATE_STEP[kind]; }
  function storeUsed(st, kind) { var t = 0; for (var id in st.items) if (storeKind(id) === kind) t += st.items[id]; return t; }
  function storeRoom(st, kind) { return Math.max(0, storeCap(st, kind) - storeUsed(st, kind)); }
  function hasRoom(st) { return st.people.length < capacity(st); }
  function skill(st, k) { return !!st.skills[k]; }
  /* a skill has levels: reading a second book of the same kind raises it to level 2, the top */
  var SKILL_MAX = 2;
  function skillLvl(st, k) { var v = st.skills[k]; return v === true ? 1 : Math.min(SKILL_MAX, v || 0); }
  function mkPerson(o) {
    return { id: o.id, you: !!o.you, nameVi: o.nameVi, nameEn: o.nameEn, trait: o.trait || null, hp: o.hp || 100, en: o.en === undefined ? 100 : o.en, mo: o.mo === undefined ? 70 : o.mo, pos: 0, slept: 0, bs: o.bs || null, plan: [], last: [] };
  }
  /* ---------- the session clock and the plan ---------- */
  function limit(st) { return (st.sess + 1) * SESS; }
  function planBlocks(p) { var n = 0; (p.plan || []).forEach(function (x) { n += x.b; }); return n; }
  function free(st, p) { return limit(st) - p.pos - (st.running ? 0 : planBlocks(p)); }
  function active(st, p) { return p.you || crewActive(st); }
  var RECOVER = 1 / 3;   /* rest and sleep restore a third of the original amounts */
  var EN_REST = 0.85;   /* rest and sleep give 15% less energy; the campfire supper gives some back */
  function restCalc(st) { var sh = st.camp.shelter || 0; return { en: Math.max(1, Math.round((15 + sh * 2) * RECOVER * EN_REST)), hp: Math.max(1, Math.round((4 + skillLvl(st, 'medicine') * 2 + crewBonus(st, 'heal') * 2 + sh) * RECOVER)) }; }
  function sleepCalc(st, pos, nb) {
    var sh = st.camp.shelter || 0, cold = (st.weather === 'cold' || st.weather === 'storm') && !sh, dEn = 0, dHp = 0, slept = 0;
    for (var j = 0; j < nb; j++) {
      var nt = pos + j >= NIGHT;
      dEn += (nt ? 18 : 8) + (nt ? sh * 2 : 0); dHp += (nt ? 4 : 1) + (nt ? sh : 0); slept += nt ? 1 : 0.5;
    }
    if (cold) { dEn = Math.round(dEn / 2); dHp = Math.round(dHp / 2); slept = slept / 2; }
    return { en: Math.round(dEn * RECOVER * EN_REST), hp: Math.round(dHp * RECOVER), slept: slept };
  }
  function enCost(st, a) { var c = EN[a] || 0; if (a === 'explore') c = Math.max(2, c - crewBonus(st, 'explore')); else if (c) c = Math.max(2, c); return c; }
  var NEEDS_EN = ['explore', 'water', 'food', 'mat', 'signal'];
  /* the energy a person will have once the planned list has played out; `item` is checked on top if given */
  function simEn(st, p, item) {
    var en = p.en, pos = p.pos, list = (p.plan || []).concat(item ? [item] : []);
    list.forEach(function (x) {
      if (x.a === 'rest') en += restCalc(st).en * x.b;
      else if (x.a === 'sleep') en += sleepCalc(st, pos, x.b).en;
      else en -= enCost(st, x.a);
      en = clamp(en, 0, 100); pos += x.b;
    });
    return en;
  }
  /* what the queued crafts and builds will take out of the bag */
  function reserved(st) {
    var out = {};
    if (st.running) return out;
    st.people.forEach(function (p) {
      (p.plan || []).forEach(function (x) {
        var c = x.a === 'build' ? structCost(st, x.arg) : x.a === 'craft' ? (D.recipes.filter(function (r) { return r.id === x.arg; })[0] || { in: {} }).in : null;
        if (c) for (var k in c) out[k] = (out[k] || 0) + c[k];
      });
    });
    return out;
  }
  function withRes(st, cost) { var r = reserved(st), n = {}; for (var k in cost) n[k] = cost[k] + (r[k] || 0); return n; }
  function queuedAll(st, a, arg) { var n = 0; st.people.forEach(function (p) { (p.plan || []).forEach(function (x) { if (x.a === a && x.arg === arg) n++; }); }); return n; }
  function genCrew(st, forceTrait) {
    /* one region's names per run (older saves without one get a region the first time someone joins) */
    var sets = D.nameSets || [], cur = sets.filter(function (s) { return s.id === st.nameSet; })[0];
    if (!cur && sets.length) { cur = pick(st, sets); st.nameSet = cur.id; }
    var names = cur ? { vi: cur.names, en: cur.names } : D.names, taken = {}, ids = {}, free = [];
    (st.people || []).forEach(function (p) { taken[p.nameVi] = 1; taken[p.nameEn] = 1; ids[p.id] = 1; });
    (st.namesSeen || []).forEach(function (n) { taken[n] = 1; });
    names.vi.forEach(function (n, k) { if (!taken[n] && !taken[names.en[k]]) free.push(k); });
    if (!free.length) { st.namesSeen = []; (st.people || []).forEach(function (p) { taken[p.nameVi] = 1; }); names.vi.forEach(function (n, k) { if (!taken[n]) free.push(k); }); }
    var i = free.length ? free[Math.floor(rnd(st) * free.length)] : Math.floor(rnd(st) * Math.max(1, names.vi.length));
    if (names.vi[i]) (st.namesSeen = st.namesSeen || []).push(names.vi[i]);
    var trait = forceTrait || pick(st, D.traitIds);
    var usedBs = {}; (st.people || []).forEach(function (p) { if (p.bs) usedBs[p.bs.vi] = 1; });
    var freeBs = D.backstories.filter(function (b) { return !usedBs[b.vi]; });
    var bs = D.backstories.length ? pick(st, freeBs.length ? freeBs : D.backstories) : null;
    var cid; do { cid = 'c' + Math.floor(rnd(st) * 1e9); } while (ids[cid]);
    return mkPerson({ id: cid, nameVi: names.vi[i] || 'Ẩn danh', nameEn: names.en[i] || names.vi[i] || 'Unknown', trait: trait, mo: 60 + ri(st, 0, 20), bs: bs });
  }

  /* ---------- items and camp ---------- */
  function count(st, id) { return st.items[id] || 0; }
  function addItem(st, id, n) {
    if (!D.items[id] || !n) return 0;
    if (n > 0 && !st.noCap) { var kd = storeKind(id); if (kd) { var room = storeRoom(st, kd); if (n > room) { st.lostCap = (st.lostCap || 0) + (n - room); n = room; if (!n) return 0; } } }
    var before = count(st, id), after = Math.max(0, before + n);
    if (after) st.items[id] = after; else delete st.items[id];
    return after - before;
  }
  function stock(st, key) { var t = 0; for (var id in st.items) { var it = D.items[id]; if (it && it[key]) t += it[key] * st.items[id]; } return t; }
  function spendStock(st, key, n) {
    var ids = Object.keys(st.items).filter(function (id) { return D.items[id] && D.items[id][key]; });
    ids.sort(function (a, b) { return D.items[a][key] - D.items[b][key]; });
    var left = n;
    for (var i = 0; i < ids.length && left > 0; i++) {
      var per = D.items[ids[i]][key], have = st.items[ids[i]], use = Math.min(have, Math.ceil(left / per));
      addItem(st, ids[i], -use); left -= use * per;
    }
    return n - Math.max(0, left);
  }
  function crewBonus(st, key) {
    var n = 0; crew(st).forEach(function (c) { if (c.trait && D.traits[c.trait] && D.traits[c.trait].key === key) n += 1; });
    return Math.min(3, n);
  }
  function toolBonus(st, key) {
    var n = 0; for (var id in st.items) { var it = D.items[id]; if (it && it.bonus && it.bonus[key]) n = Math.max(n, it.bonus[key]); }
    return n;
  }
  function hasAll(st, need) { for (var k in need) if (count(st, k) < need[k]) return false; return true; }
  function structMax(st, sid) { if (st.mode === 'endless') return 99; return sid === 'shelter' ? st.shelterMax : D.structures[sid].max; }
  function structCost(st, sid) {
    var def = D.structures[sid], lvl = st.camp[sid] || 0, out = {}, g = Math.pow(1.35, lvl);
    for (var k in def.cost) out[k] = Math.max(1, Math.ceil(def.cost[k] * g));
    var cut = Math.max(skillLvl(st, 'building'), count(st, 'hammer') ? 1 : 0); if (cut) for (var k2 in out) out[k2] = Math.max(1, out[k2] - cut);
    return out;
  }
  function structBlocks(st, sid) { return Math.max(1, STRUCT_T[sid] - (skill(st, 'building') ? 1 : 0)); }

  /* ---------- text slots ---------- */
  function fill(s, ctx) { if (!s || s.indexOf('{') < 0) return s; return s.replace(/\{(\w+)\}/g, function (m, k) { return ctx && ctx[k] !== undefined ? ctx[k] : m; }); }
  function fillObj(o, ctx) { return { vi: fill(o.vi, ctx.vi), en: fill(o.en, ctx.en) }; }

  /* ---------- new run ---------- */
  function shelterMaxFor(sc) {
    return 5;
  }
  function newRun(opt) {
    opt = opt || {};
    var st = { v: 4, sess: 0, running: false, mode: opt.mode === 'endless' ? 'endless' : 'classic', rs: typeof opt.seed === 'number' ? opt.seed | 0 : (Math.random() * 4294967296) | 0,
      day: 1, people: [], items: {}, camp: {}, fire: false, flags: {}, seen: {}, chains: [], skills: {}, signal: 0, rescueP: 0, rescueNeed: 0,
      weather: 'clear', log: [], pending: null, over: null, hist: [], lastChoice: null, capBase: 0, shelterMax: 3, tut: 0,
      stats: { events: 0, built: 0, peakCrew: 1, learned: 0 } };
    var pool = D.scenarios.filter(function (s) { return !s.mode || s.mode === st.mode; });
    var sc = opt.scenId ? D.scenarios.filter(function (s) { return s.id === opt.scenId; })[0] : pick(st, pool);
    if (D.nameSets && D.nameSets.length) st.nameSet = pick(st, D.nameSets).id;
    st.scenId = sc.id; st.locId = sc.loc; st.sev = sc.sev || 1; st.shelterMax = shelterMaxFor(sc);
    var me = mkPerson({ id: 'you', you: true, nameVi: 'Bạn', nameEn: 'You' });
    var s = sc.stats || {}; me.hp = clamp(100 + (s.hp || 0), 20, 100); me.en = clamp(100 + (s.en || 0), 20, 100); me.mo = clamp(70 + (s.mo || 0), 10, 100);
    st.people.push(me);
    /* every run starts with the player alone; survivors arrive through events once the shelter has room */
    st.capBase = st.people.length - 1;
    st.noCap = true;
    var f = sc.items || {}; for (var k in f) addItem(st, k, amt(st, f[k]));
    if (sc.flags) sc.flags.forEach(function (fl) { st.flags[fl] = true; });
    if (sc.chain) sc.chain.forEach(function (c) { schedule(st, c.id, c.days); });
    st.rescueNeed = st.mode === 'classic' ? 210 + ri(st, -20, 20) : 0;
    st.weather = rollWeather(st);
    st.stats.peakCrew = st.people.length;
    /* day one is a guided, quiet day: make sure the tutorial can be finished */
    if (count(st, 'wood') < 3) addItem(st, 'wood', 3 - count(st, 'wood'));
    if (count(st, 'fiber') < 2) addItem(st, 'fiber', 2 - count(st, 'fiber'));
    st.noCap = false;
    settleIdle(st);
    return st;
  }
  function loc(st) { return D.locations[st.locId]; }
  function scen(st) { return D.scenarios.filter(function (s) { return s.id === st.scenId; })[0]; }
  function restore(st) {
    if (st && st.pending) {
      var src = D.events.filter(function (e) { return e.id === st.pending.id; })[0];
      if (!src) st.pending = null; else st.pending.src = src;
    }
    return st;
  }
  function snapshot(st) {
    return JSON.parse(JSON.stringify({
      people: st.people.map(function (p) { return { id: p.id, you: p.you, nameVi: p.nameVi, nameEn: p.nameEn, trait: p.trait, hp: p.hp, en: p.en, mo: p.mo, pos: p.pos, slept: p.slept, plan: [], last: [] }; }),
      items: st.items, camp: st.camp, skills: st.skills, signal: st.signal, fire: st.fire, capBase: st.capBase
    }));
  }
  function log(st, k, text, delta, who, p0) {
    st.logN = (st.logN || 0) + 1;
    st.log.unshift({ snap: snapshot(st), id: st.logN, k: k, d: st.day, p0: p0 === undefined ? null : p0, p: who ? who.pos : 0, who: who ? who.id : null, vi: text.vi, en: text.en, delta: delta || null });
    if (st.log.length > 90) st.log.length = 90;
  }
  function rollWeather(st) {
    var l = D.locations[st.locId] || {}, w = l.weather || {}, ids = Object.keys(D.weather);
    return wpick(st, ids, function (id) { return (w[id] !== undefined ? w[id] : D.weather[id].w); }) || 'clear';
  }
  /* a follow-up that brings a newcomer waits until the camp has room */
  function dueChain(st) {
    return st.chains.filter(function (c) {
      if (c.day > st.day) return false;
      var ev = D.events.filter(function (e) { return e.id === c.id; })[0];
      return !(ev && addsCrew(ev) && !hasRoom(st));
    })[0] || null;
  }
  function schedule(st, id, days) { var d = Array.isArray(days) ? ri(st, days[0], days[1]) : (days || 1); st.chains.push({ id: id, day: st.day + d }); }

  /* ---------- effects ---------- */
  function die(st, cause) { you(st).hp = Math.max(0, you(st).hp); st.over = { win: false, cause: cause, day: st.day }; st.pending = null; }
  function defendVal(st) {
    var v = 0; for (var id in st.items) { var it = D.items[id]; if (it && it.weapon) v = Math.max(v, it.weapon); }
    return v + crewBonus(st, 'defend') + (st.camp.palisade || 0);
  }
  function hurt(st, p, n, cause) {
    p.hp -= n;
    if (p.hp <= 0) {
      if (p.you) { if (!st.over) die(st, cause || { vi: 'Bạn gục ngã vì vết thương.', en: 'You collapsed from your wounds.' }); }
      else p.dead = true;
    }
  }
  function reap(st, texts) {
    var keep = [st.people[0]], died = 0;
    for (var i = 1; i < st.people.length; i++) {
      var m = st.people[i];
      if (m.hp > 0 && !m.dead) keep.push(m);
      else { (texts || []).push({ vi: m.nameVi + ' đã chết.', en: m.nameEn + ' has died.' }); died++; }
    }
    st.people = keep;
    if (died) st.people.forEach(function (p) { p.mo = clamp(p.mo - 8 * died, 0, 100); });
  }
  function applyFx(st, fx, ctx, delta) {
    delta = delta || {}; if (!fx) return delta;
    var who = (ctx && ctx.who) || you(st), texts = [];
    if (fx.items) for (var id in fx.items) { var n = addItem(st, id, amt(st, fx.items[id])); if (n) delta['i:' + id] = (delta['i:' + id] || 0) + n; }
    if (fx.stats) {
      if (fx.stats.hp) {
        var h = amt(st, fx.stats.hp);
        if (h < 0) h = -Math.round(-h * 1.6 * st.sev * (st.mode === 'endless' ? 1 + st.day / 28 : 1));
        if (h < 0 && fx.attack) { var red = Math.min(0.6, defendVal(st) * 0.08 + (st.camp.tower || 0) * 0.05); h = -Math.round(-h * (1 - red)); }
        if (h < 0) hurt(st, who, -h, ctx && ctx.cause); else who.hp = clamp(who.hp + h, 0, 100);
        delta.hp = (delta.hp || 0) + h;
      }
      if (fx.stats.en) { var e = amt(st, fx.stats.en); who.en = clamp(who.en + e, 0, 100); delta.en = (delta.en || 0) + e; }
      if (fx.stats.mo) { var m = amt(st, fx.stats.mo); who.mo = clamp(who.mo + m, 0, 100); delta.mo = (delta.mo || 0) + m; }
    }
    if (fx.crew) {
      var c = fx.crew;
      if (c.add) {
        for (var a = 0; a < c.add; a++) {
          if (!hasRoom(st)) { texts.push({ vi: 'Không còn chỗ trú cho người mới, họ rời đi.', en: 'There is no shelter space left, so the newcomer moves on.' }); break; }
          var nc = (ctx && ctx.newcomer && a === 0) ? ctx.newcomer : genCrew(st);
          nc.pos = limit(st); nc.slept = SLEEP_FULL; st.people.push(nc); delta.crew = (delta.crew || 0) + 1;
          texts.push({ vi: nc.nameVi + ' nhập bọn.', en: nc.nameEn + ' joins you.' });
        }
        st.stats.peakCrew = Math.max(st.stats.peakCrew, st.people.length);
        settleIdle(st);
      }
      if (c.lose) for (var l = 0; l < c.lose && st.people.length > 1; l++) {
        var gi = 1 + Math.floor(rnd(st) * (st.people.length - 1)), gone = st.people.splice(gi, 1)[0]; delta.crew = (delta.crew || 0) - 1;
        texts.push({ vi: gone.nameVi + ' không còn ở bên bạn.', en: gone.nameEn + ' is no longer with you.' });
      }
      var tg = ctx && ctx.crewTarget ? byId(st, ctx.crewTarget.id) : null, targets = tg ? [tg] : crew(st);
      if (c.hurt) { targets.forEach(function (t) { t.hp -= c.hurt; if (t.hp <= 0) t.dead = true; }); reap(st, texts); }
      if (c.heal) targets.forEach(function (t) { t.hp = clamp(t.hp + c.heal, 0, 100); });
    }
    if (fx.camp) for (var s in fx.camp) st.camp[s] = Math.max(0, (st.camp[s] || 0) + fx.camp[s]);
    if (fx.flags) { (fx.flags.set || []).forEach(function (f) { st.flags[f] = true; }); (fx.flags.clear || []).forEach(function (f) { delete st.flags[f]; }); }
    if (fx.chain) fx.chain.forEach(function (c2) { if (!c2.p || rnd(st) < c2.p) schedule(st, c2.id, c2.days); });
    if (fx.signal) { st.signal = Math.max(0, st.signal + fx.signal); st.rescueP += 3 * fx.signal; }
    if (fx.rescue) st.rescueP -= 5 * fx.rescue;
    if (fx.die && !st.over) { if (who.you) die(st, ctx && ctx.vi ? fillObj(fx.die, ctx) : fx.die); else { who.dead = true; reap(st, texts); } }
    if (who.hp <= 0 && !who.you) { who.dead = true; reap(st, texts); }
    texts.forEach(function (t) { log(st, 'sys', t); });
    return delta;
  }

  /* ---------- events ---------- */
  function condOk(st, w, isNight) {
    if (!w) return true;
    if (w.time && isNight !== undefined && (w.time === 'night') !== isNight) return false;
    var L = D.locations[st.locId] || {}, me = you(st);
    if (w.mode && w.mode !== st.mode) return false;
    if (w.loc && w.loc.indexOf(st.locId) < 0) return false;
    if (w.scen && w.scen.indexOf(st.scenId) < 0) return false;
    if (w.tag) { var tags = (L.tags || []).concat((scen(st) || {}).tags || []); if (!w.tag.some(function (t) { return tags.indexOf(t) >= 0; })) return false; }
    if (w.minDay && st.day < w.minDay) return false;
    if (w.maxDay && st.day > w.maxDay) return false;
    if (w.weather && w.weather.indexOf(st.weather) < 0) return false;
    if (w.has && !w.has.every(function (i) { return count(st, i) > 0; })) return false;
    if (w.hasNot && w.hasNot.some(function (i) { return count(st, i) > 0; })) return false;
    var cn = st.people.length - 1;
    if (w.crewMin && cn < w.crewMin) return false;
    if (w.crewMax !== undefined && cn > w.crewMax) return false;
    if (w.trait && !crew(st).some(function (c) { return c.trait === w.trait; })) return false;
    if (w.flag && !w.flag.every(function (f) { return st.flags[f]; })) return false;
    if (w.noFlag && w.noFlag.some(function (f) { return st.flags[f]; })) return false;
    if (w.camp) for (var s in w.camp) if ((st.camp[s] || 0) < w.camp[s]) return false;
    if (w.campMax) for (var s2 in w.campMax) if ((st.camp[s2] || 0) > w.campMax[s2]) return false;
    if (w.lowHp && me.hp > w.lowHp) return false;
    return true;
  }
  function addsCrew(o) { return JSON.stringify(o).indexOf('"add"') >= 0; }
  function usesCrew(e) { return JSON.stringify(e).indexOf('{crew}') >= 0 || !!(e.when && e.when.crewMin); }
  function hostileEv(e) { if (e._host === undefined) e._host = JSON.stringify(e).indexOf('"attack":true') >= 0; return e._host; }
  function pickEvent(st, act, isNight, who) {
    var early = st.day < 4;
    var pool = D.events.filter(function (e) {
      if (e.chainOnly || !condOk(st, e.when, isNight)) return false;
      if (!who.you && usesCrew(e) && !crew(st).some(function (c) { return c.id !== who.id; })) return false;
      if (early && (addsCrew(e) || JSON.stringify(e).indexOf('"die"') >= 0 || (e.when && e.when.crewMin))) return false;
      return true;
    });
    return wpick(st, pool, function (e) {
      var w = e.w === undefined ? 1 : e.w;
      if (e.when && e.when.act && e.when.act.indexOf(act) >= 0) w *= 1.8;
      if (st.seen[e.id] && !e.repeat) w *= 0.04;
      if (st.hist.indexOf(e.id) >= 0) w *= 0.02;
      if (addsCrew(e) && !hasRoom(st)) return 0;
      if (addsCrew(e)) w *= 1 + 0.25 * Math.min(3, st.camp.beacon || 0);                 /* a stone beacon draws lost travellers */
      if (st.camp.tower && hostileEv(e)) w *= Math.max(0.4, 1 - 0.12 * st.camp.tower);   /* a watchtower sees trouble coming */
      return w;
    });
  }
  function needOk(st, need, who) {
    if (!need) return { ok: true };
    who = who || you(st);
    var nm = function (i, k) { return D.items[i] ? D.items[i][k] : i; };
    if (need.items) for (var i in need.items) if (count(st, i) < need.items[i]) return { ok: false, why: { vi: 'Thiếu ' + nm(i, 'vi').toLowerCase(), en: 'Missing ' + nm(i, 'en').toLowerCase() } };
    if (need.anyOf && !need.anyOf.some(function (i) { return count(st, i) > 0; })) return { ok: false, why: { vi: 'Cần ' + need.anyOf.map(function (i) { return nm(i, 'vi').toLowerCase(); }).join(' hoặc '), en: 'Needs ' + need.anyOf.map(function (i) { return nm(i, 'en').toLowerCase(); }).join(' or ') } };
    if (need.weapon && defendVal(st) < need.weapon) return { ok: false, why: { vi: 'Cần vũ khí', en: 'Needs a weapon' } };
    if (need.crewMin && st.people.length - 1 < need.crewMin) return { ok: false, why: { vi: 'Cần thêm người', en: 'Needs more people' } };
    if (need.trait && !crew(st).some(function (c) { return c.trait === need.trait; })) return { ok: false, why: { vi: 'Cần ' + D.traits[need.trait].vi.toLowerCase(), en: 'Needs a ' + D.traits[need.trait].en.toLowerCase() } };
    if (need.en && who.en < need.en) return { ok: false, why: { vi: 'Quá mệt', en: 'Too tired' } };
    if (need.flag && !need.flag.every(function (f) { return st.flags[f]; })) return { ok: false, why: { vi: 'Chưa đủ điều kiện', en: 'Not available yet' } };
    if (need.camp) for (var s in need.camp) if ((st.camp[s] || 0) < need.camp[s]) return { ok: false, why: { vi: 'Cần ' + D.structures[s].vi.toLowerCase(), en: 'Needs a ' + D.structures[s].en.toLowerCase() } };
    return { ok: true };
  }
  function slotCtx(st, ev, who) {
    var ctx = { vi: {}, en: {}, who: who };
    if (ev.slots) for (var k in ev.slots) { var o = pick(st, ev.slots[k]); ctx.vi[k] = o.vi; ctx.en[k] = o.en; }
    /* {who} is the person the event happens to: you, or a name */
    var nmV = who.you ? 'bạn' : who.nameVi, nmE = who.you ? 'you' : who.nameEn;
    ctx.vi.who = nmV; ctx.vi.Who = who.you ? 'Bạn' : who.nameVi; ctx.vi.whose = who.you ? 'của bạn' : 'của ' + who.nameVi;
    ctx.en.who = nmE; ctx.en.Who = who.you ? 'You' : who.nameEn; ctx.en.whose = who.you ? 'your' : who.nameEn + "'s";
    var cr = crew(st).filter(function (c) { return c.id !== who.id; });
    if (cr.length) { var m = pick(st, cr); ctx.vi.crew = m.nameVi; ctx.en.crew = m.nameEn; ctx.crewTarget = { id: m.id }; }
    if (addsCrew(ev)) {
      var nc = genCrew(st, ev.trait); ctx.newcomer = nc;
      ctx.vi.newcomer = nc.nameVi; ctx.en.newcomer = nc.nameEn;
      ctx.vi.trait = D.traits[nc.trait].vi.toLowerCase(); ctx.en.trait = D.traits[nc.trait].en.toLowerCase();
      ctx.vi.story = nc.bs ? nc.bs.vi : ''; ctx.en.story = nc.bs ? nc.bs.en : '';
    }
    var L = D.locations[st.locId]; ctx.vi.place = L ? L.vi : ''; ctx.en.place = L ? L.en : '';
    return ctx;
  }
  function launchEvent(st, ev, who, p0) {
    st.seen[ev.id] = (st.seen[ev.id] || 0) + 1;
    st.hist.push(ev.id); if (st.hist.length > 12) st.hist.shift();
    st.stats.events++;
    var ctx = slotCtx(st, ev, who);
    var inst = { id: ev.id, who: who.id, p0: p0 === undefined ? null : p0, ctx: { vi: ctx.vi, en: ctx.en, newcomer: ctx.newcomer, crewTarget: ctx.crewTarget }, title: ev.title ? fillObj(ev.title, ctx) : null, text: fillObj(ev, ctx), opts: null, src: ev };
    if (ev.opts && ev.opts.length) {
      inst.opts = ev.opts.map(function (o, i) {
        var chk = needOk(st, o.need, who);
        if (chk.ok && addsCrew(o.outs || []) && !hasRoom(st)) chk = { ok: false, why: capacity(st) >= MAX_CREW ? { vi: 'Nhóm đã đủ ' + MAX_CREW + ' người', en: 'The group is already ' + MAX_CREW + ' strong' } : { vi: 'Chưa đủ chỗ trú, hãy nâng cấp chỗ trú', en: 'No room, upgrade the shelter first' } };
        return { i: i, vi: fill(o.vi, ctx.vi), en: fill(o.en, ctx.en), ok: chk.ok, why: chk.why || null, hint: o.hint ? fillObj(o.hint, ctx) : null, risk: !!o.risk, need: o.need || null };
      });
      st.pending = inst;
      return { event: inst, auto: false };
    }
    return { event: inst, auto: true, res: resolveOuts(st, ev.outs || [], ctx, who) };
  }
  function resolveOuts(st, outs, ctx, who) {
    if (!outs.length) return { text: null, delta: {} };
    var o = wpick(st, outs, function (x) { return x.p === undefined ? 1 : x.p; });
    var c2 = { newcomer: ctx.newcomer, vi: ctx.vi, en: ctx.en, who: who, crewTarget: ctx.crewTarget, cause: o.cause ? fillObj(o.cause, ctx) : null };
    var delta = applyFx(st, o.fx, c2, {});
    return { text: o.vi ? fillObj(o, ctx) : null, delta: delta };
  }
  function choose(st, idx) {
    var p = st.pending; if (!p || !p.opts) return null;
    var op = p.opts[idx]; if (!op || !op.ok) return null;
    var who = byId(st, p.who) || you(st), src = p.src.opts[idx];
    var res = resolveOuts(st, src.outs || [], p.ctx, who);
    st.pending = null;
    var t = res.text || { vi: '', en: '' };
    log(st, 'evt', { vi: (op.vi + '. ' + t.vi).trim(), en: (op.en + '. ' + t.en).trim() }, res.delta, who, p.p0);
    st.lastChoice = { vi: op.vi, en: op.en };
    checkAll(st);
    if (st.running && !st.over) advance(st);
    return res;
  }

  /* ---------- actions ---------- */
  function night(who) { return who.pos >= NIGHT; }
  function actionInfo(st, who, a) {
    var info = { id: a, ok: true, why: null, blocks: BLOCKS[a] || 0, en: enCost(st, a), locked: false };
    var left = free(st, who);
    info.free = left;
    if (a === 'signal' && st.mode !== 'classic') { info.hide = true; info.ok = false; return info; }
    if (st.day < UNLOCK_ACT[a]) { info.ok = false; info.locked = true; info.why = { vi: 'Mở khóa ngày ' + UNLOCK_ACT[a], en: 'Unlocks on day ' + UNLOCK_ACT[a] }; return info; }
    if (a === 'sleep') info.blocks = 1;
    if (a === 'build') { info.blocks = 0; return info; }
    if (info.blocks > left) { info.ok = false; info.why = { vi: 'Không đủ giờ trong buổi', en: 'Not enough hours left' }; return info; }
    var gk = a === 'water' || a === 'food' ? 'food' : a === 'mat' ? 'mat' : null;
    if (gk && storeRoom(st, gk) < 1) { info.ok = false; info.why = gk === 'food' ? { vi: 'Kho thực phẩm đầy, hãy nâng cấp chỗ trú', en: 'The food store is full, upgrade the shelter' } : { vi: 'Kho nguyên liệu đầy, hãy nâng cấp chỗ trú', en: 'The materials store is full, upgrade the shelter' }; return info; }
    if (a === 'signal') {
      var rw = withRes(st, { wood: 1 });
      if (count(st, 'wood') < rw.wood && count(st, 'flare') < 1 + (reserved(st).flare || 0)) { info.ok = false; info.why = { vi: 'Cần gỗ hoặc pháo sáng', en: 'Needs wood or a flare' }; }
    }
    if (NEEDS_EN.indexOf(a) >= 0 && !st.running && simEn(st, who) < 8) { info.ok = false; info.why = { vi: 'Sẽ quá mệt, hãy xếp nghỉ ngơi', en: 'Too tired by then, plan some rest' }; }
    if (NEEDS_EN.indexOf(a) >= 0 && st.running && who.en < 8) { info.ok = false; info.why = { vi: 'Quá mệt', en: 'Too tired' }; }
    return info;
  }
  function listActions(st, who) { who = who || you(st); return ACTIONS.map(function (a) { return actionInfo(st, who, a); }).filter(function (i) { return !i.hide; }); }

  function gatherRoll(st, who, kind) {
    var L = loc(st), tbl = (L.gather && L.gather[kind]) || [], tags = L.tags || [];
    var out = {}, tries = rnd(st) < 0.35 ? 2 : 1;
    var bonus = crewBonus(st, kind) + toolBonus(st, kind);
    if (kind === 'food' && skill(st, 'fishing') && (tags.indexOf('coast') >= 0 || tags.indexOf('wet') >= 0 || tags.indexOf('island') >= 0)) bonus += skillLvl(st, 'fishing');
    if (kind === 'food') bonus += skillLvl(st, 'hunting');
    if (who.en < 20) bonus -= 1;
    if (kind === 'food' && count(st, 'fishline') && (tags.indexOf('coast') >= 0 || tags.indexOf('wet') >= 0 || tags.indexOf('island') >= 0)) bonus += 1;   /* a fishing line adds to whatever else you carry */
    if (night(who) && !st.fire && !count(st, 'lantern')) bonus -= 1;   /* a lantern lights the work when there is no fire */
    for (var t = 0; t < tries; t++) {
      var e = wpick(st, tbl, function (x) { return x.w === undefined ? 1 : x.w; });
      if (!e) continue;
      var q = amt(st, e.q || 1);
      if (e.item === 'water' && st.weather === 'rain') q += 1;
      if (e.item === 'food' && st.weather === 'storm') q = Math.max(0, q - 1);
      out[e.item] = (out[e.item] || 0) + q;
    }
    var main = Object.keys(out)[0];
    if (main) out[main] = Math.max(0, out[main] + bonus);
    return out;
  }
  function exploreRoll(st, who) {
    var L = loc(st), tbl = (L.gather && L.gather.explore) || [];
    var out = {}, e = wpick(st, tbl, function (x) { return x.w === undefined ? 1 : x.w; });
    if (e) out[e.item] = amt(st, e.q || 1);
    if (skill(st, 'navigation') || count(st, 'compass') || count(st, 'map') || toolBonus(st, 'explore') > 0 || (st.camp.tower || 0) >= 2) { var e2 = wpick(st, tbl, function (x) { return x.w === undefined ? 1 : x.w; }); if (e2 && rnd(st) < (skillLvl(st, 'navigation') >= 2 ? 0.75 : 0.5)) out[e2.item] = (out[e2.item] || 0) + amt(st, e2.q || 1); }
    if (rnd(st) < 0.45) { var kind = pick(st, ['food', 'water', 'mat']), g = gatherRoll(st, who, kind); for (var k in g) out[k] = (out[k] || 0) + Math.max(1, Math.floor(g[k] / 2)); }
    return out;
  }
  function craftable(st, r) {
    if (st.day < RECIPE_DAY) return { ok: false, why: { vi: 'Mở khóa ngày ' + RECIPE_DAY, en: 'Unlocks on day ' + RECIPE_DAY } };
    if (r.need && r.need.workshop && st.day < WORKSHOP_DAY) return { ok: false, why: { vi: 'Mở khóa ngày ' + WORKSHOP_DAY, en: 'Unlocks on day ' + WORKSHOP_DAY } };
    if (!hasAll(st, withRes(st, r.in))) return { ok: false, why: { vi: 'Thiếu vật liệu', en: 'Missing materials' } };
    if (r.need && r.need.workshop && (st.camp.workshop || 0) < r.need.workshop) return { ok: false, why: { vi: 'Cần xưởng', en: 'Needs a workshop' } };
    return { ok: true };
  }
  function recipes(st, who) {
    who = who || you(st);
    return D.recipes.map(function (r) { var c = craftable(st, r); if (c.ok && free(st, who) < 1) c = { ok: false, why: { vi: 'Không đủ giờ trong buổi', en: 'Not enough hours left' } }; return { r: r, ok: c.ok, why: c.why || null }; });
  }
  function structList(st, who) {
    return D.structOrder.map(function (sid) {
      var lvl = st.camp[sid] || 0, max = structMax(st, sid), cost = structCost(st, sid), blocks = structBlocks(st, sid);
      var needSh = SHELTER_REQ[sid] || 0, shOk = (st.camp.shelter || 0) >= needSh, unlocked = st.day >= UNLOCK_STRUCT[sid] && shOk, queued = queuedAll(st, 'build', sid), full = lvl + queued >= max, time = who ? free(st, who) >= blocks : true, afford = hasAll(st, withRes(st, cost));
      return { id: sid, level: lvl, max: max, cost: cost, blocks: blocks, unlocked: unlocked, unlockDay: UNLOCK_STRUCT[sid], needShelter: needSh, shelterOk: shOk, dayOk: st.day >= UNLOCK_STRUCT[sid], full: full, queued: queued, canAfford: afford, time: time, ok: unlocked && !full && afford && time && !queued };
    });
  }

  function doAction(st, whoId, a, arg) {
    var who = typeof whoId === 'string' ? byId(st, whoId) : whoId;
    if (!who || st.over || st.pending || who.pos >= limit(st)) return null;
    if (!active(st, who)) return null;
    var info = actionInfo(st, who, a); if (!info.ok && a !== 'build') return null;
    var delta = {}, text = null, blocks = BLOCKS[a] || 0, enUse = enCost(st, a);
    var nm = { vi: who.you ? 'Bạn' : who.nameVi, en: who.you ? 'You' : who.nameEn };
    if (a === 'build') {
      var sl = structList(st, who).filter(function (x) { return x.id === arg; })[0];
      if (!sl || !sl.ok) return null;
      for (var c in sl.cost) { addItem(st, c, -sl.cost[c]); delta['i:' + c] = -sl.cost[c]; }
      st.camp[arg] = sl.level + 1; st.stats.built++; if (arg === 'fire') st.fire = true;
      blocks = sl.blocks;
      text = { vi: nm.vi + ' xây ' + D.structures[arg].vi.toLowerCase() + ' (cấp ' + (sl.level + 1) + ').', en: nm.en + (who.you ? ' build a ' : ' builds a ') + D.structures[arg].en.toLowerCase() + ' (level ' + (sl.level + 1) + ').' };
    } else if (a === 'craft') {
      var r = D.recipes.filter(function (x) { return x.id === arg; })[0]; if (!r || !craftable(st, r).ok) return null;
      for (var ci in r.in) { addItem(st, ci, -r.in[ci]); delta['i:' + ci] = -r.in[ci]; }
      for (var co in r.out) { addItem(st, co, r.out[co]); delta['i:' + co] = (delta['i:' + co] || 0) + r.out[co]; }
      text = { vi: nm.vi + ': ' + r.vi + '.', en: nm.en + ': ' + r.en + '.' };
    } else if (a === 'rest') {
      var rc = restCalc(st), healR = rc.hp, enR = rc.en;
      who.en = clamp(who.en + enR, 0, 100); delta.en = enR; who.hp = clamp(who.hp + healR, 0, 100); delta.hp = healR; who.mo = clamp(who.mo + 1, 0, 100); delta.mo = 1;
      text = { vi: nm.vi + ' ' + MSG.rest.vi, en: nm.en + ' ' + MSG.rest.en };
    } else if (a === 'sleep') {
      var nb = Math.max(1, Math.min(typeof arg === 'number' ? arg : 1, limit(st) - who.pos)); blocks = nb;
      var sc2 = sleepCalc(st, who.pos, nb), dEn = sc2.en, dHp = sc2.hp;
      who.en = clamp(who.en + dEn, 0, 100); who.hp = clamp(who.hp + dHp, 0, 100); who.slept += sc2.slept; who.mo = clamp(who.mo + (nb >= 3 ? 3 : 0), 0, 100);
      delta.en = dEn; delta.hp = dHp;
      text = { vi: nm.vi + ' ngủ ' + nb * 2 + ' giờ.', en: nm.en + (who.you ? ' sleep for ' : ' sleeps for ') + nb * 2 + ' hours.' };
    } else if (a === 'signal') {
      var useFlare = count(st, 'flare') > 0 && (count(st, 'wood') < 1 || rnd(st) < 0.5);
      if (useFlare) { addItem(st, 'flare', -1); delta['i:flare'] = -1; st.signal += 3; st.rescueP += 10; text = { vi: nm.vi + ' bắn pháo sáng lên trời.', en: nm.en + (who.you ? ' fire' : ' fires') + ' a flare into the sky.' }; }
      else { addItem(st, 'wood', -1); delta['i:wood'] = -1; var sg = (st.fire ? 1 : 0) + (st.camp.tower || 0); st.signal += 1; st.rescueP += 3 + sg; text = { vi: nm.vi + ' đốt khói báo hiệu.', en: nm.en + (who.you ? ' light' : ' lights') + ' a smoke signal.' }; }
    } else {
      st.lostCap = 0;
      var got = a === 'explore' ? exploreRoll(st, who) : gatherRoll(st, who, a), any = false;
      for (var g in got) { var n = addItem(st, g, got[g]); if (n) { delta['i:' + g] = n; any = true; } }
      if (a === 'explore' && skill(st, 'navigation')) { if (st.mode === 'classic') st.rescueP += 2 * skillLvl(st, 'navigation'); else st.signal += skillLvl(st, 'navigation'); }
      text = any ? { vi: nm.vi + ' ' + MSG[a].vi, en: nm.en + ' ' + MSG[a].en } : { vi: nm.vi + ' ' + MSG.none.vi, en: nm.en + ' ' + MSG.none.en };
      if (st.lostCap > 0) text = { vi: text.vi + ' Kho đầy, phải bỏ lại bớt.', en: text.en + ' The store is full, so some was left behind.' };
    }
    if (enUse > 0) { var e2 = enUse; who.en = clamp(who.en - e2, 0, 100); delta.en = (delta.en || 0) - e2; }
    var pos0 = who.pos;
    who.pos = Math.min(limit(st), who.pos + blocks);
    log(st, 'act', text, delta, who, pos0);

    /* events: none on day one, gentler on days two and three, scaled by how long the job took */
    var launched = null;
    var canEvent = st.day >= EVENT_DAY && (a !== 'sleep' || rnd(st) < 0.15), nightAt = pos0 >= NIGHT;
    if (canEvent) {
      var chance = (BASE_EVT[a] || 0.2) * (0.6 + 0.2 * Math.max(1, blocks)) * (st.mode === 'classic' ? 1.35 : 1) * (0.95 + 0.4 * (st.sev - 0.8)) * (st.mode === 'endless' ? 1 + Math.min(1.1, st.day / 40) : 1);
      if (st.day < 4) chance *= 0.5;
      if (st.weather === 'storm') chance += 0.08;
      if (nightAt && a !== 'sleep' && a !== 'rest') chance += 0.1;
      if (who.mo < 25) chance += 0.05;
      var due = st.day >= 3 ? dueChain(st) : null;
      if (due) { st.chains.splice(st.chains.indexOf(due), 1); var cev = D.events.filter(function (e) { return e.id === due.id; })[0]; if (cev) launched = launchEvent(st, cev, who, pos0); }
      if (!launched && rnd(st) < chance) { var ev = pickEvent(st, a, nightAt, who); if (ev) launched = launchEvent(st, ev, who, pos0); }
      if (launched && launched.auto) {
        var rt = launched.res.text || { vi: '', en: '' };
        log(st, 'evt', { vi: (launched.event.text.vi + ' ' + rt.vi).trim(), en: (launched.event.text.en + ' ' + rt.en).trim() }, launched.res.delta, who, pos0);
      }
    }
    checkAll(st);
    return { event: launched && launched.event, auto: launched && launched.auto };
  }

  /* an item from the bag: stats go to the chosen person, skills and news to the whole group */
  /* can this item be used right now, whoever uses it? (day, camp, cost) */
  function useCheck(st, id) {
    var it = D.items[id], u = it && it.use;
    if (!u || count(st, id) < 1) return { ok: false, why: { vi: 'Không có trong túi', en: 'Not in the bag' } };
    if (st.day < ITEM_DAY) return { ok: false, why: { vi: 'Dùng được từ ngày ' + ITEM_DAY, en: 'Usable from day ' + ITEM_DAY } };
    if (u.when === 'day' && st.sess !== 0) return { ok: false, why: { vi: 'Chỉ dùng được ban ngày', en: 'Only usable by day' } };
    if (u.onlyMode && u.onlyMode !== st.mode) return { ok: false, why: { vi: 'Chỉ dùng được ở chế độ ' + (u.onlyMode === 'classic' ? 'Classic' : 'Endless'), en: 'Only usable in ' + (u.onlyMode === 'classic' ? 'Classic' : 'Endless') + ' mode' } };
    if (u.learn && skillLvl(st, u.learn) >= SKILL_MAX) return { ok: false, why: { vi: 'Đã thành thạo, sách không dạy thêm được', en: 'Already mastered: the book has nothing more to teach' } };
    if (u.lightFire && st.fire) return { ok: false, why: { vi: 'Lửa trại đang cháy', en: 'The campfire is already burning' } };
    if (u.needCamp) for (var c in u.needCamp) if ((st.camp[c] || 0) < u.needCamp[c]) return { ok: false, why: { vi: 'Cần ' + D.structures[c].vi.toLowerCase(), en: 'Needs a ' + D.structures[c].en.toLowerCase() } };
    if (u.cost) for (var k in u.cost) if (count(st, k) < u.cost[k]) return { ok: false, why: { vi: 'Thiếu ' + (D.items[k] ? D.items[k].vi.toLowerCase() : k), en: 'Missing ' + (D.items[k] ? D.items[k].en.toLowerCase() : k) } };
    return { ok: true };
  }
  function useItem(st, whoId, id) {
    var who = typeof whoId === 'string' ? byId(st, whoId) : whoId, it = D.items[id], u = it && it.use;
    if (!who || !u || st.over || st.pending || st.running || !useCheck(st, id).ok) return null;
    if (!active(st, who)) return null;
    var t = u.t || 0; if (free(st, who) < t) return null;
    var pos0 = who.pos, delta = {}, extra = [];
    if (u.cost) for (var ck in u.cost) { addItem(st, ck, -u.cost[ck]); delta['i:' + ck] = (delta['i:' + ck] || 0) - u.cost[ck]; }
    if (!u.keep) { addItem(st, id, -1); delta['i:' + id] = (delta['i:' + id] || 0) - 1; }
    if (u.stats) applyFx(st, { stats: u.stats }, { who: who }, delta);
    if (u.learn) {
      var sk = D.skills && D.skills[u.learn];
      var had = skillLvl(st, u.learn); st.skills[u.learn] = had + 1; st.stats.learned++;
      extra.push(had ? { vi: 'Cả nhóm nâng ' + (sk ? sk.vi : u.learn) + ' lên cấp ' + (had + 1) + ' (tối đa).', en: 'The group raises ' + (sk ? sk.en : u.learn) + ' to level ' + (had + 1) + ' (the top).' } : { vi: 'Cả nhóm học được: ' + (sk ? sk.vi : u.learn) + '.', en: 'The group learns: ' + (sk ? sk.en : u.learn) + '.' });
    }
    if (u.info) {
      if (st.mode === 'classic') st.rescueP += u.info;
      else { who.mo = clamp(who.mo + 6, 0, 100); delta.mo = (delta.mo || 0) + 6; st.signal += Math.max(1, Math.floor(u.info / 6)); extra.push({ vi: 'Tin tức làm cả nhóm vững lòng hơn, và biết thêm nơi có thể gọi người qua.', en: 'The news steadies the whole group and shows where passers-by might be called.' }); }
    }
    if (u.fx) applyFx(st, u.fx, { who: who }, delta);
    if (u.signal) { st.signal += u.signal; if (st.mode === 'classic') st.rescueP += 5 * u.signal; else extra.push({ vi: 'Tín hiệu của trại mạnh lên.', en: 'The camp signal grows stronger.' }); }
    if (u.lightFire) { st.fire = true; if (!st.camp.fire) st.camp.fire = 1; extra.push({ vi: 'Lửa trại cháy trở lại.', en: 'The campfire burns again.' }); }
    if (u.loot) {
      var drop = wpick(st, u.loot, function (x) { return x.w === undefined ? 1 : x.w; });
      if (drop) { var q = amt(st, drop.q || 1); var got = addItem(st, drop.item, q); if (got) { delta['i:' + drop.item] = (delta['i:' + drop.item] || 0) + got; extra.push({ vi: 'Bên trong có ' + D.items[drop.item].vi.toLowerCase() + '.', en: 'Inside: ' + D.items[drop.item].en.toLowerCase() + '.' }); } }
    }
    if (u.cap) { st.capBase += u.cap; extra.push({ vi: 'Bạn biết thêm một nơi trú ẩn: nhóm có thêm chỗ cho ' + u.cap + ' người.', en: 'You learn of another refuge: room for ' + u.cap + ' more.' }); }
    who.pos = Math.min(limit(st), who.pos + t);
    var nm = who.you ? { vi: 'Bạn', en: 'You' } : { vi: who.nameVi, en: who.nameEn };
    var line = { vi: nm.vi + ' dùng ' + it.vi.toLowerCase() + '.', en: nm.en + (who.you ? ' use ' : ' uses ') + it.en.toLowerCase() + '.' };
    if (u.text) { line.vi += ' ' + u.text.vi; line.en += ' ' + u.text.en; }
    extra.forEach(function (x) { line.vi += ' ' + x.vi; line.en += ' ' + x.en; });
    log(st, 'sys', line, delta, who, pos0);
    checkAll(st);
    return { delta: delta };
  }

  /* ---------- the clock, days, rescue ---------- */
  function checkAll(st) {
    if (!st.over && you(st).hp <= 0) die(st, { vi: 'Bạn gục ngã vì kiệt sức và thương tích.', en: 'You collapsed from exhaustion and injury.' });
    if (st.over) return;
    var tx = []; reap(st, tx); tx.forEach(function (x) { log(st, 'sys', x); });
  }
  /* people who cannot take part yet (before day 4) simply sleep the day through */
  function settleIdle(st) {
    st.people.forEach(function (p) {
      if (active(st, p)) return;
      if (p.pos < limit(st)) { p.pos = limit(st); p.slept = Math.max(p.slept, SLEEP_FULL); p.en = clamp(p.en + 8, 0, 100); }
    });
  }

  /* ---------- planning a session ---------- */
  function itemBlocks(st, a, arg) {
    if (a === 'sleep') return arg;
    if (a === 'build') return structBlocks(st, arg);
    return BLOCKS[a] || 0;
  }
  /* put an action on a person's list for this session; the plan is checked against hours, energy and the bag */
  function queue(st, whoId, a, arg) {
    var who = typeof whoId === 'string' ? byId(st, whoId) : whoId;
    if (!who || st.over || st.pending || st.running || !active(st, who)) return null;
    if (a === 'sleep') arg = Math.max(1, Math.floor(arg || 1));
    var info = actionInfo(st, who, a); if (!info.ok && a !== 'build') return null;
    var b = itemBlocks(st, a, arg), room = free(st, who);
    if (b > room || b < 1) return null;
    if (a === 'build') { var sl = structList(st, who).filter(function (x) { return x.id === arg; })[0]; if (!sl || !sl.ok) return null; }
    if (a === 'craft') { var r = D.recipes.filter(function (x) { return x.id === arg; })[0]; if (!r || !craftable(st, r).ok) return null; }
    who.plan.push({ a: a, arg: arg === undefined ? null : arg, b: b });
    return true;
  }
  function unqueue(st, whoId, idx) {
    var who = typeof whoId === 'string' ? byId(st, whoId) : whoId;
    if (!who || st.running || st.pending || !who.plan[idx]) return null;
    who.plan.splice(idx, 1);
    revalidate(st);
    return true;
  }
  /* after something leaves a plan, drop what no longer fits: a job that now starts too tired */
  function revalidate(st) {
    st.people.forEach(function (p) {
      var old = p.plan; p.plan = [];
      old.forEach(function (x) {
        if (NEEDS_EN.indexOf(x.a) >= 0 && simEn(st, p) < 8) return;
        p.plan.push(x);
      });
    });
  }
  function clearPlan(st, whoId) { var who = byId(st, whoId); if (who && !st.running) who.plan = []; }
  function fillRest(st, whoId) { var who = byId(st, whoId), n = 0; if (!who) return 0; while (free(st, who) >= 1 && queue(st, who, 'rest')) n++; return n; }
  /* repeat what this person did in the previous session */
  function repeatLast(st, whoId) {
    var who = byId(st, whoId); if (!who || !who.last) return 0; var n = 0;
    who.last.forEach(function (x) { if (queue(st, who, x.a, x.arg)) n++; });
    return n;
  }
  function planned(st, p) { return p.pos + planBlocks(p) >= limit(st); }
  function everyoneReady(st) { return st.people.every(function (p) { return !active(st, p) || planned(st, p); }); }
  function waiting(st) { return st.people.filter(function (p) { return active(st, p) && !planned(st, p); }); }
  function confirm(st) {
    if (st.over || st.pending || st.running || !everyoneReady(st)) return null;
    st.running = true;
    st.people.forEach(function (p) { p.last = p.plan.map(function (x) { return { a: x.a, arg: x.arg }; }); });
    log(st, 'sys', st.sess === 0 ? { vi: 'Buổi ngày bắt đầu.', en: 'The day session begins.' } : { vi: 'Buổi đêm bắt đầu.', en: 'The night session begins.' });
    advance(st);
    return true;
  }
  /* play the plans in time order: the person whose clock is furthest behind goes next. An event stops the run until it is answered. */
  function advance(st) {
    var guard = 0;
    while (st.running && !st.over && !st.pending && guard++ < 400) {
      var next = null;
      st.people.forEach(function (p) { if (p.plan.length && (!next || p.pos < next.pos)) next = p; });
      if (!next) { finishSession(st); return; }
      var x = next.plan.shift(), ok = doAction(st, next, x.a, x.arg);
      if (ok === null) {
        /* the plan no longer works (too tired, the bag changed): the time is spent resting instead */
        var nm = next.you ? { vi: 'Bạn', en: 'You' } : { vi: next.nameVi, en: next.nameEn };
        var gain = restCalc(st).en * x.b, q0 = next.pos;
        next.en = clamp(next.en + gain, 0, 100); next.pos = Math.min(limit(st), next.pos + x.b);
        log(st, 'act', { vi: nm.vi + ' không làm được việc đã định và nghỉ thay.', en: nm.en + (next.you ? ' cannot do the planned job and rest instead.' : ' cannot do the planned job and rests instead.') }, { en: gain }, next, q0);
      }
    }
  }
  function finishSession(st) {
    st.running = false;
    st.people.forEach(function (p) { p.plan = []; if (p.pos < limit(st)) p.pos = limit(st); });
    if (st.sess === 0) {
      st.sess = 1; settleIdle(st);
      log(st, 'sys', { vi: 'Trời tối. Buổi đêm bắt đầu, 17:00.', en: 'Night falls. The night session begins, 17:00.' });
    } else endDay(st);
  }
  function endDay(st) {
    var n = st.people.length, hot = st.weather === 'heat';
    var needW = hot ? Math.ceil(n * 1.25) : n, needF = n;
    var gotW = spendStock(st, 'drink', needW), gotF = spendStock(st, 'eat', needF);
    var lackW = Math.max(0, needW - gotW), lackF = Math.max(0, needF - gotF);
    log(st, 'sys', { vi: 'Hết ngày. Cả nhóm dùng ' + gotW + ' nước và ' + gotF + ' thức ăn.', en: 'Day ends. The group uses ' + gotW + ' water and ' + gotF + ' food.' }, { 'i:water': -gotW, 'i:food': -gotF });
    var dmg = Math.round(22 * (lackW / needW) + 12 * (lackF / needF));
    var cause = lackW ? { vi: 'Bạn gục xuống vì khát.', en: 'You collapsed from thirst.' } : { vi: 'Bạn gục xuống vì đói.', en: 'You collapsed from hunger.' };
    if (dmg > 0) {
      st.people.forEach(function (p) { hurt(st, p, dmg, cause); p.mo = clamp(p.mo - 6, 0, 100); });
      log(st, 'sys', { vi: 'Thiếu ' + (lackW ? 'nước' : '') + (lackW && lackF ? ' và ' : '') + (lackF ? 'thức ăn' : '') + '. Mọi người suy yếu.', en: 'Short on ' + (lackW ? 'water' : '') + (lackW && lackF ? ' and ' : '') + (lackF ? 'food' : '') + '. Everyone weakens.' }, { hp: -dmg });
    }
    /* sleep debt: a full night is three blocks of sleep */
    st.people.forEach(function (p) {
      if (p.slept < SLEEP_FULL) { var d = Math.round((SLEEP_FULL - p.slept) * 5); if (d > 0) { hurt(st, p, d, { vi: 'Bạn gục ngã vì thiếu ngủ và kiệt sức.', en: 'You collapsed from lack of sleep and exhaustion.' }); p.mo = clamp(p.mo - Math.round((SLEEP_FULL - p.slept) * 3), 0, 100); } }
    });
    if (you(st).slept < SLEEP_FULL) log(st, 'sys', { vi: 'Thiếu ngủ làm sức khỏe giảm.', en: 'Too little sleep wears your health down.' }, { hp: -Math.round((SLEEP_FULL - you(st).slept) * 5) });
    var shel = st.camp.shelter || 0, wd = 0;
    if (!shel) wd += 5;
    if (st.weather === 'cold' && !st.fire) wd += 5;
    if (st.weather === 'storm') wd += 7;
    wd = Math.max(0, wd - shel * 2);
    if (wd) { st.people.forEach(function (p) { hurt(st, p, wd, { vi: 'Bạn không chịu nổi thời tiết khắc nghiệt ngoài trời.', en: 'You could not survive the weather out in the open.' }); }); log(st, 'sys', { vi: shel ? 'Thời tiết khắc nghiệt làm mọi người mất sức.' : 'Đêm ngoài trời không chỗ trú làm mọi người mất sức.', en: shel ? 'The weather wears everyone down.' : 'A night in the open wears everyone down.' }, { hp: -wd }); }
    if (st.over) return;
    var cat = st.camp.catcher || 0, gar = st.camp.garden || 0, trp = st.camp.trap || 0;
    var pw = cat * (st.weather === 'rain' ? 3 : 1), pf = gar;
    if (gar && count(st, 'shovel')) pf += 1;                 /* a shovel turns the garden's soil: 1 more food a night */
    pw += (st.camp.well || 0) * 2;                       /* a well gives 2 water a night per level, rain or not */
    if (st.fire) pf += (st.camp.smoker || 0);            /* a smokehouse needs the fire: 1 food a night per level */
    for (var t = 0; t < trp; t++) if (rnd(st) < (skillLvl(st, 'trapping') >= 2 ? 0.92 : skillLvl(st, 'trapping') ? 0.8 : 0.5)) pf += 1;
    if (st.fire) { if (count(st, 'wood') > 0) addItem(st, 'wood', -1); else { st.fire = false; log(st, 'sys', { vi: 'Lửa trại tắt vì hết gỗ.', en: 'The fire goes out, no wood left.' }); } }
    if (pw) addItem(st, 'water', pw);
    if (pf) addItem(st, 'food', pf);
    if (pw || pf) log(st, 'sys', { vi: 'Doanh trại thu thêm được chút ít.', en: 'The camp brings in a little more.' }, { 'i:water': pw, 'i:food': pf });
    var fed = !lackW && !lackF;
    st.people.forEach(function (p) {
      if (fed && p.slept >= SLEEP_FULL) p.hp = clamp(p.hp + Math.max(1, Math.round((3 + shel * 2) * RECOVER)), 0, 100);
      p.en = clamp(p.en + 6, 0, 100);
      p.mo = clamp(p.mo + (st.fire ? 1 : -1) + Math.min(3, st.camp.beacon || 0), 0, 100);
    });
    /* supper by the fire: it takes food (1 for every two people) and gives each person a little health, energy and morale, more with every fire level (a cooking pot counts as one more) */
    if (st.fire && st.camp.fire) {
      var meal = Math.ceil(st.people.length / 2);
      if (stock(st, 'eat') >= meal) {
        spendStock(st, 'eat', meal);
        var fl = Math.min(5, st.camp.fire + (count(st, 'cookpot') ? 1 : 0)), dh = 2 * fl, de = 3 * fl, dm = 2 * fl;
        st.people.forEach(function (p) { p.hp = clamp(p.hp + dh, 0, 100); p.en = clamp(p.en + de, 0, 100); p.mo = clamp(p.mo + dm, 0, 100); });
        log(st, 'sys', { vi: 'Bữa tối bên bếp lửa: tốn ' + meal + ' thức ăn, mỗi người hồi ' + dh + ' máu, ' + de + ' thể lực, ' + dm + ' tinh thần.', en: 'Supper by the fire: ' + meal + ' food, and everyone regains ' + dh + ' health, ' + de + ' energy and ' + dm + ' morale.' }, { 'i:food': -meal });
      } else log(st, 'sys', { vi: 'Không đủ thức ăn để nấu bữa tối bên bếp lửa.', en: 'Not enough food for a supper by the fire.' });
    }
    var tx = []; reap(st, tx); tx.forEach(function (x) { log(st, 'sys', x); });
    if (you(st).hp <= 0) { die(st, lackW ? cause : { vi: 'Bạn gục ngã vì kiệt sức và thiếu thốn.', en: 'You collapsed from exhaustion and want.' }); return; }
    for (var i = st.people.length - 1; i >= 1; i--) {
      var c = st.people[i];
      if (c.mo < 18 && rnd(st) < 0.35 * (1 - 0.25 * Math.min(3, st.camp.beacon || 0))) { st.people.splice(i, 1); log(st, 'sys', { vi: c.nameVi + ' bỏ đi vì mất hy vọng.', en: c.nameEn + ' leaves, hope lost.' }); }
    }
    if (st.mode === 'classic') st.rescueP += 6 + (st.fire ? 1 : 0) + (st.camp.tower || 0) * 2 + (st.camp.beacon || 0) + (count(st, 'binoculars') ? 1 : 0);
    if (st.mode !== 'classic') signalNight(st);
    st.people.forEach(function (p) { p.pos = 0; p.slept = 0; p.plan = []; });
    st.sess = 0; st.running = false;
    st.day++; st.weather = rollWeather(st);
    log(st, 'sys', { vi: 'Ngày ' + st.day + ', 5 giờ sáng.', en: 'Day ' + st.day + ', 5 a.m.' });
    if (st.mode === 'classic' && st.day >= 5 && st.rescueP >= st.rescueNeed) { win(st); return; }
    settleIdle(st);
    var due = dueChain(st);
    if (due && !st.pending && st.day >= 3) {
      st.chains.splice(st.chains.indexOf(due), 1);
      var ev = D.events.filter(function (e) { return e.id === due.id; })[0];
      if (ev) { var l = launchEvent(st, ev, you(st)); if (l.auto) { var rt = l.res.text || { vi: '', en: '' }; log(st, 'evt', { vi: (l.event.text.vi + ' ' + rt.vi).trim(), en: (l.event.text.en + ' ' + rt.en).trim() }, l.res.delta, you(st)); } }
    }
  }
  /* Endless has no rescue to win. The signal (smoke, flares, towers, beacons, news) instead draws passing boats and travellers:
     every night it may bring a small parcel of supplies, then it fades by half. */
  var DROP = [{ item: 'water', w: 3, q: [2, 3] }, { item: 'food', w: 3, q: [2, 3] }, { item: 'bandage', w: 1.5, q: [1, 2] }, { item: 'medicine', w: 0.6, q: 1 }, { item: 'rope', w: 1.5, q: [1, 2] }, { item: 'cloth', w: 1, q: [1, 2] }, { item: 'seeds', w: 0.5, q: 1 }];
  function signalNight(st) {
    st.signal = (st.signal || 0) + (st.camp.tower || 0) + (st.camp.beacon || 0) + (count(st, 'binoculars') ? 1 : 0) + (st.fire ? 1 : 0);
    var ready = st.day - (st.lastDrop || 0) >= 3;
    if (st.signal > 0 && ready && rnd(st) < Math.min(0.45, st.signal * 0.06)) {
      var got = {}, delta = {}, names = [];
      for (var k = 0; k < 2; k++) { var d = wpick(st, DROP, function (x) { return x.w; }); if (d && D.items[d.item]) { var n = addItem(st, d.item, amt(st, d.q)); if (n) { delta['i:' + d.item] = (delta['i:' + d.item] || 0) + n; got[d.item] = 1; } } }
      st.lastDrop = st.day;
      var ids = Object.keys(got);
      if (ids.length) log(st, 'sys', { vi: 'Đêm qua có người thấy tín hiệu của trại và để lại một kiện hàng trên bờ: ' + ids.map(function (i) { return D.items[i].vi.toLowerCase(); }).join(', ') + '.', en: 'Last night someone saw the camp signal and left a parcel on the shore: ' + ids.map(function (i) { return D.items[i].en.toLowerCase(); }).join(', ') + '.' }, delta);
    }
    st.signal = Math.floor(st.signal / 2);
  }
  function win(st) {
    var cands = D.rescues.filter(function (r) { return condOkRescue(st, r); });
    var r = wpick(st, cands.length ? cands : D.rescues, function (x) { return x.w === undefined ? 1 : x.w; });
    var ctx = { vi: { day: st.day }, en: { day: st.day } };
    st.over = { win: true, day: st.day, cause: null, rescue: r ? fillObj(r, ctx) : { vi: 'Ngày ' + st.day + ': đội cứu hộ tìm thấy bạn.', en: 'Day ' + st.day + ': a rescue team finds you.' } };
    st.pending = null;
  }
  function condOkRescue(st, r) {
    var w = r.when || {}, L = D.locations[st.locId] || {};
    if (w.loc && w.loc.indexOf(st.locId) < 0) return false;
    if (w.tag) { var tags = L.tags || []; if (!w.tag.some(function (t) { return tags.indexOf(t) >= 0; })) return false; }
    if (w.signal && st.signal < w.signal) return false;
    if (w.maxSignal !== undefined && st.signal > w.maxSignal) return false;
    if (w.crewMin && st.people.length - 1 < w.crewMin) return false;
    if (w.camp) for (var s in w.camp) if ((st.camp[s] || 0) < w.camp[s]) return false;
    return true;
  }
  function summary(st) { return { day: st.over ? st.over.day : st.day, crew: st.people.length - 1, peak: st.stats.peakCrew, built: st.stats.built, events: st.stats.events, learned: st.stats.learned }; }

  root.EmbyssEngine = {
    DAY: DAY, NIGHT: NIGHT, SESS: SESS, SLEEP_FULL: SLEEP_FULL, ACTIONS: ACTIONS, UNLOCK_ACT: UNLOCK_ACT, CREW_DAY: CREW_DAY, ITEM_DAY: ITEM_DAY,
    newRun: newRun, restore: restore, useCheck: useCheck, doAction: doAction, queue: queue, unqueue: unqueue, clearPlan: clearPlan, fillRest: fillRest, repeatLast: repeatLast, confirm: confirm, waiting: waiting, everyoneReady: everyoneReady, advance: advance, simEn: simEn, free: free, limit: limit, planBlocks: planBlocks, restCalc: restCalc, sleepCalc: sleepCalc, enCost: enCost, active: active, choose: choose, useItem: useItem,
    listActions: listActions, recipes: recipes, structList: structList, count: count, stock: stock, needOk: needOk, hasAll: hasAll,
    summary: summary, loc: loc, scen: scen, you: you, crew: crew, byId: byId, capacity: capacity, hasRoom: hasRoom, crewActive: crewActive,
    hourOf: function (pos) { return (5 + pos * 2) % 24; }, night: night, skill: skill, skillLevel: skillLvl, storeCap: storeCap, storeUsed: storeUsed, storeRoom: storeRoom, MAX_CREW: MAX_CREW, SHELTER_REQ: SHELTER_REQ, STORE_BASE: STORE_BASE, STORE_STEP: STORE_STEP
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.EmbyssEngine;
})(typeof window !== 'undefined' ? window : globalThis);
