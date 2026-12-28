# PVの曲と効果音。ぜんぶ計算で作る(素材は使っていない)。120BPM、1小節2秒、39小節=78秒。
#   python pv/sound.py <出力.wav>
import numpy as np, sys, wave
R=48000;L=78.0;N=int(L*R);rng=np.random.default_rng(7)
f=lambda m:440*2**((m-69)/12)
dry=np.zeros((N,2));wet=np.zeros((N,2));duck=np.ones(N)
def put(x,at,g=1,pan=0,rev=0,to=None):
    i=int(at*R)
    if i>=N or i<0: return
    x=x[:N-i];p=(pan+1)*np.pi/4;s=np.stack([x*np.cos(p),x*np.sin(p)],1)*1.414*g
    dry[i:i+len(x)]+=s
    if rev: wet[i:i+len(x)]+=s*rev
T=lambda d:np.arange(int(d*R))/R
def lp(x,fc):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X/np.sqrt(1+(q/fc)**4),len(x))
def hp(x,fc):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X*(q/fc)**2/np.sqrt(1+(q/fc)**4),len(x))
def fade(x,a=.004,b=.03):
    n=len(x);e=np.ones(n);k=int(a*R);e[:k]=np.linspace(0,1,k);k=min(n,int(b*R));e[-k:]*=np.linspace(1,0,k);return x*e
# 楽器
def box(m,d=1.6): # オルゴール
    t=T(d);w=2*np.pi*f(m);return fade((np.sin(w*t)+.42*np.sin(2.0*w*t)*np.exp(-t*5)+.24*np.sin(5.4*w*t)*np.exp(-t*16))*np.exp(-t*2.9)*.5)
def mar(m,d=.7): # マリンバ
    t=T(d);w=2*np.pi*f(m);return fade((np.sin(w*t)*np.exp(-t*7)+.5*np.sin(3.98*w*t)*np.exp(-t*24)+.12*np.sin(9.9*w*t)*np.exp(-t*60))*.75,.002)
def uke(m,d=.9): # はじく弦(カープラス・ストロング)
    P=R/f(m);n=int(P)+1;b=lp(rng.uniform(-1,1,n*4),4200)[:n];M=int(d*R*(n+.5)/P)+2;out=np.empty(M);p=0;b=b/np.abs(b).max()
    while p<M:
        k=min(n,M-p);out[p:p+k]=b[:k];p+=k;b=.4965*(b+np.roll(b,1))
    out=np.interp(np.arange(int(d*R))*(n+.5)/P,np.arange(M),out) # 音の高さを正しく合わせる
    return fade(out*np.exp(-T(d)*2.2)*.5,.001)
def bass(m,d=.42):
    t=T(d);w=2*np.pi*f(m);return fade((np.sin(w*t)+.35*np.sin(2*w*t)*np.exp(-t*6)+.12*np.sin(3*w*t)*np.exp(-t*9))*np.exp(-t*2.2)*.8,.006,.05)
def pad(ms,d):
    t=T(d);x=sum(np.sin(2*np.pi*f(m)*(1+s)*t+rng.uniform(0,6))+.3*np.sin(4*np.pi*f(m)*(1+s)*t) for m in ms for s in(-.0016,.0016))/len(ms)/2;return fade(x*.42,.35,.5)
def lead(m,d): # 主旋律。やわらかい笛とベル
    t=T(d+.12);v=1+.0035*np.sin(2*np.pi*5.2*t)*np.clip((t-.15)*5,0,1);w=2*np.pi*f(m)*np.cumsum(v)/R
    return fade((np.sin(w)+.28*np.sin(2*w)+.1*np.sin(3*w))*np.minimum(1,t/.02)*np.exp(-t*.9)*.42,.01,.1)
def kick(): t=T(.3);return fade(np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*34))))*np.exp(-t*13)*1.1,.001)
def clap():
    t=T(.24);x=hp(lp(rng.normal(0,1,len(t)),6500),900);e=sum(np.where(t>=o,np.exp(-(t-o)*(34 if o>.02 else 160)),0) for o in(0,.011,.023));return fade(x*e*.3,.001)
