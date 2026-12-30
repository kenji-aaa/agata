/* ---------- 数字: 令和6年度改定のスコア表と単位数(20人以下) ---------- */
const HP=[[7,90],[6,80],[5,65],[4.5,55],[4,40],[3,30],[2,20],[0,5]],
 BAND=[[170,791,727,93,90],[150,733,671,87,84],[130,701,641,80,77],[105,666,608,73,70],[80,533,486,65,62],[60,419,382,57,54],[-99,325,296,50,47]], // 点,基本7.5:1,基本10:1,就職の加算7.5:1,同10:1
 PROD={'+++':60,'-++':50,'--+':40,'+-+':40,'-+-':20,'++-':20,'+--':-10,'---':-20},AVGW=9.1451;
const SK=['てさき','パソコン','コミュ','たいりょく'];
/* ---------- 仕事 ---------- a=主な力 b=補助の力 g=ランクの範囲 eq=必要な設備 */
const K={
 box:{n:'箱折り・シール貼り',a:0,b:3,g:[1,2],sp:'tb',by:['おかし屋さん','文具メーカー']},
 parts:{n:'部品の組み立て',a:0,b:3,g:[1,3],sp:'tb',by:['町工場','おもちゃメーカー']},
 check:{n:'検品・箱づめ',a:3,b:0,g:[1,3],sp:'tb',by:['通販の倉庫','くつ下工場']},
 clean:{n:'ビルの清掃',a:3,b:2,g:[1,3],sp:'fl',by:['駅前ビル','図書館']},
 data:{n:'データ入力',a:1,b:0,g:[1,3],sp:'pc',by:['会計事務所','市役所']},
 call:{n:'電話の受付',a:2,b:1,g:[1,4],sp:'pc',by:['歯医者さん','旅行会社']},
 web:{n:'ホームページ更新',a:1,b:2,g:[2,4],sp:'pc',eq:'pc',by:['商店街','工務店']},
 sub:{n:'動画の字幕づくり',a:1,b:0,g:[2,4],sp:'pc',eq:'pc',by:['動画チーム','大学']},
 pan:{n:'パンづくり',a:0,b:3,g:[2,4],sp:'ov',eq:'oven',by:['保育園','朝市']},
 cafe:{n:'カフェの運営',a:2,b:3,g:[2,4],sp:'cf',eq:'cafe',by:['まちの人たち','コミュニティセンター']},
 farm:{n:'野菜づくり',a:3,b:0,g:[1,3],sp:'fm',eq:'farm',by:['レストラン','給食センター']}};
/* ---------- 手ごたえの調整 ---------- 難しさはここの数字だけで変えられる。根拠は BALANCE_REPORT.md */
const BL={plan:5,price:[0,.107,.126,.143,.16],nai:.07,naiCap:130,naiOver:.4,brand:1.5,brandCap:120,own:1.2, // 作業量1あたり万円 / 内職は週 naiCap をこえると単価が naiOver 倍
 e0:.4,eKnee:50,eTail:190, // 成果: 力が eKnee をこえると伸びがゆるやか
 train:3.4,jobPay:30,res:.05,wgUp:1.03,run:1.2,rent:12,wall:12,big:3,stl:3,upStep:50,upMax:400, // 研修の伸び / 就職の支援金 / 1人あたり運営費 / 家賃 / 増築1回の家賃 / 11人目からの追加費 / 就職の加算がつく人数の上限 / 時給の上乗せ
 calmMet:60,calmNot:30,calmBack:.14,offAt:46,offDiv:80,moveAt:24,moveDiv:70,cBase:7.4,cBack:.13};
const PRICE=BL.price,NAI=BL.nai;
const KS={box:'箱折り',parts:'組み立て',check:'検品',clean:'清掃',data:'データ入力',call:'電話受付',web:'ホームページ',sub:'動画字幕',pan:'パン',cafe:'カフェ',farm:'野菜'};
/* ---------- 人 ---------- */
const PL={shuchu:['集中が深い','同じ仕事を続けるほど成果が伸びる'],teinei:['仕上げがていねい','てさきの仕事の成果 +20%'],suji:['数字に強い','パソコンの仕事の成果 +20%'],aisatsu:['あいさつ名人','コミュの仕事の成果 +20%'],chikara:['力もち','たいりょくの仕事の成果 +20%'],
 kikubari:['気配り上手','同じ仕事の仲間の調子が上がる'],nomikomi:['のみこみが早い','研修で1.35倍伸びる'],idea:['アイデア豊富','新しい仕事の最初の週に成果 +30%'],mood:['ムードメーカー','みんなの安心が毎週少し上がる'],haya:['早起き','ほとんど休まない']};
const ND={oto:['音に敏感','さわがしい場所(3人以上の仕事)で調子が下がる','booth'],tsukare:['疲れやすい','休む場所がないと、5時間以上で疲れが1.6倍','rest'],asa:['朝がゆっくり','朝いちばんの始業だと、休む日が増える','flex'],tenki:['天気に左右される','雨や雪の週に通勤すると、調子が下がる','home'],yotei:['予定の変化が苦手','先の予定が見えないまま仕事が変わると、調子が下がる','board'],
 kuruma:['段差と机の高さ','段差や机の高さが合わないと、成果 -25%','slope'],kikoe:['聞こえにくい','声だけの連絡だと、コミュの成果と研修の効果が下がる','cap'],mie:['見えにくい','文字や手もとが小さいままだと、成果 -25%','zoom'],kincho:['緊張しやすい','ひとりではじめる仕事は、成果 -35%','jc'],tsuin:['通院がある','まる1日の休みしか取れないと、週に1日へる','hourly'],nami:['調子に波がある','相談先がないと、調子が大きく上下する','psw'],komakai:['細かい作業が苦手','合う道具がないと、てさきの成果 -25%','jig']};
const GO={jimu:['事務の仕事につく',1,66,2,45],seizo:['製造の仕事につく',0,66,3,45],butsuryu:['物流・清掃の仕事につく',3,66,0,42],sekkyaku:['接客の仕事につく',2,66,3,45],it:['ITの仕事につく',1,74,0,42]};
const NM='佐藤 鈴木 高橋 田中 伊藤 渡辺 山本 中村 小林 加藤 吉田 山田 佐々木 山口 松本 井上 木村 林 斎藤 清水 山崎 森 池田 橋本 阿部 石川 前田 藤田 小川 岡田 長谷川 村上 近藤 石井 坂本 遠藤 青木 藤井 西村 福田 太田 三浦 岡本 松田 中島 原田 小野 田村 竹内 金子 和田 中山 藤原 三木 内田 高木 安藤 谷口 大野 今井 河野 小島 村田 上野 杉山 増田 菅原 平野 久保 千葉 岩崎 桜井 木下 野村 松尾 菊地 佐野 大塚 松井 杉本 新井 浜田 古川 市川 水野 小山 島田 高野 西田 山内 吉川 北村 五味 安田 中川 川崎 飯田 沢田 辻 永井 岩田 中田 川口 平田 馬場 須藤 大西 熊谷 荒井 大谷 小池 望月 荒木 早川 栗原 比嘉 星野 秋山 石原 松永 内藤 松下 大島 樋口 川村 小沢 広瀬 本田 坂口 田口 横山 服部 福島 上田 尾崎 児玉 青山 松岡 関口 本間 八木 吉村 森本 片山 西川 岡崎 土屋 大久保 浅野 川端'.split(' ');
/* ---------- ふやすもの ---------- [名前, 万円, 効果] */
const EQ={board:['見える化ボード',15,'手順と予定がひと目でわかる'],plant:['観葉植物',8,'みんなの調子が毎週 +1'],jig:['作業の治具セット',20,'細かい作業を道具でささえる'],cap:['文字起こしモニター',25,'話した言葉がすぐ文字になる'],zoom:['拡大モニター',25,'手もとも画面も大きく見える'],booth:['静かなブース',45,'まわりの音をさえぎって集中できる'],slope:['スロープと昇降机',50,'だれでも通れて、机の高さも合う'],rest:['休憩室',55,'みんなの調子が毎週 +1.5'],farm:['畑',50,'野菜づくりの仕事が毎月来る。売り上げ +20%'],pc:['パソコンコーナー',60,'ITの仕事が来る。パソコンの成果 +10%'],mach:['作業マシン',70,'机でする仕事の成果 +15%'],van:['送迎車',90,'休む日が3割減る'],cafe:['カフェカウンター',110,'カフェの仕事が毎月来る。売り上げ +20%'],oven:['パン工房',130,'パンづくりの仕事が毎月来る。売り上げ +20%'],room1:['増築 定員15人へ',160,'部屋が広がる。家賃 +12万円/月。11人目から1人につき運営費 +3万円'],room2:['増築 定員20人へ',240,'さらに広がる。家賃 +12万円/月'],gym:['体力づくりコーナー',180,'たいりょくの研修 +50%、みんなの調子 +1'],solar:['ソーラーパネル',220,'毎月の家賃と運営費が -10万円'],brand:['自社ブランドの棚',320,'内職の売り上げが1.5倍、受けられる量も増える']};
const ST={shido:['職業指導員',25,'みんなの成果 +6%、研修 +15%'],shien:['生活支援員',25,'面談 +2回/週、みんなの調子 +1'],cook:['調理スタッフ',16,'みんなの調子 +2。食事提供体制加算がつく'],jc:['就労支援員',27,'就活が早く進み、就職後も長く続く'],eigyo:['営業担当',27,'仕事の募集 +2件、信用が少しずつ上がる'],psw:['精神保健福祉士',29,'面談 +2回/週、調子の波をささえる']};
const SY={lic:['資格取得の応援',12,'研修の効果 +15%'],reg:['職員への登用制度',10,'みんなの安心が毎週 +0.5。長く働く人が、職員をめざせる'],home:['在宅勤務',18,'天気に左右される人が安定する'],flex:['フレックスタイム',10,'朝がゆっくりな人が安定する'],short:['短時間勤務',8,'1日3時間を選べる'],shift:['時差出勤',8,'休む日が2割減る'],hourly:['時間単位の有給休暇',8,'通院しながら働ける'],sick:['傷病休暇',10,'長いお休みから早くもどれる']};
const TK={t1:['職員の外部研修',12,'研修の効果 +10%'],t2:['実践報告の発表',10,'信用 +5'],t3:['先進事業所の見学',8,'みんなの安心 +5'],t4:['商談会への参加',15,'ランクの高い仕事が来やすい'],t5:['人事評価の制度',12,'職員がやめにくい'],t6:['ピアサポーターの配置',20,'面談 +1回/週'],t7:['第三者評価を受ける',25,'入所希望の人が増える'],t8:['ISOなどの認証',40,'仕事の単価 +5%']};
const DO={ei:['営業まわり',2,'信用 +5、仕事の募集 +1件'],chi:['地域マルシェに出る',15,'地域連携 +10点(1年間)、信用 +5'],kou:['公開研修をひらく',10,'知識・能力 +10点(1年間)、全員の力 +2'],plan:['経営改善計画を出す',0,'出さないとスコア -50点'],up:['みんなの時給を上げる',0,'+50円。みんなの安心が毎週上がりやすくなり、入所を希望する人も増える'],dn:['時給の上乗せをへらす',0,'-50円。みんなの安心 -8']};

/* ---------- 事業所をふやす ---------- 場所: [町での位置] add開所費の差 rent家賃の差 ks向いている仕事 eq最初からある設備 / 開所費は軒数で上がる */
const LOC={sho:{n:'商店街',at:[6.2,6.2],rf:'#f2464b',wc:'#7fdccf',gr:'#a7df83',add:0,rent:0,ks:[],eq:[],d:'はじまりの作業所'},
 eki:{n:'駅前',at:[10.6,2.7],rf:'#4aa8ff',wc:'#a9c4f5',gr:'#c6cfdb',add:60,rent:10,ks:['data','call','web','sub'],eq:['pc'],d:'パソコンと電話の仕事が来やすく、成果 +12%。家賃は高め'},
 oka:{n:'丘の上',at:[1.5,2.7],rf:'#4fbf67',wc:'#bfe08a',gr:'#8fd36f',add:-40,rent:-4,ks:['farm','clean'],eq:['farm','plant'],d:'野菜づくりと清掃の仕事が来やすく、成果 +12%。家賃は安い'},
 koj:{n:'工場通り',at:[10.8,8.9],rf:'#ff9d3d',wc:'#ffc27a',gr:'#d3ccbd',add:0,rent:2,ks:['parts','check','box'],eq:['mach'],d:'組み立て・検品・箱折りの仕事が来やすく、成果 +12%'},
 min:{n:'港',at:[1.6,9.5],rf:'#8f7bd6',wc:'#8fd3f2',gr:'#f3e2ae',add:80,rent:4,ks:['cafe','pan'],eq:['cafe'],d:'カフェとパンの仕事が来やすく、成果 +12%。海が見える'}};
/* ことしの方針: 2年目から毎年4月に1つ選ぶ。[名前, よいこと, かわりに, めざすメダル, 目標の倍率] 目標はメダルの条件より少し高く、年度末に届いていれば YPAY 万円 */
const YP={job:['送り出す年','就活の進み +30%','仕事の成果 -5%','job',1.25],wage:['かせぐ年','仕事の単価 +8%','みんなが少し疲れやすい','wage',1],skill:['まなぶ年','研修の伸び +25%、就職後も続きやすい','仕事の単価 -4%','keep',1.12],life:['くらしの年','みんなの安心と調子が毎週 +1','仕事の成果 -5%','calm',1.02]},YPAY=100,yp=k=>S.yp===k,ypPay=()=>yp('wage')?1.08:yp('skill')?.96:1;
const OPEN=[0,260,600,1100,1700],HQ=[0,0,15,65,165,310],LKS=1.12; // 開所費(万円) / 毎月の法人の経費 / 場所に合う仕事の成果
const BT={care:['よりそい型','みんなの安心と調子が、毎週 +1',30],work:['段取り型','みんなの成果 +8%',32],rule:['書類に強い','所長の予定が月3回になり、制度と取り組みが半額',32]};
const TWN={hiro:['みんなの広場',500,'全事業所で、入所を希望する人がふえ、信用が毎週少し上がる',[6.4,9.3]],bus:['まち巡回バス',900,'全事業所で、休む日が2割減る',[7.4,4.5]],cen:['就職応援センター',1400,'全事業所で、就活が早く進み、就職後も長く続く',[10.8,6.5]],home:['グループホーム',2000,'全事業所で、みんなの安心と調子が毎週 +1',[1.6,6.6]]};
const BUD=[['買わない',0],['月40万円まで',40],['月100万円まで',100]];

let S=null;
/* 事業所ごとの項目。いまいる事業所の分は S に直接あり、ほかは S.sites[i] にしまう */
const FK=['loc','mi0','boss','users','wait','staff','jobs','offers','eq','sy','tk','reg','know','plan','hist','best','acc','meet','act','visit','weak','po','al','trust','lastEv','jd','nw','ln','lb','tc'];
const sv=i=>i===S.si?S:S.sites[i],lc=(v=S)=>LOC[v.loc]||LOC.sho,sname=(v=S)=>lc(v).n+'の作業所';
function go(i){if(i===S.si||!S.sites[i])return;const o={};for(const k of FK)o[k]=S[k];S.sites[S.si]=o;const d=S.sites[i];for(const k of FK)S[k]=d[k];S.sites[i]=null;S.si=i}
function each(f){const o=S.si;try{return S.sites.map((_,i)=>{go(i);return f(i)})}finally{go(o)}}
const allU=()=>S.sites.flatMap((_,i)=>sv(i).users),allS=()=>S.sites.flatMap((_,i)=>sv(i).staff.concat(sv(i).boss||[])),allA=()=>S.sites.flatMap((_,i)=>sv(i).al),hasAt=(v,i)=>!!(v.eq[i]||v.sy[i]||v.tk[i]||v.staff.some(s=>s.k===i)),hq=()=>HQ[Math.min(5,S.sites.length)],bt=k=>S.boss&&S.boss.tr===k;
const rnd=()=>{S.r=(Math.imul(S.r,1664525)+1013904223)>>>0;return S.r/4294967296},ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)],cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const wph=()=>(S.wage+(S.up||0))/1e4; // 1時間の賃金(万円)
const tn=()=>S.mi*4+S.w-1,mon=()=>(S.mi+3)%12+1,yr=()=>Math.floor(S.mi/12)+1,nk=k=>S.staff.filter(s=>s.k===k).length,has=i=>!!(S.eq[i]||S.sy[i]||S.tk[i]||nk(i)),met=u=>has(ND[u.n][2]),cnt=o=>Object.keys(o).length;
const cap=()=>S.eq.room2?20:S.eq.room1?15:10,sup=()=>nk('shido')+nk('shien'),room=()=>Math.min(cap(),sup()*10)-S.users.length,here=()=>S.users.filter(u=>!u.off),jobOf=u=>u.act.t==='job'?S.jobs.find(j=>j.id===u.act.j):null,left=j=>j.due-tn()+1;
const meetMax=()=>1+2*nk('shien')+2*nk('psw')+(S.tk.t6?1:0),jobMax=()=>3+(S.users.length>9)+(S.users.length>14)+nk('eigyo');

const mkLook=()=>({sk:pick(['#ffd9b8','#ffcfa3','#f3bf92','#ffe2c9']),ha:ri(0,7),hc:pick(['#3a2b2a','#5b3a26','#2b2f45','#7a4a2b','#8d8a94','#4a3350']),cl:pick(['#ff7f6b','#4aa8ff','#9b7bff','#ffb52e','#3fc6a8','#ff8ec0','#6f87a8','#8fce4a']),ac:ri(0,5)});
function mkStaff(k){return{id:S.nid++,k,nm:newName(),lk:mkLook(),pay:ST[k][1]}}
const mkCast=c=>{const q=CAST[c],u=mkUser();return Object.assign(u,{c,nm:q.nm,age:q.age,s:[...q.s],p:q.p,n:q.n,g:{...q.g},lk:{...q.lk}})},mkCrew=c=>({id:S.nid++,c,k:CREW[c].k,nm:CREW[c].nm,lk:{...CREW[c].lk},pay:ST[CREW[c].k][1]});
function newName(){const used=new Set([...S.users,...S.wait,...S.staff,...S.al.slice(-12).map(a=>a.u)].map(o=>o.nm));allU().concat(allS(),S.sites.flatMap((_,i)=>[...sv(i).wait,...sv(i).al.map(a=>a.u)]),S.op?S.op.boss:[]).forEach(o=>used.add(o.nm));const f=NM.filter(n=>!used.has(n));return pick(f.length?f:NM)}
function mkUser(avoid=[]){const b=ri(0,3),s=[0,1,2,3].map(i=>i===b?ri(42,56):ri(12,34)),n=pick(Object.keys(ND).filter(x=>!avoid.includes(x)));
 let g;if(rnd()<.68){const f=Object.keys(GO).filter(k=>GO[k][1]===b);g={k:rnd()<.8&&f.length?pick(f):pick(Object.keys(GO))}}else g=rnd()<.5?{k:'time'}:{k:'pro',s:b===3&&['tsukare','kuruma'].includes(n)?[0,1,2].sort((x,y)=>s[y]-s[x])[0]:b};
 const u={id:S.nid++,nm:newName(),age:ri(19,61),lk:mkLook(),s,p:pick(Object.keys(PL).filter(k=>!(k==='haya'&&n==='asa'||k==='teinei'&&n==='komakai'))),n,g,h:4,cond:ri(60,78),calm:ri(38,56),act:{t:'nai'},last:'',run:0,seen:{},sk:0,st:0,done:0,off:0,d:5,since:S.mi};if(n==='kuruma')u.lk.wc=1;return u}
const goalText=u=>u.g.k==='time'?'1日6時間、元気に働く':u.g.k==='pro'?SK[u.g.s]+'の名人になる':u.g.k==='staff'?'ここで職員になる':GO[u.g.k][0];
const needs=u=>u.g.k==='time'||u.g.k==='pro'?null:u.g.k==='staff'?[[u.g.s,70],[u.g.s2,50]]:(q=>[[q[1],q[2]],[q[3],q[4]]])(GO[u.g.k]);
const skillOk=u=>{const q=needs(u);return!!q&&q.every(([i,v])=>u.s[i]>=v)},ready=u=>skillOk(u)&&u.calm>=50&&u.cond>=45&&!u.off;

/* plain=1 は物語なし(表紙の見本など) */
function newGame(seed,plain){S={v:1,evh:[],r:(seed??Date.now())>>>0,mi:0,w:1,money:220,trust:30,best:80,users:[],wait:[],staff:[],jobs:[],offers:[],eq:{},sy:{},tk:{},reg:0,know:0,plan:0,up:0,po:1,m0:220,hist:[],al:[],act:2,meet:0,nid:1,wage:1121,wx:'sun',ev:null,acc:null,red:0,rec:[],sites:[null],si:0,op:null,tw:{},bd:1,loc:'sho',mi0:0,boss:null,jd:0,nw:[],ln:null,tc:-1,lastEv:null,tot:{job:0,settle:0,goal:0,wage:0,um:0,jobs:0},visit:0,weak:0,tip:{},yp:null,yg:null,yrs:[],yb:null};S.yb=yb0();if(!plain)S.q={log:[],f:{},gd:0,g3:0,me:null,end:null};
 if(S.q){S.staff=['t','m'].map(mkCrew);S.users=['a','o','s','y','i'].map(mkCast);S.users[0].calm=56;startMonth(true);return S}
 S.staff=['shido','shien'].map(mkStaff);const av=[];for(let i=0;i<5;i++){const u=mkUser(av);av.push(u.n);S.users.push(u)}const f=S.users[0],q0=pick(['jimu','seizo','butsuryu','sekkyaku']),q=GO[q0];f.g={k:q0};f.s=f.s.map(v=>Math.min(v,34));f.s[q[1]]=60;f.s[q[3]]=41;f.calm=56;S.wait=[mkUser(av)];startMonth(true);return S}
