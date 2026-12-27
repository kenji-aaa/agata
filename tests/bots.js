// プレイスタイル別の自動プレイ。UIのボタンと同じ関数だけを呼ぶ
const { load, chapter, episode, check } = require('./lib');
const B = {};
const best = (G, reserve = 0) => { // 割のいい仕事を受ける
  const S = G.S, U = G.here(); let guard = 9;
  while (S.jobs.length < G.jobMax() && S.offers.length && guard--) {
    const busy = S.jobs.reduce((a, j) => a + Math.max(0, j.need - j.done) / G.left(j), 0), all = o => U.map(u => G.expP(u, o.k)).sort((a, b) => b - a), tot = U.reduce((a, u) => a + G.expP(u, 'nai'), 0) * (1 - reserve);
    const c = S.offers.map(o => { const p = all(o).slice(0, o.max).reduce((a, b) => a + b, 0) * o.wk; return { o, ok: p > o.need * 1.05 && busy + o.need / o.wk < tot * 1.1, v: o.pay / o.need }; }).filter(x => x.ok).sort((a, b) => b.v - a.v)[0];
    if (!c || !G.take(c.o.id)) break;
  }
};
const tryBuy = (G, kind, id, keep) => { const T = { eq: G.EQ, sy: G.SY, tk: G.TK }[kind]; return !G.S[kind][id] && G.S.money - T[id][1] >= keep && G.buy(kind, id); };
const fixNeeds = (G, keep) => { for (const u of G.S.users) { if (G.met(u)) continue; const i = G.ND[u.n][2]; if (G.EQ[i]) tryBuy(G, 'eq', i, keep); else if (G.SY[i]) tryBuy(G, 'sy', i, keep); } };
const joinAll = G => { for (const u of [...G.S.wait]) if (G.room() > 0) G.join(u.id); };
const hireFor = (G, keep) => { if (G.S.wait.length && G.cap() > G.S.users.length && G.room() < 1 && G.S.money > keep) G.hire(G.nk('shido') <= G.nk('shien') ? 'shido' : 'shien'); };
const sys = (G, keep) => { for (const k of Object.keys(G.SY).sort((a, b) => G.SY[a][1] - G.SY[b][1])) if (G.cnt(G.S.sy) < 5) tryBuy(G, 'sy', k, keep); for (const k of Object.keys(G.TK).sort((a, b) => G.TK[a][1] - G.TK[b][1])) if (G.cnt(G.S.tk) < 5) tryBuy(G, 'tk', k, keep); };
const doAct = (G, id, keep) => G.S.money - G.DO[id][1] >= keep && G.act(id);
const plan = G => { if (G.S.plan === 1 || G.S.plan === 2) G.act('plan'); };
const jobHunt = (G, max = 9) => { let n = G.here().filter(u => u.act.t === 'shu').length; for (const u of G.here()) if (n < max && u.act.t !== 'shu' && G.ready(u)) { u.act = { t: 'shu' }; n++; } };
const sales = (G, keep) => { const S = G.S; if (S.offers.length < 1 && S.jobs.length < G.jobMax() && S.w < 4) doAct(G, 'ei', keep); if (S.users.length > 11 && !G.nk('eigyo') && S.money > keep + 60) G.hire('eigyo'); };
const pol = (G, k) => { if ('po' in G.S) G.S.po = k; }; // おまかせの方針(前の版にはない)
const openFu = G => G.isOpen('fu'), openSc = G => G.isOpen('sc');
// おまかせだけ: 仕事を上から受けて、おまかせ→開始。買い物なし
B['おまかせだけ'] = G => { while (G.S.jobs.length < G.jobMax() && G.S.offers.length) G.take(G.S.offers[0].id); joinAll(G); G.auto(); };
// なにもしない
B['放置'] = () => {};
// 初心者: 光っている案内と、めあてにだいたい従う。1週に1つだけ考える
B['初心者'] = (G, R) => { const S = G.S; if (!S.jobs.length || S.jobs.length < 2 && R() < .8 || R() < .3) { const o = S.offers[Math.floor(R() * S.offers.length)]; if (o) G.take(o.id); } if (R() < .8) joinAll(G); if (openFu(G) && R() < .5) fixNeeds(G, 40); if (openSc(G)) { plan(G); if (S.mi === 4) doAct(G, 'chi', 20); if (R() < .3) sys(G, 50); } G.auto(); if (R() < .5) jobHunt(G, 1); };
// 利益重視: 仕事最優先、研修は最小限、8→7時間へ
B['利益重視'] = G => { const S = G.S; plan(G); joinAll(G); best(G); if (openFu(G)) { fixNeeds(G, 60); hireFor(G, 120); if (S.money > 250) for (const k of ['mach', 'pc', 'oven', 'room1', 'brand', 'room2', 'solar']) tryBuy(G, 'eq', k, 100); sales(G, 60); } pol(G, 0); G.auto(); for (const u of G.here()) if (u.act.t === 'ken' && u.cond > 50) u.act = { t: 'nai' }; for (const u of G.here()) if (u.cond > 72 && u.h < 6) u.h++; else if (u.cond < 45 && u.h > 4) u.h--; };
// 支援重視: 困りごとと面談、研修、就職を最優先
B['支援重視'] = G => { const S = G.S; plan(G); joinAll(G); if (openFu(G)) { fixNeeds(G, 50); if (S.money > 160 && !G.nk('jc')) G.hire('jc'); sys(G, 60); if (S.money > 200) for (const k of ['rest', 'plant', 'room1', 'gym', 'van']) tryBuy(G, 'eq', k, 100); hireFor(G, 150); } if (openSc(G)) { doAct(G, 'chi', 40); doAct(G, 'kou', 60); } best(G, .3); pol(G, S.money < 40 ? 1 : 2); G.auto(); jobHunt(G); for (const u of G.here()) if (u.cond < 50 && u.h > 4) u.h--; else if (u.cond > 80 && u.calm > 60 && u.h < 5) u.h++; };
// 急拡大: 増築と採用を最優先
B['急拡大'] = G => { const S = G.S; plan(G); if (openFu(G)) { tryBuy(G, 'eq', 'room1', 10); tryBuy(G, 'eq', 'room2', 10); hireFor(G, 15); fixNeeds(G, 60); } joinAll(G); best(G); if (openFu(G)) sales(G, 60); if (openFu(G) && S.money > 100) sys(G, 60); G.auto(); jobHunt(G, 2); };
// 安定: 資金150を割らない。まんべんなく
B['安定経営'] = G => { const S = G.S; plan(G); joinAll(G); best(G); if (openFu(G)) { fixNeeds(G, 110); sys(G, 130); if (openSc(G)) { doAct(G, 'chi', 120); doAct(G, 'kou', 130); } hireFor(G, 200); if (S.money > 260) for (const k of ['plant', 'mach', 'room1', 'rest', 'pc', 'van', 'oven', 'brand', 'room2', 'solar', 'gym']) tryBuy(G, 'eq', k, 150); sales(G, 100); if (S.money > 900 && G.DO.up && S.up < 300 && S.w === 1) G.act('up'); } G.auto(); jobHunt(G, 2); if (G.foreMonth().inc < G.foreMonth().wg * 1.02) for (const u of G.here().filter(u => u.act.t === 'ken').sort((a, b) => G.expP(b, 'nai') - G.expP(a, 'nai')).slice(0, 4)) u.act = { t: 'nai' }; for (const u of G.here()) if (u.cond > 78 && u.h < 6) u.h++; else if (u.cond < 48 && u.h > 4) u.h--; };
// 時間最大: 全員7時間に固定(スコアだけを狙う偏った遊び方)
B['時間最大'] = G => { B['安定経営'](G); for (const u of G.here()) u.h = 7; };
// 人員不足: 採用しない(初期の2人だけ)。増築だけする
B['人員不足'] = G => { const h = G.hire; plan(G); joinAll(G); best(G); if (openFu(G)) { fixNeeds(G, 60); sys(G, 80); for (const k of ['room1', 'mach', 'pc', 'room2']) tryBuy(G, 'eq', k, 100); } G.auto(); jobHunt(G, 2); };
// 経営危機: 5か月目に資金を -30 にしてから安定経営で立て直す
B['危機から再建'] = (G, R, st) => { if (!st.hit && G.S.mi === 5) { st.hit = 1; G.S.money = -30; } (st.hit ? rebuild : B['安定経営'])(G, R, st); };
const rebuild = G => { plan(G); joinAll(G); best(G); G.auto(); if (G.release && G.S.money < 0) { const x = G.S.staff.filter(s => !['shido', 'shien'].includes(s.k))[0]; if (x) G.release(x.id); } jobHunt(G, 1); for (const u of G.here()) if (u.act.t === 'ken' && u.cond > 50) u.act = { t: 'nai' }; if (G.S.money > 60) { fixNeeds(G, 40); sys(G, 60); if (openSc(G)) { doAct(G, 'chi', 50); doAct(G, 'kou', 60); } } };
// ランダム: 押せるものを何でも押す
B['ランダム'] = (G, R) => { const S = G.S, r = a => a[Math.floor(R() * a.length)]; for (let i = 0; i < 12; i++) { const k = Math.floor(R() * 11), u = r(S.users), j = r(S.jobs);
  if (k === 0 && S.offers.length) G.take(r(S.offers).id); if (k === 1 && S.wait.length) G.join(r(S.wait).id); if (k === 2) G.buy('eq', r(Object.keys(G.EQ))); if (k === 3) G.buy('sy', r(Object.keys(G.SY))); if (k === 4) G.buy('tk', r(Object.keys(G.TK))); if (k === 5 && R() < .3) G.hire(r(Object.keys(G.ST))); if (k === 6) G.act(r(Object.keys(G.DO))); if (k === 7) G.auto(); if (k === 8 && u) G.meet(u);
  if (k === 9 && u && !u.off) { const c = [{ t: 'nai' }, { t: 'rest' }, { t: 'ken', s: Math.floor(R() * 4) }]; if (j && G.crew(j).length < j.max) c.push({ t: 'job', j: j.id }, { t: 'job', j: j.id }); if (G.ready(u)) c.push({ t: 'shu' }); u.act = r(c); } if (k === 10 && u) u.h = Math.max(S.sy.short ? 3 : 4, Math.min(7, u.h + (R() < .5 ? -1 : 1))); } };