def shk(a=1): t=T(.07);return fade(hp(rng.normal(0,1,len(t)),6500)*np.exp(-t*62)*.17*a,.004,.01)
def swell(d): t=T(d);x=hp(rng.normal(0,1,len(t)),2600);return fade(x*(t/d)**3*.32,.01,.02)
def crash(): t=T(2.2);return fade(hp(rng.normal(0,1,len(t)),4200)*np.exp(-t*2.6)*.3,.002,.3)
def tone(fr,d,v=.07): t=T(d);return fade(2/np.pi*np.arcsin(np.sin(2*np.pi*fr*t))*np.exp(-t*5/d)*v*5,.006,.02) # ゲームの効果音と同じ三角波
SE={'tap':[(660,0,.07)],'ok':[(784,0,.1),(1047,.07,.16)],'week':[(523,0,.12),(659,.12,.12),(784,.24,.2)],'coin':[(988,0,.08),(1319,.08,.28)],'fan':[(523,0,.14),(659,.13,.14),(784,.26,.14),(1047,.39,.5),(784,.39,.5),(1319,.52,.5)]}
def se(k,at,g=1,pan=0):
    for fr,o,d in SE[k]: put(tone(fr,max(d,.09)),at+o,g,pan,.25)
def pop(at,m,g=1,pan=0): t=T(.12);put(fade(np.sin(2*np.pi*(f(m)*t+f(m)*.5*(1-np.exp(-t*30))/30))*np.exp(-t*30)*.6,.001),at,g,pan,.2)
C={'C':(48,[60,64,67]),'G':(43,[59,62,67]),'Am':(45,[60,64,69]),'F':(41,[60,65,69]),'Em':(40,[59,64,67]),'Dm':(50,[62,65,69]),'E':(40,[59,64,68]),'G/B':(47,[59,62,67]),'Gs':(43,[60,62,67])}
# 2.5で足した場面: 職員(46-50)、5年目の3月(58-62)、エンドロール(62-68)。前からの音は、X() で後ろへずらす
X=lambda t:t+(4 if t>=46 else 0)+(10 if t>=54 else 0)
bar=lambda i:X(i*2.0)
raw=lambda i:i*2.0
# 0-3 オルゴール
for i,(c,m) in enumerate([('Am',[76,72,69,72]),('F',[77,72,69,72]),('Dm',[74,69,77,74]),('E',[76,71,68])]):
    b,ch=C[c];put(pad([b]+ch,2.3),bar(i),.34,0,.5)
    for k,n in enumerate(m): put(box(n),bar(i)+k*.5,.5,(k%2-.5)*.4,.55)
put(swell(1.0),7.0,1.0,0,.3)
for at in(3.98,4.22):put(tone(1175,.16)+tone(1397,.16),at,.35,-.3,.3) # 電話
# 4拍子のうごき
def groove(i,c,lv,o=None):
    b,ch=C[c];o=bar(i) if o is None else o
    for k,n in enumerate([b,b+12,b+7,b+12] if lv>1 else [b,b+7]):put(bass(n if n>=40 else n+12),o+k*(.5 if lv>1 else 1),.62)
    for k,q in enumerate([0,.75,1,1.75] if lv>1 else [.5,1.5]):
        for j,n in enumerate(ch):put(uke(n+12*(n<60)),o+q+j*.012,.34,.35,.22)
    for k in range(8):put(shk(1 if k%2 else .55),o+k*.25,.9,-.35)
    if lv>1:
        for q in(0,1):
            put(kick(),o+q,.8);j=int((o+q)*R);n=int(.2*R);duck[j:j+n]=np.minimum(duck[j:j+n],np.linspace(.62,1,min(n,N-j)))
        for q in(.5,1.5):put(clap(),o+q,.8,.08,.35)
    if lv>2:put(kick(),o+1.75,.45);put(pad([n+12 for n in ch],2.1),o,.2,0,.5)
