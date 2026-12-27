// 主要画面をまとめて撮影: node tests/gallery.js <html> <出力先> [pc|sp]
const { open, settle } = require('./browser'); const [, , F, OUT, ONLY] = process.argv;
(async () => { for (const [n, o] of [['pc', {}], ['sp', { vp: { width: 390, height: 844 }, sp: true }]].filter(x => !ONLY || x[0] === ONLY)) {
  const { b, p, er } = await open(F, o), shot = k => p.screenshot({ path: `${OUT}/${n}-${k}.png` }); await p.waitForTimeout(600);
  await p.evaluate(() => { let q = 4242; Date.now = () => 4242; }); await p.click('#new'); await p.waitForTimeout(200); await settle(p);
  const T = async (t, k) => { await p.evaluate(t => tab(t), t); await p.waitForTimeout(150); await shot(k); };
  await p.evaluate(() => { S.q.f.skip = 1; take(S.offers[0].id); auto(); place(); render(); }); await T('na', '10-member'); await T('jo', '11-jobs');
  await p.evaluate(() => openU(S.users[0].id)); await p.waitForTimeout(150); await shot('12-person'); await p.click('#cl'); await p.evaluate(() => openJ(S.jobs[0].id)); await p.waitForTimeout(150); await shot('13-job'); await p.click('#cl');
  let rep = 0; const seen = {}; const onDg = async (p, st) => { const k = /のまとめ/.test(st.h) ? 'report' : /審査|年目がおわり/.test(st.h) ? 'year' : /就職おめでとう/.test(st.h) ? 'hired' : /お休みに入り/.test(st.h) ? 'off' : 'event'; if (!seen[k]) { seen[k] = 1; await p.waitForTimeout(200); await shot('20-' + k); } };
  for (let w = 0; w < 48; w++) { await p.evaluate(() => { while (S.jobs.length < jobMax() && S.offers.length) take(S.offers[0].id); for (const u of [...S.wait]) join(u.id); auto(); const c = S.users.filter(u => !met(u)).map(u => ND[u.n][2]); for (const k of c) if (S.money > 90) { SY[k] ? buy('sy', k) : EQ[k] && buy('eq', k); } place(); render(); }); await p.click('#run'); if (!await settle(p, { onDg })) { console.log(n, '止まった週', w); break; } if (w === 9) { await T('sc', '30-score'); await T('fu', '31-grow'); await T('na', '32-member2'); } }
  await T('na', '40-late-member'); await T('jo', '41-late-jobs'); await T('sc', '42-late-score'); await p.evaluate(() => { goalD(); }); await p.waitForTimeout(150); await shot('43-goal'); await p.click('#dg .ft button:last-child'); await p.click('#mnu'); await p.waitForTimeout(150); await shot('44-menu');
  console.log(n, 'errors', er, await p.evaluate(() => ({ mi: S.mi, money: S.money | 0 }))); await b.close(); } })();
