# 2年目から、第2部の終わりまで本物のクリックで通す。使い方: python3 part2.py [幅] [高さ] [最大の週]
import sys
from base import *
w=int(sys.argv[1]);h=int(sys.argv[2]);N=int(sys.argv[3]) if len(sys.argv)>3 else 110;ok=[];seen={};said=[]
def chk(n,v):ok.append(bool(v));print('ok' if v else 'NG',n)
with sync_playwright() as p:
    b,c=page(p,w,h,touch=w<600);hit=(lambda s:c.locator(s).first.tap(timeout=4000)) if w<600 else (lambda s:c.locator(s).first.click(timeout=4000))
    J=c.evaluate
    def dialogs():
        for _ in range(60):
            if J("()=>$('ep').open"):L=[];talk(c,hit,L,len(said)%2);said.append(L);continue
            if not J("()=>$('dg').open"):
                c.wait_for_timeout(50)
                if not J("()=>$('dg').open||$('ep').open"):return
                continue
            t=c.locator('#dg h2').first.inner_text().split('\n')[-1][-14:];seen[t]=seen.get(t,0)+1
            if J("()=>$('dg').scrollWidth>$('dg').clientWidth+1||[...document.querySelectorAll('#dg .bd,#dg .ft')].some(e=>e.scrollWidth>e.clientWidth+1)"):print('横にはみ出し',t);ok.append(False)
            hit('#r0');c.wait_for_timeout(25)
    hit('#new2');c.wait_for_timeout(80);hit('#r0');c.wait_for_timeout(200);chk('2年目4月、審査に合格した状態',J("()=>S.mi===12&&S.q.end===3&&S.users.length>=9&&S.money>=320"));dialogs();chk('第13話のあと、めあてが出る',J("()=>S.q.c2===1&&goalOf().n.includes('2つ目')"))
    hit('#mnu');hit('#r1');c.wait_for_timeout(100)
    hit('#t-ma');c.wait_for_timeout(200);chk('案内を消しても、まちが開く',J("()=>isMap()"))
    if w>=600:
        q=J("()=>{const q=P(LOC.koj.at[0]+1,LOC.koj.at[1]+1,.7),r=cv.getBoundingClientRect();return[r.left+VX+q[0]*VS,r.top+VY+q[1]*VS]}");c.mouse.click(*q);c.wait_for_timeout(100);chk('地図の空き地を押すと、開所の窓が出る','工場通り' in c.locator('#dg').inner_text());hit('#r3')
    m=J("()=>S.money");hit('#nkoj');hit('#r1');c.wait_for_timeout(100);chk('開所費が引かれ、梶さんが施設長に',J("m=>S.op.k==='koj'&&S.op.boss.nm==='梶'&&Math.abs(S.money-(m-260+10))<.01",m));dialogs()
    done=0;mvd=0
    for i in range(N):
        J("""()=>{const me=S.si;while(S.wait.length&&room()>0)A.join(S.wait[0].id);let need=S.jobs.reduce((a,j)=>a+(j.need-j.done)/left(j),0);const pw=here().length*18;for(const o of[...S.offers])if(S.jobs.length<jobMax()&&need+o.need/o.wk<pw){need+=o.need/o.wk;A.take(o.id)}if(S.plan===1&&S.act)A.do('plan');
          each(()=>{for(const u of S.users)if(!met(u)){const k=ND[u.n][2];if(EQ[k]&&S.money>EQ[k][1]+130)buy('eq',k);else if(SY[k]&&S.money>130)buy('sy',k);else if(ST[k]&&S.money>500&&foreAll()>-20)hire(k)}if(S.w===1&&S.wait.length&&room()<1){if(S.users.length>=cap()&&S.money>420)buy('eq',S.eq.room1?'room2':'room1');else if(S.money>250&&sup()*10<=S.users.length)hire('shien')}});for(const u of S.users)if(ready(u)&&!u.done)u.act={t:'shu'}}""");dialogs()
        if i%4==0 and J("()=>S.sites.length>1"):
            j=J("()=>(S.si+1)%S.sites.length");hit(f'#g{j}');assert J("()=>S.si")==j
        if J("()=>S.q.m2===4&&!S.q.gd&&S.sites.length>1&&S.users.some(u=>!u.off)&&roomAt((S.si+1)%S.sites.length)>0") and not mvd:
            u,j,n=J("()=>[S.users.find(u=>!u.off).id,(S.si+1)%S.sites.length,allU().length]");hit('#t-na');hit(f'#u{u}');hit(f'#a-mvu{j}');c.wait_for_timeout(80);hit('#r1');c.wait_for_timeout(120);mvd=1;chk('シートから別の事業所へ移れる(人数は同じ)',J("([u,j,n])=>S.q.mv===1&&sv(j).users.some(x=>x.id===u)&&allU().length===n",[u,j,n]));dialogs()
        hit('#aut');hit('#run');c.wait_for_function("()=>!RUN&&($('dg').open||$('ep').open||!$('run').disabled)",timeout=8000);c.wait_for_timeout(25);dialogs()
        if i%11==3:
            for t in('na','jo','sc','fu','ma'):hit('#t-'+t);assert not J("()=>document.documentElement.scrollWidth>innerWidth+1||$('tb').scrollWidth>$('tb').clientWidth+1"),'横はみ出し '+t
            hit('#t-na')
        if J("()=>S.q.k2>=8"):done=i+1;break
    print('話:',[l[0].split('\n')[2] for l in said if l and l[0].startswith('■')]);print('週',done,J("()=>[S.mi,Math.round(S.money),S.sites.length,allU().length,S.tot.job,S.q.c2,S.q.k2,S.q.mv]"));chk('第2部の終わりまで進む',done)
    q=J("()=>JSON.stringify([S.mi,S.w,S.si,S.sites.map((_,i)=>[sv(i).loc,sv(i).users.map(u=>u.nm)])])");c.reload();c.wait_for_timeout(700);hit('#con');c.wait_for_timeout(200);dialogs();chk('保存から同じ状態で再開',J("()=>JSON.stringify([S.mi,S.w,S.si,S.sites.map((_,i)=>[sv(i).loc,sv(i).users.map(u=>u.nm)])])")==q)
    print(seen);chk('エラーなし',not ERR);print('NG',ok.count(False),'ERR',ERR[:4]);b.close()
