# 光った場所だけを押して遊ぶ(案内のテスト)。使い方: python3 guide.py [幅] [高さ] [撮影先か-] [終わり: 月*10+週]
import sys
from base import *
w=int(sys.argv[1]) if len(sys.argv)>1 else 1280;h=int(sys.argv[2]) if len(sys.argv)>2 else 800;out=sys.argv[3] if len(sys.argv)>3 and sys.argv[3]!='-' else None;END=int(sys.argv[4]) if len(sys.argv)>4 else 33 # 月*10+週
with sync_playwright() as p:
    b,c=page(p,w,h,touch=w<600);hit=(lambda s:c.locator(s).first.tap(timeout=4000)) if w<600 else (lambda s:c.locator(s).first.click(timeout=4000))
    snap=lambda n:out and c.screenshot(path=f'{out}/g_{n}_{w}.png');hit('#new');c.wait_for_timeout(80);hit('#r0');c.wait_for_timeout(200);snap('cap');hit('#eX');c.wait_for_timeout(300);snap('t1')
    L=[];talk(c,hit,L);n=0;last=None;same=0
    for i in range(END*9):
        c.wait_for_function("()=>!RUN",timeout=8000);c.wait_for_timeout(110)
        if c.evaluate("()=>$('ep').open"):L=[];talk(c,hit,L,i%2);print('   会話',len(L),'行',L[0][:40].replace('\n',' '));continue
        if c.evaluate("()=>$('dg').open"):print('   窓  ',c.locator('#dg h2').first.inner_text().replace('\n',''));hit('#r0');continue
        m=c.evaluate("()=>S.mi*10+S.w")
        if m>=END:break
        s=c.evaluate("()=>{const s=step();if(!s||co.hidden)return null;const r=co.lastElementChild.getBoundingClientRect(),e=document.querySelector(s[0]).getBoundingClientRect(),o=!(r.right<=e.left||r.left>=e.right||r.bottom<=e.top||r.top>=e.bottom);return[s[0],s[1],s[2]||'',r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight?'はみ出し':'',o?'重なり':'']}")
        if s:
            print(m,s);n+=1;same=same+1 if s==last else 0;last=s;assert same<4,'同じ案内がくり返されている'
            if n in(1,3,5,7,9,12,15,17,19):snap(f'c{n}')
            hit('[data-a=cox]' if s[2] else s[0])
        else:
            if c.evaluate("()=>$('sh').open"):hit('#cl');continue
            print(m,'(案内なし)',c.evaluate("()=>$('say').innerText").replace('\n',' '));hit('#aut');hit('#run')
    print('案内',n,'回 / めあて',c.evaluate("()=>S.q.log.map(l=>l[1])"),'ERR',ERR);b.close()