/* 保存データの点検。足りない項目(前の版の保存)は補い、使えないものは false */
/* 保存の点検。直せる値は直し、こわれた募集・希望者は外す。メンバーや職員がこわれていたら、その記録は使わない(月ごとの控えに戻る) */
const isN=Number.isFinite,num=(o,k,d,a=-1e7,b=1e7)=>{if(!isN(o[k])||o[k]<a||o[k]>b)o[k]=d},obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const okU=u=>obj(u)&&isN(u.id)&&obj(u.lk)&&typeof u.nm==='string'&&Array.isArray(u.s)&&u.s.length===4&&u.s.every(isN)&&PL[u.p]&&ND[u.n]&&obj(u.g)&&!!(GO[u.g.k]||u.g.k==='time'||u.g.k==='pro'&&u.g.s>=0&&u.g.s<4||u.g.k==='staff'&&[0,1,2,3].includes(u.g.s)&&[0,1,2,3].includes(u.g.s2)&&u.g.s!==u.g.s2);
/* 所長の名前(S.who)。画面にそのまま出すので、記号を取り、8文字まで。せりふの「§」が名前になる(空なら「所長」だけ) */
const noTt=s=>s.replace(/(所長(さん)?\s*)+$/,'').trim(),whoC=s=>noTt([...noTt(String(s??'').normalize('NFC').replace(/[<>&"'`\\§\p{C}]/gu,'').trim().replace(/\s+/g,' '))].slice(0,8).join('')),say=t=>typeof t==='string'?t.replaceAll('§',()=>S.who||''):t;
function mend(v){if('who'in v)v.who=whoC(typeof v.who==='string'?v.who:'');if(!v.users.every(okU)||!v.staff.every(p=>obj(p)&&isN(p.id)&&ST[p.k]&&obj(p.lk)))return false;v.wait=v.wait.filter(okU);
 for(const u of[...v.users,...v.wait]){num(u,'cond',60,0,100);num(u,'calm',50,0,100);num(u,'h',4,1,8);num(u,'d',5,0,7);for(const k of['sk','st','run','off','done'])num(u,k,0);num(u,'since',0);if(!obj(u.seen))u.seen={};if(!obj(u.act)||typeof u.act.t!=='string')u.act={t:'nai'}}
 v.staff.forEach(p=>num(p,'pay',ST[p.k][1],0,999));const okJ=j=>obj(j)&&K[j.k]&&['id','g','max','need','pay','done'].every(k=>isN(j[k]))&&j.need>0;v.jobs=v.jobs.filter(j=>okJ(j)&&isN(j.due));v.offers=v.offers.filter(okJ);for(const u of v.users)if(!['nai','job','ken','shu','rest'].includes(u.act.t)||u.act.t==='job'&&!v.jobs.some(j=>j.id===u.act.j)||u.act.t==='ken'&&!(u.act.s>=0&&u.act.s<4))u.act={t:'nai'};if(v.boss!=null&&!(obj(v.boss)&&obj(v.boss.lk)&&BT[v.boss.tr]&&typeof v.boss.nm==='string'))return false;if(v.boss)num(v.boss,'pay',30,0,999);v.al=v.al.filter(a=>obj(a)&&okU(a.u)&&isN(a.mi));
 const z=acc0();for(const k in z)num(v.acc,k,0);num(v,'trust',30,0,100);num(v,'best',80,0,999);for(const k of['jd','reg','know','plan','meet','act','visit','weak','mi0'])num(v,k,0);if(v.ln!=null&&!isN(v.ln))v.ln=null;v.nw=Array.isArray(v.nw)?v.nw.filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&typeof x[1]==='string'):[];return true}
/* 裏で3週だけ動かしてみて、止まったり数字がこわれたりする記録は使わない */
function trial(s){const o=S;try{S=JSON.parse(JSON.stringify(s));if(S.q){goalOf()?.v();sideOf()?.v();S.q.log.slice();S.q.f.fu}if(S.ev)try{EV[S.ev.k].v(S.ev)}catch(e){s.ev=null}for(let i=0;i<3;i++){S.ev=null;epNext()?.s();if(S.q&&S.mi>=48){FIN.map(e=>e.s());finS();epilog()}each(()=>{score();S.users.forEach(u=>[needs(u),goalText(u)]);manage(0)});foreBooks();runWeek();foreAll()}return isN(S.money)&&each(()=>isN(S.trust)&&S.users.every(u=>isN(u.cond)&&isN(u.calm)&&isN(u.h)&&u.s.every(isN))).every(Boolean)}catch(e){return false}finally{S=o}}
function fixSave(s){if(!s||s.v!==1||!Number.isFinite(s.money)||!Number.isFinite(s.mi)||!(s.w>=1&&s.w<=4)||!['users','wait','staff','jobs','offers','al','hist','rec'].every(k=>Array.isArray(s[k]))||!['eq','sy','tk','acc','tot'].every(k=>s[k]&&typeof s[k]==='object'))return false;if(obj(s.q)&&!Array.isArray(s.q.log))s.q.log=[];if(!isN(s.nid)||s.nid<1)s.nid=1+Math.max(0,...[s,...(Array.isArray(s.sites)?s.sites:[])].filter(obj).flatMap(v=>[v.boss,...['users','wait','staff','jobs','offers'].flatMap(k=>Array.isArray(v[k])?v[k]:[])]).map(x=>obj(x)&&isN(x.id)?x.id:0)); // こわれたままだと、番号さがしが終わらず固まる
 if(!s.users.every(u=>u&&u.lk&&u.act&&Array.isArray(u.s)&&PL[u.p]&&ND[u.n]))return false;s.m0??=s.money;s.up??=0;if(!POL[s.po])s.po=1;if(s.ev!=null&&!(obj(s.ev)&&EV[s.ev.k]))s.ev=null;s.sites??=[null];s.si??=0;if(!obj(s.op)||!LOC[s.op.k]||!obj(s.op.boss))s.op=null;num(s,'wage',1121,500,9999);num(s,'pr',0,-1e6,1e6);num(s,'pi',0,0,1e6);s.tw??={};if(!BUD[s.bd])s.bd=1;if(!Array.isArray(s.evh))s.evh=[];s.yp=YP[s.yp]?s.yp:null;s.yg=s.yp&&Number.isFinite(s.yg)?s.yg:null;if(!Array.isArray(s.yrs))s.yrs=[];if(!s.yb||!Number.isFinite(s.yb.mi)){const z=s.mi<12,T=s.tot;s.yb={mi:z?0:s.mi,job:z?0:T.job,settle:z?0:T.settle,back:0,goal:z?0:T.goal,wage:z?0:T.wage,um:z?0:T.um,jobs:z?0:T.jobs}}const one=v=>{v.loc??='sho';v.mi0??=0;v.boss??=null;v.jd??=0;v.nw??=[];v.ln??=null;v.tc??=-1;if(!Array.isArray(v.lb)||v.lb.length!==8||!v.lb.every(Number.isFinite))v.lb=null;v.lastEv??=null;v.users.forEach(u=>{if(u.done)u.dn??=s.mi})};
 if(!Array.isArray(s.sites)||s.sites[s.si]!==null||!s.sites.every((v,i)=>i===s.si||v&&LOC[v.loc]&&['users','wait','staff','jobs','offers','al','hist'].every(k=>Array.isArray(v[k]))&&['eq','sy','tk','acc'].every(k=>v[k]&&typeof v[k]==='object')))return false;if(!mend(s)||!s.sites.every(v=>!v||mend(v)))return false;one(s);s.sites.forEach(v=>v&&one(v));return trial(s)}
const acc0=()=>({inc:0,wage:0,hours:0,pd:0,done:0,miss:0,lt:0,ln:0});
/* 月のはじめ。2か所目からは同じことを事業所の数だけくり返す */
function startMonth(first){if(S.q){S.q.gd=S.q.g3=0;S.q.m2=ch2Open()&&S.mi-(S.q.lm??S.mi)<(S.q.c2===1?1:3)?S.q.c2-1:-1}const o=S.si;go(0);S.wx=null;each(()=>startSite(first));if(S.op)openSite();go(o)}
function startSite(first){S.acc=acc0();S.act=2+(bt('rule')?1:0);S.meet=meetMax();S.wx??=weather();
 if(!first){const n=1+(rnd()<.35)+(S.visit?1:0)+(S.tk.t7&&rnd()<.5?1:0)+(rnd()<(S.up||0)/400?1:0)+(S.tw.hiro&&rnd()<.5?1:0);S.visit=0;for(let i=0;i<n&&S.wait.length<4;i++)S.wait.push(mkUser(S.wait.map(u=>u.n)))}
 S.offers=[];const n=3+(S.users.length>7)+(S.users.length>12)+2*nk('eigyo');for(let i=0;i<n;i++)S.offers.push(mkJob(0,i<2));for(const k in K)if(own(k)&&S.eq[K[k].eq]&&!S.offers.some(o=>o.k===k))S.offers.push(mkJob(0,0,k));
 if(S.q&&first)S.offers=[{id:S.nid++,k:'box',g:1,by:'丸山和菓子店',max:3,wk:3,need:105,pay:11.5,done:0},...S.offers.filter(o=>o.k!=='box').slice(0,2)];if(S.q&&S.mi===8)S.offers.unshift({id:S.nid++,k:'box',g:3,by:'丸山和菓子店',max:4,wk:3,need:220,pay:36,done:0})}
function weather(){const m=mon(),p=rnd();if([12,1,2].includes(m)&&p<.25)return'snow';return p<({6:.6,7:.4,9:.45}[m]||.2)?'rain':p<.6?'sun':'cloud'}
/* 自分たちの店と畑: その仕事が毎月かならず1件来て、売り上げが多い(下請けより利益が残る) */
const OWN=['farm','cafe','oven'],own=k=>OWN.includes(K[k].eq);
function mkJob(boost=0,near=0,kind=''){const L=lc().ks;let ks=Object.keys(K).filter(k=>(!K[k].eq||S.eq[K[k].eq]));if(near&&L.length&&ks.some(k=>L.includes(k)&&!S.offers.some(o=>o.k===k)))ks=ks.filter(k=>L.includes(k));const dup=S.offers.map(o=>o.k),k=kind||pick(ks.filter(x=>!dup.includes(x)).length?ks.filter(x=>!dup.includes(x)):ks),q=K[k];
 let g=1+(rnd()*100<S.trust*1.1)+(rnd()*100<S.trust-35)+(rnd()*100<S.trust-62)+(S.tk.t4&&rnd()<.4?1:0)+boost;g=cl(g,q.g[0],q.g[1]);const mx=ri(2,S.users.length>9?5:4),wk=ri(2,4),need=Math.round(mx*wk*19*(.62+rnd()*.3)*(1+.08*(g-1))/5)*5,pay=Math.round(need*PRICE[g]*idx()*(.95+rnd()*.12)*(S.tk.t8?1.05:1)*(own(k)?BL.own:1)*ypPay()*10)/10;
 return{id:S.nid++,k,g,by:pick(q.by),max:mx,wk,need,pay,done:0}}
function take(id){const i=S.offers.findIndex(o=>o.id===id);if(i<0||S.jobs.length>=jobMax())return false;const j=S.offers.splice(i,1)[0];j.due=tn()+j.wk-1;S.jobs.push(j);S.tc=S.mi;return true}

/* ---------- 成果の計算 ---------- */
function eff(u,k){const q=K[k]||{a:0,b:3,sp:'tb'},s=u.s,m=met(u);const x=s[q.a]*.7+s[q.b]*.3;let e=(BL.e0+Math.min(x,BL.eKnee)/60+Math.max(0,x-BL.eKnee)/BL.eTail)*(.7+.4*u.cond/100)*(1+Math.min(.24,.06*nk('shido')));
 if(q.sp==='tb'&&S.eq.mach)e*=1.15;if(lc().ks.includes(k))e*=LKS;if(bt('work'))e*=1.08;if(q.a===1&&S.eq.pc)e*=1.1;if(m)e*=1.1;
 if(u.p==='shuchu'&&u.last===k)e*=1+Math.min(.24,.08*u.run);if(q.a===['teinei','suji','aisatsu','chikara'].indexOf(u.p))e*=1.2;if(u.p==='idea'&&u.last!==k)e*=1.3;
 if(!m){if(u.n==='kuruma')e*=.75;if(u.n==='kikoe'&&q.a===2)e*=.65;if(u.n==='mie'&&q.a<2)e*=.75;if(u.n==='komakai'&&q.a===0)e*=.75;if(u.n==='kincho'&&!u.seen[k])e*=.65}
 if(yp('job')||yp('life'))e*=.95;return e*(S.weak?.8:1)}
const missP=u=>{let m=Math.max(0,(60-u.cond)/16)+(u.calm<35?.6:.12);if(u.n==='asa'&&!met(u))m+=.8;if(u.n==='tsuin')m+=met(u)?.15:1;if(u.p==='haya')m*=.3;if(S.sy.shift)m*=.8;if(S.eq.van)m*=.7;if(S.tw.bus)m*=.8;return Math.min(4,m)};
const expP=(u,k)=>(5-missP(u))*u.h*eff(u,k),crew=j=>S.users.filter(u=>!u.off&&u.act.t==='job'&&u.act.j===j.id),fore=j=>j.done+left(j)*crew(j).reduce((a,u)=>a+expP(u,j.k),0);
const fit=(u,k)=>{const e=eff(u,k);return e>=1.25?'◎':e>=.95?'○':e>=.7?'△':'×'};
const trainMul=u=>(yp('skill')?1.25:1)*(1+.15*nk('shido')+(S.sy.lic?.15:0)+(S.tk.t1?.1:0))*(u.p==='nomikomi'?1.35:1)*(u.n==='kikoe'&&!met(u)?.6:1);
const trainTo=u=>{const q=needs(u);if(q){const d=q.map(([i,v])=>[v-u.s[i],i]).sort((a,b)=>b[0]-a[0]);if(d[0][0]>0)return d[0][1]}return u.g.k==='pro'?u.g.s:u.g.k==='time'?3:u.s.indexOf(Math.max(...u.s))};
/* 疲れ: 時間が長いほど下がる。体力・安心・環境でやわらぐ */
function dCond(u,h,rest,d=5){const s=u.s,m=met(u);let c=BL.cBase-h*(2.9-s[3]/90)*(u.n==='tsukare'&&!m&&h>=5?1.6:1)+(u.calm-50)/20+(60-u.cond)*BL.cBack+Math.min(2,nk('shien'))+(nk('cook')?2:0)+(S.eq.plant?1:0)+(S.eq.rest?1.5:0);if(rest)c+=S.eq.rest?14:10;if(S.eq.gym)c+=1;if(S.tw.home)c+=1;if(bt('care'))c+=1;if(yp('life'))c+=1;if(yp('wage'))c-=1.5;return c>0?c*Math.min(1,Math.max(.08,(104-u.cond)/34)):c} // 調子が良いほど上がりにくい

/* 1つの事業所の1週間 */
function siteWeek(){const L=[],big=[],pop=[],A=S.acc,W=wph(),wet=S.wx!=='sun'&&S.wx!=='cloud',moodN=here().filter(u=>u.p==='mood').length,cr={};let naiSum=0;
 here().forEach(u=>{const k=u.act.t==='job'?u.act.j:u.act.t;(cr[k]=cr[k]||[]).push(u)});
 for(const u of[...S.users]){u.up=[0,0,0,0];u.d=0;if(u.off){if(!--u.off){u.cond=62;u.calm=Math.max(u.calm,45);u.act={t:'nai'};L.push([u.id,`${u.nm}さんが元気にもどってきました`])}continue}
  const t=u.act.t,j=jobOf(u),m=met(u),mp=missP(u),d=cl(5-Math.floor(mp+rnd()),1,5),h=t==='rest'?u.h/2:u.h,hr=d*h;u.d=d;A.hours+=hr;A.pd+=d;A.wage+=hr*W;A.miss+=5-d;
  const grow=(i,v)=>{const g=v*(1-u.s[i]/112)*d/5;u.s[i]=cl(u.s[i]+g,0,99);u.up[i]+=g};let c=dCond(u,h,t==='rest'),q=0;
  if(j||t==='nai'){const k=j?j.k:'nai',p=hr*eff(u,k);if(j){j.done+=p;grow(K[k].a,1.15);grow(K[k].b,.5);pop.push([u.id,'+'+Math.round(p)])}else{naiSum+=p;grow(0,.8);pop.push([u.id,'+'+Math.round(p)])}
   if(!m&&u.n==='yotei'&&u.last&&u.last!==k)c-=9;if(!m&&u.n==='oto'&&j&&(cr[j.id]||[]).length>=3)c-=6;u.run=u.last===k?u.run+1:1;u.last=k;if(j)u.seen[k]=1;q+=eff(u,k)>=.95?1:-.3;
   (cr[j?j.id:'nai']||[]).forEach(o=>{if(o!==u&&o.p==='kikubari')c+=1.5})}
  if(t==='ken'){grow(u.act.s,BL.train*trainMul(u)*(S.eq.gym&&u.act.s===3?1.5:1));c+=1.5;q+=.8;pop.push([u.id,SK[u.act.s]+'↑'])}
  if(t==='shu'){c+=1;const sf=u.g.k==='staff',v=sf?20*(yp('skill')?1.25:1):(15+u.s[2]/8+(nk('jc')?14:0)+(S.tw.cen?9:0))*(yp('job')?1.3:1);u.sk+=v*d/5;pop.push([u.id,sf?'実習':'就活']);if(u.sk>=100){const qn=needs(u),mg=Math.min(...qn.map(([i,v])=>u.s[i]-v)),p=.52+cl(mg,0,20)/80+u.calm/400+(nk('jc')?.1:0);
    if(sf&&rnd()<p){toStaff(u);big.push({t:'staff',u});continue}
    if(!sf&&rnd()<p){S.users.splice(S.users.indexOf(u),1);S.al.push({u,f:u.g.k,mi:S.mi,st:0});S.tot.job++;S.money+=BL.jobPay;S.trust=cl(S.trust+4);S.users.forEach(o=>o.calm=cl(o.calm+3));big.push({t:'job',u});continue}
    u.sk=55;c-=7;L.push([u.id,sf?`${u.nm}さんの登用の面接は、あと一歩。実習をつづけて、もう一度(進み具合は55%から)`:`${u.nm}さんの面接は、あと一歩。次は最後の面接から`])}}
  if(!m){if(u.n==='tenki'&&wet)c-=9;if(u.n==='nami')c+=(rnd()-.5)*24}
  u.cond=cl(u.cond+c);u.calm=cl(u.calm+q+(S.sy.reg?.5:0)+(S.mi-u.since<6?Math.min(2,mbN())*1.5:0)+(S.tw.home?1:0)+(bt('care')?1:0)+(yp('life')?1:0)+moodN*.4+(S.up||0)/250+(u.cond<35?-3:0)-(u.calm-(m?BL.calmMet:BL.calmNot))*BL.calmBack); // 安心は、困りごとに合う環境があるかどうかで落ち着く先が変わる
  if(!u.done&&u.g.k==='time'){u.st=u.h>=6&&d>=4&&u.cond>=45&&t!=='rest'?u.st+1:Math.max(0,u.st-1);if(u.st>=4)goal(u,big)}
  if(!u.done&&u.g.k==='pro'&&u.s[u.g.s]>=75)goal(u,big);
  if(u.cond<=8||t!=='rest'&&rnd()<(BL.offAt-u.cond)/BL.offDiv){u.off=S.sy.sick?2:4;u.calm=cl(u.calm-6);u.act={t:'nai'};big.push({t:'off',u})}
  else if(u.calm<=4||rnd()<(BL.moveAt-u.calm)/BL.moveDiv){S.users.splice(S.users.indexOf(u),1);S.trust=cl(S.trust-3);big.push({t:'move',u})}}
 A.inc+=naiPay(naiSum);
 for(const j of[...S.jobs]){const end=()=>{S.jobs.splice(S.jobs.indexOf(j),1);S.users.forEach(u=>{if(u.act.j===j.id)u.act={t:'nai'}})};
  if(j.done>=j.need){A.inc+=j.pay+(j.done-j.need)*NAI*idx();A.done++;S.jd++;S.tot.jobs++;if(S.q&&j.g>=3)S.q.g3++;S.trust=cl(S.trust+(2+j.g*.7)*(1.1-S.trust/108));L.push([0,`「${K[j.k].n}」を納品。${yen(j.pay)}(月末に入金)`,'ok']);end()}
  else if(tn()>=j.due){const p=j.pay*j.done/j.need*.6;A.inc+=p;A.lt=(A.lt||0)+1;A.ln=(A.ln||0)+j.pay-p;S.trust=cl(S.trust-7);crew(j).forEach(u=>u.calm=cl(u.calm-4));L.push([0,`「${K[j.k].n}」が納期に間に合わず、${yen(p)}だけに`,'ng']);end()}}
 S.trust=cl(S.trust+nk('eigyo')*.6-.25+(S.tw.hiro?.3:0));S.weak=0;S.meet=meetMax();S.users.forEach(u=>u.mt=0);return{L,big,pop}}
/* 全部の事業所の1週間。所長がいない事業所は、施設長(留守番)が先に割りふる */
function runWeek(){const me=S.si,M=S.money;let bud=BUD[S.bd][1]-(S.bs||0);S.bs??=0;const R=each(i=>{if(i!==me){const a=S.money;manage(Math.max(0,bud));const u=a-S.money;bud-=u;S.bs+=u}return siteWeek()}),{L,big,pop}=R[me];let rep=null;
 R.forEach((r,i)=>{if(i===me)return;for(const b of r.big)if(b.t==='staff'||b.u.c&&(b.t==='job'||b.t==='goal'))big.push({...b,at:i});else sv(i).nw.push([b.t,b.u.nm])});
 if(S.w===4){rep=closeMonth(R.map(r=>r.big));S.bs=0;S.mi++;S.w=1;if(mon()===4)allS().forEach(s=>s.pay=Math.round(s.pay*1.03*10)/10);if(mon()===10){S.wage+=S.mi<12?56:45;rep.wageUp=S.wage}startMonth()}else{S.w++;S.wx=weather();if(S.q&&tn()===1)S.wait.push(mkCast('n'))}
 S.ev=!S.ev&&(!S.q||S.mi>0)&&rnd()<.42?mkEvent():null;
 if(rep){const c=S.users.filter(u=>u.done&&!u.off&&S.mi-(u.dn??S.mi)>=6);if(c.length&&S.mi-(S.tsu??-9)>=3){S.tsu=S.mi;if(S.ev)S.evh.pop();S.ev=c.length>1?{k:'minaoshi',us:c.slice(0,4).map(u=>u.id)}:{k:'tsugi',u:pick(c).id}};each(i=>{if(i===me)return;S.users.filter(u=>u.done&&!u.off&&S.mi-(u.dn??S.mi)>=6).slice(0,1).forEach(u=>{if(hope(u)==='staff')u.dn=S.mi;else EV.tsugi.v({u:u.id}).c[0][2]()})})} // 達成から半年: つぎの目標を話し合う
 return{L,big,pop,rep}}
/* 職員になる道(2.5): ここでの目標をかなえて1年以上たった人が、本人の希望でめざす。登用制度 → 実習 → 面接 → 職員。1か所の枠は、メンバー7人に1人(職員ばかりにならないように)。
   スコア表の「利用者を職員として登用する制度」にあたる。実習の長さと面接の通りやすさ、職員になったあとの効き目は、ゲームで決めたもの */
const LONG=12,mbN=()=>S.staff.filter(s=>s.mb).length,stfMax=()=>Math.ceil(S.users.length/7),longU=u=>u.done&&(u.g.k==='pro'||u.g.k==='time')&&S.mi-u.since>=LONG;
const noStf=u=>!longU(u)?'まだ':u.ns!=null&&S.mi-u.ns<LONG?'聞いた':S.users.some(o=>o.g.k==='staff')?'ほかの人':mbN()>=stfMax()?'枠':!S.sy.reg?'制度':'';
const wish=u=>!!u.c||(u.id*7+u.age+Math.floor(S.mi/12)*3)%10<6;
/* つぎの目標は、本人が先に言う。同じ人の答えは、聞きなおしても変わらない(dn=前の目標をかなえた月) */
const HOPE={job:['外の仕事も、見てみたいです','つぎは、ちがう会社で働いてみたいです'],pro:['ここで、新しいこともおぼえたいです','もう1つ、得意なことをふやしたいです'],stay:['いまの働き方が、気に入ってます','このまま、ここで続けたいです'],staff:['いつか、ここで職員になりたいです']},hopeQ=(u,h)=>HOPE[h][u.id%HOPE[h].length];
const nextG=(u,k)=>{const b=u.s.indexOf(Math.max(...u.s));if(k==='job'){const f=Object.keys(GO).filter(k=>GO[k][1]===b);return f.length?{k:f[u.id%f.length]}:null}const w=proS(u).filter(i=>u.s[i]<70).sort((x,y)=>u.s[y]-u.s[x])[0];return w!=null?{k:'pro',s:w}:null},goalNm=(u,k)=>{const g=nextG(u,k);return g&&(g.k==='pro'?`${SK[g.s]}の名人になる`:GO[g.k][0])};
const hope=(u,x)=>{if(!x&&!noStf(u)&&wish(u))return'staff';const r=(u.id*7+(u.dn??0)*3+u.age)%20,k=r<8?'job':r<15?'pro':'stay';return k!=='stay'&&!nextG(u,k)?'stay':k};
/* いっしょに計画を立てる: 新しい目標に足りない力が少しのびる(研修1週ぶんほど)。所長の予定を1つつかう */
const short=u=>(needs(u)||[[u.g.s,74]]).filter(([i,v])=>u.s[i]<v),planG=(u,k)=>{const m=newG(u,k);if(!u.done)for(const[i,v]of short(u))u.s[i]=Math.min(v,u.s[i]+BL.plan);return m};
/* その目標にした時に、計画でのびる力と、その大きさ */
const lackN=(u,k)=>{if(k==='stay')return[];const c={...u,s:[...u.s],act:{t:'nai'}};if(k==='staff')Object.assign(c,{g:staffG(c)});else c.g=nextG(c,k);return c.g?short(c).map(([i,v])=>[SK[i],Math.round(Math.min(BL.plan,v-c.s[i]))]).filter(x=>x[1]>0):[]};
function newG(u,k){if(k==='stay'){u.dn=S.mi+6;return`${u.nm}さんは、いまの働き方をつづけます`}const n=goalNm(u,k);if(k==='staff')aimStaff(u);else{u.g=nextG(u,k);u.done=0;u.sk=0}return`${u.nm}さんの新しい目標は「${k==='staff'?'ここで職員になる':n}」です`}
const staffG=u=>{const o=proS(u).sort((a,b)=>u.s[b]-u.s[a]);return{k:'staff',s:o[0],s2:o[1]}};
function aimStaff(u){u.g=staffG(u);u.done=0;u.sk=0}
function toStaff(u){S.users.splice(S.users.indexOf(u),1);const k=u.g.s===2?'shien':'shido',s={id:S.nid++,k,nm:u.nm,lk:{...u.lk},pay:ST[k][1],mb:1,n:u.n};if(u.c)s.c=u.c;S.staff.push(s);if(k==='shien')S.meet+=2;S.money+=25;S.tot.goal++;S.tot.st=(S.tot.st||0)+1;S.users.forEach(o=>o.calm=cl(o.calm+4));return s}
function goal(u,big){u.done=1;u.dn=S.mi;S.money+=25;S.tot.goal++;u.calm=cl(u.calm+20);big.push({t:'goal',u})}
/* 単価は最低賃金の上昇に合わせて見直される。内職は量が増えると単価が下がる(まちの内職には限りがある) */
const idx=()=>S.wage/1121,naiCap=()=>BL.naiCap+(S.eq.brand?BL.brandCap:0),naiPay=P=>(Math.min(P,naiCap())+Math.max(0,P-naiCap())*BL.naiOver)*NAI*(S.eq.brand?BL.brand:1)*idx();
const naiCrew=()=>here().filter(u=>u.act.t==='nai'),naiOf=u=>{const o=naiCrew().filter(x=>x!==u).reduce((a,x)=>a+expP(x,'nai'),0);return naiPay(o+expP(u,'nai'))-naiPay(o)};
const yen=v=>{const a=Math.round(Math.abs(v)*10)/10;return(v<-.04?'-':'')+(a>=100?Math.round(a).toLocaleString():a)+'万円'};

/* ---------- スコアと月末 ---------- */
/* 今月の見込み(いまの割りふりのまま進んだとき) */
function foreMonth(){let inc=S.acc.inc,wg=S.acc.wage,pd=S.acc.pd;const W=wph(),J=S.jobs.map(j=>({j,d:j.done,on:1})),U=here().map(u=>[u,u.act.t==='job'?J.find(x=>x.j.id===u.act.j):u.act.t==='nai'?'nai':null,5-missP(u)]);
 for(let k=tn();k<=S.mi*4+3;k++){let P=0;for(const[u,g,d]of U){pd+=d;wg+=d*(u.act.t==='rest'?u.h/2:u.h)*W;if(g&&g.on)g.d+=expP(u,g.j.k);else if(g)P+=expP(u,'nai')} // 納品したあとは、内職にもどる
 inc+=naiPay(P);
  for(const x of J)if(x.on){if(x.d>=x.j.need*.99){inc+=x.j.pay+Math.max(0,x.d-x.j.need)*NAI*idx();x.on=0}else if(k>=x.j.due){inc+=x.j.pay*x.d/x.j.need*.6;x.on=0}}}return{inc,wg,pd}}
function score(live=true){const A=S.acc,ah=A.pd?A.hours/A.pd:here().reduce((a,u)=>a+u.h,0)/Math.max(1,here().length),hp=HP.find(x=>ah>=x[0]-1e-6)[1];let h=S.hist.slice(-3);if(live){const f=foreMonth();h=[...S.hist,f.inc>=f.wg?'+':'-'].slice(-3)}while(h.length<3)h.unshift('-');const p8=n=>n>=5?15:n>=3?5:0;
 const it=[hp,PROD[h.join('')],p8(cnt(S.sy)),p8(cnt(S.tk)),S.reg>S.mi?10:0,S.plan===2?-50:0,S.know>S.mi?10:0];return{it,ah,h,sum:it.reduce((a,b)=>a+b,0)}}
function unit(sum){const b=BAND.find(x=>sum>=x[0]),r=sup()*7.5>=S.users.length?0:1;return{b,r,u:b[1+r],k:b[3+r]}}
const rent=()=>BL.rent+S.users.length*BL.run+Math.max(0,S.users.length-10)*BL.big+(S.eq.room1?BL.wall:0)+(S.eq.room2?BL.wall:0)-(S.eq.solar?10:0)+lc().rent;
function books(inc,wage,pd,sc){const grace=S.mi-S.mi0<3&&sc.sum<80,un=unit(grace?80:sc.sum),stl=S.al.filter(a=>a.st===1&&a.until>=S.mi).length,ben=pd*un.u/1e3,add=pd*un.k*Math.min(stl,BL.stl)/1e3,meal=nk('cook')?pd*.03:0,pay=S.staff.reduce((a,s)=>a+s.pay,0)+(S.boss?S.boss.pay:0),up=Math.max(0,sc.sum-S.best),bonus=up*2;
 return{grace,un,stl,ben,add,meal,pay,up,bonus,net:inc-wage+ben+add+meal-pay-rent()+bonus}}
const foreNet=(f=foreMonth(),sc=score())=>books(f.inc,f.wg,f.pd,sc).net,asLast=()=>S.w===1&&S.ln!=null&&S.tc!==S.mi,netAt=()=>asLast()?S.ln:foreNet(),nets=()=>each(netAt),foreAll=()=>nets().reduce((a,b)=>a+b,0)-hq(),foreAllM=()=>each(foreMonth).reduce((a,f)=>({inc:a.inc+f.inc,wg:a.wg+f.wg,pd:a.pd+f.pd}));
function closeSite(big,away){const A=S.acc,b0=big.length;S.hist.push(A.inc>=A.wage?'+':'-');
 for(const a of S.al)if(a.st===0&&S.mi-a.mi>=6){const p=.42+a.u.calm/500+(nk('jc')?.2:0)+(S.tw.cen?.12:0)+(yp('skill')?.12:0);if(rnd()<p){a.st=1;a.until=S.mi+11;S.tot.settle++;big.push({t:'settle',u:a.u})}else{a.st=2;const u=a.u;S.tot.back=(S.tot.back||0)+1;u.sk=0;u.bk=S.mi;u.act={t:'nai'};u.cond=62;u.calm=60;u.off=0;S.wait.push(u);big.push({t:'back',u})}}
 if(away)big.slice(b0).forEach(b=>S.nw.push([b.t,b.u.nm]));
 const sc=score(false),B=books(A.inc,A.wage,A.pd,sc),{grace,un,ben,stl,add,meal,pay,up,bonus,net}=B;if(up)S.best=sc.sum;S.money+=net;S.ln=net;S.lb=[A.inc,A.wage,ben,add,meal,bonus,pay,rent()];
 let ask=0;const pk=S.plan&&S.plan<3&&S.hist.slice(-1)[0]==='+'?1:0;if(S.plan===1){S.plan=2}if(!S.plan&&S.hist.length>=3&&S.hist.slice(-3).join('')==='---'){S.plan=1;ask=1}if(S.plan&&S.hist.slice(-1)[0]==='+')S.plan=0;
 if(S.al.length>12)S.al=S.al.filter((a,i)=>a.u.c||a.st===0||a.st===1&&a.until>=S.mi||i>=S.al.length-12);S.tot.wage+=A.wage;S.tot.um+=S.users.length;const nw=S.nw;S.nw=[];return{i:S.si,loc:S.loc,inc:A.inc,wage:A.wage,ben,add,meal,stl,pay,rent:rent(),bonus,up,net,sc,un,grace,done:A.done,lt:A.lt||0,lo:A.ln||0,n:S.users.length,ask,pk,nw,full:S.wait.length&&room()<1?S.wait.length:0}}
/* 法人ぜんたいの月末。点数の細かい話は、所長がいる事業所のもの */
/* 年度末の賞与(2.5)。会計の基準では、仕事のもうけは賃金として払い、のこせるのは積立(収入の10%まで)だけ。ゲームでは2年目から、積立を5%として、のこりを3月に分ける。資金が150万円を切るときは、その分だけ減らす */
const bonusOf=()=>Math.floor(Math.max(0,Math.min((S.pr||0)-BL.res*(S.pi||0),S.money-150)));
function payBonus(){const v=bonusOf(),n=allU().length;if(v<1||!n)return 0;S.money-=v;S.tot.wage+=v;S.yb.bn=(S.yb.bn||0)+v;const k=Math.min(6,v/n/14*6);allU().forEach(u=>u.calm=cl(u.calm+k));return v}
function closeMonth(bigs){const m0=S.m0,mv=S.money,me=S.si,P=each(i=>closeSite(bigs[i],i!==me)),r={...P[S.si],mi:S.mi,m:mon(),y:yr(),other:mv-m0,hq:hq(),P};for(const k of['inc','wage','ben','add','meal','pay','rent','bonus','net','done','lt','lo'])r[k]=P.reduce((a,p)=>a+p[k],0);r.net-=r.hq;S.money-=r.hq;r.avg=r.wage/Math.max(1,allU().length);r.top=Math.max(...P.map(p=>p.sc.sum));
 S.pr=(S.pr||0)+r.inc-r.wage;S.pi=(S.pi||0)+r.inc;r.pb=0;if(r.m===3){if(S.mi>=12){r.pn=allU().length;r.pc=S.money-150<(S.pr||0)-BL.res*(S.pi||0);r.pb=payBonus()}S.pr=S.pi=0}
 r.aid=0;if(S.money<0&&!S.aid){S.aid=1;r.aid=100;S.money+=100}S.m0=S.money;S.red=S.money<0?S.red+(r.net>0?0:1):0; /* 資金が0を切っていても、その月の収支が黒字なら、立て直しの途中として数えない */r.money=S.money;r.over=S.red>=3;
 S.rec.push({s:Math.round(P.reduce((a,p)=>a+p.sc.sum,0)/P.length),m:Math.round(S.money),n:allU().length,p:Math.round(r.net*10)/10,c:Math.round(allU().reduce((a,u)=>a+u.calm,0)/Math.max(1,allU().length))});if(S.rec.length>36)S.rec.shift();r.yr=r.m===3&&!r.over?yearEnd(r):null;
 if(S.q){S.q.me={inc:r.inc,wg:r.wage,sc:r.top,ok:P.filter(p=>p.net>0).length};r.g=goalOf();r.ok=S.q.gd;r.side=sideCheck(1);r.goal=goalCheck(1);r.ok=r.ok||!!r.goal;S.q.me=null}return r}

/* ---------- 1年のまとめ ---------- その年だけの成績でメダルを決める(1年目と2年目からで目標がちがう) */
const yb0=()=>({mi:S.mi,job:S.tot.job,settle:S.tot.settle,back:S.tot.back||0,goal:S.tot.goal,wage:S.tot.wage,um:S.tot.um,jobs:S.tot.jobs,bn:0});
const MEDAL={job:['目標','それぞれの目標がかなう場所'],keep:['定着','長くつづく縁'],wage:['賃金','給料日が待ちどおしい'],score:['スコア','評価ぴか一'],calm:['安心','ほっとできる場所'],black:['経営','土台がしっかり']};
const YNAME=['これからの事業所','こつこつの事業所','あたたかい事業所','たよれる事業所','まちの人気事業所','地域のお手本','日本一しあわせな作業所'];
function medals(y,d){const y1=y<2,w=y1?AVGW:Math.round(145*(1+.03*(y-2)))/10,f=d.f??1,j=y1?5:Math.max(3,Math.ceil(Math.max(5,d.n)*f)),bk=Math.max(1,Math.ceil((y1?7:10)*f));
 return[['job',d.dj,j,`就職した人と、ここでの目標をかなえた人 あわせて${j}人以上`],['keep',y1?d.settle:d.kr,y1?1:75,y1?'就職から6か月続いた人 1人以上':'6か月続いた割合 75%以上'],['wage',d.avg,w,y1?'平均賃金が全国(月9.1万円)より上':`平均賃金 月${w}万円以上`],['score',d.sc,y1?130:150,`3月のスコア${S.sites.length>1?'(全事業所の平均)':''} ${y1?130:150}点以上`],['calm',d.calm,y1?65:88,`安心の年平均 ${y1?65:88}以上`],['black',d.black,bk,`黒字の月 ${bk}か月以上`]].map(([k,v,t,n])=>({k,v,t,n,ok:v>=t-1e-6}))}
/* 今年度のここまでの成績。mi=何か月目まで締めたか */
function yearData(mi=S.mi){const b=S.yb,T=S.tot,k=mi-b.mi,R=k>0?S.rec.slice(-Math.min(12,k)).filter(x=>x.p!=null):[],um=T.um-b.um,st=T.settle-b.settle,bk=(T.back||0)-b.back,y=Math.floor((mi-1)/12)+1,U=allU(),bn=b.bn||0,base=um?(T.wage-b.wage-bn)/um:0,miss=Math.min(12,Math.max(0,k))-R.length+b.mi%12;
 return{y:Math.max(1,k>0?y:yr()),k,n:k>0?Math.round(um/k):U.length,job:T.job-b.job,dj:T.job-b.job+T.goal-b.goal,f:(12-miss)/12,settle:st,kr:st+bk?Math.round(st/(st+bk)*100):0,goal:T.goal-b.goal,jobs:T.jobs-b.jobs,avg:um?Math.round((base+bn*k/um/12)*10)/10:0,base,sc:k>0?S.rec.at(-1).s:0,calm:R.length?Math.round(R.reduce((a,x)=>a+x.c,0)/R.length):Math.round(U.reduce((a,u)=>a+u.calm,0)/Math.max(1,U.length)),black:R.filter(x=>x.p>0).length,money:Math.round(S.money),sites:S.sites.length,part:miss>0?1:0,yp:S.yp}}
/* 方針の目標 */
function ypGoal(d,p=S.yp){if(!p)return null;const[,,,k,f]=YP[p],m=medals(d.y,d).find(m=>m.k===k),t=p===S.yp&&S.yg||(k==='wage'?(a=>a>0?Math.min(m.t,Math.round(a*BL.wgUp*10)/10):m.t)(S.yrs.at(-1)?.avg):k==='job'?Math.min(Math.ceil(m.t*f-1e-6),Math.max(3,Math.ceil((S.yrs.at(-1)?.dj??99)*1.2-1e-6))):Math.ceil(m.t*f-1e-6));return{k,t,v:m.v,ok:m.v>=t-1e-6,n:{job:`1年で${t}人が、就職か、ここでの目標をかなえる`,keep:`就職から6か月続いた割合 ${t}%以上`,wage:`平均賃金 月${t}万円以上`,calm:`安心の年平均 ${t}以上`}[k],u:{job:'人',keep:'%',wage:'万円',calm:''}[k]}}
function yearEnd(r){const d=yearData(r.mi+1),M=medals(d.y,d),n=M.filter(m=>m.ok).length,best=M.filter(m=>m.ok).sort((a,c)=>c.v/c.t-a.v/a.t)[0],pv=S.yrs.at(-1),pg=ypGoal(d);d.md=M.filter(m=>m.ok).map(m=>m.k);d.nm=n===6&&d.sites>=5?'まちじゅうの「行ってきます」':n===6&&d.sites>=3?'まちをささえる法人':YNAME[n];d.st=best?best.k:null;d.win=pg&&pg.ok?1:0;
 if(d.win)S.money+=YPAY;S.yrs.push(d);if(S.yrs.length>30)S.yrs.shift();S.yb=yb0();S.yb.mi=r.mi+1;S.yp=S.yg=null;return{...d,M,pv,pg}}
/* いっしょに続ける作業所。3年目から、閉まりそうな作業所の相談が1つずつ来る。もうけにはならない、終盤のお金の使い道
   [名前, 働いている人数, 相談のわけ, 手をつないだあと]。むこうの人が主役で、助けてもらう側・助ける側に分けない */
const TIE=[
 ['となり町の「ひだまり工房」',14,'建物が古くなり、直すお金がありません。','工房から、来月のシフト表の写しが届きました。すみに小さく「来月がある」と書いてあります。'],
 ['山あいの「きのこの家」',11,'所長が体をこわし、あとをつぐ人が見つかりません。','新しい所長は、そこで10年働いてきた支援員さんです。前の所長は、週に1日、きのこを見に来ます。'],
 ['駅裏の「ミシンの音」',16,'いちばん大きな取引先の工場が、なくなりました。','うちに来た袋物の仕事を、むこうにお願いしました。ぬい目がまっすぐで、武田さんがだまりました。'],
 ['海ぞいの「しおかぜ」',12,'大雨で、機械がぜんぶ水につかりました。','2か月で再開しました。入り口の柱に、水が来た高さの線が引いてあります。線の上に、つぎの置き場所が決まりました。'],
 ['団地の「あさひ作業所」',18,'職員がつぎつぎにやめて、所長ひとりになりました。','職員が3人入り、所長は半年ぶりに休みました。メンバーの人が、留守番の表を作ってくれたそうです。'],
 ['川上の「みずくるま」',13,'仕事の単価が下がり、賃金をはらうと何も残りません。','いっしょに、値段の相談に回りました。断られた所もあります。3つの会社が、上げてくれました。'],
 ['古い学校の「ことり文庫」',10,'つぎに近い作業所まで、バスで1時間半かかる町です。','朝のバスが、今日も3人を乗せてきます。「近いから、来られるんです」'],
 ['半島の「ともしび」',15,'相談できる相手が、どこにもいませんでした。','電話が来るようになりました。先週は、うちが相談しました。むこうのほうが、くわしかったので。']];
const tieN=()=>Math.min(TIE.length,S.tot.help||0),tieCost=()=>2000+500*tieN(),tieOk=()=>S.mi>=24&&tieN()<TIE.length,tieP=()=>TIE.slice(0,tieN()).reduce((a,t)=>a+t[1],0);
function tie(){if(!tieOk()||S.money<tieCost())return null;const t=TIE[tieN()];S.money-=tieCost();S.tot.help=tieN()+1;each(()=>S.trust=cl(S.trust+10));diary(`${t[0]}と手をつないだ`);return t}
const tieEnd=()=>[['','本部の会議室に、県の地図がはってあります。'],['k','赤い印は、閉まるかもしれない作業所だった。……ぜんぶ、外れた。'],['t','8か所か。よくまあ。'],['m',`${tieP()}人ぶんの「行ってきます」ですね。`],['k','数えたのか。'],['m','部長のまねです。','hap'],['k','ひとつ、言っておく。助けたのは、こちらだけではない。むこうの知恵で、うちの書類は3枚へった。'],['t','困ったときに電話できる相手が、8か所ふえたってことだ。'],['k','つぎにうちが困ったら、こちらから電話する。……遠慮はするな。'],['m','はい。遠慮なく、します。','hap']];
/* 年度末、余ったお金の使い道(500万円は手もとに残す)。特別手当はつぎの年の平均賃金に入る */
const SPK=500;
function spendOpts(){const y=S.yrs.at(-1);if(!y||S.sp===S.mi||S.mi%12||S.w!==1)return[];const w=Math.round((y.base||y.avg)*allU().length);
 return[['b1','特別手当を1か月分',w,'全員の安心 +6','来年の平均賃金 約+8%'],['b3','特別手当を3か月分',w*3,'全員の安心 +12、調子 +6','来年の平均賃金 約+25%'],...(tieOk()?[['help','閉まりそうな作業所と手をつなぐ',tieCost(),TIE[tieN()][0]+'が続けられる','どの事業所も信用 +10']]:[])].filter(x=>S.money-x[2]>=SPK)}
function spend(k){const o=spendOpts().find(x=>x[0]===k);if(!o)return false;S.sp=S.mi;if(k==='help')tie();else{S.money-=o[2];S.tot.wage+=o[2];S.yb.bn=(S.yb.bn||0)+o[2];const b=k==='b3';allU().forEach(u=>{u.calm=cl(u.calm+(b?12:6));if(b)u.cond=cl(u.cond+6)});diary(`みんなに特別手当 ${b?3:1}か月分`)}return o}
const yearAsk=()=>S.mi>=12&&S.w===1&&mon()===4&&!S.yp;
function setYear(k){if(!YP[k]||!yearAsk())return false;S.yg=ypGoal(yearData(),k).t;S.yp=k;if(k==='wage'||k==='skill')each(()=>S.offers.forEach(o=>o.pay=Math.round(o.pay*(k==='wage'?10.8:9.6))/10));diary(`${yr()}年目は「${YP[k][0]}」`);return true}
/* 今月の見込みの内わけ(全部の事業所)。月の1週目は、施設長がまだ割りふっていないので、ほかの事業所は先月の結果を使う(netAt と同じ) */
function foreBooks(){const P=each(i=>{if(asLast()&&S.lb){const[inc,wage,ben,add,meal,bonus,pay,rn]=S.lb;return{i,loc:S.loc,inc,wage,ben,add,meal,bonus,pay,rent:rn,net:S.ln,last:1}}const f=foreMonth(),sc=score(),b=books(f.inc,f.wg,f.pd,sc);return{i,loc:S.loc,inc:f.inc,wage:f.wg,ben:b.ben,add:b.add,meal:b.meal,bonus:b.bonus,pay:b.pay,rent:rent(),net:b.net,...(d=>d?{inc:f.inc+d,net:S.ln,last:1}:{})(asLast()?S.ln-b.net:0)}}),r={P,hq:hq()};for(const k of['inc','wage','ben','add','meal','bonus','pay','rent','net'])r[k]=P.reduce((a,p)=>a+p[k],0);r.net-=r.hq;return r}

/* ---------- できごと ---------- */
const all=(f,v)=>S.users.forEach(u=>u[f]=cl(u[f]+v));
/* 「◯◯の名人になる」に選べる力。疲れやすい人・車いすの人に、ゲームが「たいりょく」を割りあてない */
const proS=u=>[0,1,2,3].filter(i=>i!==3||!['tsukare','kuruma'].includes(u.n));
const EV={
 minaoshi:{ok:()=>0,v:e=>{const L=e.us.map(i=>S.users.find(u=>u.id===i)).filter(u=>u&&u.done);if(!L.length)return null;let st=0;const hs=L.map(u=>{const h=hope(u);return h==='staff'&&st++?hope(u,1):h});return{u:L.length>1?null:L[0],t:'支援計画の見直しの日',b:'目標をかなえて半年の人に、これからを聞きました。',l:L.map((u,i)=>[u.nm+'さん',hopeQ(u,hs[i])]),c:[...[['本人たちにまかせて、応援する','みんなの希望が、つぎの目標に。安心 +8',8,newG],...(L.some((u,i)=>lackN(u,hs[i]).length)?[['いっしょに計画を立てる',`おなじ目標で、${[...new Set(L.flatMap((u,i)=>lackN(u,hs[i]).map(x=>x[0])))].join('・')} 最大+${BL.plan}、安心 +3。予定を1つつかう(のこり${S.act}回)`,3,planG]]:[])].map(([a,b,q,f])=>[a,b,()=>{if(f===planG)S.act=Math.max(0,S.act-1);return L.map((u,i)=>{u.calm=cl(u.calm+q);f(u,hs[i]);return`${u.nm}さんは「${u.done?'いまの働き方':u.g.k==='staff'?'ここで職員になる':goalText(u)}」`}).join('、')+'。それぞれの希望です'}]),['いまのままで、もう少し','安心 +4。1年後にまた話す',()=>{L.forEach(u=>{u.dn=S.mi+6;u.calm=cl(u.calm+4)});return'あせらず、また聞くことにしました'}]]}}},
 kouan:{ok:()=>here().length>4,mk:()=>({u:pick(here()).id,x:ri(0,2)}),v:e=>{const u=who(e),x=[['材料の箱、ドアの横に置いたら、歩く回数が半分になると思うんです','歩く回数が、ほんとうに半分になりました','ドアが開かなくなったので戻しました'],['道具に、名前じゃなくて色のシールを貼りませんか','さがす時間が、ほとんどなくなりました','色の名前で言い合いになったので、番号に変えました'],['朝礼、立ってやるのをやめませんか。座ったままで','座ってみたら、話す人がふえました','眠くなる人が続出したので、週に1回だけにしました']][e.x??0];return u&&{u,t:'メンバーからの提案',b:`${u.nm}さん「${x[0]}」`,c:[['さっそく、やってみる','うまくいけば、みんなの調子 +4。どちらでも本人の安心 +6',()=>{u.calm=cl(u.calm+6);if(rnd()<.7){all('cond',4);return x[1]}return x[2]+'。「言ってみてよかったです」'}],['みんなの意見も聞いてから','みんなの安心 +2',()=>{all('calm',2);return'ほかの案も、3つ出ました'}]]}}},
 kazoku:{ok:()=>here().length,mk:()=>({u:pick(here()).id}),v:e=>{const u=who(e);return u&&{u,t:'家族からの電話',b:`${u.nm}さんのご家族から「そちらで、ちゃんとやれていますか」と電話がありました。`,c:[['本人に聞いてから、かけ直す',u.nm+'さんの安心 +7',()=>{u.calm=cl(u.calm+7);return`「自分で話します」と、${u.nm}さんが電話をかけました`}],['元気ですよ、とだけ伝える','本人がどう思うかは、わからない',()=>rnd()<.5?(u.calm=cl(u.calm+2),'「聞かれたら、そう言っておいてください」とのことでした'):(u.calm=cl(u.calm-6),'「わたしのことは、わたしに聞いてください」。……そのとおりです')]]}}},
 zangyo:{ok:()=>S.jobs.some(j=>j.done<j.need*.8&&crew(j).length),mk:()=>({j:pick(S.jobs.filter(j=>j.done<j.need*.8&&crew(j).length)).id}),v:e=>{const j=S.jobs.find(x=>x.id===e.j);return j&&{t:'きりのいいところまで',b:`「${K[j.k].n}」の組が、「今日だけ、あと1時間やりたい」と言っています。`,c:[['時間どおりに、終わりにする','入っている人の調子 +4',()=>{crew(j).forEach(u=>u.cond=cl(u.cond+4));return'「つづきは明日の楽しみですね」'}],['1時間だけ。手当も出す','3万円。作業量が15%進む。入っている人の調子 -4',()=>{S.money-=3;j.done=Math.min(j.need-1,j.done+j.need*.15);crew(j).forEach(u=>u.cond=cl(u.cond-4));return'きりのいいところまで、進みました'}]]}}},
 shuzai:{ok:()=>S.trust>35,v:()=>({t:'新聞の取材',b:'まちの新聞から「働くようすを記事にしたい」と連絡がありました。',c:[['受ける。写真は「いい」と言った人だけ','予定を1つつかう。信用 +6、来月の入所希望 +1人',()=>{S.act=Math.max(0,S.act-1);S.trust=cl(S.trust+6);S.visit=1;return'写っているのは、手もとと、笑い声の出そうな背中でした'}],['仕事と製品のことだけ、話す','信用 +3、みんなの安心 +1',()=>{S.trust=cl(S.trust+3);all('calm',1);return'「箱の角がきれい」という見出しになりました'}],['今回はことわる','変化なし',()=>'「また声をかけます」とのことでした']]})},
 koushin:{ok:()=>here().length,mk:()=>({u:pick(here()).id}),v:e=>{const u=who(e);return u&&{u,t:'受給者証の期限',b:`${u.nm}さんの受給者証が、今月で切れます。更新の書類は、字が小さくて、量も多めです。`,c:[['いっしょに窓口へ行く','予定を1つつかう。安心 +8',()=>{S.act=Math.max(0,S.act-1);u.calm=cl(u.calm+8);return'30分で終わりました。帰りに、つぎの期限を手帳に書きました'}],['書き方のメモを作って渡す','4人に1人は、まちがいがあって出直しに。調子 -8',()=>rnd()<.75?(u.calm=cl(u.calm+4),'「このメモ、来年も使います」'):(u.cond=cl(u.cond-8),'はんこの場所がちがって、もう一度行くことになりました')]]}}},
 atsui:{ok:()=>[7,8].includes(mon()),v:()=>({t:'きびしい暑さ',b:'今日の最高気温は37度の予報です。',c:[['冷房を強めて、休憩をふやす','4万円。みんなの調子 +3',()=>{S.money-=4;all('cond',3);return'麦茶のやかんが、3回からになりました'}],['始まりを1時間早くする',S.sy.flex?'調子 +3。朝がゆっくりな人は、いつもの時間でいい':'調子 +2。朝がゆっくりな人は 安心 -6',()=>{all('cond',S.sy.flex?3:2);if(!S.sy.flex)S.users.forEach(u=>{if(u.n==='asa')u.calm=cl(u.calm-6)});return'すずしいうちに、だいぶ進みました'}]]})},
 taifu:{ok:()=>[9,10].includes(mon()),v:()=>({t:'台風が近づいています',b:'明日の昼から、電車が止まるかもしれません。',c:[['早めに、お休みと決める','今週の成果 -20%、みんなの調子 +4',()=>{S.weak=1;all('cond',4);return'決まるのが早いと、それだけで安心する人がいます'}],['来られる人だけで進める',S.sy.home?'在宅勤務があるので、成果はそのまま':'みんなの調子 -4',()=>{if(S.sy.home)return'家からの「おはようございます」が、つぎつぎにとどきました';all('cond',-4);return'帰りの電車が、混みました'}]]})},
 kinjo:{ok:()=>S.jobs.length,v:()=>({t:'近所の人からの相談',b:'「朝のトラックの音で、赤ちゃんが起きてしまって」と、となりの家の人が来ました。',c:[['荷物の時間を、10時からにする','今週の成果 -20%、信用 +5',()=>{S.weak=1;S.trust=cl(S.trust+5);return'つぎの日、「よく寝ました」と教えてくれました'}],['事情を話して、あやまる','予定を1つつかう。信用 +2',()=>{S.act=Math.max(0,S.act-1);S.trust=cl(S.trust+2);return'トラックは、台車で静かに運ぶことになりました'}]]})},
 jinji:{ok:()=>S.mi>3&&here().some(u=>u.act.t==='shu'||ready(u)),v:()=>({t:'会社の人事の人が来た',b:'「障害のある方の採用を考えています。何から始めればいいですか?」',c:[['まず、職場を見せてもらう','予定を1つつかう。就活中の人の進み +20%',()=>{S.act=Math.max(0,S.act-1);S.users.forEach(u=>{if(u.act.t==='shu'&&u.g.k!=='staff')u.sk+=20});return'入口の段差と、休憩室の明かりのことを話してきました'}],['うちの仕事を見てもらう','信用 +4、みんなの安心 +1',()=>{S.trust=cl(S.trust+4);all('calm',1);return'「教わることのほうが多かったです」と帰っていきました'}]]})},
 kiroku:{ok:()=>S.mi>2&&S.staff.length>1,mk:()=>({s:pick(S.staff).id}),v:e=>{const s=S.staff.find(x=>x.id===e.s);return s&&{s,t:'終わらない記録',b:`${s.nm}さん「支援の記録が、毎日30分ずつたまっていくんです」`,c:[['書く欄をへらす','予定を1つつかう。面談 +2回',()=>{S.act=Math.max(0,S.act-1);S.meet+=2;return'同じことを3か所に書いていました。1か所になりました'}],['手伝いをたのむ','5万円。みんなの安心 +2',()=>{S.money-=5;all('calm',2);return'たまっていた2週間分が、きれいになりました'}]]}}},
 kyuryo:{ok:()=>S.w>=3&&here().length,mk:()=>({u:pick(here()).id}),v:e=>{const u=who(e);return u&&{u,t:'給料日の話',b:`${u.nm}さんが、給料明細を2回見てから、そっとしまいました。「ほしかったもの、来月で買えます」`,c:[['なにを買うのか、聞いてみる',u.nm+'さんの安心 +6',()=>{u.calm=cl(u.calm+6);return pick(['「自転車です。色は、もう決めてます」','「自分用の、いい枕です」','「母と行く、温泉の切符です」','「内緒です」と、笑っていました'])}],['明細の見方を、みんなで確かめる','みんなの安心 +2',()=>{all('calm',2);return'「この差し引かれてるの、何ですか」。いい質問が、7つ出ました'}]]}}},
 nesage:{ok:()=>S.jobs.length,mk:()=>({j:pick(S.jobs).id}),v:e=>{const j=S.jobs.find(x=>x.id===e.j);return j&&{t:'単価の相談',b:`${j.by}から「${K[j.k].n}を1割安くしてほしい」と連絡がありました。`,c:[['受け入れる','報酬 -10%、信用 +4',()=>{j.pay=Math.round(j.pay*9)/10;S.trust=cl(S.trust+4);return'関係は良くなりました'}],['原価を見せて話す','信用が高いほど通りやすい',()=>rnd()*100<45+S.trust*.5?'納得してもらえました。単価はそのままです':(j.pay=Math.round(j.pay*8.5)/10,'交渉は不調。15%下がりました')]]}}},
 motto:{ok:()=>here().some(u=>u.cond>65&&u.h<7),mk:()=>({u:pick(here().filter(u=>u.cond>65&&u.h<7)).id}),v:e=>{const u=who(e);return u&&{u,t:'もう少し働きたい',b:`${u.nm}さん「最近、調子がいいんです。時間をのばせますか?」`,c:[['1時間のばす',`1日${u.h+1}時間に。安心 +8`,()=>{u.h++;u.calm=cl(u.calm+8);return u.nm+'さんは、うれしそうです'}],['いまのペースを守る','調子 +4',()=>{u.cond=cl(u.cond+4);return'まずは続けることを大切にします'}]]}}},
 tsukareta:{ok:()=>here().some(u=>u.cond<50&&u.h>3),mk:()=>({u:pick(here().filter(u=>u.cond<50&&u.h>3)).id}),v:e=>{const u=who(e);return u&&{u,t:'少し疲れています',b:`${u.nm}さん「がんばりたいけど、最近ちょっとしんどくて」`,c:[['1時間へらす',`1日${u.h-1}時間に。調子 +8、安心 +5`,()=>{u.h=Math.max(S.sy.short?3:4,u.h-1);u.cond=cl(u.cond+8);u.calm=cl(u.calm+5);return'ほっとした表情になりました'}],['今週は休んでもらう','調子 +12。今週は仕事に入らない',()=>{u.cond=cl(u.cond+12);u.act={t:'rest'};return'ゆっくり休んでもらいます'}]]}}},
 ikichigai:{ok:()=>here().length>3,mk:()=>{const a=pick(here());return{u:a.id,o:pick(here().filter(x=>x!==a)).id}},v:e=>{const u=who(e),o=S.users.find(x=>x.id===e.o);return u&&o&&{u,t:'ちょっとした行きちがい',b:`${u.nm}さんと${o.nm}さんの間で、言葉の受け取り方がずれたようです。`,c:[['間に入って話をきく','面談を1回つかう。2人の安心 +6',()=>{S.meet=Math.max(0,S.meet-1);[u,o].forEach(x=>x.calm=cl(x.calm+6));return'おたがいの気持ちがわかりました'}],['席をはなして様子を見る','2人の調子 -4',()=>{[u,o].forEach(x=>x.cond=cl(x.cond-4));return'少し時間をおくことにしました'}]]}}},
 kengaku:{ok:()=>1,v:()=>({t:'支援学校から見学の相談',b:'「卒業後の進路に、見学させてもらえますか?」',c:[['よろこんで受ける','来月の入所希望 +1人、信用 +3、みんなの調子 -2',()=>{S.visit=1;S.trust=cl(S.trust+3);all('cond',-2);return'生徒さんは目をかがやかせていました'}],['いそがしいので、またの機会に','変化なし',()=>'ていねいにお断りしました']]})},
 kowareta:{ok:()=>S.eq.mach||S.eq.pc||S.eq.oven,v:()=>({t:'機械が止まった',b:'朝から機械の調子が悪いようです。',c:[['すぐに修理をよぶ','8万円',()=>{S.money-=8;return'午前中に直りました'}],['手作業でしのぐ','今週の成果 -20%',()=>{S.weak=1;return'みんなで工夫して乗り切ります'}]]})},
 sashiire:{ok:()=>1,v:()=>({t:'ご近所から差し入れ',b:`となりの${pick(['八百屋さん','お寺','おばあさん'])}が、${mon()>5&&mon()<10?'すいか':mon()>9?'みかん':'いちご'}をひと箱くれました。`,c:[['みんなでいただく','みんなの調子 +5、信用 +1',()=>{all('cond',5);S.trust=cl(S.trust+1);return'休憩時間がにぎやかになりました'}]]})},
 shido:{ok:()=>S.mi>2,v:()=>({t:'運営指導のお知らせ',b:'市役所の担当者が、書類と職員の配置を確認に来ます。',c:[['書類をそろえて待つ','所長の予定を1つつかう',()=>{S.act=Math.max(0,S.act-1);S.trust=cl(S.trust+5);return'指摘なし。信用 +5'}],['ふだんのまま受ける','職員に余裕があれば問題なし',()=>sup()*7.5>=S.users.length?(S.trust=cl(S.trust+2),'大きな指摘はありませんでした。信用 +2'):(S.money-=12,'書類の不備で返還。12万円')]]})},
 sasoi:{ok:()=>S.mi>3&&S.staff.some(s=>!s.c&&!s.mb)&&rnd()<(S.tk.t5?.2:.7),mk:()=>({s:pick(S.staff.filter(s=>!s.c&&!s.mb)).id}),v:e=>{const s=S.staff.find(x=>x.id===e.s);return s&&{s,t:'職員からの相談',b:`${ST[s.k][0]}の${s.nm}さん「ほかの事業所から誘われていて、迷っています」`,c:[['待遇を見直す','給料 +2万円/月',()=>{s.pay+=2;return'「ここで続けます」と言ってくれました'}],['気持ちよく送り出す',ST[s.k][0]+'が1人へる',()=>{S.staff.splice(S.staff.indexOf(s),1);all('calm',-3);return'お世話になりました'}]]}}},
 matsuri:{ok:()=>[7,8,11,12].includes(mon()),v:()=>({t:mon()<9?'夏まつりに出店しませんか':'冬の市に出店しませんか',b:'商店街から、お店を出さないかと声がかかりました。',c:[['みんなで出る','5万円。調子 +6、安心 +4、信用 +4',()=>{S.money-=5;all('cond',6);all('calm',4);S.trust=cl(S.trust+4);return'完売! 大きな自信になりました'}],['今回は見送る','変化なし',()=>'来年の楽しみにとっておきます']]})},
 tokkyu:{ok:()=>S.jobs.length<jobMax(),mk:()=>{const o=mkJob(1);o.wk=2;o.max=5;o.need=Math.round(o.need*.5/5)*5+20;o.pay=Math.round(o.need*PRICE[o.g]*idx()*ypPay()*13.5)/10;return{o}},v:e=>({t:'特急の仕事',b:`${e.o.by}から「2週間で${K[e.o.k].n}をお願いできませんか」。作業量${e.o.need}で${yen(e.o.pay)}と、割りのいい話です。`,c:[['引き受ける','納期は来週まで',()=>{const j=e.o;j.due=tn()+1;S.jobs.push(j);return'仕事の一覧に加えました'}],['今回はお断りする','変化なし',()=>'無理のない範囲で受けましょう']]})},
 tanjobi:{ok:()=>here().length,mk:()=>({u:pick(here()).id}),v:e=>{const u=who(e);return u&&{u,t:`${u.nm}さんの誕生日`,b:'今日は特別な日です。どうお祝いしますか?',c:[['ケーキでお祝い','1万円。みんなの安心 +4',()=>{S.money-=1;all('calm',4);return'おめでとうございます!'}],['寄せ書きをおくる',u.nm+'さんの安心 +10、みんなの調子 +3',()=>{u.calm=cl(u.calm+10);all('cond',3);return'宝物にしますと言ってくれました'}]]}}},
 kaze:{ok:()=>[12,1,2].includes(mon()),v:()=>({t:'感染症が流行中',b:'近くの学校が学級閉鎖になりました。',c:[['消毒と早めの帰宅','今週の成果 -20%',()=>{S.weak=1;return'元気に乗り切れそうです'}],['いつもどおり進める','半分の確率で、みんなの調子 -10',()=>rnd()<.5?(all('cond',-10),'何人か体調をくずしました'):'だれもかからずにすみました']]})},
 tsugi:{ok:()=>0,v:e=>{const u=who(e);if(!u||!u.done)return null;const h=hope(u),o=['job','pro'].filter(k=>k!==h&&goalNm(u,k)).slice(0,1);return{u,t:'つぎの目標を話し合う',b:'目標を達成して半年。これからのことを聞きました。',l:[[u.nm+'さん',hopeQ(u,h)+(noStf(u)==='制度'&&wish(u)?'……いつか、ここで職員にも':'')],...(noStf(u)==='制度'&&wish(u)?[['','「職員への登用制度」があると、職員をめざせます']]:[])],c:[[h==='stay'?'その希望を、応援する':'本人にまかせて、応援する',h==='staff'?'実習と面接のあと、職員に。安心 +8':h==='stay'?'いまの働き方をつづける。安心 +10':`目標「${goalNm(u,h)}」。安心 +8`,()=>{u.calm=cl(u.calm+(h==='stay'?10:8));return newG(u,h)}],...(q=>q.length?[['いっしょに計画を立てる',`おなじ目標で、${q.map(([n,v])=>`${n} +${v}`).join('、')}、安心 +3。予定を1つつかう(のこり${S.act}回)`,()=>{S.act=Math.max(0,S.act-1);u.calm=cl(u.calm+3);return planG(u,h)}]]:[])(lackN(u,h)),...o.map(k=>[k==='job'?'外の仕事を、すすめてみる':'新しい力をつけることを、すすめてみる',`目標「${goalNm(u,k)}」。半々で、ことわられて本人の希望に`,()=>rnd()<.5?`「それも、いいですね」。${newG(u,k)}`:`「ありがとうございます。でも、自分で決めたいです」。${newG(u,h)}`])]}}},
 gassho:{ok:()=>S.sites.length>1,v:()=>({t:'合同のお昼ごはん',b:'施設長たちから「事業所みんなで、一度いっしょに食べませんか」と相談がありました。',c:[['みんなで食べる','事業所ごとに4万円。全員の安心 +5、調子 +4',()=>{S.money-=4*S.sites.length;allU().forEach(u=>{u.calm=cl(u.calm+5);u.cond=cl(u.cond+4)});return'名前と顔が、やっとつながりました'}],['写真と手紙を交換する','全員の安心 +2',()=>{allU().forEach(u=>u.calm=cl(u.calm+2));return'かべに、むこうの作業所の写真がふえました'}]]})},
 sotsugyo:{ok:()=>S.al.some(a=>a.st<2),mk:()=>({a:pick(S.al.filter(a=>a.st<2)).u.id}),v:e=>{const a=S.al.find(x=>x.u.id===e.a);return a&&{u:a.u,t:'卒業生が遊びに来た',b:`就職した${a.u.nm}さんが、休みの日に顔を出してくれました。`,c:[['仕事の話をしてもらう','みんなの安心 +4、コミュ +1',()=>{all('calm',4);S.users.forEach(u=>u.s[2]=cl(u.s[2]+1));return'みんな真剣に聞いていました'}]]}}}};
const who=e=>S.users.find(x=>x.id===e.u);
function mkEvent(){const H=S.evh||=[],A=Object.keys(EV).filter(k=>k!==S.lastEv&&EV[k].ok()),N=A.filter(k=>!H.includes(k)),ks=N.length?N:A;if(!ks.length)return null;const k=pick(ks);S.lastEv=k;H.push(k);if(H.length>6)H.shift();return{k,...(EV[k].mk?EV[k].mk():{})}}

/* ---------- 所長の操作 ---------- */
function meet(u){if(S.meet<1||u.mt||u.off)return false;S.meet--;u.mt=1;u.cond=cl(u.cond+7);u.calm=cl(u.calm+9);return true}
function join(id){const i=S.wait.findIndex(u=>u.id===id);if(i<0||room()<1)return false;const u=S.wait.splice(i,1)[0];if(u.bk!=null)u.bk=S.mi;else u.since=S.mi;S.users.push(u);return u}
const cost=(kind,id)=>{const c={eq:EQ,sy:SY,tk:TK}[kind][id][1];return kind!=='eq'&&bt('rule')?Math.ceil(c/2):c};
function buy(kind,id){const T={eq:EQ,sy:SY,tk:TK}[kind];if(!T||S[kind][id]||S.money<cost(kind,id))return false;if(id==='room2'&&!S.eq.room1)return false;if(kind!=='eq'){if(S.act<1)return false;S.act--}S.money-=cost(kind,id);S[kind][id]=1;if(id==='t2')S.trust=cl(S.trust+5);if(id==='t4')S.trust=cl(S.trust+3);if(id==='t3')all('calm',5);if(id==='t6')S.meet++;return true}
function hire(k){if(S.money<10)return false;S.money-=10;const s=mkStaff(k);S.staff.push(s);if(k==='shien'||k==='psw')S.meet+=2;return s}
function act(id){const d=DO[id];if(S.act<1||S.money<d[1])return false;if(id==='plan'&&!S.plan||id==='up'&&S.up>=BL.upMax||id==='dn'&&!S.up)return false;if(id==='chi'&&S.reg>S.mi+1||id==='kou'&&S.know>S.mi+1)return false;S.act--;S.money-=d[1];
 if(id==='ei'){S.trust=cl(S.trust+5);S.offers.push(mkJob())}if(id==='chi'){S.reg=S.mi+12;S.trust=cl(S.trust+5)}if(id==='kou'){S.know=S.mi+12;S.users.forEach(u=>u.s=u.s.map(v=>cl(v+2)))}if(id==='plan')S.plan=3;if(id==='up'){S.up+=BL.upStep;allU().forEach(u=>u.calm=cl(u.calm+4))}if(id==='dn'){S.up-=BL.upStep;allU().forEach(u=>u.calm=cl(u.calm-8))}return true}
/* 職員の異動: 本部のほかの事業所へ。物語の2人(南・武田)は動かない */
function release(id){const s=S.staff.find(x=>x.id===id);if(!s||s.c||s.mb||S.staff.length<2)return false;S.staff.splice(S.staff.indexOf(s),1);S.meet=Math.min(S.meet,meetMax());S.users.forEach(u=>u.calm=cl(u.calm-3));return s}
/* ---------- 2か所目から ---------- */
const openCost=k=>OPEN[Math.min(4,S.sites.length)]+LOC[k].add,isIn=k=>S.sites.some((_,i)=>sv(i).loc===k)||S.op&&S.op.k===k;
/* 開所の準備。開くのはつぎの月の1日 */
function openAt(k,boss){if(!LOC[k]||S.op||isIn(k)||S.money<openCost(k))return false;S.money-=openCost(k);S.op={k,boss};if(S.q&&S.q.c2&&!S.q.to)S.op.to=1;return true}
function bossList(){const used=new Set(allS().map(s=>s.nm)),L=['care','work','rule'].map(tr=>{const c=BOSS[tr];return used.has(c.nm)||S.staff.some(s=>s.c===c.c)?{id:S.nid++,nm:newName(),lk:mkLook(),tr,k:'boss',pay:BT[tr][2]}:{id:S.nid++,c:c.c,nm:c.nm,lk:{...c.lk},tr,k:'boss',pay:BT[tr][2]}});return L}
function openSite(){const{k,boss,to}=S.op,o=S.si,t0=S.trust;S.op=null;S.sites.push({loc:k,mi0:S.mi,boss,users:[],wait:[],staff:[],jobs:[],offers:[],eq:{},sy:{},tk:{},reg:0,know:0,plan:0,hist:[],best:80,acc:acc0(),meet:0,act:2,visit:0,weak:0,po:1,al:[],trust:Math.round(20+t0*.4),lastEv:null,jd:0,nw:[],ln:null,lb:null,tc:-1});go(S.sites.length-1);
 LOC[k].eq.forEach(e=>S.eq[e]=1);S.staff.push(mkStaff('shido'),to&&!(boss&&boss.c==='p')?mkCrew('p'):mkStaff('shien'));
 if(to){S.q.to=1;S.q.ns=S.si;for(const c of['b','d','e'])S.users.push(mkCast(c))}const av=S.users.map(u=>u.n);while(S.users.length<(to?6:5)){const u=mkUser(av);av.push(u.n);if(to)u.s=u.s.map(v=>cl(v+7));S.users.push(u)}
 if(to)S.users.forEach(u=>{u.calm=ri(28,34);u.cond=ri(58,66)});startSite(true);S.wait.push(mkUser(av));S.meet=meetMax();S.nu=S.si;go(o)}
/* 別の事業所へ移る */
const roomAt=i=>{const v=sv(i),c=v.eq.room2?20:v.eq.room1?15:10;return Math.min(c,v.staff.filter(s=>s.k==='shido'||s.k==='shien').length*10)-v.users.length};
/* べつの事業所へ移る話。来たばかりのときや心細いときは、本人がことわる */
const stay=u=>u.g.k==='staff'?3:u.calm<35?1:S.mi-(u.bk??u.since)<2?2:0;
function moveU(id,to){const i=S.users.findIndex(u=>u.id===id);if(i<0||to===S.si||!S.sites[to]||roomAt(to)<1)return false;const u=S.users.splice(i,1)[0];u.act={t:'nai'};u.sk=Math.min(u.sk,60);u.calm=cl(u.calm-3);S.sites[to].users.push(u);if(S.q)S.q.mv=(S.q.mv||0)+1;return u}
function moveS(id,to){const s=S.staff.find(x=>x.id===id);if(!s||s.c||s.mb||to===S.si||!S.sites[to]||S.staff.length<2)return false;S.staff.splice(S.staff.indexOf(s),1);S.sites[to].staff.push(s);S.meet=Math.min(S.meet,meetMax());return s}
/* まちにつくるものは、作業所が2か所になった時か、3年目から。1か所を大事に育てる人の、お金の使い道にもなる */
const twOk=()=>S.sites.length>1||S.mi>=24,twD=k=>S.sites.length>1?TWN[k][2]:TWN[k][2].replace('全事業所で、','');
function build(k){if(!TWN[k]||!twOk()||S.tw[k]||S.money<TWN[k][1])return false;S.money-=TWN[k][1];S.tw[k]=1;return true}
/* 留守番: 所長がいない事業所を、施設長が回す。増築と採用はしない(所長が決める) */
function manage(bud){if(S.plan===1&&S.act>0)act('plan');while(S.wait.length&&room()>0)join(S.wait[0].id);
 if(S.w===1)S.users.forEach(u=>{if(u.cond>72&&u.calm>50&&u.h<6)u.h++;else if(u.cond<48&&u.h>4)u.h--});
 const keep=120,pay=(k,i)=>{const c=cost(k,i);if(c>bud||S.money<keep+c)return;if(buy(k,i)){bud-=c;S.nw.push(['kai',(EQ[i]||SY[i]||TK[i])[0]])}};
 for(const u of S.users){if(met(u))continue;const i=ND[u.n][2];if(EQ[i])pay('eq',i);else if(SY[i]&&S.act)pay('sy',i)}
 if(S.act&&S.w>2&&S.reg<=S.mi&&bud>=DO.chi[1]&&S.money>keep&&act('chi'))bud-=DO.chi[1];if(S.act&&S.w>2&&S.know<=S.mi&&bud>=DO.kou[1]&&S.money>keep&&act('kou'))bud-=DO.kou[1];
 if(S.w>2)for(const[k,T]of[['sy',SY],['tk',TK]])for(const i of Object.keys(T).sort((a,b)=>T[a][1]-T[b][1]))if(S.act&&cnt(S[k])<5&&!S[k][i])pay(k,i);
 auto();for(let n=0;n<4&&S.jobs.length<jobMax();n++){if(here().filter(u=>u.act.t==='nai'||u.act.t==='ken').length<2)break;const o=S.offers.filter(j=>suitW(j)<=j.wk*.95).sort((a,b)=>b.pay/b.need-a.pay/a.need)[0];if(!o)break;take(o.id);auto()}
 S.users.forEach(u=>{if(u.act.t!=='shu'&&ready(u)&&!u.done)u.act={t:'shu'}})}
/* 手のあいた人の上位で受けたとき、何週で終わるか */
const suitW=j=>j.need/Math.max(1,here().filter(u=>u.act.t==='nai'||u.act.t==='ken').map(u=>expP(u,j.k)).sort((a,b)=>b-a).slice(0,j.max).reduce((a,x)=>a+x,0));
const POL=[['仕事を優先','のこりの人は内職へ'],['バランス','内職と研修を半分ずつ'],['研修を優先','のこりの人は研修へ']];
function auto(){S.tc=S.mi;const U=here(),free=new Set(U);U.forEach(u=>{if(u.cond<36){u.act={t:'rest'};free.delete(u)}else if(u.act.t==='shu'&&ready(u))free.delete(u)}); // 就活は、はじめる決断だけは所長がする
 for(const j of[...S.jobs].sort((a,b)=>a.due-b.due||b.pay/b.need-a.pay/a.need)){/* 音に敏感な人は、ほかの人で足りるなら、3人以上の仕事に入れない */const loud=u=>u.n==='oto'&&!met(u),n3=(s=>s.slice(0,2).reduce((a,b)=>a+b,0))([...free].map(u=>expP(u,j.k)).sort((a,b)=>b-a))*left(j)<j.need*1.04-j.done;let sum=0,c=0,mx=j.max;while(c<mx&&j.done+sum*left(j)<j.need*1.04){let b=null,bv=-1;const ok=[...free].filter(u=>!(loud(u)&&(n3||c>1)));for(const u of ok.length?ok:free){const o=S.jobs.filter(x=>x!==j).map(x=>eff(u,x.k)*x.pay/x.need),v=eff(u,j.k)-.25*Math.max(0,...o)*8;if(b===null||v>bv){b=u;bv=v}}if(!b)break;free.delete(b);b.act={t:'job',j:j.id};sum+=expP(b,j.k);c++;if(loud(b)&&!n3)mx=Math.min(2,mx)}}
 /* のこりの人: 仕事優先=全員内職 / バランス=半分ずつ / 研修優先=全員研修。体力を使う内職には、調子と成果の高い人から */
 const mx=u=>u.done||skillOk(u);const F=[...free].sort((a,b)=>mx(b)-mx(a)||expP(b,'nai')*(b.cond+40)-expP(a,'nai')*(a.cond+40)),nN=Math.max(F.filter(mx).length,[F.length,Math.ceil(F.length/2),0][S.po??1]);F.forEach((u,i)=>u.act=i<nN&&(u.g.k!=='staff'||skillOk(u))?{t:'nai'}:{t:'ken',s:trainTo(u)});
 for(const u of[...U].sort((a,b)=>a.cond+a.calm-b.cond-b.calm)){if(S.meet<1)break;if(u.cond<75||u.calm<60)meet(u)}}
/* ---------- 登場人物 ---------- 記号で呼ぶ: m南 t武田 / k黒川 h早瀬 r丸山 / a朝倉 o大森 s白石 y三宅 i五十嵐 n野口 */
const CAST={
 a:{nm:'朝倉',age:24,s:[33,55,39,28],p:'suji',n:'asa',g:{k:'jimu'},lk:{sk:'#ffd9b8',ha:2,hc:'#3a2b2a',cl:'#4aa8ff',ac:0},q:['目覚まし、5個かけてます。5個とも、止めてます','10時の空気って、こんなに静かなんですね']},
 o:{nm:'大森',age:58,s:[47,16,24,30],p:'teinei',n:'kuruma',g:{k:'pro',s:0},lk:{sk:'#f3bf92',ha:0,hc:'#8d8a94',cl:'#8fce4a',ac:0,wc:1},q:['角がずれてると、夜まで気になるんだ','手もとが近いってのは、いいもんだ']},
 s:{nm:'白石',age:19,s:[30,50,14,22],p:'shuchu',n:'oto',g:{k:'it'},lk:{sk:'#ffe2c9',ha:6,hc:'#2b2f45',cl:'#9b7bff',ac:0},q:['書くほうが、早いです','静かです。最高です']},
 y:{nm:'三宅',age:41,s:[30,24,46,34],p:'kikubari',n:'tsukare',g:{k:'time'},lk:{sk:'#ffd9b8',ha:4,hc:'#5b3a26',cl:'#ff8ec0',ac:0},q:['だいじょうぶです! 元気だけが取り柄なので!','休むのも、仕事のうちなんですって']},
 i:{nm:'五十嵐',age:31,s:[26,30,48,40],p:'idea',n:'nami',g:{k:'sekkyaku'},lk:{sk:'#ffcfa3',ha:3,hc:'#7a4a2b',cl:'#ffb52e',ac:0},q:['作戦、あと11個のこってるっす','来週は、たぶんくもり。でも来るっす']},
 n:{nm:'野口',age:36,s:[44,20,34,48],p:'aisatsu',n:'kikoe',g:{k:'seizo'},lk:{sk:'#ffcfa3',ha:5,hc:'#3a2b2a',cl:'#3fc6a8',ac:0},q:['うしろから呼ばれると、気づけないんです! 前から手をふってください!','モニター見てると、雑談が3倍おもしろいです']},
 b:{nm:'桐谷',age:52,s:[52,22,20,38],p:'teinei',n:'yotei',g:{k:'time'},lk:{sk:'#ffd9b8',ha:0,hc:'#8d8a94',cl:'#3fc6a8',ac:1},q:['明日の予定、もう1回だけ聞いてもいいですか','引き出し、今日もかたいです']},
 d:{nm:'小松',age:27,s:[30,28,46,40],p:'aisatsu',n:'kincho',g:{k:'sekkyaku'},lk:{sk:'#ffe2c9',ha:4,hc:'#5b3a26',cl:'#ff8ec0',ac:0},q:['あいさつだけは、家で60回やりました','となりに人がいると、声が出ます']},
 e:{nm:'宇野',age:38,s:[30,54,34,26],p:'suji',n:'tsuin',g:{k:'jimu'},lk:{sk:'#f3bf92',ha:3,hc:'#2b2f45',cl:'#6f87a8',ac:1},q:['うちの天井、板が84枚あります','病院のあとの2時間が、いちばんはかどります']}};
const CREW={p:{nm:'片岡',k:'shien',lk:{sk:'#ffd9b8',ha:2,hc:'#4a3350',cl:'#8fce4a',ac:0}},m:{nm:'南',k:'shien',lk:{sk:'#ffe2c9',ha:1,hc:'#5b3a26',cl:'#ff7f6b',ac:1}},t:{nm:'武田',k:'shido',lk:{sk:'#f3bf92',ha:0,hc:'#2b2f45',cl:'#6f87a8',ac:2}}};
/* 施設長になってくれる人。q=ひとこと */
const BOSS={care:{c:'p',nm:'片岡',lk:CREW.p.lk,q:'川むこうの作業所に、9年いました。鍵を返すのは、もういやなんです'},work:{c:'g',nm:'梶',lk:{sk:'#f3bf92',ha:3,hc:'#2b2f45',cl:'#ffb52e',ac:2},q:'段取りが八分。のこりの二分は、差し入れです'},rule:{c:'w',nm:'沢井',lk:{sk:'#ffe2c9',ha:0,hc:'#8d8a94',cl:'#4aa8ff',ac:1},q:'市役所に22年いました。紙の向こうの人に、会いに来たんです'}};
const NPC={x:{id:'npx',nm:'有馬',ro:'電気工事',lk:{sk:'#ffcfa3',ha:5,hc:'#3a2b2a',cl:'#4aa8ff',ac:2}},k:{id:'npk',nm:'黒川',ro:'本部の部長',suit:1,lk:{sk:'#ffd9b8',ha:0,hc:'#8d8a94',cl:'#6f87a8',ac:1}},h:{id:'nph',nm:'早瀬',ro:'市役所',lk:{sk:'#ffe2c9',ha:7,hc:'#3a2b2a',cl:'#6f87a8',ac:0}},r:{id:'npr',nm:'丸山',ro:'商店街の会長',lk:{sk:'#ffcfa3',ha:0,hc:'#8d8a94',cl:'#c4572e',ac:2}}};
const mb=c=>allS().find(s=>s.mb&&s.c===c),cu=c=>allU().find(u=>u.c===c)||mb(c),gone=c=>allA().find(a=>a.u.c===c&&a.st<2),mc=c=>S.sites.some((_,i)=>sv(i).users.some(u=>u.c===c)&&hasAt(sv(i),ND[CAST[c].n][2])),up=(c,f,v)=>{const u=cu(c);if(u&&isN(u[f]))u[f]=cl(u[f]+v)},w3=(c,...l)=>cu(c)?l:[];
/* ---------- 今月のめあて ---------- n文 m目標 v今の値 e月末に判定 / to案内先 [タブ,小タブ,光らせる場所] / d達成のひとこと */
const topS=()=>S.q.me?S.q.me.sc:Math.max(...each(()=>score().sum)),metA=()=>{const a=each(()=>[S.users.filter(met).length,S.users.length]).reduce((x,y)=>[x[0]+y[0],x[1]+y[1]]);return a[1]?a[0]/a[1]*100:0};
const avgC=()=>{const h=allU().filter(u=>!u.off);return h.length?h.reduce((a,u)=>a+u.cond,0)/h.length:0};
const near=()=>S.users.filter(u=>needs(u)&&u.g.k!=='staff').sort((a,b)=>lack(a)-lack(b))[0],lack=u=>needs(u).reduce((a,[i,v])=>a+Math.max(0,v-u.s[i]),0),tired=()=>here().sort((a,b)=>a.cond-b.cond)[0];
const RV=()=>[score().sum>=120,S.tot.job>=2,S.money>=0];
const G1=(n,m,v,to,d,x={})=>({get n(){return typeof n==='function'?n():n},m,v,to,d,...x});
/* ---------- 1年の物語 ---------- 行=[だれ,せりふ,顔]  {c:[[選ぶ言葉,効果,返事の行],…]} */
const helpS=()=>{const k=S.users.map(u=>ND[u.n][2]).find(i=>SY[i]&&!S.sy[i]&&S.money>=cost('sy',i));return k?'#b'+k:'#tb [data-a=buy]:not([disabled])'};
const CH=[
{t:'四人目の所長',g:G1('仕事を1件、納品する',1,()=>S.tot.jobs,['jo',0,'#tb [data-a=take]','仕事を受けて、納期までに仕上げましょう'],['t','初納品だ。……悪くない']),s:()=>[
 ['','4月1日。あなたは、小さな作業所の前に立っています。'],
 ['k','前の所長は先月で辞めた。赤字つづきでな。はっきり言う。来年の3月までに立て直せなければ、そこは閉める。'],
 ['k','見るのは3つ。スコア、就職した人数、それから資金だ。では、よろしく。'],
 ['','電話が切れると、ドアがそっと開きました。'],
 ['m',(S.who?'§所長、ですね。':'新しい所長さんですね。')+'生活支援員の南です。……いまの電話、聞こえちゃいました。'],
 ['t','職業指導員の武田だ。悪いけど、まだ信用はしてない。所長、もう四人目なんでね。'],
 {c:[['よろしくお願いします',()=>{},[['t','……まあ、あいさつはできるみたいだな。']]],['3月までに、立て直しましょう',()=>{},[['t','口だけじゃないといいけどな。'],['m','ふふ。わたしは期待してます。','hap']]]]},
 ['m','まずは、みんなに会ってください。'],
 ['a','朝倉です。……朝が、弱くて。あ、でもパソコンなら少し。'],
 ['o','大森だ。家具を作ってた。昔の話だよ。'],
 ['s','……'],['','白石さんは、ノートを見せてくれました。『白石です。大きい音がにがてです』'],
 ['y','三宅です! お茶いれますね。あ、その荷物も持ちます!','hap'],
 ['i','五十嵐っす! おれ、ここを有名にする作戦が12個あるんで!','hap'],
 ['m','この5人と、わたしたち2人。ここからです。']]},
{t:'合わないのは、どっち',g:G1('困りごとに合うものを、1つそろえる',1,()=>S.users.filter(met).length,['fu','sy','#bflex','朝倉さんの「朝がゆっくり」には、これが合います。別の人のためのものでも大丈夫'],['m','まわりを変えるのって、こんなにすぐできるんですね。……もっと早く、やればよかった']),s:()=>[
 ['m','1か月、おつかれさまでした。……お金、減りましたね。'],
 ['t','所長。赤い札がついてるだろ。「朝がゆっくり」とか「音に敏感」とか。'],
 ['m','困りごとの札です。その人が悪いんじゃなくて、まわりとかみ合っていないところ、なんです。'],
 ['t','合うものが1つあるだけで、もともとの腕が、ちゃんと出てくる。おれは何度も見てきた。'],
 ['m','「ふやす」を開けておきました。まずは、だれか1人のために。']]},
{t:'市役所の人',g:G1('制度を2つそろえる',2,()=>cnt(S.sy),['fu','sy',helpS,'どれからでも大丈夫です。「助けになる」の札があれば、それが目じるしです'],['h','規程、読みました。……ちゃんと、働く人の顔がうかぶ規程でした']),s:()=>[
 ['h','障害福祉課の早瀬です。スコアのご説明にうかがいました。'],
 ['h','A型の事業所は、200点満点で評価されます。働く時間、仕事の黒字、制度、地域とのつながり。7月分から、その点数で報酬が変わります。'],
 ['t','つまり通信簿か。'],['h','通信簿と言われると、わたしも胃が痛いです。','bad'],
 ['m','すぐ手が届くのは制度ですね。3つそろえると5点、5つで15点です。今月は、まず2つ。'],
 ['h','紙に書くだけの制度なら、点はついても、だれも助かりません。……すみません、余計なことを。'],
 {c:[['いえ、同じ気持ちです',()=>S.trust=cl(S.trust+3),[['h','……よかった。また来ます。','hap']]],['肝にめいじます',()=>S.trust=cl(S.trust+2),[['h','そんなに固くならないでください。わたしが言うのもなんですけど。']]]]}]},
{t:'角のそろった箱',g:G1('仕事の利益で、賃金の75%をまかなう',75,()=>{const f=S.q.me||foreAllM();return f.inc/Math.max(.1,f.wg)*100},['jo',0,'#tb [data-a=take]:not([disabled])','★と報酬の多い仕事に、◎の人を入れましょう'],['t','みんなの賃金を、みんなの仕事で払ったんだ。……これが見たかった'],{e:1,pc:1}),s:()=>[
 ['r','和菓子屋の丸山だ。商店街の会長もやってる。箱はずっと、値段だけで選んできた。'],
 ['r','ところが最近、角がぴたっとそろってる。だれが折ってるんだ?'],
 ...w3('o',['o','……'],['t','大森さん、呼ばれてるぞ。'],['o','たかが箱だろ。'],['r','されど箱だ。菓子より先に、客が見る。']),
 ['t','所長。みんなの賃金は、仕事の利益から払うきまりだ。報酬から回すもんじゃない。'],
 ['t','いきなり全部とは言わない。今月は、賃金の75%だ。★の多い仕事に、向いてる人を組ませよう。']]},
{t:'作戦7番',g:G1('地域マルシェに出る',1,()=>S.reg>0?1:0,['sc',0,'#dchi','ここから申しこみます'],['r','夕方にはぜんぶ売り切れだ。来年は、まん中の場所を空けておく']),s:()=>[
 ...(cu('i')?[['i','§所長! 作戦7番! マルシェに、おれたちの店を出す!','hap'],['m','1番から6番は?'],['i','却下されたっす。'],['r','場所なら空いてるぞ。毎年、はしっこがな。']]:[['r','マルシェをやるんだが、はしっこの場所が空いてる。出てみないか。']]),
 ...w3('y',['y','はしっこ、日かげで涼しいですよ!','hap']),
 ['m','地域に出て、終わったら報告を公開する。スコアの「地域連携」で10点になります。「スコア」のページの、所長の予定から申しこめます。'],
 ...(cu('i')?[['i','店の名前は、おれが考えてもいいっすか。……いや、みんなで考えたいっす。']]:[])]},
{t:'出ていく練習',g:G1('就職する人を、1人送り出す',1,()=>S.tot.job,['na',0,()=>'#u'+(near()||{}).id,'就職にいちばん近い人です。足りない力を研修でのばしましょう'],['m','さみしいですね。……でも、これがいちばん、うれしいさみしさです']),s:()=>[
 ['m','ここは、ずっといていい場所です。でも、出ていける場所でもあるんです。'],
 ...(cu('a')?[['a','§所長。……就活、って。わたしが言ってもいい言葉ですか。'],{c:[['もちろん。いっしょに準備しましょう',()=>up('a','calm',8),[['a','……はい。あの、履歴書の空いてるところ、なんて書けば。'],['m','それも、いっしょに考えましょうね。']]],['いつ言ってくれるかと思ってました',()=>up('a','calm',8),[['a','えっ。……ばれてたんですか。','hap']]]]}]:gone('a')?[['','朝倉さんから、はがきが届きました。『3週目です。いまのところ、一度もおくれていません。ちょっと、じまんです』']]:[]),
 ['t','就活に出るには、目標の仕事に必要な力と、「安心」が50いる。足りない力は研修だ。'],
 ['m','だれが近いかは、メンバーのシートの、たての線を見てください。']]},
{t:'立ったままの1時間',g:G1('スコア80点にとどく',80,()=>S.q.me?S.q.me.sc:score().sum,['sc',0,()=>'#tb .sc','棒の短いところが、のばせるところです'],['k','80点。……そうか。いや、近くまで来たので電話しただけだ'],{e:1}),s:()=>[
 ['k','近くまで来たので、寄っただけだ。'],['','黒川部長は、みんなの仕事を1時間、立ったまま見ていました。'],
 ...w3('y',['y','お茶、どうぞ! あの、いすもありますよ。'],['k','……結構。']),
 ['k','3月の審査で見る条件を伝えておく。スコア120点。就職2人。資金が赤字でないこと。以上だ。'],
 ['','車の音が遠ざかってから、武田さんが湯のみを持ち上げました。'],['t','結構って言ってたのに、ぜんぶ飲んでるぞ。'],
 ['m','まずは80点。働く時間を少しのばすのも手ですが、元気な人だけにしてくださいね。']]},
{t:'白石さんのノート',g:G1('取り組みを2つそろえる',2,()=>cnt(S.tk),['fu','tk','#tb [data-a=buy]:not([disabled])','所長の予定を1回つかって、そろえます'],['m','わたしたちも、まだまだ変われるんですね']),s:()=>[
 ...(cu('s')?[['','白石さんが、ノートを差し出しました。いつもより、ずっと長い文です。'],['s','『前の学校では、しゃべらないと、いないことになりました。ここでは、書いたら返事がきます』'],
 {c:[['となりに返事を書く',()=>up('s','calm',12),[['','少し迷って、「読ませてくれて、ありがとう」と書きました。'],['s','『§所長の字、読みにくいです』'],['','白石さんは、笑っていました。']]],['声で「ありがとう」と伝える',()=>up('s','calm',12),[['s','……は、い。'],['','はじめて聞く、白石さんの声でした。']]]]}]:[['m','みんなの話を聞くたびに、思うんです。わたしたちの聞き方で、出てくる言葉が変わるって。']]),
 ['m','§所長。わたしたち職員も、もっと勉強しませんか。研修とか、ほかの事業所の見学とか。'],
 ['t','「取り組み」ってやつだな。3つで5点、5つで15点。今月は、まず2つだな。……点の話だけじゃないけどな。']]},
{t:'名前の入った箱',g:G1('★3つ以上の仕事を納品する',1,()=>S.q.g3||0,['jo',0,'#tb [data-a=take]:not([disabled])','丸山さんの箱は★3つ。力のある人をそろえて受けましょう'],['r','年末の客がな、箱を捨てられないって言うんだ。商売あがったりだよ']),s:()=>[
 ['r','正月用の箱をたのみたい。それで、だ。作った人の名前を入れてくれんか。'],
 ...(cu('o')?[['o','……看板は、もう下ろしたんだ。'],...w3('y',['y','じゃあ、新しい看板、作りましょうよ!','hap']),{c:[['大森さんの名前で出したいです',()=>up('o','calm',12),[['o','……字は、おれが彫る。人には任せられん。'],['t','やる気じゃないか。','hap']]],['決めるのは、大森さんです',()=>up('o','calm',12),[['','大森さんは、長いこと箱を見ていました。'],['o','……小さく、な。底のほうに。']]]]}]:[['t','名前が入るってのは、責任が入るってことだ。いいじゃないか。']]),
 ['t','こういう仕事は★が多い。力のある人をそろえて、きっちり納めよう。']]},
{t:'雪の朝',g:G1('月末に、みんなの調子を平均70以上に',70,()=>avgC(),['na',0,()=>'#u'+(tired()||{}).id,'いま、いちばん疲れている人です。面談や、ゆったり過ごす週を'],['m','だれも、ひとりで無理をしなかった。それがいちばんの成績です'],{e:1}),s:()=>[
 ['','雪で電車が止まりました。10時になっても、来られたのは3人だけ。'],['t','今日は、閉めるか。'],
 ['','そのとき、武田さんの電話が鳴りだしました。1通、また1通。'],
 ...w3('s',['s','『家から入力、できます』']),...w3('n',['n','こっちもいけます! 声、大きすぎませんか! 電話でも!','hap']),
 ...(cu('i')?[['i','作戦名、なし。みんな勝手にやってるだけっす。']]:[['','だれも、休むとは言っていませんでした。']]),
 ['t','……頼んでもいないのに、だ。'],['m','§所長、泣いてます?'],
 {c:[['雪がまぶしくて',()=>all('calm',4),[['m','そうですね。まぶしいですね。','hap']]],['泣いてます',()=>all('calm',4),[['t','……おれは、花粉だ。'],['m','1月ですけどね。','hap']]]]},
 ['m','寒い月は体調をくずしやすいです。今月は、元気でいることをめあてにしましょう。']]},
{t:'取り消し',g:G1('スコア120点にとどく',120,()=>S.q.me?S.q.me.sc:score().sum,['sc',0,()=>'#tb .sc','棒の短いところが、のばせるところです'],['t','120点。……あとは、いつもどおりの3月を見せるだけだ'],{e:1}),s:()=>[
 ['k','3月の審査には、わたしも行く。数字は、うそをつかんからな。'],['','電話を置くと、武田さんが、ほうきを持ったまま立っていました。'],
 ['t','所長。最初の日に、おれが言ったこと、おぼえてるか。'],
 {c:[['「信用してない」ですね',()=>{},[['t','よくおぼえてるな。……あれ、取り消しとく。']]],['なんでしたっけ',()=>{},[['t','うそつけ。……まあいい。あれ、取り消しとく。']]]]},
 ['m','ほうき、さかさまですよ、武田さん。','hap'],['m','審査まで、あと2か月。足りないところから、うめていきましょう。']]},
{t:'審査の日',g:G1('審査の条件を3つそろえる',3,()=>RV().filter(Boolean).length,['sc',0,()=>'#tb .sc','最後のひとおし。棒の短いところを見ましょう'],['m',''],{e:1,fin:1}),s:()=>[
 ['m','今月の終わりに、審査があります。'],['m','スコア120点、就職2人、資金が赤字でないこと。いまの状態は、上の「めあて」を押すと見られます。'],
 ...w3('o',['o','所長。結果がどうでも、箱は明日も折るからな。']),['t','いつもどおり行こう。それが、いちばん強い。']]}];
const avW=()=>{const f=S.q.me||foreAllM();return f.wg/Math.max(1,allU().length)},Y=()=>Math.max(2,yr());
const FREE=[()=>G1('仕事の利益を、賃金より多くする',100,CH[3].g.v,CH[3].g.to,['t','黒字だ。いい月だったな'],{e:1,pc:1}),
 ()=>G1('就職して6か月続いた人を、'+(Y()-1)*2+'人に',(Y()-1)*2,()=>S.tot.settle,CH[5].g.to,['m','働きはじめることと、働きつづけること。どちらも、ひとりではできませんね']),
 ()=>G1('★3つ以上の仕事を2件納品する',2,()=>S.q.g3||0,CH[8].g.to,['r','あんたのところの名前、よその商店街でも聞くよ']),
 ()=>G1(`平均賃金を、月${10+Y()}万円に`,10+Y(),avW,['sc',0,'#dup','時給を上げるか、元気な人の時間をのばすと、とどきます'],['h','全国の平均より、ずっと高いです。……市の資料に、のせてもいいですか'],{e:1}),
 ()=>G1('月末に、みんなの調子を平均75以上に',75,()=>avgC(),CH[9].g.to,['m','みんな、いい顔をしています'],{e:1}),
 ()=>G1('困りごとに合うものを、全員分そろえる',100,metA,['fu','eq','#tb .ch.v','「助けになる」の札が目じるしです'],['m','だれが来ても、だいじょうぶ。そんな場所になってきました'],{pc:1}),
 ()=>G1(`${S.sites.length>1?'どこかの事業所で、':''}スコア${Math.min(170,120+Y()*10)}点にとどく`,Math.min(170,120+Y()*10),topS,CH[10].g.to,['h','市の研修会で、お話ししてもらえませんか'],{e:1}),
 ()=>S.sites.length>1?G1('全部の事業所を、月の収支プラスに',S.sites.length,okS,['ma',0,'#tb [data-a=go]','収支がマイナスの事業所を、見に行きましょう'],['k','どこも、ちゃんと回っている。……いい数字だ'],{e:1}):FREE[0]()];
/* ---------- 第2部 ---------- 1年目の審査に合格すると、1話ずつ進む。ok=はじまる条件 / g=null はめあてなし / at=その事業所で見るめあて */
const okS=()=>S.q.me?S.q.me.ok:nets().filter(v=>v>0).length,ns=()=>Math.min(S.q.ns??1,S.sites.length-1),nv=()=>sv(ns()),lowC=()=>here().sort((a,b)=>a.calm-b.calm)[0],hug=v=>allU().forEach(u=>u.calm=cl(u.calm+v));
const CH2=[
{t:'川むこうの灯り',ok:()=>1,g:G1(()=>S.sites.length>1?'6人を迎える場所を、もう1つひらく':'2つ目の事業所をひらく準備をする',1,()=>S.q.to||S.op&&S.op.to||S.sites.length>4?1:0,['ma',0,'#tb [data-a=open]:not([disabled])','場所をえらびましょう。ひらくのは、つぎの月の1日です'],['k','書類は受け取った。……いい場所を選んだな']),s:()=>[
 ['k','審査の話は終わった。今日は、べつの話だ。'],['k','川むこうに、作業所がある。そこが、閉まる。'],['t','……よその話だろ。'],
 ['k','6人が働いている。つぎの行き先は、まだ1人も決まっていない。'],['','だれも、すぐには返事をしませんでした。'],
 ['m','この前の3月。閉まるのは、うちのはずだったんですよね。'],...w3('o',['o','6人なら、いすは6つだな。'],['t','おい、数えるな。もう引き受ける気じゃないか。']),
 ['k','引き受けろとは言わん。金もいる、場所もいる。……閉まる日は、わたしが先にのばしておく。あわてなくていい。'],
 {c:[['引き受けます',()=>{},[['k','……そう言うと思って、地図を持ってきた。']]],['まず、地図を見せてください',()=>{},[['k','……用意がいいな。こっちもだ。']]]]},
 ['m','「まち」を開けておきました。場所によって、来やすい仕事がちがいます。お金がたりなければ、ためてからで大丈夫ですよ。']]},
{t:'7つめのいす',at:1,ok:()=>S.q.to||S.sites.length>4,g:G1('新しい事業所の、みんなの安心を平均45に',45,()=>{const h=nv().users;return h.length?h.reduce((a,u)=>a+u.calm,0)/h.length:0},['na',0,()=>'#u'+(lowC()||{}).id,'いま、いちばん心細い人です。面談と、困りごとに合うものから'],['p','朝、だれも玄関で立ち止まらなくなりました'],{e:1,at:ns}),s:()=>[
 ['','開所の日。新しい床は、まだ木のにおいがします。'],['p','6人、います。……いえ、来てくれました。'],
 ...w3('b',['b','桐谷です。前のところでは、3番の机でした。18年、3番です。']),...w3('d',['d','こ、小松です。……あの、あいさつだけは、練習してきました。']),...w3('e',['e','宇野です。木曜は病院です。先に言っておくと、あとが楽なので。']),
 ['p','わたしも、9年いた作業所の鍵を、市役所に返しました。'],['p','だから、最初にそろえるのは、仕事じゃなくて……。'],
 {c:[['安心、ですね',()=>nv().users.forEach(u=>u.calm=cl(u.calm+3)),[['p','はい。……ここに来て、よかった。','hap']]],['お茶、ですか',()=>nv().users.forEach(u=>u.calm=cl(u.calm+3)),[['p','……ふふ。それも、かなり大事です。','hap']]]]},
 ['','新しいいすは、7つならんでいました。'],...(cu('y')?[['y','6人って聞いたので、7つにしました! あとから来る人の分です!','hap']]:[['m','6人って聞いたので、7つにしました。あとから来る人の分です。','hap']]),
 ['t','所長がいないほうの作業所は、残った職員で回しておく。行き来は、上の名前を押すだけだ。']]},
{t:'3番の机',at:1,ok:()=>1,g:G1('新しい事業所で、仕事を合わせて3件納品する',3,()=>nv().jd,['jo',0,'#tb [data-a=take]:not([disabled])','この場所に合う仕事だと、成果が上がります'],['t','むこうの箱も見た。いい仕事だ。……うちも、負けてられんな'],{at:ns}),s:()=>[
 ...(cu('b')?[['','昼休み。桐谷さんが、机をひとつずつ数えていました。'],['b','1番、2番、4番。……3番が、ないです。'],['t','札の付けまちがいだ。すまん、直しておく。'],['b','いえ。前の3番は、右の引き出しだけ、かたかったので。ちがう3番だと思います。'],['','つぎの日。武田さんは、朝からいませんでした。']]:[['p','前の作業所の机、まだ処分されていないそうです。みんな、あれで18年やってきました。'],['','つぎの日。武田さんは、朝からいませんでした。']]),
 ['','夕方。軽トラックの荷台に、古い机がひとつ。'],['t','処分場に行く前に、間に合った。右の引き出し、たしかにかたいな。'],
 {c:[['油、さしますか',()=>{up('b','calm',14);S.trust=cl(S.trust+2)},cu('b')?[['b','だめです。かたいのが、いいんです。','hap'],['t','……だとさ。']]:[['p','そのままで。……みんな、かたいのに慣れてるんです。']]],['そのままにしておきましょう',()=>{up('b','calm',14);S.trust=cl(S.trust+2)},cu('b')?[['b','はい。かたいままで、お願いします。','hap']]:[['p','はい。かたいままが、いいそうです。']]]]},
 ['m','変わらないものが1つあると、ほかが変わっても、来られるんですね。']]},
{t:'所長は、ひとり',ok:()=>1,g:G1('2つの事業所を、どちらも月の収支プラスに',2,okS,['ma',0,'#tb [data-a=bud]','留守のあいだの予算は、ここで決められます。収支がマイナスのほうを、見に行きましょう'],['t','まかせるってのは、放っておくのとはちがう。……わかってきたじゃないか'],{e:1}),s:()=>[
 ['','火曜の朝。電話が2つ、同時に鳴りました。'],['m','§所長、こっちは納期の相談です!'],['p','所長、こちらは面談のお願いです!'],...w3('i',['i','作戦11番。所長を2人にする。……材料が、足りないっす。']),
 ['','3つ目の電話が鳴りました。'],['k','わたしだ。……取りこみ中か。かけなおす。'],
 ['t','所長。1人で2つは無理だ。おれが前の工場で、いちばんへただったのも、それだ。まかせるってやつ。'],
 {c:[['まかせるの、こわくないですか',()=>{},[['t','こわい。だから、先に決めておく。使っていい金と、なにを優先するか。決めたら、口を出さない。']]],['コツは、ありますか',()=>{},[['t','先に決めておくことだ。使っていい金と、なにを優先するか。あとは、口を出さない。……これが、むずかしい。']]]]},
 ['m','「まち」で、留守のあいだの予算を決められます。方針は、それぞれの事業所の「おまかせの方針」のとおりに動きますよ。']]},
{t:'好きな場所が、2つ',ok:()=>1,g:G1('本人と話して、1人がべつの事業所へ移る',1,()=>S.q.mv||0,['na',0,'#tb .rw','メンバーのシートの下のほうに、「べつの事業所へ移る」があります'],['m','「行ってきます」と「ただいま」が、両方で聞こえるようになりました']),s:()=>[
 ...(cu('s')?[['','面談の日。白石さんのノートに、大きな丸がついていました。'],['s','『もうひとつの作業所も、見てみたいです』'],['m','ここが合わなくなった、わけじゃないんですよね。'],['s','『ここは好きです。でも、好きな場所が2つあっても、いいと思います』'],['t','……いいこと書くな。']]:cu('d')?[['','面談の日。小松さんは、いすに深くすわって、息をすいました。'],['d','あの。もうひとつの作業所も、見てみたいです。……これ、練習してません。'],['m','ここが合わなくなった、わけじゃないんですよね。'],['d','はい。好きな場所が2つあっても、いいかなって。','hap']]:[['m','面談で、「もうひとつの作業所も見てみたい」って声が出ました。'],['m','ここがいやになったんじゃなくて、好きな場所が2つあってもいい、って。']]),
 {c:[['見に行ってみましょう',()=>hug(3),[['m','見て、やってみて、それから決める。それがいいですね。','hap']]],['決めるのは、本人です',()=>hug(3),[['t','そのとおりだ。こっちの都合で動かすもんじゃない。']]]]},
 ['m','その人の困りごとに合うものが、移る先にもうあるか。シートで見くらべられます。']]},
{t:'明るさのつまみ',ok:()=>1,g:G1('困りごとに合うものを、全事業所の8割の人に',80,metA,['fu','eq','#tb .ch.v','「助けになる」の札が目じるしです'],['x','いいですね、ここ。どの部屋も、だれかに合わせてある'],{pc:1}),s:()=>[
 ['','新しい照明を入れる日。電気屋さんが、脚立をかついで来ました。'],['x','失礼します。電気工事の、有馬です。'],['','武田さんの手が、止まりました。'],['t','……有馬。'],['x','お久しぶりです、武田さん。8年ぶりですかね。'],
 ['t','あのとき、おれは「遅い」としか言わなかった。照明が、まぶしかったんだってな。……すまなかった。'],['','長い沈黙のあと、有馬さんは、脚立をそっと下ろしました。'],
 ['x','あの言葉、いまでも、ときどき思い出します。'],['x','だから、「おかげです」とは言いません。でも、この仕事は好きです。'],
 ['','有馬さんが、かべのつまみを回しました。部屋が、ゆっくり、夕方みたいな明るさになりました。'],['x','だれでも、自分のちょうどいいところで止められるように。そういう現場ばっかり、選んでるんです。'],
 ['t','……いちばん暗い席を、用意してやるつもりだったんだ。'],['x','いりませんよ。つまみが、ありますから。','hap'],
 {c:[['お茶、飲んでいきませんか',()=>hug(3),[['x','じゃあ、1杯だけ。……武田さんも、座ってくださいよ。']]],['だまって、脚立を持つ',()=>hug(3),[['','反対側を、武田さんが持ちました。'],['x','そっち、もう少し上です。武田さん。','hap']]]]}]},
{t:'31人の名前',ok:()=>1,g:G1('まちぜんたいで、メンバーを25人に',25,()=>allU().length,['ma',0,'#tb [data-a=go]','定員があいている事業所に、人を迎えましょう。増築や職員の採用も、所長の仕事です'],['k','25人。……名前も、もう覚えた']),s:()=>[
 ['k','近くまで来たので、寄っただけだ。'],['m','黒川さん、今日の出張先、反対方向でしたよね。'],['k','……遠回りだ。'],...w3('y',['y','いす、どうぞ! 今日は、座りますよね?'],['','黒川部長は少し考えて、座りました。']),
 ['k','わたしが閉めた作業所は、3つある。'],['k','数字を見て、決めた。まちがっていたとは思わん。……だが、働いていた人の名前は、ぜんぶ言える。'],['','部長は、ほんとうに、ぜんぶ言いました。31人でした。'],
 ['k','そのうちの何人が、いまも家にいるのか。そこまでは、数字に出てこない。'],
 {c:[['うちに、席をふやします',()=>S.trust=cl(S.trust+4),[['k','……そうか。では、その席は、わたしが数えよう。']]],['いっしょに、会いに行きましょう',()=>S.trust=cl(S.trust+4),[['k','わたしが行っても、いい顔はされんよ。'],['m','いすを、あけて待ってます。']]]]}]},
{t:'いつもの時間',ok:()=>1,g:null,s:()=>[
 ['','なんでもない朝。南さんが、いつもの時間に鍵を開けました。'],['','同じ時間に、べつの場所でも、鍵の開く音がしています。'],['p',cu('b')?'おはようございます。今日は、3番の机がいちばん乗りです。':'おはようございます。今日は、わたしがいちばん乗りです。'],...w3('b',['b','おはようございます。引き出し、今日もかたいです。','hap']),
 ['k','川むこうの、閉所の書類だ。……「移転」に、書きなおした。'],['','部長は、もう1枚、封筒を出しました。'],['k','閉めるのに使うはずだった金だ。もう、いらん。つぎの場所に使え。'],
 ['r','商店街の地図を刷りなおすぞ。のせる店がふえたからな!','hap'],...(gone('a')?[['a','§所長、おつかれさまです。……後輩ができたんです。朝が弱い子で。目覚まし、貸してあげました。','hap']]:cu('a')?[['a','所長。今日、見学の人の案内、わたしがやってもいいですか。10時から、ですけど。','hap']]:[]),
 ['m','行き場のない人、もういませんね。……って、言いたいんですけど。'],['','電話が鳴りました。見学の申しこみです。'],['m','はい。……はい。いす、ありますよ。','hap']]}];
const GIFT=100; // 第2部のおわりに、本部から(万円)
const AID=10; // めあて達成の応援金(万円)
const goalOf=()=>S.q?S.mi<12?CH[S.mi].g:CH2[S.q.m2]?CH2[S.q.m2].g:FREE[S.mi%FREE.length]():null;
/* 第2部の進みかた。話のめあては3か月まで「今月のめあて」になり、そのあとは宿題として残る(毎月のめあては別に出る) */
const ch2Open=()=>!!S.q&&(S.q.k2||0)<(S.q.c2||0),ch2Next=()=>{const q=S.q,n=q&&q.c2||0,c=CH2[n];return q&&S.mi>=12&&q.end>=2&&S.w===1&&q.lm!==S.mi&&c&&!ch2Open()&&c.ok()?n:-1};
/* 話のある週は、できごとを見送る。目標の話し合いは、つぎの月にもう一度出す */
function noEv(){if(S.ev)if(S.ev.k==='tsugi'||S.ev.k==='minaoshi')S.tsu=S.mi-3;else S.evh.pop();S.ev=null}
function ch2Done(n){const q=S.q;q.c2=n+1;q.lm=S.mi;noEv();diary(`第${n+13}話「${CH2[n].t}」`);if(CH2[n].g){q.m2=n;q.gd=0;return false}q.k2=n+1;q.m2=-1;S.money+=GIFT;return true}
const sideOf=()=>ch2Open()&&S.q.m2!==S.q.c2-1?CH2[S.q.c2-1].g:null;
function sideCheck(end){const g=sideOf();if(!g||(g.e&&!end)||g.v()<g.m-1e-6)return null;S.q.k2=S.q.c2;S.money+=AID;all('calm',3);diary(`めあて達成「${g.n}」`);return g}
/* めあての判定。end=月末。達成したら AID 万円 */
function goalCheck(end){const g=goalOf();if(!g||S.q.gd||g.fin||(g.e&&!end)||g.v()<g.m-1e-6)return null;S.q.gd=1;if(S.mi>=12&&CH2[S.q.m2])S.q.k2=S.q.m2+1;S.money+=AID;all('calm',3);diary(`めあて達成「${g.n}」`);return g}
const diary=t=>{if(S.q){S.q.log.push([S.mi,t]);if(S.q.log.length>120)S.q.log.splice(0,S.q.log.length-120)}};
const isOpen=t=>!S.q||(t==='ma'?S.sites.length>1||!!S.op||S.mi>=12&&S.q.end>=2:S.q.f.skip?true:t==='fu'?S.mi>0:t==='sc'?S.mi>1:true);
/* ---------- ひとりひとりの話 ---------- 1週に1つまで。上から順に、条件が合ったもの */
const EP=[
{id:'n0',if:()=>tn()===1&&S.wait.some(u=>u.c==='n'),s:()=>[['t','……1週間、もったな。'],['m','前の所長は、3日目に頭をかかえてましたからね。'],['m','所長、見学の人が来ています。野口さん。耳が聞こえにくいそうです。'],['n','こんにちは! 野口です! ……あの、いまの声、大きすぎました?','hap']]},
{id:'a1',if:()=>tn()>=2&&cu('a')&&!mc('a'),s:()=>[['','朝倉さんが、3日つづけておくれてきました。'],['a','すみません。……目覚まし、5個かけてるんです。前の会社も、これでだめで。','bad'],{c:[['何時なら、楽に来られますか',()=>up('a','calm',10),[['a','……10時、なら。……そんなこと、はじめて聞かれました。']]],['来てくれるだけで、うれしいです',()=>up('a','calm',7),[['a','……ありがとうございます。でも、ほんとは、ちゃんと来たいんです。']]]]},['m','フレックスタイムという制度があります。人を時間に合わせるんじゃなくて、時間のほうを、人に合わせるんです。']]},
{id:'o1',if:()=>tn()>=3&&cu('o')&&!mb('o')&&!mc('o'),s:()=>[['','休み時間。大森さんが、折った箱をじっと見ていました。'],['o','角が、0.5ミリずれてる。'],['t','納品には問題ない。'],['o','おれが、気になるんだよ。'],['','机が高くて、大森さんの腕は、肩より上がっていました。'],['t','所長、見たか。腕が落ちたんじゃない。机のほうが、合ってないんだ。']]},
{id:'a2',if:()=>cu('a')&&mc('a'),s:()=>[['a','10時に来ていいって、規則に書いてある……。ほんとに書いてある。'],['m','朝倉さん、今週は1日もおくれてませんね。'],['a','目覚まし、1個にしました。','hap']]},
{id:'o2',if:()=>cu('o')&&mc('o'),s:()=>[['','机がすっと下がって、大森さんのひじの高さで止まりました。'],['t','どうだ。'],['o','……近いな。手もとが。'],['','その日、大森さんの箱は、角がぜんぶ、ぴたりと合っていました。']]},
{id:'s2',if:()=>cu('s')&&mc('s'),s:()=>[['','静かなブースから、手を動かす音が、ずっとつづいています。'],['','3時間後。白石さんが、ノートを持ってきました。'],['s','『できました。直したほうがいいところも、18か所見つけました』'],['t','……18か所?']]},
{id:'y2',if:()=>cu('y')&&mc('y'),s:()=>[['','休憩室のソファで、三宅さんが眠っていました。'],['m','ここに来てから、昼寝したの、はじめてなんですって。'],['y','す、すみません! いま起きます!'],{c:[['あと10分、寝ていてください',()=>up('y','cond',12),[['y','……じゃあ、10分だけ。ほんとに、10分だけですよ。','zz']]],['お茶、わたしがいれますね',()=>up('y','calm',12),[['y','……お茶、いれてもらったの、何年ぶりだろう。','hap']]]]}]},
{id:'n2',if:()=>cu('n')&&mc('n'),s:()=>[['','モニターに、みんなの話した言葉が流れていきます。'],['n','あ、いま武田さん、おれのことほめました?','hap'],['t','……文字にするな。文字に。'],['','モニターには「もじにするな もじに」と出ていました。']]},
{id:'i2',if:()=>cu('i')&&mc('i'),s:()=>[['','相談員さんと話すようになってから、五十嵐さんの手帳に、天気予報みたいな印がならびはじめました。'],['i','今週は晴れ、来週はたぶん、くもりっす。だから作戦会議は再来週で。'],['m','くもりの日の予定が書いてあるの、いいですね。'],['i','くもりでも、来ていいんすよね。ここ。','hap']]},
{id:'s1',if:()=>S.mi>=1&&S.w>=2&&cu('s')&&!mc('s'),s:()=>[['','電話が鳴るたび、白石さんの手が止まります。'],['s','『音が、ぜんぶ同じ大きさで聞こえます。人の声も、時計も』'],['t','……時計なんて、鳴ってるのも気づかなかった。'],['m','静かなブースがあれば、ずいぶん楽になるはずです。']]},
{id:'y1',if:()=>S.mi>=1&&S.w>=3&&cu('y')&&!mb('y')&&!mc('y'),s:()=>[['','昼休み。三宅さんだけが、まだ動いています。'],['y','これも片づけちゃいますね! だいじょうぶです、元気だけが取り柄なので!','hap'],['m','三宅さんの「だいじょうぶ」は、3回つづいたら気をつけてください。'],['','今日は、もう5回目でした。'],{c:[['いっしょに休みませんか',()=>up('y','cond',12),[['y','……じゃあ、5分だけ。所長がさみしそうなので。']]],['三宅さん、助かってます',()=>up('y','calm',9),[['y','ほんとですか! ……あれ。なんか、目が。']]]]}]},
{id:'i1',if:()=>S.mi>=2&&S.w>=2&&cu('i')&&!mc('i'),s:()=>[['i','§所長、作戦1番から聞いてください! 1番、空に字を書く!','hap'],['','40分後。'],['i','……あれ。なんか、急に電池切れたっす。','bad'],['','それから3日、五十嵐さんは電話に出ませんでした。'],['m','来ましたよ。玄関で、10分くらい立ってました。'],{c:[['作戦5番のつづき、聞かせてください',()=>up('i','calm',11),[['i','……5番まで、おぼえててくれたんすか。','hap']]],['来てくれて、よかった',()=>up('i','calm',8),[['i','……っす。']]]]}]},
{id:'n1',if:()=>S.mi>=2&&S.w>=3&&cu('n')&&!mc('n'),s:()=>[['','朝礼のあと、野口さんだけが、ちがう部屋へ歩いていきました。'],['n','え、今日こっちじゃないんですか! あはは、また聞きまちがえた!','hap'],['','笑い声が、少しだけ、大きすぎました。'],['m','聞き返すのって、3回目からつらいんです。伝え方のほうを、変えたいですね。']]},
{id:'b2',if:()=>cu('b')&&mc('b'),s:()=>[['','見える化ボードの前。桐谷さんが、明日の札を指でなぞっています。'],['b','明日、納品が早まるんですね。書いてあれば、平気です。'],['b','……平気って、久しぶりに言いました。','hap']]},
{id:'d2',if:()=>cu('d')&&mc('d'),s:()=>[['','となりに1人いるだけで、小松さんの手は、ふるえませんでした。'],['d','いらっしゃいませ。……言えた。練習、3回しかしてないのに。','hap']]},
{id:'e2',if:()=>cu('e')&&mc('e'),s:()=>[['e','戻りました。病院のあと、2時間だけ働きます。'],['','宇野さんはその2時間で、きのうの伝票のまちがいを1つ見つけました。'],['t','……4,200円か。よく見つけたな。'],['e','天井より、ずっとおもしろいです。','hap']]},
{id:'b1',if:()=>S.w>=2&&cu('b')&&!mb('b')&&!mc('b'),s:()=>[['','桐谷さんは朝から、時計と出口を、かわるがわる見ています。'],['b','今日の予定、3回変わりました。3回目から、数えるのをやめました。'],['m','変わるのがいけないんじゃなくて、先に見えないのが、つらいんですね。']]},
{id:'d1',if:()=>S.w>=3&&cu('d')&&!mc('d'),s:()=>[['','新しい仕事の初日。小松さんは、入口のマットの上から、動けませんでした。'],['d','おはようございます! ……あの、これだけは、家で60回やりました。'],{c:[['いいあいさつでした',()=>up('d','calm',10),[['d','……61回目が、いちばん、ちゃんと言えました。','hap']]],['今日は、マットの上で働きましょうか',()=>up('d','calm',10),[['d','……えっ。いいんですか。じゃあ、来た人にあいさつします。61回目から。','hap']]]]}]},
{id:'e1',if:()=>S.w>=2&&cu('e')&&!mc('e'),s:()=>[['','木曜日。宇野さんの名札が、今週もうら返しになっています。'],['e','病院は、1時間なんです。でも休みは1日からしか取れなくて。のこりの時間、家で天井の板を数えてます。'],['e','84枚です。先週も、84枚でした。']]},
{id:'t1',if:()=>S.mi>=3&&S.w>=3,s:()=>[['','かたづけの時間。武田さんが、電球をひとつ外していました。'],['t','ここの明かり、ちょっと強いだろ。'],['t','前の工場でな。「遅い」って言って、若いのを1人、辞めさせたことがある。'],['t','あとで知ったんだ。あいつ、照明がまぶしかっただけだって。……それだけのことを、おれは聞かなかった。'],{c:[['いま、聞いてるじゃないですか',()=>S.trust=cl(S.trust+3),[['t','……電球、そっち持っててくれ。']]],['その人に、会えるといいですね',()=>S.trust=cl(S.trust+3),[['t','ああ。……ここに来たら、いちばん暗い席を用意してやるさ。']]]]}]},
{id:'m1',if:()=>S.mi>=7&&S.w>=2,s:()=>[['','いちばん最後に鍵を閉めるのは、いつも南さんです。'],['m','所長が3人かわるあいだ、毎日わたしが閉めてました。'],['m','でも、閉めるだけの人には、なりたくなくて。朝もわたしが、開けることにしたんです。'],['m','……なので、§所長。3月が来ても、4月の朝も、開けますよ。わたし。','hap']]}];
/* 3年目からの「つづきの話」。n=題。前の話から7週以上あけて、条件が合ったものから1つずつ。
   だれかが就職していても、残っていても出るように、いる人・いない人で分ける。なにかを克服した話にはしない */
const Z=(id,n,c,s)=>({id,n,if:()=>S.mi>=24&&tn()-(S.q.et??-9)>=7&&c(),s}),told=n=>(S.q.c2||0)>=n;
EP.push(
Z('z1','2冊目の出勤簿',()=>1,()=>[['m','§所長。出勤簿が、いっぱいになりました。'],['m','これ、1冊で200ページあるんです。前の3人の所長のときは、最後まで使いきれなくて。'],['t','2冊目か。……買ったことがないな。'],['m','表紙に、なんて書きましょう。'],{c:[['作業所の名前だけで',()=>hug(3),[['m','はい。……所長の名前じゃなくて、いいんですね。'],['t','いいんだよ。人が替わっても、つづくってことだ。']]],['みんなに、書いてもらいましょう',()=>hug(3),[['','表紙は、名前でいっぱいになりました。1人だけ、にわとりの絵でした。'],['m','中身より、表紙のほうが読みごたえありますね。','hap']]]]}]),
Z('z2','月曜の10時',()=>cu('a')||gone('a'),()=>gone('a')?[['','平日の昼。朝倉さんが、入口に立っていました。'],['a','今日は休みです。ちゃんと、休みの日です。……ただ、最近、朝の会議が入るようになって。'],['a','目覚まし、4個にもどっちゃいました。','bad'],['m','会社の人に、もう言いました?'],['a','……言ったら、がっかりされる気がして。'],{c:[['職場の人と、3人で話しませんか',()=>S.trust=cl(S.trust+4),[['','つぎの週。朝の会議は、午後になりました。ほかにも2人、朝がつらい人がいたそうです。'],['a','言ってみたら、15分で終わりました。3か月なやんだのに。','hap']]],['まず、お昼を食べていってください',()=>S.trust=cl(S.trust+3),[['a','……ここの味噌汁、こんなに具が多かったですっけ。'],['','帰るとき、朝倉さんは「自分で言ってみます」と言いました。電話番号だけ、もう一度たしかめて。']]]]}]:[['','月曜の10時。見学の人が3人、入口で待っていました。'],['a','おはようございます。案内係の朝倉です。……見学は、わざと10時からにしてます。'],['','いちばん後ろの人が、小さく息をつきました。'],['a','朝、つらいですよね。ここ、10時でも「おはよう」なんです。','hap']]),
Z('z3','名指しの注文',()=>cu('o'),()=>[['r','§所長、注文だ。箱を50。……いや、ちがう。「大森さんの箱」を50だ。'],['o','名指しか。'],['r','先方が、角を指でさわってな。「この人に頼みたい」と、こうだ。'],['','大森さんは、しばらく注文書を見ていました。'],['o','30年やって、名前で来たのは、2回目だ。'],{c:[['箱の底に、名前を入れましょう',()=>{up('o','calm',12);S.trust=cl(S.trust+2)},[['o','小さくでいい。……小さく、はっきりだ。','hap']]],['数と日にちは、大森さんが決めてください',()=>{up('o','calm',12);S.trust=cl(S.trust+2)},[['o','40。それと、3日よけいにもらう。'],['r','かまわん。先方も「待つ」と言っとる。']]]]}]),
Z('z4','18ページの本',()=>cu('s')||gone('s'),()=>[...(gone('s')?[['','郵便がとどきました。差出人は、白石さんです。'],['','中には、手づくりの本が1冊。『はじめて来る人へ』と書いてあります。']]:[['','白石さんが、机に本を1冊置いて、すぐ戻っていきました。'],['','表紙には『はじめて来る人へ』と書いてあります。']]),['m','「1日目は、だれとも話さなくて大丈夫です」。……2ページ目が、これです。'],['m','「お昼は、いすが足りないように見えますが、足ります」。'],['t','「武田さんの声は大きいですが、怒ってはいません」……おい。'],['m','ふふ。いちばん大事なページじゃないですか。','hap'],['','つぎの日から、本は入口の棚に置かれました。武田さんの声は、少し小さくなりました。']]),
Z('z5','休みます、の電話',()=>cu('y')||gone('y'),()=>gone('y')?[['','三宅さんから電話です。'],['y','§所長、聞いてください! わたし今日、会社に「休みます」って言えたんです! 熱が出る前に!','hap'],['y','そしたら「お大事に」って。それだけでした。……それだけなんですね、ふつうは。'],['m','三宅さん。それで、いまはちゃんと寝てます?'],['y','……いま、寝ます!']]:[['','朝の電話を、南さんが取りました。'],['y','三宅です。……今日、休みます。つかれる前なんですけど。いいですか。'],['m','もちろん、いいですよ。……三宅さん。それ、はじめてですね。'],['y','はい。たおれてからじゃない休み、はじめてです。'],['','電話を切ったあと、南さんはカレンダーのその日に、小さな丸をつけました。']]),
Z('z6','留守のあいだの作戦',()=>cu('i')||gone('i'),()=>gone('i')?[['i','§所長! 仕事の帰りに寄ったっす! 作戦ノート、まだあります?'],['','ノートは、窓ぎわに置いたままでした。五十嵐さんが開くと、知らない字がならんでいました。'],['i','作戦31番、「くもりの日専用のいす」……。これ、だれが書いたんすか。'],['m','五十嵐さんが就職したあとに、来た人です。会ったこと、ないですよね。'],['i','……つづき、書いてっていいっすか。','hap']]:[['','五十嵐さんが、2週間ぶりに来ました。'],['i','……すんません。くもりが、長引いたっす。'],['','机の上に、作戦ノートがありました。休む前より、3ページふえています。'],['i','これ……だれが書いたんすか。'],['m','みんなです。「いないあいだも、進めておくから」って。'],['i','32番、「戻ってきた人に、理由を聞かない」。……採用っす。','hap']]),
Z('z7','モニターの使い道',()=>(cu('n')||gone('n'))&&S.trust>30&&each(()=>S.eq.cap).some(Boolean),()=>[['r','所長。例のあれ、もう1台ないか。しゃべると字が出る、あれだ。'],['m','野口さんのモニターですか?'],['r','商店街の集まりで借りただろう。そうしたら、じいさん連中が放さんのだ。「議題がわかる」と言ってな。'],['t','……いままで、わかってなかったのか。'],['r','わしもだ。'],...(cu('n')?[['n','でしょ! あれ、耳が聞こえる人にも、いいんですよ!','hap'],['','モニターには「みみがきこえるひとにも いいんですよ」と出ていました。']]:[['m','野口さんに電話したら、「でしょ!」って。……受話器から、はなれてても聞こえました。','hap']])]),
Z('z8','3番だけ、そのまま',()=>cu('b')&&told(3),()=>[['p','§所長。机が古くなってきたので、入れかえを考えています。'],['b','3番も、ですか。'],['','桐谷さんは、もう引き出しに手をかけていました。'],{c:[['3番は、そのままにします',()=>up('b','calm',14),[['b','……はい。ありがとうございます。みんなのは、新しくしてください。'],['p','ばらばらの部屋になりますけど、いいですか。'],['b','予定表に書いておいてくれたら、平気です。','hap']]],['桐谷さんは、どうしたいですか',()=>up('b','calm',14),[['b','そのままが、いいです。ほかの人は、ほかの人に聞いてください。'],['p','……そうですね。ひとりずつ、聞きます。'],['','聞いてみると、替えたい人が7人、そのままがいい人が5人でした。']]]]}]),
Z('z9','マットの上',()=>cu('d')&&S.mi-cu('d').since>=7,()=>[['','今日からの新しい人が、入口のマットの上で止まっています。'],['','だれかが声をかけようとしたとき、小松さんが、となりに立ちました。'],['d','……ここ、いい場所ですよね。わたしも、半年いました。'],['','2人は、しばらくマットの上にいました。'],['d','あっちのいすは、もう少しやわらかいです。……急がなくて、いいです。'],['m','お昼には、2人とも、いすに座っていましたよ。','hap']]),
Z('z10','天井の板',()=>cu('e'),()=>[['e','所長。うちの天井の板、83枚でした。'],['t','数えたのか。'],['e','はい。前は84枚あったので、1枚たりません。……とちゅうで、寝たみたいです。'],['','宇野さんは、通院の日の午後に、よく眠るようになりました。'],['e','数えなおすのは、やめておきます。83枚で、いいです。','hap']]),
Z('z11','武田さんのフレックス',()=>S.mi>=28,()=>[['','かたづけのあと。武田さんが、めずらしく書類を持ってきました。'],['t','§所長。……腰がな。医者に、毎日立つなと言われた。'],['t','やめどきかと思ったんだが。聞きたいことがある。あの、時間を人に合わせるってやつは……おれにも、使えるのか。'],{c:[[S.sites.some((_,i)=>sv(i).sy.flex)?'もちろんです。職員の分も、作ってあります':'では、作りましょう。職員の分も、いっしょに',()=>{hug(2);S.trust=cl(S.trust+2)},[['t','……そうか。じゃあ、水曜と金曜は、昼からにする。']]],['武田さんは、どう働きたいですか',()=>{hug(2);S.trust=cl(S.trust+2)},[['t','どう、ときたか。……座ってやれる検品なら、毎日でもいい。'],['m','では、いすを用意しますね。どれがいいか、選んでください。']]]]},['','つぎの日。武田さんのいすには、だれかが作った座布団が置いてありました。'],['t','……だれだ。ぴったりじゃないか。']]),
Z('z12','だれが鍵を開けたか',()=>S.mi>=29,()=>[['','朝の8時半。南さんから電話です。'],['m','§所長、すみません。熱が出て。……鍵、わたしが持ったままなんです。','bad'],['','いそいで行くと、入口はもう開いていて、お湯もわいていました。'],...(cu('y')?[['y','おはようございます! 合鍵の箱の番号、みんな知ってますよ? 南さんが、自分で教えてくれたんです。','hap']]:cu('o')?[['o','合鍵の箱の番号なら、みんな知ってるぞ。南さんが、自分で教えてくれたんだ。']]:[['t','合鍵の箱の番号なら、みんな知ってる。南が自分で教えたんだ。去年な。']]),['','3日後。南さんは、9時ちょうどに来ました。'],['m','だれかが開けてくれてる朝って、こんな感じなんですね。……明日も、9時に来ていいですか。','hap']]),
Z('z13','31人のうちの',()=>told(7),()=>[['k','近くまで来ただけだ。'],['m','今日の出張先は?'],['k','……ここだ。'],['','黒川部長は、手帳を出しました。31人の名前がならんでいます。'],['k','連絡がついたのは、12人。5人は働いていた。4人は、いまは働く気はないと言った。それもいい。'],['k','2人は、怒っていた。……当然だ。'],['t','のこりの1人は。'],['k','「見学だけなら」と。'],{c:[['いつでも、どうぞと伝えてください',()=>S.trust=cl(S.trust+4),[['k','来週の火曜だ。……わたしは、来ないほうがいいだろう。'],['m','その人に、聞いてみたらどうですか。']]],['部長も、つづけてください',()=>S.trust=cl(S.trust+4),[['k','あと19人だ。……時間はかかる。'],['m','いす、あけて待ってますね。']]]]}]),
Z('z14','自由に書く欄',()=>1,()=>[['h','こんにちは、市役所の早瀬です。今日は、しらべる日じゃなくて、おねがいです。'],['h','事業所のまとめを作っているんですが、数字ばっかりで。……いちばん下に、1行だけ、自由に書ける欄があるんです。'],{c:[['「朝が、こわくなくなった人がいます」',()=>S.trust=cl(S.trust+3),[['h','……これ、そのまま書きますね。直さずに。']]],['「休みますと、言えるようになった人がいます」',()=>S.trust=cl(S.trust+3),[['h','……いいですね。わたしも、言えるようになりたいです。']]],['「まだ、書けないことのほうが多いです」',()=>S.trust=cl(S.trust+3),[['h','……それ、いちばん正直かもしれません。書きます。']]]]},['','ひと月後。早瀬さんが、会議の紙を見せてくれました。議題の1つ目に、「自由に書く欄をふやす」とありました。']]),
Z('z15','店番さがし',()=>S.mi>=30&&S.trust>45,()=>[['r','所長。……店を、たたもうかと思ってな。'],['m','えっ。会長のお店を?'],['r','立ちっぱなしがきつい。店番がいれば、つづけたいんだが。朝から晩までなんて、いまどきだれも来ん。'],['t','なんで、朝から晩までなんだ。'],['r','なんでって……ずっと、そうだったからだ。'],{c:[['1日2時間を、4人でどうですか',()=>S.trust=cl(S.trust+5),[['r','4人。……その手があったか。']]],['まず、いちばん混む時間を教えてください',()=>S.trust=cl(S.trust+5),[['r','昼の2時間だな。……ほかは、ひまだ。わしひとりで足りる。']]]]},['','会長の店には、新しい張り紙が出ました。「店番の時間、相談できます」']]),
Z('z16','2杯目のお茶',()=>told(6),()=>[['','照明の点検の日。有馬さんが、つまみを1つずつ回していきます。'],['x','ここのつまみ、よく使われてますね。印が、すりへってる。'],['t','みんな、自分の明るさがちがうからな。……毎朝、変わるやつもいる。'],['','点検は、1時間で終わりました。'],['x','お茶、もう1杯もらってもいいですか。'],['t','……ああ。'],['','2人とも、あまり話しませんでした。むかしの話も、出ませんでした。'],['','それだけの日でした。']]),
Z('z17','雨の日の決まり',()=>[6,7,9].includes(mon()),()=>[['','朝から、ひどい雨です。電話が、つぎつぎに鳴ります。'],['m','いまので、6人目です。みなさん「すみません」って言うんですよ。雨なのに。'],['t','雨はだれのせいでもないだろう。'],{c:[['雨の日は、電話なしでおくれていいことに',()=>hug(4),[['m','「雨の日は、着いた時間がはじまりの時間」。……貼っておきますね。'],['','つぎの雨の日。電話は鳴りませんでした。10時の人も、昼の人も、家で休んだ人もいました。']]],['雨の日用の仕事を、つくっておきましょう',()=>hug(4),[['t','いそがない仕事を、雨の箱に入れておくか。'],['','箱には「あめ」と書いてあります。晴れの日も、ときどき使われています。']]]]}]),
Z('z18','入口の写真',()=>S.mi>=40&&EP.filter(e=>e.n&&S.q.f[e.id]).length>=7,()=>[['m','§所長、入口の写真、撮りなおしませんか。最初の、6人で撮ったやつ。'],['t','入りきるのか。いま、何人だ。'],['m',`いま働いている人が、${allU().length}人。「行ってきます」って言った人が、${S.tot.job}人。`],['','呼んだら、来られる人が、みんな来ました。来られない人は、窓に名前を貼りました。'],...(cu('s')?[['s','『まぶしいので、後ろのほうで。……でも、入ります』']]:[]),['t','おい、だれか、おれの前に立ってくれ。顔がかたい。'],['','写真のまん中には、いすが1つ、あいています。'],['m','つぎに来る人の分です。','hap']]));
const epNext=()=>S.q&&EP.find(e=>!S.q.f[e.id]&&e.if())||null;
function epDone(e){S.q.f[e.id]=1;noEv();if(e.n){S.q.et=tn();diary(`「${e.n}」`)}}
/* 物語のない人のひとこと: 入所のとき / 困りごとが助けられたとき */
/* 本人のひとこと。同じ困りごとでも、人によってちがう */
const JQ={oto:['にぎやかなのは、好きなんです。近くじゃなければ','耳せんをしていても、いいですか。話はちゃんと見ています','エアコンの音も、わたしには会話くらいの大きさです'],tsukare:['午前中だけなら、無敵です','10分横になれたら、午後も動けるんですけど','元気に見えた日の夜に、どっと来るんです'],asa:['夜は強いんですけどね。夜は','朝の電車、あと1時間おそければ座れるんです','10時からの仕事って、なかなかないんですよね'],tenki:['天気予報より、頭痛のほうが当たります','雨の日の電車が、いちばんの難関です','雨の日も、家でなら動けるんです'],yotei:['明日の予定、今日のうちに聞いてもいいですか','急に変わると、頭の中の予定表が全部消えるんです','予定は、手帳に3回書き写してます'],kuruma:['3センチの段差でも、わたしには山なんです','ひざが机の下に入ると、奥まで手がとどくんですよ','はじめての建物は、先に電話で入口を聞いてます'],kikoe:['聞き返すの、3回目からは笑ってごまかしてました','電話より、書いてもらえると早いです','顔を見て話してもらえると、わかりやすいです'],mie:['近づけば見えます。鼻がつくくらい','小さい字は、スマホで撮って広げてます','明るい所なら、細かい字も読めるんです'],kincho:['はじめての日は、だいたい記憶がないです','最初の1回だけ、となりにいてもらえたら','見られていると思うと、手が止まるんです'],tsuin:['木曜は病院です。毎週です','病院は1時間なのに、休みは1日なんですよね','通院の日も、午後は元気なんです'],nami:['いい日と悪い日、両方わたしです','悪い日に、だれに言えばいいかだけ決めておきたいです','先週の元気は、前借りだったみたいです'],komakai:['小さいネジは、つまむまでに3回かかります','おさえてくれる道具があれば、できそうなんです','大きいものなら、まかせてください']};
const MQ={oto:['時計の音まで聞こえます。……いい意味で','自分の考えごとが、ちゃんと聞こえます'],tsukare:['休める場所があると、かえって休まなくてすむんですね','10分休んで、午後もいつもどおりです'],asa:['電車、座れました','朝ごはんを食べてから来てます'],tenki:['雨の日は、家から『おはようございます』って打ちました','台風の日も、家で1件おわりました'],yotei:['次が見えるって、こんなに楽なんですね','変わる日は先に札が出るので、平気です'],kuruma:['入口で止まらずに入れたの、久しぶりです','この机、奥まで手がとどきます'],kikoe:['雑談に、ちゃんと間に合いました','会議で、はじめて意見を言いました'],mie:['背すじをのばしたまま、読めます','検品、まかせてください。傷まで見えます'],kincho:['となりに人がいると、手がふるえないです','はじめての仕事の日のこと、ちゃんとおぼえてます'],tsuin:['病院のあと、2時間だけ来ました。来てよかったです','有休が、半分のこってます。旅行に行こうかな'],nami:['悪い日が来るのが、前よりこわくないです','今日はだめな日です、って言えば通じるので'],komakai:['この道具を考えた人に会いたいです','おさえる手が、1本ふえた感じです']};
/* 就職・目標達成のとき */
const BYE={b:[['b','6時間、働けました。3番の机で。','hap']],d:[['d','面接、最初のあいさつだけで、5分ほめられました。','hap'],['d','……行ってきます。これは、練習してません。']],e:[['e','通院のこと、面接の最初に言ったんです。「わかりました」で、終わりました。1秒でした。','hap']],a:()=>S.q.f.a2?[['a','目覚まし、また2個にふやしました。……おくれたくない場所が、できたので。','hap']]:[['a','今日は、目覚ましが鳴る前に起きました。……いってきます。','hap']],s:[['s','『面接、筆談でいいと言われました』'],['s','……いって、きます。']],i:[['i','作戦13番っす。おれが、ほかの店を有名にする。','hap'],['m','12番までは、わたしたちが引きつぎますね。']],n:[['n','朝礼、文字で出してくれるそうです。おれの声は、工場ならちょうどいいって!','hap']],o:[['t','名人だな、大森さん。'],['o','名人って言うな。職人と言え。','hap']],y:[['y','6時間、働けました。とちゅうで、ちゃんと休んだので。','hap']]};
/* 職員になった日と、聞いたときの返事(本人の言葉) */
const SHO={o:[['m','大森さん、名札です。'],['o','……「職業指導員」。字が、小さいな。'],['t','名札に、文句をつけるな。'],['o','つぎのは、おれが彫る。','hap']],y:[['m','三宅さん、今日から職員ですね。'],['y','はい! ……あの、さっそくですけど、休憩、先にとってもいいですか。','hap'],['m','もちろんです。みんなも、とりやすくなりますから。','hap']],b:[['b','名札の場所が、ひとつ右に移りました。'],['b','……朝の予定は、わたしが書いてもいいですか。'],['m','お願いします。いちばんよく見ている人が、書くのがいいです。','hap']]};
const YESS={o:'……教えるのは、柄じゃない。だが、道具の置き場所くらいは、言える',y:'いいんですか! ……あ。返事の前に、1回休ませてください。……はい。やりたいです',b:'予定が、毎日おなじなら。……はい。やってみたいです'};
const yesS=u=>YESS[u.c]||['はい。……前から、言おうか迷ってたんです','ここの朝を、知ってるので。はじめて来た人に、教えられると思います','給料の話から、聞いてもいいですか。……はい。やりたいです'][u.id%3],noS=u=>['いまの仕事が、好きなんです。もうちょっと、上手になりたいので','教えるより、作ってるほうが、いいです','いまのままが、ちょうどいいです。でも、聞いてもらえて、うれしかったです'][u.id%3];
/* ---------- エンディング(2.4) ---------- 5年目の夏と秋に話が1つずつ、3月に「さいごの話」。行くか、もう1年いるかは所長が選ぶ。
   残るのも、りっぱな返事として書く。S.q.f: f1=1つ目を見た月 / f2 / go=行く / mo=残った回数 / fin=見おわった */
const FIN=[
{id:'f1',t:'となり町からの電話',ok:()=>S.mi>=50,s:()=>[
 ['','かたづけの時間に、電話が鳴りました。'],['k','わたしだ。……いま、いいか。'],
 ['k','となり町に、作業所がある。所長が、3人つづけて辞めた。来年の4月から来てくれる人を、さがしている。'],
 ['m','3人つづけて、ですか。……どこかで聞いた話ですね。'],
 ['k','行けとは言わん。返事は、3月でいい。ここに残るのも、りっぱな返事だ。'],
 {c:[['考えさせてください',()=>{},[['k','そうしてくれ。……いそがせる電話は、もうやめたんだ。']]],['まず、みんなに話します',()=>hug(2),[['k','ああ。それがいい。……わたしは、昔、それをしなかった。']]]]},
 ['','電話のあと、武田さんが、お茶を2つ持ってきました。'],['t','聞こえてたぞ。この部屋は、最初の日から、電話がつつぬけだ。']]},
{id:'f2',t:'五人目の話',ok:()=>S.mi-(S.q.f.f1||999)>=5,s:()=>[
 ['','みんなが帰ったあと。南さんが、いすを1つ、所長の机の前に持ってきました。'],['m','§所長。となり町の、お話ですけど。'],
 ['m','もし、行くなら。……ここの五人目は、わたしがやりたいです。'],['t','南が?'],
 ['m','書類は苦手です。大きい声も、出ません。それでも、いいですか。'],
 {c:[['苦手なところは、みんなで分けましょう',()=>hug(3),[['m','はい。……そのやり方なら、ずっと見てきましたから。','hap']]],['どんな所長に、なりたいですか',()=>hug(3),[['m','いすの数を、まちがえない所長です。','hap'],['t','なんだ、そりゃ。……いや。いいな、それ。']]]]},
 ['t','書類は、おれが見る。声は、出さんでいい。'],['m','でも、残ってくれるのも、うれしいんです。どっちでも、いいんですよ。ほんとうに。'],['','決めるのは、3月です。']]}];
const finNext=()=>S.q&&S.w===1&&S.mi>=50&&S.q.end>=2&&!S.q.f.fin&&FIN.find(e=>!S.q.f[e.id]&&e.ok())||null;
function finDone(e){S.q.f[e.id]=S.mi;S.q.lm=S.mi;noEv();diary(`「${e.t}」`)}
const finOk=()=>!!S.q&&S.mi>=60&&S.mi%12===0&&S.q.end>=2&&!!S.q.f.f2&&!S.q.f.fin; // 3月のまとめのあとだけ
/* さいごの話。k:1 のついた選ぶ場面は、「とばす」でも通りすぎない */
const finS=()=>{const n=S.q.f.mo||0,q=S.q;return[
 ['','3月のおわり。机の上に、封筒が2つ、ならんでいます。'],
 ['k',n?'1年たった。となり町は、まだ待つと言っている。':'返事を聞きに来た。……近くまで、来たついでにな。'],
 ['k','行く。残る。どちらの封筒も、用意してある。どちらでも、わたしは賛成だ。'],
 {k:1,c:[['となり町へ、行ってきます',()=>q.f.go=1,[
  ['t','……そうか。'],['','武田さんは、しばらく、窓のほうを見ていました。'],
  ['t','最初の日に言ったな。まだ信用はしてない、四人目だから、と。'],['t','あれは、とっくに取り消した。だが、礼は、まだ言ってなかった。……おそくなった。'],['t','世話になったな、§所長。'],['','出発の日の朝。時計は、もうすぐ10時です。'],
  ...(gone('a')?[['a','お休みをとって来ました! 10時の出発なら、間に合うので。','hap']]:cu('a')?[['a','間に合いました。……10時の出発で、よかったです。','hap'],['m','10時にしたの、所長なんですよ。']]:[]),
  ...(gone('s')?[['','白石さんから、メモがとどいています。'],['s','『着いたら、いちばん静かな席をさがしてください。だれかが、そこを待っています』']]:cu('s')?[['s','『音のしないところで、手をふります。見えるところに、います』']]:[]),
  ...(cu('i')||gone('i')?[['i','作戦ノート、1冊持ってってください! となり町用に、1ページめは、あけといたっす。','hap']]:[]),
  ...(cu('o')?[['','大森さんが、いすを1つ、押してきました。'],['o','持っていけ。高さは変えられるようにした。……だれが座るか、わからんからな。']]:[['','丸山会長が、いすを1つ、かついできました。'],['r','持っていけ。ここのみんなで、作ったんだと。高さが変わるぞ。だれが座っても、いいようにな。']]),
  ['','いすの裏に、小さく、みんなの名前がありました。'],['m','§所長。五人目、引きうけます。……当分って、けっこう長かったですね。','hap'],
  ['','みんなが、入口にならびました。いつもは、所長が立っている場所です。'],['m','せーの。'],['','「行ってらっしゃい!」'],
  {c:[['行ってきます',()=>{},[]]]}]],
 ['もう1年、ここにいます',()=>q.f.go=0,[['t','そうか。……じゃあ、来月もたのむ。'],['m','お茶、いれますね。今日は、いいほうのお茶です。','hap'],['k','わかった。となり町には、それまで、わたしが通う。……帰りに、ここへ寄る。'],...(n?[]:[['m','近くまで来たついで、ですね。','hap']])]]]}]};
/* 4月1日。1年目の最初の場面と、同じ始まり方をする */
const NEW1={id:'npz',nm:'ドアを開けた人',lk:{sk:'#ffd9b8',ha:7,hc:'#4a3350',cl:'#b7a4ff',ac:1}};
const townS=()=>[
 ['','4月1日。あなたは、小さな作業所の前に立っています。'],['','かばんが1つと、いすが1つ。'],['','呼び鈴を押す前に、ドアが、そっと開きました。'],
 [NEW1,'新しい、所長さんですか。……ここ、もう四人目で。みんな、まだ、信用してないと思います。'],
 {c:[['よろしくお願いします',()=>{},[[NEW1,'……はい。あの、なかへ、どうぞ。']]],['いすを、置いてもいいですか',()=>{},[[NEW1,'いす、ですか。……はい。どうぞ。']]]]},
 ['','部屋には、6人いました。いすも、6つありました。'],['','あなたは、7つめのいすを、まどぎわに置きました。'],
 [NEW1,'……足りてますよ? だれの、ですか。'],{c:[['つぎに来る人の分です',()=>{},[]]]},
 ['','入口のほうで、足音がひとつ、止まりました。']];
/* 作業所の呼び名。2年目からの成績を、いろいろな遊び方の平均とくらべて、いちばん目立つところで決める。順位ではない */
const KIND={job:['行ってきますの作業所','入口のマットは、よくすりへります。出ていく人と、帰りに寄る人が、どちらも踏むからです。'],keep:['つづきのある作業所','就職した人から、いまも電話が来ます。用件は、だいたい、今日のお昼のことです。'],wage:['給料日がにぎやかな作業所','25日の昼は、商店街がすこし混みます。丸山会長は、その日だけ、品数をふやすそうです。'],score:['見学のたえない作業所','見学の人が、いちばん写真をとるのは、スコア表ではなく、入口の予定ボードです。'],calm:['深呼吸のできる作業所','「休みます」の電話は、10秒で終わります。「はい、お大事に」。それだけです。'],black:['あしたも開いている作業所','来年の家賃は、もう用意してあります。武田さんは、来るとまずそれをたしかめて、安心してお茶を飲みます。'],senpai:['先輩のいる作業所','道具の場所も、休み方も、教えてくれるのは、ここで長く働いてきた職員です。話は、だいたい「わたしも、3回まちがえました」から始まります。'],tie:['手をつなぐ作業所','困ったときの電話番号が、かべに8つ貼ってあります。むこうのかべにも、ここの番号があります。']};
const KB={job:[122,55],keep:[71,21],wage:[15.6,1],score:[145,19],calm:[88.3,4.4],black:[10.4,1.7],senpai:[2.8,2]};
function endKind(){if(tieN()>=TIE.length)return'tie';const Y=S.yrs.filter(y=>y.y>1&&y.n);if(!Y.length)return'job';const a=f=>Y.reduce((s,y)=>s+(+f(y)||0),0)/Y.length,v={job:a(y=>y.dj/Math.max(1,y.n)*100),keep:a(y=>y.kr),wage:a(y=>y.avg),score:a(y=>y.sc),calm:a(y=>y.calm),black:a(y=>y.black),senpai:S.tot.st||0};return Object.keys(KB).sort((p,q)=>(v[q]-KB[q][0])/KB[q][1]-(v[p]-KB[p][0])/KB[p][1])[0]}
/* そのあと。[だれ, ここにいるとき, 就職したとき] */
const EPI=[['a','10時に来て、見学の人の案内をしています。','後輩に貸した目覚ましが、まだ返ってきません。','職員になりました。10時の当番です。'],['o','つぎの注文も、いすだそうです。','名指しの注文が、いまも来ます。','職業指導員。名札は、自分で彫りました。'],['s','『はじめて来る人へ』の、つづきを書いています。','新しい職場でも、いちばん静かな席です。','『はじめて来る人へ』を書く、職員になりました。'],['y','つかれる前に休んだ日は、カレンダーに丸をつけます。','「休みます」の電話が、短くなりました。','職員の中で、いちばん先に休憩をとる係です。'],['i','くもりの日の作戦が、いちばん多くなりました。','レジの下に、作戦ノートを置いています。','職員になりました。作戦ノートは、みんなのノートになりました。'],['n','モニターの前が、いつもいちばんにぎやかです。','新しい職場にも、モニターが入りました。','職員になりました。朝礼は、声と文字の両方です。'],['b','引き出しは、今日もかたいです。','新しい職場でも、3番の机にしてもらいました。','朝の予定を書く職員です。字は、毎日おなじ大きさです。'],['d','入口のマットの上で、新しい人のとなりに立ちます。','あいさつの練習は、ときどき、まだしています。','職員になりました。入口で、となりに立つ係です。'],['e','天井の板は、もう数えていません。','通院の日の午後が、いちばんはかどるそうです。','職員になりました。通院の日は、予定表に丸がついています。']];
const EPS=()=>[['m','五人目の所長。いすの数を、毎朝かぞえます。'],['t','書類の係になりました。字が、思ったよりきれいです。'],...(allS().some(s=>s.c==='p')?[['p','もう返さなくていい鍵を、1つ持っています。']]:[]),['k',(S.q.c2||0)>7?'手帳の名前に、丸がふえていきます。':'出張先は、いつも反対方向です。'],['h','まとめの用紙の「自由に書く欄」を、2行にふやしました。'],['r','商店街の地図を、また刷りなおしました。'],...((S.q.c2||0)>6?[['x','点検の日は、お茶を2杯飲んで帰ります。']]:[])];
function epilog(){const A=allA(),nm=o=>o.nm;return{k:endKind(),y:Math.floor(S.mi/12),who:EPI.map(([c,h,g,w])=>mb(c)?[c,w]:cu(c)?[c,h]:gone(c)?[c,g]:null).filter(Boolean).concat(EPS()),yrs:S.yrs.map(y=>({y:y.y,nm:y.nm,n:y.md.length})),nums:[['就職した人',S.tot.job,'人'],['ここでの目標をかなえた人',S.tot.goal,'人'],...(S.tot.st?[['職員になった人',S.tot.st,'人']]:[]),['いま働いている人',allU().length,'人'],['納品した仕事',S.tot.jobs,'件'],...(S.sites.length>1?[['作業所',S.sites.length,'か所']]:[]),...(tieN()?[['手をつないだ作業所',tieN(),'か所']]:[])],names:[...new Set([...allU().map(nm),...A.filter(a=>a.st<2).map(a=>a.u.nm),...allS().map(nm)])]}}

/* ---------- 審査の結果 ---------- */
/* 2年目以降の3月: 1年目に届かなかったときだけ */
function again(r){const n=[r.sc.sum>=120,S.tot.job>=2,S.money>=0].filter(Boolean).length;if(n>=2){S.q.end=n;return[['k','去年、1年待つと言った。'],['k',`スコア、${r.sc.sum}点。就職、${S.tot.job}人。資金、${yen(S.money)}。`],['k','……待って、よかった。閉所は、なしだ。'],['t','長い試験だったな、所長。','hap']]}return[['k','……まだ、足りない。'],['k','だが、ここの顔ぶれは、去年より明るい。もう1年だ。'],['m','来年こそ、ですね。']]}
function ending(r){const v=[r.sc.sum>=120,S.tot.job>=2,S.money>=0],n=v.filter(Boolean).length;S.q.end=n;return[
 ['','3月31日。黒川部長が、机に書類をならべました。'],['k',`スコア、${r.sc.sum}点。就職、${S.tot.job}人。資金、${yen(S.money)}。`],
 ...(n===3?[['k','……3つとも、そろっている。合格だ。'],['','部長は、かばんから封筒を出しかけて、またしまいました。'],['k','閉所の書類だ。もう、いらん。']]:n===2?[['k','ひとつ、足りない。'],['','だれも、なにも言いませんでした。'],['k','……だが、1年前は、ひとつもなかった。残りは来年の宿題とする。閉所は、とりやめだ。']]:[['k','約束の条件には、届いていない。'],...(cu('s')?[['','そのとき、いちばん後ろで、いすの鳴る音がしました。'],['s','あの。……つづけたい、です。'],['','みんなが、ふり返りました。']]:[['m','部長。もう少しだけ、時間をください。'],['','みんなが、うしろに立っていました。']]),['k','……あと1年だ。1年、待つ。']]),
 ...(gone('a')?[['a','間に合った! ……今日、休みをとって来ました。はじめての有給です。','hap']]:[]),
 ...(cu('o')?[['r','祝いの菓子だ。箱は、ここのだぞ。'],['','箱の底に、小さく「大森」とありました。']]:[['r','祝いの菓子だ。箱は、もちろん、ここのだぞ。']]),
 ['t','四人目。……いや、§所長。'],['m','五人目は、当分いりませんね。','hap'],['','4月の朝。いつもの時間に、南さんが鍵を開けました。']]}
/* 2年目からはじめる: 1年目を自動で進め、審査に合格した記録を作る */
function newGame2(seed=Date.now()){for(let n=0;n<60;n++){newGame(seed+n*7919);for(let k=0;k<48;k++){for(const c of['a','o','s','y','i'])if(cu(c)&&S.mi>4&&S.mi<9)up(c,'calm',1);manage(S.mi?60:0);if(S.mi>1&&S.w===1&&S.users.length>=cap()&&S.money>260)buy('eq','room1');if(S.sites.length<2&&sup()*10<=S.users.length&&S.wait.length&&S.money>200)hire('shien');if(k<47)runWeek();S.ev=null}
  const r=runWeek().rep;S.ev=null;if(!r||r.sc.sum<120||S.tot.job<2||S.money<0||S.users.length<9||['a','o','s','y','i','n'].filter(cu).length<3)continue;
  S.money=Math.max(S.money,320);S.m0=S.money;const q=S.q;q.end=3;q.c2=q.k2=0;q.m2=-1;q.gd=0;for(let i=0;i<12;i++){q.f['c'+i]=1}for(const e of EP)if(!'bdez'.includes(e.id[0]))q.f[e.id]=1;q.f.fu=q.f.sc=1;q.f.mt=2;q.log=[...CH.map((c,i)=>[i,`第${i+1}話「${c.t}」`]),[11,'本部の審査に合格']];return S}return newGame(seed)}
