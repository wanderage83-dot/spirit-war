import sys,colorsys,numpy as np
from PIL import Image
HEAD=float(__import__('os').environ.get('HEAD','0'))  # 그림 위쪽 이 비율(알파 상자 기준)은 그대로(눈 색 보존)
def rec(src,dst):
    im=Image.open(src).convert('RGBA');a=np.asarray(im).astype(np.float32)/255
    r,g,b,al=a[...,0],a[...,1],a[...,2],a[...,3]
    mx=np.max(a[...,:3],-1);mn=np.min(a[...,:3],-1);d=mx-mn+1e-6
    h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60;s=np.where(mx>0,d/(mx+1e-6),0);v=mx
    m=(h>=125)&(h<=200)&(s>0.08)&(al>0.5)
    if HEAD>0:
        ys=np.where(al.max(1)>0.5)[0];y0,y1=ys[0],ys[-1];m[:int(y0+(y1-y0)*HEAD)]=False
    nh=np.full_like(h,222);ns=np.clip(s*1.5+0.28,0,0.9);nv=v*0.74
    # hsv->rgb
    hh=nh/60;i=np.floor(hh)%6;f=hh-np.floor(hh);p=nv*(1-ns);q=nv*(1-f*ns);t=nv*(1-(1-f)*ns)
    sel=[(i==k) for k in range(6)]
    R=np.select(sel,[nv,q,p,p,t,nv]);G=np.select(sel,[t,nv,nv,q,p,p]);B=np.select(sel,[p,p,t,nv,nv,q])
    out=a.copy();out[...,0]=np.where(m,R,r);out[...,1]=np.where(m,G,g);out[...,2]=np.where(m,B,b)
    Image.fromarray((out*255+.5).astype(np.uint8)).save(dst,lossless=True)
for x in sys.argv[1:]:
    s,d=x.split('=');rec(s,d)
