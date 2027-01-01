#!/usr/bin/env python3
"""요청 13 동작 그림(가로 한 줄 시트)을 게임 규격으로 넣는다.

파일 이름:
  병사 공격  <병종>-<방향>-attack.png   병종 shield bow spear horse eng, 3칸
  장수 걷기  <이름>-<방향>-walk.png     이름은 characters/illust/dir/ 폴더 이름(hero, unhak …), 4칸
  장수 공격  <이름>-<방향>-attack.png   3칸
  방향 fr fl br bl

하는 일: 칸 수로 똑같이 나눠(흰 배경이면 tools/unwhite.py로 지움) 모든 칸 공통 상자로 자르고,
칸 가운데 가장 낮은 실루엣 높이를 몸 높이로 보고 그 높이가 384px이 되게 같은 배율로 줄인다
(창·칼을 높이 든 칸 때문에 몸이 작아지지 않게). 발 위치는 칸들의 아래 15% 알파 평균.
결과: characters/actions/<soldier|walk|atk>/<이름>/<방향>-<1..n>.webp
      characters/actions/manifest.json 의 해당 항목 {n, m:[발x 비율, 발선 y 비율, 몸 위 y 비율]}
게임은 manifest만 읽으므로 index.html은 고치지 않는다. 좌우 반전·재채색 없음.

사용: python3 tools/action-frames.py 받은폴더/*.png
"""
import json, os, re, subprocess, sys, tempfile
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'characters', 'actions')
MAN = os.path.join(OUT, 'manifest.json')
SOLDIERS = ('shield', 'bow', 'spear', 'horse', 'eng')
LEADERS = set(os.listdir(os.path.join(ROOT, 'characters', 'illust', 'dir')))
BODY = 384


def cells_of(path, n):
    im = Image.open(path).convert('RGBA')
    opaque = im.getchannel('A').getextrema()[0] == 255
    cw = im.width / n
    out = []
    for i in range(n):
        c = im.crop((round(i * cw), 0, round((i + 1) * cw), im.height))
        if opaque:
            d = tempfile.mkdtemp()
            a, b = os.path.join(d, 'in.png'), os.path.join(d, 'out.png')
            c.save(a)
            subprocess.run([sys.executable, '-I', os.path.join(HERE, 'unwhite.py'), a, b, '150', '90'], check=True,
                           capture_output=True, env={**os.environ, 'UNWHITE_KEEP': '1'})
            c = Image.open(b).convert('RGBA')
        out.append(c)
    return out


def foot_x(c, box):
    a = c.getchannel('A')
    y0 = box[3] - max(2, round((box[3] - box[1]) * .15))
    sx = n = 0
    px = a.load()
    for y in range(y0, box[3]):
        for x in range(box[0], box[2]):
            if px[x, y] > 100:
                sx += x
                n += 1
    return sx / n if n else (box[0] + box[2]) / 2


def main(files):
    man = json.load(open(MAN)) if os.path.isfile(MAN) else {}
    for f in files:
        base = os.path.splitext(os.path.basename(f))[0]
        m = re.match(r'(.+)-(fr|fl|br|bl)-(walk|attack)$', base)
        if not m:
            print('이름 규칙(이름-방향-walk|attack.png)과 다름, 건너뜀:', f)
            continue
        name, k, act = m.groups()
        if name in SOLDIERS and act == 'attack':
            kind, n = 'soldier', 3
        elif name in LEADERS:
            kind, n = ('walk', 4) if act == 'walk' else ('atk', 3)
        else:
            print('병종·장수 이름이 아님(병사는 attack만), 건너뜀:', f)
            continue
        cs = cells_of(f, n)
        boxes = [c.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox() for c in cs]
        if any(b is None for b in boxes):
            print('빈 칸이 있음, 건너뜀:', f)
            continue
        u = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
        body = min(b[3] - b[1] for b in boxes)
        sc = BODY / body
        fx = sum(foot_x(c, b) for c, b in zip(cs, boxes)) / n
        W, H = u[2] - u[0], u[3] - u[1]
        d = os.path.join(OUT, kind, name)
        os.makedirs(d, exist_ok=True)
        size = (max(1, round(W * sc)), max(1, round(H * sc)))
        for i, c in enumerate(cs):
            c.crop(u).resize(size, Image.LANCZOS).save(os.path.join(d, f'{k}-{i + 1}.webp'), 'WEBP', quality=92, method=6)
        mm = [round((fx - u[0]) / W, 4), 1.0, round(1 - body / H, 4)]
        man.setdefault(kind, {}).setdefault(name, {})[k] = {'n': n, 'm': mm}
        print('저장:', f'characters/actions/{kind}/{name}/{k}-1..{n}.webp', size, mm)
    os.makedirs(OUT, exist_ok=True)
    json.dump(man, open(MAN, 'w'), ensure_ascii=False, indent=1, sort_keys=True)
    print('manifest:', {k: len(v) for k, v in man.items()})


if __name__ == '__main__':
    main(sys.argv[1:])
