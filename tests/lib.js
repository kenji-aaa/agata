// index.html の <script id="logic"> を、そのまま Node で動かすための土台
const fs = require('fs'), vm = require('vm'), path = require('path');
const NAMES = 'HP BAND PROD AVGW SK K PRICE NAI KS PL ND GO EQ ST SY TK DO CAST CREW NPC CH FREE EP EV RV AID tn mon yr nk has met cnt cap sup room here jobOf left meetMax jobMax mkUser mkStaff mkJob needs skillOk ready newGame take eff missP expP crew fore fit trainMul trainTo dCond runWeek yen foreMonth score unit rent closeMonth mkEvent meet join buy hire act auto cu gone goalOf goalCheck goalText isOpen ending again cl'.split(' ');
function load(file = path.join(__dirname, '..', 'agata.html')) {
  const html = fs.readFileSync(file, 'utf8'), src = html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
  const opt = src.includes('function release(') ? ['release'] : [];
  const more = ['release', 'startMonth', 'extend', 'fixSave', 'BL', 'naiPay', 'POL', 'newGame2', 'go', 'each', 'sv', 'manage', 'openAt', 'openCost', 'bossList', 'isIn', 'build', 'twOk', 'lackN', 'moveU', 'moveS', 'roomAt', 'allU', 'allS', 'allA', 'foreAll', 'nets', 'foreNet', 'openSite', 'runSite', 'hq', 'suitW', 'LOC', 'OPEN', 'HQ', 'BT', 'TWN', 'BUD', 'CH2', 'CAST', 'cost', 'FK', 'rent', 'ch2Next', 'ch2Done', 'ch2Open', 'sideCheck', 'sideOf', 'foreBooks', 'medals', 'MEDAL', 'yearEnd', 'yearAsk', 'setYear', 'YP', 'YPAY', 'YNAME', 'yb0', 'yearData', 'ypGoal', 'spendOpts', 'spend', 'TIE', 'epNext', 'epDone', 'tie', 'tieN', 'tieCost', 'tieOk', 'tieP', 'tieEnd', 'foreNet', 'noEv', 'JQ', 'MQ', 'NM', 'stay', 'BOSS', 'nets', 'score', 'closeSite', 'FIN', 'finNext', 'finDone', 'finOk', 'finS', 'townS', 'KIND', 'KB', 'endKind', 'epilog', 'EPI', 'noStf', 'wish', 'longU', 'aimStaff', 'toStaff', 'mbN', 'SHO', 'yesS', 'noS', 'LONG', 'stfMax', 'payBonus', 'bonusOf', 'near', 'proS', 'hope', 'newG', 'goalNm', 'nextG'].filter(n => new RegExp(`(function ${n}\\(|[ ,;\\n]${n}=)`).test(src));
  const ctx = { console, Math, Date, JSON }; vm.createContext(ctx);
  vm.runInContext(src + `\n;globalThis.G={${[...new Set([...NAMES, ...opt, ...more])].join(',')},get S(){return S},set S(v){S=v}}`, ctx, { filename: 'logic.js' });
  ctx.G.html = html; return ctx.G;
}
// 物語の会話を、選択肢 pick 番で最後まで進める(効果だけ反映)
function talk(G, lines, pick = 0) { const L = [...lines]; for (let i = 0; i < L.length; i++) { const l = L[i]; if (l.c) { const c = l.c[Math.min(pick, l.c.length - 1)]; c[1](); L.splice(i + 1, 0, ...c[2]); } else if (typeof l[1] !== 'string') throw new Error('台詞が文字列でない: ' + JSON.stringify(l)); } }
function chapter(G, pick) { const S = G.S, q = S.q; if (!q) return; if (S.mi < 12 && !q.f['c' + S.mi]) { talk(G, G.CH[S.mi].s(), pick); q.f['c' + S.mi] = 1; S.ev = null; } G.goalCheck(); }
function episode(G, pick) { const q = G.S.q, e = q && G.EP.find(e => !q.f[e.id] && e.if()); if (!e) return false; talk(G, e.s(), pick); q.f[e.id] = 1; G.S.ev = null; return true; }
// 状態の不変条件。破れたら理由を返す
function check(G) {
  const S = G.S, bad = [], num = (v, n) => { if (!Number.isFinite(v)) bad.push(`${n}=${v}`); };
  num(S.money, 'money'); num(S.trust, 'trust'); if (S.trust < 0 || S.trust > 100) bad.push('trust範囲外 ' + S.trust);
  if (S.w < 1 || S.w > 4) bad.push('週 ' + S.w); if (S.users.length > G.cap()) bad.push(`定員超過 ${S.users.length}/${G.cap()}`);
  if (S.act < 0) bad.push('予定が負'); if (S.meet < 0) bad.push('面談が負');
  const ids = [...S.users, ...S.wait, ...S.staff].map(o => o.id); if (new Set(ids).size !== ids.length) bad.push('id重複');
  for (const u of S.users) { for (const f of ['cond', 'calm', 'h', 'sk']) num(u[f], u.nm + f); u.s.forEach((v, i) => { num(v, u.nm + i); if (v < 0 || v > 100) bad.push('力の範囲外'); }); if (u.cond < 0 || u.cond > 100 || u.calm < 0 || u.calm > 100) bad.push('調子/安心の範囲外'); if (u.h < 3 || u.h > 8) bad.push('時間 ' + u.h); if (u.act.t === 'job' && !G.jobOf(u)) bad.push(u.nm + 'が存在しない仕事に'); }
  for (const j of S.jobs) { num(j.done, 'done'); num(j.pay, 'pay'); if (j.due < G.tn()) bad.push('期限切れの仕事が残留'); if (G.crew(j).length > j.max) bad.push(`人数超過 ${G.crew(j).length}/${j.max}`); }
  return bad;
}
function checkAll(G) {
  const S = G.S, bad = []; if (S.sites[S.si] !== null) bad.push('いまの事業所が二重'); if (S.sites.some((v, i) => i !== S.si && !v)) bad.push('事業所が消えた');
  G.each(i => check(G).forEach(b => bad.push(`${S.loc}: ${b}`))); const id = G.allU().concat(G.allS(), G.allA().filter(a => a.st < 2).map(a => a.u)).map(o => o.id); if (new Set(id).size !== id.length) bad.push('事業所をまたいだid重複');
  const lo = S.sites.map((_, i) => G.sv(i).loc); if (new Set(lo).size !== lo.length) bad.push('同じ場所が2つ'); const c = G.allU().map(u => u.c).filter(Boolean); if (new Set(c).size !== c.length) bad.push('同じ登場人物が2人'); return bad;
}
module.exports = { load, talk, chapter, episode, check, checkAll };
