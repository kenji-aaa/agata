#!/usr/bin/env python3
"""src/ の3つをつないで agata.html(1ファイルで動くゲーム)を作る。  使い方: python3 build.py
  head.html … 画面の骨組みと見た目 / logic.js … ルール・数字・物語(Node でも動く) / view.js … 絵・画面・操作
logic.js と view.js は同じ名前空間で動くので、名前のぶつかりをここで調べる。"""
import pathlib,subprocess,sys,tempfile
D=pathlib.Path(__file__).resolve().parent;r=lambda n:(D/'src'/n).read_text(encoding='utf-8')
h,l,v=r('head.html'),r('logic.js'),r('view.js')
# 効果音を埋めこむ
import base64,json
se={p.stem:base64.b64encode(p.read_bytes()).decode() for p in sorted((D/'oto'/'se').iterdir())};assert v.count('const SEB={}')==1;v=v.replace('const SEB={}','const SEB='+json.dumps(se,separators=(',',':')))
with tempfile.NamedTemporaryFile('w',suffix='.js',encoding='utf-8') as f:
    f.write(l+v);f.flush();c=subprocess.run(['node','--check',f.name],capture_output=True,text=True)
if c.returncode:sys.exit(c.stderr[:800])
s=h+l+'</script>\n<script>\n'+v+'</script></body></html>\n';(D/'agata.html').write_text(s,encoding='utf-8',newline='');print('agata.html',len(s.encode()),'バイト')
