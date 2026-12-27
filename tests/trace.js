const {load}=require('./lib'),{play}=require('./bots');const [,,file,name,seed='1',months='12',step='1']=process.argv;const G=load(file);
const r=play(G,name,{seed:+seed,months:+months});console.log(name,'seed',seed,'月|資金|利益|賃金|基本|就職加算|加点|人件費|純|スコア|内訳|人|職員|調子|安心|信用|時間|就職');
for(const m of r.months)if(m.mi%+step===0)console.log([m.mi+1,m.money.toFixed(0),m.inc.toFixed(1),m.wage.toFixed(1),m.ben.toFixed(0),m.add.toFixed(0),m.bonus,m.pay.toFixed(0),m.net.toFixed(0),m.sc,m.it.join(','),m.n,m.staff,m.cond.toFixed(0),m.calm.toFixed(0),m.trust.toFixed(0),m.h.toFixed(1),m.job].join('|'));
console.log(Object.entries(r).filter(([k,v])=>k.startsWith('t_')).map(([k,v])=>k+':'+v).join(' '),'ev',JSON.stringify(r.ev),'exam',r.v)
