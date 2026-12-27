// 使い方: node sim2.js [回数] [月数]  2年目から、事業所をふやす遊び方ごとの収支・第2部の進み
const fs=require('fs'),f=process.env.LOGIC||__dirname+'/../agata.html';let src=fs.readFileSync(f,'utf8');if(f.endsWith('.html'))src=src.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const G=new Function(src+';return{get S(){return S},newGame,newGame2,runWeek,auto,take,join,buy,hire,act,cap,room,sup,nk,met,ND,EV,EQ,SY,TK,ST,TWN,LOC,score,here,cnt,rnd,ready,isOpen,goalOf,goalCheck,EP,CH2,go,each,manage,openAt,openCost,bossList,isIn,build,moveU,roomAt,allU,allS,sv,foreAll,foreNet,fixSave,hq,moveS,release,suitW,unit}')();
const talk=(L,p)=>{for(const l of L)if(l.c)l.c[p?l.c.length-1:0][1]()};
// 遊び方: keep=開所後に残す金, grow=増築と採用をするか, tw=まちに作るか, visit=行き来するか
const W={留守番だのみ:{keep:80,grow:1,tw:1},行き来:{keep:80,grow:1,tw:1,visit:1},急いで:{keep:0,grow:1,tw:1},増やさない:{no:1,grow:1}};
function turn(w){const S=G.S;if(S.ev){const e=G.EV[S.ev.k].v(S.ev);if(e)e.c[G.rnd()<.6?0:e.c.length-1][2]();S.ev=null}
 if(S.q&&S.w===1&&S.q.end>=2){const n=S.q.c2||0,c=G.CH2[n];if(c&&(S.q.k2||0)>=n&&c.ok()){talk(c.s(),G.rnd()<.5);S.q.c2=n+1;S.q.gd=0;if(c.g)S.q.m2=n;else{S.q.k2=n+1;S.money+=100}S.log2=(S.log2||[]);S.log2.push([n,S.mi])}}
 const e=S.q&&G.EP.find(e=>!S.q.f[e.id]&&e.if());if(e){talk(e.s());S.q.f[e.id]=1}G.goalCheck();
 if(w.visit&&S.sites.length>1&&S.w===1){const v=G.each(()=>[S.users.reduce((a,u)=>a+u.calm,0)/Math.max(1,S.users.length),S.si]).sort((a,b)=>a[0]-b[0])[0];G.go(v[1])}
 G.manage(S.money>200?120:0);
 if(w.grow&&S.w===1)G.each(()=>{if(S.wait.length&&G.room()<1){if(S.users.length>=G.cap()){const r=S.eq.room1?'room2':'room1';if(S.money>G.EQ[r][1]+150)G.buy('eq',r)}if(G.sup()*10<=S.users.length&&S.users.length<G.cap()&&S.money>150)G.hire('shido')}
  for(const k of['mach','rest','pc','gym','solar','brand','van'])if(S.money>G.EQ[k][1]+350&&G.rnd()<.3)G.buy('eq',k);
  const j=S.users.some(u=>!G.met(u)&&(u.n==='kincho'))&&!G.nk('jc'),p=S.users.some(u=>u.n==='nami')&&!G.nk('psw');if(S.users.length>11&&S.money>300&&G.foreAll()>40){if(j)G.hire('jc');else if(p)G.hire('psw')}});
 if(!w.no&&!S.op&&G.isOpen('ma')&&S.w<=2){const c=Object.keys(G.LOC).filter(k=>!G.isIn(k)).sort((a,b)=>G.openCost(a)-G.openCost(b))[0];if(c&&S.money>=G.openCost(c)+w.keep&&(S.sites.length<2||G.foreAll()>0||w.keep<1))G.openAt(c,G.bossList()[Math.floor(G.rnd()*3)])}
 if(w.tw)for(const k in G.TWN)if(S.money>G.TWN[k][1]+400&&S.sites.length>2)G.build(k);
 if(S.q&&G.CH2[S.q.m2]&&S.q.m2===4&&!S.q.mv&&S.sites.length>1){const t=S.si===0?1:0;if(G.roomAt(t)>0&&S.users.length>1)G.moveU(S.users[0].id,t);else S.q.stuck=1}
 G.goalCheck()}
module.exports={G,W,turn};
if(require.main===module){const n=+process.argv[2]||30,M=+process.argv[3]||48,q=(a,p)=>a.length?a.sort((x,y)=>x-y)[Math.floor(a.length*p)].toFixed(0):'-';
 for(const k in W){if(process.env.K&&!k.startsWith(process.env.K))continue;const T={},C={};let bad=0,ov=0,ms=Date.now();for(let s=0;s<n;s++){G.newGame2(s*104729+7);const m0=G.S.mi;let over=0;for(let t=0;t<M*4;t++){turn(W[k]);const r=G.runWeek(),S=G.S;
   for(const u of G.allU())if([...u.s,u.cond,u.calm,u.h].some(v=>!isFinite(v)))bad++;if(!isFinite(S.money))bad++;const ids=G.allU().map(u=>u.id);if(new Set(ids).size!==ids.length)bad++;if(S.sites.length!==G.each(()=>1).length||S.sites[S.si]!==null)bad++;
   if(r.rep){if(r.rep.over){over=1;break}const a=S.mi-m0;if([3,6,12,18,24,36,48].includes(a)){const x=T[a]=T[a]||{金:[],収支:[],所:[],人:[],点:[],就職:[],まち:[]};x.金.push(S.money);x.収支.push(r.rep.net);x.所.push(S.sites.length);x.人.push(G.allU().length);x.点.push(...r.rep.P.map(p=>p.sc.sum));x.就職.push(S.tot.job);x.まち.push(G.cnt(S.tw));if(a===12&&process.env.P)console.log(r.rep.P.map(p=>[p.loc,p.n,p.net.toFixed(0),p.sc.sum].join(' ')).join(' | '))}}}
   ov+=over;(G.S.log2||[]).forEach(([i,m])=>(C[i]=C[i]||[]).push(m-m0))}
  console.log(`== ${k} 資金切れ ${ov}/${n} おかしな値 ${bad} ${Date.now()-ms}ms`);console.log('  第2部(始まった月 中央値/出た回数)',Object.entries(C).map(([i,a])=>`${+i+13}話:${q(a,.5)}か月(${a.length})`).join(' '));
  for(const a in T)console.log(String(a).padStart(4)+'か月後',Object.entries(T[a]).map(([i,v])=>`${i} ${q(v,.1)}/${q(v,.5)}/${q(v,.9)}`).join('  '))}}