function play(G, name, { seed = 1, months = 12, onMonth, reload } = {}) {
  let q = seed * 7919 + 13; const R = () => (q = (q * 1103515245 + 12345) % 2147483648) / 2147483648, st = {};
  G.newGame(seed * 104729); chapter(G, 0); const out = { name, seed, over: 0, off: 0, move: 0, job: 0, back: 0, months: [], bad: [], ev: {}, g: 0, aid: 0, ask: 0 };
  for (let w = 0; w < months * 4; w++) {
    B[name](G, R, st); if (reload) G.S = JSON.parse(JSON.stringify(G.S));
    const b0 = check(G); if (b0.length) out.bad.push([w, 'before', ...b0]);
    const jobs = G.S.jobs.map(j => ({ g: j.g })), acts = {}; G.here().forEach(u => acts[u.act.t] = (acts[u.act.t] || 0) + 1); for (const k in acts) out[('t_' + k)] = (out['t_' + k] || 0) + acts[k];
    const r = G.runWeek(); for (const b of r.big) out[b.t] = (out[b.t] || 0) + 1; const b1 = check(G); if (b1.length) out.bad.push([w, 'after', ...b1]);
    if (r.rep) { const e = r.rep; if (e.goal || e.ok) out.g++; if (e.aid) out.aid++; if (e.ask) out.ask++; const S = G.S; out.months.push({ mi: e.mi, money: S.money, net: e.net, inc: e.inc, wage: e.wage, ben: e.ben, add: e.add, bonus: e.bonus, pay: e.pay, sc: e.sc.sum, it: e.sc.it, n: S.users.length, staff: S.staff.length, cond: S.users.reduce((a, u) => a + u.cond, 0) / Math.max(1, S.users.length), calm: S.users.reduce((a, u) => a + u.calm, 0) / Math.max(1, S.users.length), trust: S.trust, h: e.sc.ah, job: S.tot.job });
      if (S.mi === 12 && S.q) { const v = [e.sc.sum >= 120, S.tot.job >= 2, S.money >= 0]; out.exam = v.filter(Boolean).length; out.v = v; G.ending(e); }
      if (onMonth) onMonth(G, e); if (e.over) { out.over = S.mi; break; } chapter(G, 0); }
    else if (!episode(G, seed % 2)) { const e = G.S.ev; if (e) { out.ev[e.k] = (out.ev[e.k] || 0) + 1; const v = G.EV[e.k].v(e); G.S.ev = null; if (v) { const c = v.c[Math.floor(R() * v.c.length)]; const m = c[2](); if (typeof m !== 'string') out.bad.push([w, 'イベント結果が文字列でない', e.k]); } } }
    if (r.rep && G.S.ev) { const e = G.S.ev, v = G.EV[e.k].v(e); G.S.ev = null; if (v) v.c[0][2](); } G.goalCheck();
    const b2 = check(G); if (b2.length) out.bad.push([w, 'event', ...b2]);
  }
  out.S = G.S; return out;
}
module.exports = { B, play };
if (require.main === module) {
  const file = process.argv[2], N = +(process.argv[3] || 60), months = +(process.argv[4] || 12), G = load(file), av = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length), f = (v, d = 0) => (v ?? 0).toFixed(d);
  console.log(`# ${file} N=${N} ${months}か月\n方針|破綻%|合格3/2/≤1|資金(中央)|資金p10|スコア|就職|休職|退所|人数|めあて|支援金|異常`);
  for (const name of Object.keys(B)) { const rs = []; for (let s = 1; s <= N; s++) rs.push(play(G, name, { seed: s, months })); const L = rs.map(r => r.months.at(-1)), m = L.map(x => x.money).sort((a, b) => a - b);
    console.log([name, f(av(rs.map(r => r.over ? 100 : 0))), [3, 2, 1].map(k => rs.filter(r => k === 1 ? (r.exam ?? 0) <= 1 : r.exam === k).length).join('/'), f(m[N >> 1]), f(m[N / 10 | 0]), f(av(L.map(x => x.sc))), f(av(rs.map(r => r.S.tot.job)), 1), f(av(rs.map(r => r.off)), 1), f(av(rs.map(r => r.move)), 1), f(av(L.map(x => x.n)), 1), f(av(rs.map(r => r.g)), 1), f(av(rs.map(r => r.aid)), 2), rs.reduce((a, r) => a + r.bad.length, 0)].join('|')); const b = rs.find(r => r.bad.length); if (b) console.log('   例:', JSON.stringify(b.bad.slice(0, 3))); }
}
