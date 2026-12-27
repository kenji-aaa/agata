import json,sys
from base import *
D=json.load(open(''+__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/old.json'));O='/tmp/'
with sync_playwright() as p:
    for k,s in D.items():
        n=len(ERR);b,c=page(p,844,390,touch=True);hit=lambda x:c.locator(x).first.tap(timeout=4000)
        c.evaluate("s=>localStorage.setItem('agata-sim-1',JSON.stringify({S:s,SNAP:[]}))",s);c.reload();c.wait_for_timeout(700);vis=c.evaluate("()=>!$('con').hidden")
        if not vis:print(k,'つづきは出ない',ERR[n:]);b.close();continue
        hit('#con');c.wait_for_timeout(200);L=[]
        def dlg():
            for _ in range(30):
                if c.evaluate("()=>$('ep').open"):talk(c,hit,L);continue
                if not c.evaluate("()=>$('dg').open"):
                    c.wait_for_timeout(50)
                    if not c.evaluate("()=>$('dg').open||$('ep').open"):return
                    continue
                hit('#r0');c.wait_for_timeout(25)
        dlg();same=c.evaluate("s=>[S.mi===s.mi,S.users.length===s.users.length,Math.abs(S.money-s.money)<.01]",s)
        for i in range(5):hit('#aut');hit('#run');c.wait_for_function("()=>!RUN&&($('dg').open||$('ep').open||!$('run').disabled)",timeout=8000);c.wait_for_timeout(30);dlg()
        print(k,'同じ状態',same,'まち',c.evaluate("()=>isOpen('ma')"),'話',[l.split('\n')[2] for l in L if l.startswith('■') and '\n' in l],'ERR',ERR[n:]);
        if k=='2年目のはじめ':c.evaluate("()=>{S.money=900;A.tab('ma')}");c.wait_for_timeout(300);c.screenshot(path=O+'land.png')
        b.close()