S=[(4,'C',3),(5,'G',3),(6,'Am',1),(7,'Em',1),(8,'F',1),(12,'C',2),(13,'G/B',2),(14,'Am',2),(15,'F',2),(16,'G',2),(17,'Em',2),(18,'Am',2),(19,'F',2),(20,'G',2),(21,'C',2),(22,'C',2),(23,'F',3),(24,'G',3),(25,'Em',3),(26,'Am',3),(29,'C',3),(30,'F',3)]
for i,c,l in S:groove(i,c,l)
for i,c,l in((23,'Am',2),(24,'G',2),(31,'C',1),(32,'Em',1),(33,'Am',1)):groove(i,c,l,raw(i))
# 旋律 [小節, [(拍, 音, 長さ)…]]
M={4:[(0,79,.5),(.5,76,.25),(.75,79,.25),(1,84,.75),(1.75,83,.25)],5:[(0,83,.5),(.5,79,.5),(1,74,.5),(1.5,79,.5)],
 12:[(0,76,.5),(.5,79,.5),(1,84,.5),(1.5,79,.5)],13:[(0,81,.25),(.25,83,.25),(.5,79,.75),(1.5,74,.5)],14:[(0,76,.5),(.5,81,.5),(1,84,.75),(1.75,86,.25)],
 15:[(0,84,.5),(.75,81,.25),(1,77,.5),(1.5,81,.5)],16:[(0,83,.5),(.75,79,.25),(1,74,.5),(1.5,79,.5)],17:[(0,79,.5),(.75,76,.25),(1,71,.5),(1.5,76,.5)],18:[(0,76,.25),(.25,77,.25),(.5,79,.5),(1,81,.9)],
 19:[(0,81,.5),(.5,84,.5),(1,89,.75),(1.75,88,.25)],20:[(0,86,.5),(.5,83,.5),(1,79,.9)],21:[(0,88,.5),(.5,86,.25),(.75,84,.25),(1,79,.5),(1.5,84,.5)],22:[(0,86,.25),(.25,88,.25),(.5,84,1.2)],
 23:[(0,84,.25),(.25,86,.25),(.5,89,.5),(1,88,.5),(1.5,84,.5)],24:[(0,86,.75),(.75,83,.25),(1,79,.5),(1.5,83,.5)],25:[(0,83,.25),(.25,84,.25),(.5,88,.5),(1,86,.5),(1.5,83,.5)],26:[(0,84,.75),(.75,81,.25),(1,84,.9)],
 29:[(0,79,.5),(.5,76,.25),(.75,79,.25),(1,84,.75),(1.75,86,.25)],30:[(0,89,.5),(.5,88,.25),(.75,84,.25),(1,86,.5),(1.5,83,.5)]}
for i,ns in M.items():
    for q,n,d in ns:put(lead(n-12,d),bar(i)+q,.5,-.06,.35);put(mar(n),bar(i)+q,.26,.22,.25)
# 23-24 職員になる人
for i,ns in {23:[(0,81,.5),(.5,84,.5),(1,88,.75),(1.75,86,.25)],24:[(0,86,.5),(.5,83,.25),(.75,84,.25),(1,86,.9)]}.items():
    for q,n,d in ns:put(lead(n-12,d),raw(i)+q,.5,-.06,.35);put(mar(n),raw(i)+q,.26,.22,.25)
# 29-30 5年目の3月: 立ち止まる / 31-33 エンドロール: はじめの旋律を、オルゴールで
for i,c in((29,'Dm'),(30,'Gs')):
    b,ch=C[c];put(pad([b-12]+ch,2.2),raw(i),.42,0,.6);[put(box(n+12),raw(i)+k*.5,.42,(k%2-.5)*.4,.55) for k,n in enumerate([ch[0],ch[1],ch[2],ch[1]])]
for i,c,ns in((31,'C',[(0,79),(.5,76),(.75,79),(1,84),(1.75,83)]),(32,'Em',[(0,83),(.5,79),(1,76),(1.5,79)]),(33,'Am',[(0,81),(.75,79),(1,84)])):
    b,ch=C[c];put(pad([b]+ch,2.3),raw(i),.3,0,.6);[put(box(n),raw(i)+q,.6,(k%2-.5)*.4,.55) for k,(q,n) in enumerate(ns)]
# 6-8 ひとりずつ: マリンバの短い返事
for i,ns in {6:[72,76,69],7:[71,76,67],8:[72,77,69]}.items():
    for k,n in enumerate(ns):put(mar(n),bar(i)+.5+k*.25,.5,.15,.35)
# 9-10 立ち止まる / 11 もりあげる
for i,c in((9,'Dm'),(10,'Gs')):
    b,ch=C[c];put(pad([b-12]+ch,2.2),bar(i),.42,0,.6);[put(box(n+12),bar(i)+k*.5,.42,(k%2-.5)*.4,.55) for k,n in enumerate([ch[0],ch[1],ch[2],ch[1]])]
