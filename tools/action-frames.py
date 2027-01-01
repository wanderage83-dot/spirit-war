#!/usr/bin/env python3
"""요청 13 동작 그림(가로 한 줄 시트)을 게임 규격으로 넣는다.

파일 이름:
  병사 공격  <병종>-<방향>-attack.png   병종 shield bow spear horse eng, 3칸
  장수 걷기  <이름>-<방향>-walk.png     이름은 characters/illust/dir/ 폴더 이름(hero, unhak …), 4칸
  장수 공격  <이름>-<방향>-attack.png   3칸
  방향 fr fl br bl

칸 나누기: 칸 너비가 같지 않아도 되게 투명한 세로 틈으로 나눈다(틈이 많으면 좁은 틈부터 합치고,
모자라면 똑같이 나눔). 흰 배경이면 tools/unwhite.py로 지운다.
크기 맞춤: 같은 방향의 기존 정지 그림과 「몸 높이」(창·칼처럼 가는 부분을 뺀, 폭이 넓은 줄의
맨 위~발)가 같아지게 한다. 병사 정지 그림은 그림 전체 높이=h, 장수는 ILLUST_META 머리~발=h×ILLUST_BODY로
그려지므로 그 기준을 프레임 좌표로 옮겨 manifest의 m[2]에 적는다.
정렬: 모든 칸의 발 x(아래 15% 알파 평균)와 발선(맨 아래)을 같은 자리에 둔 한 크기 캔버스로 만든다.
결과: characters/actions/<soldier|walk|atk>/<이름>/<방향>-<1..n>.webp
      characters/actions/manifest.json {n, m:[발x 비율, 발선 y 비율, 기준 위 y 비율]}
게임은 manifest만 읽는다. 좌우 반전·재채색 없음.

사용: python3 tools/action-frames.py 받은폴더/*.png
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'characters', 'actions')
MAN = os.path.join(OUT, 'manifest.json')
SOLDIERS = ('shield', 'bow', 'spear', 'horse', 'eng')
LEADERS = set(os.listdir(os.path.join(ROOT, 'characters', 'illust', 'dir')))
SCALE_FIX = {('guiatk', 'spear'): .87}
TARGET = {'soldier': 130, 'walk': 190, 'atk': 190, 'guiatk': 130, 'guiwalk': 130}   # 저장 그림의 몸 높이(px)
BODY_ROW = .35   # 줄 폭이 가장 넓은 줄의 이 비율 이상이면 몸으로 본다


def illust_meta():
    s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    m = re.search(r'const ILLUST_META=(\{[^}]*\})', s)
    return json.loads(re.sub(r'(?<=[\[,])\.', '0.', m.group(1)))


def alpha(im):
    return np.array(im.getchannel('A')) > 40


def body_span(a):
    """(몸 위 y, 발선 y) — 가는 무기 줄을 뺀 몸."""
    rows = a.sum(1)
    ys = np.nonzero(rows)[0]
    top = np.nonzero(rows >= rows.max() * BODY_ROW)[0][0]
    return int(top), int(ys[-1]) + 1


def foot_x(a):
    ys = np.nonzero(a.any(1))[0]
    y1 = ys[-1] + 1
    y0 = y1 - max(2, round((y1 - ys[0]) * .15))
    xs = np.nonzero(a[y0:y1])[1]
    return float(xs.mean())


def split(im, n):
    a = alpha(im)
    col = a.any(0)
    runs, s = [], None
    for x, v in enumerate(col):
        if v and s is None:
            s = x
        if not v and s is not None:
            runs.append([s, x]); s = None
    if s is not None:
        runs.append([s, len(col)])
    runs = [r for r in runs if r[1] - r[0] > 6]
    while len(runs) > n:
        g = min(range(len(runs) - 1), key=lambda i: runs[i + 1][0] - runs[i][1])
        runs[g:g + 2] = [[runs[g][0], runs[g + 1][1]]]
    if len(runs) < n:
        cw = im.width / n
        runs = [[round(i * cw), round((i + 1) * cw)] for i in range(n)]
    return [im.crop((x0, 0, x1, im.height)) for x0, x1 in runs]


def load(path):
    im = Image.open(path).convert('RGBA')
    if im.getchannel('A').getextrema()[0] == 255:
        d = tempfile.mkdtemp()
        a, b = os.path.join(d, 'in.png'), os.path.join(d, 'out.png')
        im.save(a)
        subprocess.run([sys.executable, '-I', os.path.join(HERE, 'unwhite.py'), a, b, '150', '90'], check=True,
                       capture_output=True, env={**os.environ, 'UNWHITE_KEEP': '1'})
        im = Image.open(b).convert('RGBA')
    return im


def still_ref(kind, name, k, meta):
    """정지 그림에서 (몸 높이 px, 화면 기준 높이 px)."""
    if kind in ('guiatk', 'guiwalk'):
        im = Image.open(os.path.join(ROOT, 'characters', 'soldier-gui', name, f'{k}.webp')).convert('RGBA')
        t, b = body_span(alpha(im))
        return b - t, im.height          # 망자군 병사도 그림 전체 높이가 h
    if kind == 'soldier':
        p = os.path.join(ROOT, f'{name}.webp') if k == 'fr' else os.path.join(ROOT, 'characters', 'soldier-dir', name, f'{k}.webp')
        im = Image.open(p).convert('RGBA')
        t, b = body_span(alpha(im))
        return b - t, im.height          # 그림 전체 높이가 h
    im = Image.open(os.path.join(ROOT, 'characters', 'illust', 'dir', name, f'{k}.webp')).convert('RGBA')
    t, b = body_span(alpha(im))
    mm = meta[name]
    return b - t, (mm[1] - mm[2]) * im.height   # 머리~발이 h×ILLUST_BODY


def main(files):
    man = json.load(open(MAN)) if os.path.isfile(MAN) else {}
    meta = illust_meta()
    for f in files:
        base = os.path.splitext(os.path.basename(f))[0]
        m = re.match(r'(.+)-(fr|fl|br|bl)-(walk|attack)$', base)
        if not m:
            print('이름 규칙과 다름, 건너뜀:', f); continue
        name, k, act = m.groups()
        if name.startswith('gui-') and name[4:] in ('shield', 'bow', 'spear', 'horse'):
            name = name[4:]
            kind, n = ('guiwalk', 4) if act == 'walk' else ('guiatk', 3)
        elif name in SOLDIERS and act == 'attack':
            kind, n = 'soldier', 3
        elif name in LEADERS and name in meta:
            kind, n = ('walk', 4) if act == 'walk' else ('atk', 3)
        else:
            print('병종·장수 이름이 아님, 건너뜀:', f); continue
        cells = split(load(f), n)
        info = []
        for c in cells:
            a = alpha(c)
            if not a.any():
                break
            ys, xs = np.nonzero(a.any(1))[0], np.nonzero(a.any(0))[0]
            t, b = body_span(a)
            info.append(dict(c=c, x0=xs[0], x1=xs[-1] + 1, y0=ys[0], y1=ys[-1] + 1, fx=foot_x(a), body=b - t))
        if len(info) < n:
            print('빈 칸, 건너뜀:', f); continue
        body = float(np.median([i['body'] for i in info]))
        sb, sref = still_ref(kind, name, k, meta)
        sc = TARGET[kind] / body
        L = max(i['fx'] - i['x0'] for i in info); R = max(i['x1'] - i['fx'] for i in info)
        U = max(i['y1'] - i['y0'] for i in info)
        W, H = round((L + R) * sc) + 2, round(U * sc) + 2
        fxp, fy = round(L * sc) + 1, H - 1
        d = os.path.join(OUT, kind, name)
        os.makedirs(d, exist_ok=True)
        for j, i in enumerate(info):
            c = i['c'].crop((i['x0'], i['y0'], i['x1'], i['y1']))
            c = c.resize((max(1, round(c.width * sc)), max(1, round(c.height * sc))), Image.LANCZOS)
            cv = Image.new('RGBA', (W, H), (0, 0, 0, 0))
            cv.alpha_composite(c, (round(fxp - (i['fx'] - i['x0']) * sc), fy - c.height))
            cv.save(os.path.join(d, f'{k}-{j + 1}.webp'), 'WEBP', quality=76, alpha_quality=60, method=4)
        ref = sref * (body / sb) * sc          # 화면 기준 높이를 저장 그림 px로
        mm = [round(fxp / W, 4), round(fy / H, 4), round(fy / H - ref / H, 4)]
        f = SCALE_FIX.get((kind, name), 1)   # 수평 창대 때문에 몸 높이를 작게 잰 시트 보정(눈으로 맞춘 값)
        if f != 1:
            mm[2] = round(mm[1] - (mm[1] - mm[2]) / f, 4)
        man.setdefault(kind, {}).setdefault(name, {})[k] = {'n': n, 'm': mm}
        print(f'{kind}/{name}/{k}', (W, H), mm)
    os.makedirs(OUT, exist_ok=True)
    json.dump(man, open(MAN, 'w'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    print('manifest:', {k: len(v) for k, v in man.items()})


if __name__ == '__main__':
    main(sys.argv[1:])
