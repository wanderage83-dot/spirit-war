#!/usr/bin/env python3
"""요청 12 단심 기마 그림 → 게임용 파일.

art-requests/request-12-dansim-ride/dansim-ride[-fl|-br|-bl].png 를 읽어
- characters/illust/dir/dansim/<fr|fl|br|bl>.webp : 네 방향을 같은 키(창끝~말발굽)로 맞추고 발(말발굽) 중심을 같은 x에 둔 같은 크기 상자
- characters/dansim.webp, fc/characters/dansim.webp : 대화 전신(fr, 이미 청룡 남색이라 재채색 없음)
을 만든다. 좌우 반전·재채색 없음. ILLUST_META.dansim 값을 출력한다.

사용: python3 tools/illust-ride.py
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'art-requests/request-12-dansim-ride')
FILES = {'fr': 'dansim-ride.png', 'fl': 'dansim-ride-fl.png', 'br': 'dansim-ride-br.png', 'bl': 'dansim-ride-bl.png'}
H = 330          # 전장 상자 안 그림 키(호연 334·비연 331과 비슷)
PAD = 2


def clean(im):
    a = im.getchannel('A').point(lambda v: 0 if v < 8 else v)
    im.putalpha(a)
    return im.crop(a.getbbox())


def foot_x(im):
    a = im.getchannel('A')
    w, h = im.size
    tot = cnt = 0
    for y in range(int(h * .94), h):
        for x in range(w):
            if a.getpixel((x, y)) > 128:
                tot += x; cnt += 1
    return tot / cnt


ims = {}
for k, f in FILES.items():
    im = clean(Image.open(os.path.join(SRC, f)).convert('RGBA'))
    im = im.resize((round(im.width * H / im.height), H), Image.LANCZOS)
    ims[k] = (im, foot_x(im))

L = max(fx for im, fx in ims.values())
R = max(im.width - fx for im, fx in ims.values())
W = round(L + R) + PAD * 2
CH = H + PAD * 2
out = os.path.join(ROOT, 'characters/illust/dir/dansim')
os.makedirs(out, exist_ok=True)
for k, (im, fx) in ims.items():
    c = Image.new('RGBA', (W, CH), (0, 0, 0, 0))
    c.paste(im, (round(PAD + L - fx), PAD), im)
    c.save(os.path.join(out, k + '.webp'), 'WEBP', lossless=True, quality=100, method=6)

# 대화 전신: fr을 비연 대화 그림 키(489)에 맞춘다
big = clean(Image.open(os.path.join(SRC, FILES['fr'])).convert('RGBA'))
big = big.resize((round(big.width * 489 / big.height), 489), Image.LANCZOS)
for p in ['characters/dansim.webp', 'fc/characters/dansim.webp']:
    big.save(os.path.join(ROOT, p), 'WEBP', quality=92, method=6)

print('"dansim":[%s,%s,%s]' % (round((PAD + L) / W, 4), round((PAD + H) / CH, 4), round(PAD / CH, 4)))
