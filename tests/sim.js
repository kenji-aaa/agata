// 使い方: node sim.js [回数] [月数]   画面なしで遊び方ごとの収支とスコアを見る
const fs=require('fs'),f=process.env.LOGIC||__dirname+'/../agata.html';let src=fs.readFileSync(f,'utf8');if(f.endsWith('.html'))src=src.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const G=new Function(src+';return{get S(){return S},newGame,runWeek,auto,take,join,buy,hire,act,fore,left,jobMax,cap,room,sup,nk,met,ND,EV,EQ,SY,TK,ST,score,unit,expP,here,cnt,rnd,ready,crew,isOpen,goalOf,goalCheck,EP,RV,CH,ending}')();
const WAY={
 ふつう:{jobs:1,buy:1,h:0},かしこく:{jobs:1,buy:1,h:1},設備なし:{jobs:1,buy:0,h:0},長時間だけ:{jobs:1,buy:0,h:7},放置:{jobs:0,buy:0,h:0,idle:1},めあて:{jobs:1,buy:1,h:1,goal:1}};
function talk(L){for(const l of L)if(l.c)l.c[0][1]()}
function turn(w){const S=G.S,fu=G.isOpen('fu'),sc=G.isOpen('sc');
 // 物語: 章と、ひとりひとりの話(選ぶ言葉は1つめ)
 if(S.q&&!w.idle){if(S.w===1&&S.mi<12&&!S.q.f['c'+S.mi]){talk(G.CH[S.mi].s());S.q.f['c'+S.mi]=1}else{const e=G.EP.find(e=>!S.q.f[e.id]&&e.if());if(e){talk(e.s());S.q.f[e.id]=1;S.ev=null;(S.eps=S.eps||[]).push(e.id)}}G.goalCheck()}if(S.ev){const e=G.EV[S.ev.k].v(S.ev);if(e)e.c[G.rnd()<.6?0:e.c.length-1][2]();S.ev=null}
 if(w.idle)return;
 while(S.wait.length&&G.room()>0)G.join(S.wait[0].id);
 if(w.jobs){let need=S.jobs.reduce((a,j)=>a+(j.need-j.done)/G.left(j),0);const pw=G.here().reduce((a,u)=>a+u.h*4.6*1.05,0);
  for(const o of[...S.offers].sort((a,b)=>b.pay/b.need-a.pay/a.need)){if(S.jobs.length>=G.jobMax())break;if(need+o.need/o.wk<pw*.95){G.take(o.id);need+=o.need/o.wk}}}
 if(w.h===7)S.users.forEach(u=>u.h=7);if(w.h===1)S.users.forEach(u=>{if(u.cond>72&&u.h<6&&S.mi>3)u.h++;if(u.cond<48&&u.h>4)u.h--});
 if(w.goal&&S.q&&!S.q.gd){const t=(G.goalOf().to||[]);if(t[0]==='fu'){const T={sy:G.SY,tk:G.TK}[t[1]];if(S.mi===1&&!S.sy.flex)G.buy('sy','flex');else for(const k of Object.keys(T).sort((a,b)=>T[a][1]-T[b][1]))if(S.act&&!S.q.gd){G.buy(t[1],k);G.goalCheck()}}if(S.mi===4)G.act('chi')}
 if(w.buy&&fu){const keep=60;
  if(S.plan===1)G.act('plan');if(sc&&S.reg<=S.mi&&S.money>keep+15)G.act('chi');if(sc&&S.know<=S.mi&&S.money>keep+10)G.act('kou');
  if(G.sup()*10<=S.users.length&&S.wait.length&&S.money>keep+40)G.hire('shien');
  const want={};S.users.forEach(u=>{if(!G.met(u))want[G.ND[u.n][2]]=1});
  for(const k in want){if(S.money<keep)break;if(G.EQ[k]&&S.money>keep+G.EQ[k][1])G.buy('eq',k);else if(G.SY[k]&&S.money>keep+G.SY[k][1])G.buy('sy',k);else if(G.ST[k]&&S.money>keep*3)G.hire(k)}
  for(const[kd,T]of[['sy',G.SY],['tk',G.TK]])for(const k in T)if(S.act&&S.money>keep+30+T[k][1]&&G.cnt(S[kd])<5)G.buy(kd,k);
  if(S.users.length>=G.cap()&&S.money>300)G.buy('eq',S.eq.room1?'room2':'room1');
  for(const k of['pc','mach','rest','cafe','oven','gym','solar','brand'])if(S.money>keep*2.5+G.EQ[k][1])G.buy('eq',k)}
 G.auto();if(S.q)G.goalCheck()}
module.exports={G,WAY,turn};
if(require.main===module){const n=+process.argv[2]||40,M=+process.argv[3]||24;
 const med=a=>a.sort((x,y)=>x-y)[a.length>>1],q=(a,p)=>a.sort((x,y)=>x-y)[Math.floor(a.length*p)];
 for(const k in WAY){const st={},push=(m,o)=>{for(const i in o)((st[m]=st[m]||{})[i]=(st[m]||{})[i]||[]).push(o[i])};let bad=0,over=0;const gm=Array(12).fill(0),ex=[0,0,0],en=[0,0,0,0],eps={},hire={};
  for(let s=0;s<n;s++){G.newGame(s*7919+13);let ov=0;for(let t=0;t<M*4;t++){turn(WAY[k]);const r=G.runWeek(),S=G.S;
   for(const u of S.users)if([...u.s,u.cond,u.calm,u.h].some(v=>!isFinite(v)))bad++;if(!isFinite(S.money))bad++;
   if(r.rep){if(S.mi<=12&&r.rep.ok)gm[S.mi-1]++;if(S.mi===12){const v=[r.rep.sc.sum>=120,S.tot.job>=2,S.money>=0];v.forEach((x,i)=>ex[i]+=x);en[v.filter(Boolean).length]++;G.ending(r.rep);(S.eps||[]).forEach(e=>eps[e]=(eps[e]||0)+1)}if(r.rep.over)ov=1;if([3,6,12,18,24].includes(S.mi))push(S.mi,{金:S.money,人:S.users.length,点:r.rep.sc.sum,調子:S.users.reduce((a,u)=>a+u.cond,0)/Math.max(1,S.users.length),安心:S.users.reduce((a,u)=>a+u.calm,0)/Math.max(1,S.users.length),仕事差:r.rep.inc-r.rep.wage,就職:S.tot.job,定着:S.tot.settle,目標:S.tot.goal,納品:S.tot.jobs,信用:S.trust,純:r.rep.net})}}over+=ov}
  console.log(`== ${k}  おかしな値 ${bad}  資金切れ ${over}/${n}`);console.log('  めあて達成(4月から) '+gm.join(' ')+' / 審査 点'+ex[0]+' 就職'+ex[1]+' 資金'+ex[2]+' 結果0-3: '+en.join(' ')+'\n  出た話',JSON.stringify(eps));for(const m in st)console.log(String(m).padStart(3)+'か月',Object.entries(st[m]).map(([i,a])=>`${i} ${q(a,.1).toFixed(0)}/${med(a).toFixed(0)}/${q(a,.9).toFixed(0)}`).join('  '))}}