for k in range(4):put(shk(.5),bar(10)+k*.5,.8,-.3)
for k,n in enumerate([67,69,71,72,74,76,79,83]):put(mar(n),22+k*.25,.62,(k%2-.5)*.5,.35);put(clap(),22+k*.25,.22+.05*k,0,.2);pop(22+k*.25,72+k,.5,(k%2-.5)*.6)
put(kick(),22,.8);put(kick(),23,.8);put(swell(1),23,.9,0,.3)
# 27-28 しずかに / 31 おわり
for i,c,ns in((27,'F',[84,81,77,81]),(28,'G',[83,79,74])):
    b,ch=C[c];put(pad([b+12]+ch,2.3),bar(i),.4,0,.6)
    for k,n in enumerate(ns):put(box(n),bar(i)+k*.5,.52,(k%2-.5)*.4,.6)
put(swell(.7),X(57.3),.8,0,.3)
b,ch=C['C'];E0=X(62);put(pad([b]+ch+[72],2.0),E0,.5,0,.7);put(bass(48,1.2),E0,.7);put(kick(),E0,.8)
for j,n in enumerate([60,64,67,72,76,84]):put(uke(n,1.8),E0+j*.03,.42,.2,.4);put(box(n+12,1.9),E0+j*.05,.3,-.2,.6)
for at in(8,24,46,58):put(crash(),X(at),.55,.1,.3)
for q in(9.0,58.5):pop(X(q),76,.7);put(clap(),X(q),.5,0,.3)
put(kick(),8,1.1);put(kick(),X(58),1.1)
# 効果音(場面の時刻に合わせる)
for i in range(5):pop(18.3+i*.12,64+i*2,.45,(i-2)*.2)
for i in(12,14,16,24,26,28):put(swell(.12),i-.12,.5,.2);pop(i+.36,79 if i>20 else 71,.5,.4)
se('week',30.9,.5);[pop(31.0+.43*k,67+k*2,.35) for k in range(5)];se('coin',33.2,.6)
for k in range(12):pop(34.4+k*.11,72+k,.22,.4)
se('ok',36.0,.5)
se('fan',38.05,.5,.2);se('fan',42.05,.5,.2);se('fan',46.05,.5,.2);se('ok',48,.55);se('tap',59.45,.6);se('ok',63,.35)
for k,n in enumerate([60,64,67,72]):pop(X(47)+k*.5,n,.9,(-.4,.4,0,-.2)[k]);put(kick(),X(47)+k*.5,.5);put(mar(n+12),X(47)+k*.5,.5,(-.4,.4,0,-.2)[k],.3)
# 雨と雪の場面の空気
t=T(1.0);put(fade(hp(rng.normal(0,1,len(t)),1800)*.05,.05,.1),X(51),1)
for q in(54.25,54.31):put(box(91,.8),X(q)+(.18 if q>54.3 else 0),.4,-.5,.6) # 入口のベル
for k in range(5):put(fade(lp(rng.normal(0,1,int(.05*R)),500)*np.exp(-T(.05)*70)*.7,.002,.01),X(54.6)+k*.3,.5,-.5+k*.12,.2)
# 残響と仕上げ
n=int(1.6*R);ir=np.stack([rng.normal(0,1,n)*np.exp(-T(1.6)*4.4) for _ in range(2)],1);ir=np.stack([lp(ir[:,c],5200) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=N+n;W=np.stack([np.fft.irfft(np.fft.rfft(wet[:,c],m)*np.fft.rfft(ir[:,c],m),m)[:N] for c in(0,1)],1)
x=dry*duck[:,None]+W*.55*duck[:,None];x=np.stack([hp(x[:,c],32) for c in(0,1)],1);x/=np.abs(x).max();x=np.tanh(x*2.1)/np.tanh(2.1)
e=np.ones(N);k=int(1.1*R);e[-k:]=np.linspace(1,0,k)**1.5;x*=e[:,None]*.89
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
for a in range(0,int(L),4):s=x[a*R:(a+4)*R];print(a,'大きさ',round(20*np.log10(np.sqrt((s**2).mean())+1e-9),1),'dB 最大',round(np.abs(s).max(),2))
