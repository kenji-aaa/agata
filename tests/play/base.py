# 共通: 画面を開く。書体は curl で取り寄せて差しこむ
import os,subprocess,sys
from playwright.sync_api import sync_playwright
HTML='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../agata.html'));ERR=[];C={}
def font(r):
    u=r.request.url
    if u not in C:
        C[u]=subprocess.run(['curl','-sS','-m','30','-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36',u],capture_output=True).stdout
    r.fulfill(body=C[u],content_type='text/css' if 'googleapis' in u else 'font/woff2',headers={'access-control-allow-origin':'*'})
def page(p,w,h,test=True,touch=False,scale=1):
    b=p.chromium.launch();x=b.new_context(viewport={'width':w,'height':h},has_touch=touch,device_scale_factor=scale);c=x.new_page()
    c.on('pageerror',lambda e:ERR.append(str(e)));c.on('console',lambda m:ERR.append(m.text) if m.type=='error' else None)
    c.route('**/*',lambda r:font(r) if 'fonts.g' in r.request.url else r.continue_())
    if test:c.add_init_script('window.TEST=1')
    c.add_init_script("try{localStorage.setItem('agata-y1','1')}catch(e){}") # 「2年目から」を出しておく
    c.goto(HTML);c.wait_for_timeout(1200);return b,c
def talk(c,hit,log=None,pick=0):
    # 会話の画面を最後まで読む
    for _ in range(200):
        if not c.evaluate("()=>$('ep').open"):return
        if log is not None:log.append(c.evaluate("()=>$('eT')?($('eN').innerText+'|'+$('eT').textContent):'■'+$('ep').innerText"))
        hit(f'#eC [data-c="{pick}"]' if c.evaluate("()=>!!document.querySelector('#eC button')") else '#eX')
