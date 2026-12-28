# 本物のクリックで通しで遊ぶ。使い方: python3 play.py [週の数] [幅] [高さ]
import sys
from base import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 52;w=int(sys.argv[2]) if len(sys.argv)>2 else 1280;h=int(sys.argv[3]) if len(sys.argv)>3 else 800
seen={};ok=[]
def chk(n,v):ok.append(v);print('ok' if v else 'NG',n)
with sync_playwright() as p:
    b,c=page(p,w,h,touch=w<600);hit=(lambda s:c.locator(s).first.tap(timeout=4000)) if w<600 else (lambda s:c.locator(s).first.click(timeout=4000))
    def dialogs():
        for _ in range(40):
            talk(c,hit,None,seen.get('話',0)%2);seen['話']=seen.get('話',0)+1
            if not c.evaluate("()=>document.getElementById('dg').open"):
                c.wait_for_timeout(60)
                if not c.evaluate("()=>$('dg').open||$('ep').open"):return
                continue
            t=c.locator('#dg h2').first.inner_text().split('\n')[-1][-12:];seen[t]=seen.get(t,0)+1;hit('#r0');c.wait_for_timeout(40)
    hit('#new');c.wait_for_timeout(80);hit('#r0');c.wait_for_timeout(200);chk('物語からはじまる',c.evaluate("()=>$('ep').open"));talk(c,hit);chk('はじめるで始まる',c.evaluate("()=>S.users.length===5&&!document.body.classList.contains('ti')"))
    hit('#mnu');hit('#r1');c.wait_for_timeout(150);chk('案内を消すと、全部の機能が開いて光らない',c.evaluate("()=>co.hidden&&!$('t-fu').disabled&&!$('t-sc').disabled"))
    hit('[data-a=take]');chk('仕事を受けられる',c.evaluate("()=>S.jobs.length===1"))
    hit('#tb [data-a=j]');hit('#sh [data-a=cr]');chk('仕事に人を入れられる',c.evaluate("()=>crew(S.jobs[0]).length===1"));hit('#cl')
    c.evaluate("()=>{S.wait.push(mkCast('n'));render()}");hit('#t-na');hit('[data-a=join]');chk('入所を迎えられる',c.evaluate("()=>S.users.length===6"));c.evaluate("()=>{S.q.f.n0=1}")
    hit('#gl');chk('めあてを押すと、審査の条件が見える','3月の審査' in c.locator('#dg').inner_text());hit('#r1')
    hit('#tb [data-a=u]');hit('#mt');hit('#a-sk1');hit('#hp');chk('面談・研修・時間の変更',c.evaluate("()=>{const u=U();return u.mt===1&&u.act.t==='ken'&&u.h===5}"));hit('#nx');c.keyboard.press('Escape');chk('Escでシートがとじる',not c.evaluate("()=>$('sh').open"))
    hit('#t-fu');m=c.evaluate("()=>S.money");hit('#tb [data-a=buy]:not([disabled])');chk('設備を買えて、お金がへる',c.evaluate("m=>S.money<m&&cnt(S.eq)===1",m));dialogs()
    if w>=600:
        c.wait_for_timeout(2500);q=c.evaluate("()=>{const k=Object.values(PPL).find(p=>p.u),q=P(k.x,k.y),r=cv.getBoundingClientRect();return[r.left+VX+q[0]*VS,r.top+VY+(q[1]-26)*VS]}");c.mouse.click(*q);chk('部屋の人を押すとシートが開く',c.evaluate("()=>$('sh').open"));c.keyboard.press('Escape')
    for i in range(N):
        c.evaluate("()=>{while(S.wait.length&&room()>0)A.join(S.wait[0].id);let need=S.jobs.reduce((a,j)=>a+(j.need-j.done)/left(j),0);const pw=here().length*18;for(const o of[...S.offers])if(S.jobs.length<jobMax()&&need+o.need/o.wk<pw){need+=o.need/o.wk;A.take(o.id)}if(S.plan===1&&S.act)A.do('plan')}");dialogs()
        hit('#aut');hit('#run');c.wait_for_function("()=>!RUN&&($('dg').open||$('ep').open||!$('run').disabled)",timeout=8000);c.wait_for_timeout(30);dialogs()
        if i%13==5:
            for t in('na','jo','sc','fu'):hit('#t-'+t)
            for t in('st','sy','tk','eq'):hit('#s-'+t)
    st=c.evaluate("()=>[S.mi,S.w,Math.round(S.money),S.users.length,S.tot.job,S.best]");print('物語',c.evaluate("()=>[S.q.end,Object.keys(S.q.f).join(' '),S.q.log.map(l=>l[1]).join(' / ')]"));print('進んだ月,週,資金,人数,就職,最高点',st,seen)
    c.reload();c.wait_for_timeout(900);hit('#con');c.wait_for_timeout(200);dialogs();chk('つづきから再開できる',c.evaluate("()=>[S.mi,S.w,Math.round(S.money),S.users.length,S.tot.job,S.best]")==st)
    chk('エラーなし',not ERR);print('NG',ok.count(False),'ERR',ERR[:5]);b.close()
