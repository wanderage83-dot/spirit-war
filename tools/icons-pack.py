#!/usr/bin/env python3
"""요청 15 아이콘을 게임에 넣는다: python3 tools/icons-pack.py <폴더>
폴더의 <이름>.png(또는 4x4 시트가 아니라 낱장)를 흰 배경 제거·여백 자르기·정사각 96px webp로 icons/에 쓰고 icons/manifest.json을 갱신한다.
이름은 index.html의 ICO 표에 있는 키여야 한다."""
import sys,os,json,re
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=html=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
keys=set(re.findall(r"(\w+):'",re.search(r"const ICO=\{(.*?)\};",src).group(1)))
def unwhite(im):
    im=im.convert('RGBA');px=im.load();w,h=im.size
    if px[0,0][3]<10: return im
    for y in range(h):
        for x in range(w):
            r,g,b,a=px[x,y]
            if r>242 and g>242 and b>242: px[x,y]=(r,g,b,0)
    return im
out=os.path.join(ROOT,'icons');os.makedirs(out,exist_ok=True)
man=os.path.join(out,'manifest.json');have=set(json.load(open(man))) if os.path.exists(man) else set()
for f in sorted(os.listdir(sys.argv[1])):
    n,ext=os.path.splitext(f)
    if ext.lower() not in ('.png','.webp') or n not in keys: 
        if ext.lower() in ('.png','.webp'): print('건너뜀(이름 없음):',f)
        continue
    im=unwhite(Image.open(os.path.join(sys.argv[1],f)));bb=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
    if bb: im=im.crop(bb)
    s=max(im.size);sq=Image.new('RGBA',(s,s),(0,0,0,0));sq.paste(im,((s-im.width)//2,(s-im.height)//2))
    sq.resize((96,96),Image.LANCZOS).save(os.path.join(out,n+'.webp'),'WEBP',quality=88,alpha_quality=90);have.add(n);print('넣음',n)
json.dump(sorted(have),open(man,'w'),ensure_ascii=False);print('manifest',len(have))
