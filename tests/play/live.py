# テスト用の設定なし(音・紙ふぶき・本来の速さ)で数週すすめる。使い方: python3 live.py [撮影先]
import sys
from base import *
out=sys.argv[1] if len(sys.argv)>1 else None
with sync_playwright() as p:
    b,c=page(p,1280,800,test=False);c.click('#new');c.wait_for_timeout(80);c.click('#r0');c.wait_for_timeout(400);c.click('#eX');c.wait_for_timeout(300);c.screenshot(path=out+'/type_1280.png') if out else 0;talk(c,c.click);c.wait_for_timeout(400);c.click('[data-a=take]');c.click('#aut')
    for i in range(5):
        c.click('#run');c.wait_for_timeout(1500)
        if out and i==0:c.screenshot(path=out+'/run_1280.png')
        c.wait_for_function("()=>!RUN&&($('dg').open||$('ep').open||!$('run').disabled)");c.wait_for_timeout(300)
        while c.evaluate("()=>$('dg').open||$('ep').open"):
            if c.evaluate("()=>$('ep').open"):talk(c,c.click)
            else:c.click('#r0')
            c.wait_for_timeout(250)
    c.evaluate("()=>{bigNews({t:'job',u:S.users[0]})}");c.wait_for_timeout(900)
    if out:c.screenshot(path=out+'/fes_1280.png')
    print('進んだ',c.evaluate("()=>[S.mi,S.w]"),'音',c.evaluate("()=>AC&&AC.state"),'1秒の描画',c.evaluate("()=>new Promise(r=>{let n=0,o=draw;const t=performance.now();const f=()=>{n++;performance.now()-t<1000?requestAnimationFrame(f):r(n)};f()})"),'ERR',ERR);b.close()
