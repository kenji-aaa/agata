// PVの場面を撮る。node pv/cap.js prev s1,s2 <画像>  一覧を1枚に / node pv/cap.js full s1,s2 <フォルダー>  本番(1920x1080、30コマ)
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
const [,,mode,names,out]=process.argv,HTML='file://'+path.resolve(__dirname,'../agata.html');
/* 時間を自分で進める。撮るのに何秒かかっても、動きはなめらかになる */
const clock=()=>{let T=0,id=1,raf=[],tm=[],r=20261226;Math.random=()=>(r=(r*16807)%2147483647)/2147483647;performance.now=()=>T;Date.now=()=>1766700000000+T;
 window.requestAnimationFrame=f=>{raf.push(f);return id++};window.setTimeout=(f,ms=0,...a)=>{tm.push({i:id,at:T+(+ms||0),f,a});return id++};window.setInterval=(f,ms,...a)=>{tm.push({i:id,at:T+ms,f,a,ev:ms});return id++};window.clearTimeout=window.clearInterval=i=>{tm=tm.filter(x=>x.i!==i)};
 window.__step=ms=>{const E=T+ms;for(let n=0;n<999;n++){tm.sort((a,b)=>a.at-b.at);const x=tm[0];if(!x||x.at>E)break;T=x.at;if(x.ev)x.at+=x.ev;else tm.shift();x.f(...x.a)}T=E;const q=raf;raf=[];q.forEach(f=>f(T));for(const a of document.getAnimations()){if(a.__t==null){a.pause();a.__t=0}a.__t+=ms;const e=a.effect.getComputedTiming().endTime;if(a.__t>=e)a.finish();else a.currentTime=a.__t}}};
(async()=>{const b=await chromium.launch();const rows=[];
 for(const n of names.split(',')){const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:mode==='full'?1.5:.5});p.on('pageerror',e=>console.log(n,'エラー',e.message));p.on('console',m=>m.type()==='error'&&console.log(n,m.text().slice(0,200)));
  await p.addInitScript(clock);await p.goto(HTML);await p.addScriptTag({path:path.join(__dirname,'film.js')});
  const miss=await p.evaluate(async()=>{const s=[...new Set(PV.chars)].join('');for(const f of["400 20px 'RocknRoll One'","400 20px 'Yusei Magic'","500 20px 'Zen Maru Gothic'","700 20px 'Zen Maru Gothic'"])await document.fonts.load(f,s);await document.fonts.ready;return["400 20px 'RocknRoll One'","700 20px 'Zen Maru Gothic'"].filter(f=>!document.fonts.check(f,'作業所'))});if(miss.length)console.log(n,'書体が読めない',miss);
  const d=await p.evaluate(k=>{PV.init(k);return PV.list[k]},n),N=Math.round(d*30);let ff;
  if(mode==='full'){fs.mkdirSync(out,{recursive:true});ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','14','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','15360',`${out}/${n}.mp4`],{stdio:['pipe','inherit','inherit']})}
  const want=mode==='prev'?[.12,.37,.62,.94].map(q=>Math.round(N*q)):[],ims=[];
  for(let i=0;i<N;i++){await p.evaluate(t=>PV.step(t),i/30);if(ff){const j=await p.screenshot({type:'jpeg',quality:97});if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}else if(want.includes(i))ims.push((await p.screenshot({type:'png'})).toString('base64'))}
  if(ff){ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(n,N,'コマ')}else rows.push(ims);await p.close()}
 if(mode==='prev'){const p=await b.newPage({viewport:{width:640*4,height:360*rows.length}});await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(4,640px)">${rows.flat().map(i=>`<img width=640 height=360 src="data:image/png;base64,${i}">`).join('')}`);await p.screenshot({path:out,type:'jpeg',quality:86})}
 await b.close()})();
