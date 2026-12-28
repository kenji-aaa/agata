# 会話の画面を撮る。使い方: python3 say.py 幅 高さ 撮影先
import sys
from base import *
w,h,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
S=[('m',"scene([['t','職業指導員の武田だ。悪いけど、まだ信用はしてない。所長、もう四人目なんでね。'],['m','……なので所長。3月が来ても、4月の朝も、開けますよ。わたし。','hap']])",1),
('s',"scene([['s','『前の学校では、しゃべらないと、いないことになりました。ここでは、書いたら返事がきます』'],{c:[['となりに返事を書く',()=>{},[]],['声で「ありがとう」と伝える',()=>{},[]]]}])",1),
('k',"scene([['o','角が、0.5ミリずれてる。'],['k','見るのは3つ。スコア、就職した人数、それから資金だ。では、よろしく。']])",1),
('r',"scene([['i','所長! 作戦7番! マルシェに、おれたちの店を出す!','hap'],['r','場所なら空いてるぞ。毎年、はしっこがな。']])",1),
('n',"scene([['h','障害福祉課の早瀬です。スコアのご説明にうかがいました。'],['','白石さんは、笑っていました。']])",1),
('goal',"goalD()",0),('cheer',"cheer(CH[0].g)",0)]
with sync_playwright() as p:
    b,c=page(p,w,h);c.click('#new');c.wait_for_timeout(80);c.click('#r0');c.wait_for_timeout(150);c.click('#eX');c.click('#eS');c.wait_for_timeout(100)
    for n,s,k in S:
        c.evaluate("s=>{$('dg').close();eval(s)}",s);c.wait_for_timeout(80)
        for _ in range(k):c.click('#eX')
        c.wait_for_timeout(350);c.screenshot(path=f'{out}/s_{n}_{w}.png')
        o=c.evaluate("()=>{const r=$('ep').getBoundingClientRect();return[r.left,innerWidth-r.right,innerHeight-r.bottom,r.top].map(Math.round)}")
        if k:print(n,o,'はみ出し' if min(o)<0 else '');c.click('#eS')
    print('ERR',ERR);b.close()
