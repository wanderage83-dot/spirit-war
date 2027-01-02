#!/usr/bin/env python3
"""요청 16 손그림 효과 시트를 게임에 넣는다: python3 tools/fx-paint.py <폴더>
<이름>.png(가로 한 줄 같은 폭 칸)를 칸 수대로 나눠 공통 여백을 자르고, 높이 최대 256으로 줄여 fx/paint/<이름>.webp(한 줄 시트)와
fx/paint/manifest.json {이름:{w,h,n,c,px,py,fps,sc}}를 쓴다. sc는 옛 도트 효과와 화면 크기가 비슷하도록 맞춘 배율."""
import sys,os,json
from PIL import Image,ImageChops,ImageFilter
import math
# 칸 가장자리까지 번진 옅은 연무가 네모로 보이지 않게: 타원 가장자리 흐림 + 아주 옅은 알파 걷기
HAZE={'poof':30,'poofgui':30,'slam':30,'bolt':30}
# 배경처럼 깔린 거의 흰 연무(채도 낮고 밝음)는 색으로 걷는다. 가운데 섬광은 남긴다
WHITE={'poof','poofgui','slam'}
def dewhite(c,early=True):
    w,h=c.size;px=c.load()
    for y in range(h):
        for x in range(w):
            r,g,b,a=px[x,y]
            if not a: continue
            mx,mn=max(r,g,b),min(r,g,b);l=(r+g+b)/3;sat=(mx-mn)/(mx or 1)
            t=min(1,max(0,(l-212)/30))*min(1,max(0,(.16-sat)/.1))
            d=math.hypot((x-w/2)/(w/2),(y-h*.7)/(h/2));t*=min(1,max(0,(d-.1)/.18)) if early else 1
            px[x,y]=(r,g,b,int(a*(1-.9*t)))
    return c
def feather(c,cut=14):
    w,h=c.size;m=Image.new('L',(w,h))
    px=m.load()
    for y in range(h):
        for x in range(w):
            d=math.hypot((x-w/2)/(w/2),(y-h/2)/(h/2));t=min(1,max(0,(1.0-d)/.3));px[x,y]=int(255*t*t*(3-2*t))
    a=c.getchannel('A').point(lambda v:0 if v<cut else min(255,int((v-cut)*255/(255-cut))))
    c.putalpha(ImageChops.multiply(a,m));return c
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FR={'hit':6,'crit':8,'blunt':6,'parry':6,'poof':8,'poofgui':8,'bolt':8,'heal':8,'slam':8,'volley':8}
OLD_H={'hit':73,'crit':133,'blunt':83,'parry':102,'poof':78,'poofgui':78,'bolt':264,'heal':117,'slam':174,'volley':159}
BOTTOM={'poof','poofgui','bolt','heal','slam','volley'}
out=os.path.join(ROOT,'fx','paint');os.makedirs(out,exist_ok=True)
man=os.path.join(out,'manifest.json');M=json.load(open(man)) if os.path.exists(man) else {}
for f in sorted(os.listdir(sys.argv[1])):
    n,ext=os.path.splitext(f)
    if n not in FR or ext.lower() not in ('.png','.webp'): continue
    im=Image.open(os.path.join(sys.argv[1],f)).convert('RGBA');k=FR[n];cw=im.width//k
    cells=[feather(dewhite(im.crop((i*cw,0,(i+1)*cw,im.height)),i<k/2) if n in WHITE else im.crop((i*cw,0,(i+1)*cw,im.height)),HAZE.get(n,14)) for i in range(k)]
    bbs=[c.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox() for c in cells]
    bbs=[b for b in bbs if b];x0=min(b[0] for b in bbs);y0=min(b[1] for b in bbs);x1=max(b[2] for b in bbs);y1=max(b[3] for b in bbs)
    cells=[c.crop((x0,y0,x1,y1)) for c in cells];w,h=cells[0].size;s=min(1,256/h);w2,h2=max(1,round(w*s)),max(1,round(h*s))
    sheet=Image.new('RGBA',(w2*k,h2),(0,0,0,0))
    for i,c in enumerate(cells): sheet.paste(c.resize((w2,h2),Image.LANCZOS),(i*w2,0))
    # 밝은 땅에서도 보이게 그림 뒤에 옅은 어두운 번짐을 구워 넣는다
    a=sheet.getchannel('A').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(5)).point(lambda v:int(v*.42))
    halo=Image.new('RGBA',sheet.size,(28,20,12,0));halo.putalpha(a);halo.alpha_composite(sheet);sheet=halo
    sheet.save(os.path.join(out,n+'.webp'),'WEBP',quality=82,alpha_quality=85)
    cx=(cw/2-x0)*s;py=(h2*.9 if n in BOTTOM else (im.height/2-y0)*s)
    M[n]={'w':w2,'h':h2,'n':k,'c':k,'px':round(cx),'py':round(py),'fps':16 if n in BOTTOM else 20,'sc':round(OLD_H[n]*1.15/h2,3)}
    print('넣음',n,M[n])
json.dump(M,open(man,'w'),ensure_ascii=False,indent=0);print('manifest',len(M))
