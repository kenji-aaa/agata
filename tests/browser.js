// 実ブラウザで遊ぶための道具
const { chromium } = require('playwright'), path = require('path');
async function open(file, { vp = { width: 1280, height: 800 }, sp = false, test = true, init, scale = 1, y1 = true } = {}) {
  const b = await chromium.launch(), c = await b.newContext({ viewport: vp, hasTouch: sp, isMobile: sp, deviceScaleFactor: scale }), p = await c.newPage(), er = [];
  p.on('pageerror', e => er.push('pageerror: ' + e.message)); p.on('console', m => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && er.push('console: ' + m.text()));
  if (test) await p.addInitScript(() => { window.TEST = 1; }); if (init) await p.addInitScript(init);
  if (y1) await p.addInitScript(() => { try { localStorage.setItem('agata-y1', '1'); } catch (e) {} }); // 「2年目から」を出しておく(1年目に合格した人の状態)。y1:false で、はじめて遊ぶ人
  await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(500); return { b, c, p, er };
}
const vis = (p, s) => p.locator(s).first().isVisible().catch(() => false);
// 開いている会話・お知らせを、操作できる状態になるまで進める。onDg で撮影や記録
async function settle(p, { onDg, onEp, pick = 0, max = 400 } = {}) {
  let idle = 0, last = '';
  for (let i = 0; i < max; i++) {
    const st = await p.evaluate(() => ({ dg: document.getElementById('dg').open, ep: document.getElementById('ep').open, run: !!RUN, n: document.querySelectorAll('#dg [data-a=res]').length, h: document.getElementById('dg').innerText, c: document.querySelectorAll('#eC button').length }));
    if (!st.dg && !st.ep && !st.run) { if (++idle > 3) return true; await p.waitForTimeout(15); continue; } idle = 0;
    if (st.ep) { if (onEp) await onEp(p, st); if (st.c) await p.locator('#eC button').nth(Math.min(pick, st.c - 1)).click(); else if (await vis(p, '#eX')) await p.click('#eX').catch(() => {}); }
    else if (st.dg) { if (st.h !== last && onDg) await onDg(p, st); last = st.h; const on = p.locator('#dg [data-a=res]:not([disabled])'), n = await on.count(); if (n) await on.nth(Math.min(pick, n - 1)).click({ timeout: 3000 }).catch(() => {}); else await p.waitForTimeout(20); }
    else await p.waitForTimeout(10);
  } return false;
}
module.exports = { open, settle, vis };
