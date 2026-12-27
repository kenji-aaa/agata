# 使い方: python3 shot.py 幅 高さ 場面,場面   例: 1280 800 title,start,users
import sys
from base import *
w,h=int(sys.argv[1]),int(sys.argv[2]);out=os.environ.get('OUT','.')
RICH="""()=>{newGame(11,1);const w=n=>{for(let i=0;i<n;i++){S.offers.slice().sort((a,b)=>b.pay-a.pay).forEach(o=>S.jobs.length<jobMax()&&take(o.id));while(S.wait.length&&room()>0)join(S.wait[0].id);auto();runWeek();S.ev=null}};w(8);S.money=900;hire('shien');hire('jc');hire('cook');['board','rest','booth','pc','plant','jig','slope','room1','cafe','farm','mach'].forEach(k=>{S.eq[k]=1});['flex','home','lic'].forEach(k=>S.sy[k]=1);w(9);S.money=212;S.offers.slice(0,3).forEach(o=>take(o.id));auto();document.body.classList.remove('ti');PPL={};LOG=[];place();for(const k in PPL){PPL[k].x=PPL[k].tx;PPL[k].y=PPL[k].ty}render()}"""
SC={'title':None,'start':"()=>{newGame(5,1);start_()}",'rich':RICH,'users':"()=>tab('na')",'jobs':"()=>tab('jo')",'score':"()=>tab('sc')",'add':"()=>tab('fu')",'staff':"()=>{SUB='st';tab('fu')}",
 'person':"()=>openU(S.users[2].id)",'job':"()=>{$('sh').close();S.jobs[0]&&openJ(S.jobs[0].id)}",'hired':"()=>{$('sh').close();bigNews({t:'job',u:S.users[1]})}",'report':"()=>{$('dg').close();const b=[],r=closeMonth(b);r.sc=score();report(r)}",'event':"()=>{$('dg').close();S.ev={k:'motto',u:S.users[3].id};event()}",'year':"()=>{$('dg').close();year({y:1,m:3,sc:score()})}",'rain':"()=>{$('dg').close();S.wx='rain';S.mi=2;render()}",'snow':"()=>{S.wx='snow';S.mi=9;render()}"}
with sync_playwright() as p:
    b,c=page(p,w,h);c.evaluate("()=>{window.start_=()=>{document.body.classList.remove('ti');PPL={};TAB='jo';place();for(const k in PPL){PPL[k].x=PPL[k].tx;PPL[k].y=PPL[k].ty}LOG=[[0,'ようこそ、所長。5人のメンバーと2人の職員が待っています']];render()}}")
    for s in sys.argv[3].split(','):
        if SC[s]:c.evaluate(SC[s])
        c.wait_for_timeout(700);c.screenshot(path=f'{out}/{s}_{w}.png')
        o=c.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('#tb,.bd,header,#ba,.ft')].map(e=>e.scrollWidth-e.clientWidth)]")
        if max(o)>1:print('横はみ出し',s,o)
    print('ERR',len(ERR),ERR[:4]);b.close()
