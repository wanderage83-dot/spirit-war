#!/usr/bin/env python3
"""대사 편집기 데이터(lines.json) 만들기.
1) 정적 서버(8782)를 띄우고: node tools/dialogue-editor/meta.cjs raw.json meta.json  (raw.json은 아래 --raw로 먼저 만든다)
   python3 tools/dialogue-editor/build.py --raw OUT/raw.json
   NODE_PATH=$(npm root -g) node tools/dialogue-editor/meta.cjs OUT/raw.json OUT/meta.json
   python3 tools/dialogue-editor/build.py OUT/raw.json OUT/meta.json OUT/lines.json
2) Artifact 편집기(https://claude.ai/artifact/TadAmVxTBuWV4iLptUaqKr)를 lines.json과 함께 다시 게시한다.
"""
import bisect, json, re, subprocess, sys, importlib.util as iu
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sp = iu.spec_from_file_location('audit', ROOT / 'tools/dialogue-audit.py'); A = iu.module_from_spec(sp); sp.loader.exec_module(A)
ok = lambda x: x is None or x.startswith(('o_', 'ruler:', 'fallen'))
SRC = {'SAGA_Q': '본편 대화', 'SAGA_X': '본편 대화', 'DUOS': '둘만의 이야기', 'BONDS_Q': '인연', 'BONDS_X': '인연', 'DRAMA_ON': '전투 중 위기', 'DRAMA': '전투 중 위기', 'THIRD': '3파전 난입', 'GCMD': '귀왕군 장수', 'GCMD_X': '귀왕군 장수', 'CHASE': '추격·위기', 'RESCUE_ON': '구원 시퀀스', 'BOND_PAIRS': '인연 단계', 'ACT_INTRO_Q': '막 서술', 'ACT_INTRO_X': '막 서술', 'LORD_DEF': '전투 음성', 'CHAPTER_CARD': '기타'}
ORDER = ['본편 대화', '둘만의 이야기', '인연', '인연 단계', '추격·위기', '구원 시퀀스', '전투 중 위기', '3파전 난입', '귀왕군 장수', '막 서술', '전투 음성', '기타']
a = sys.argv[1:]
if a[0] == '--raw':
    L, _ = A.load(); Path(a[1]).write_text(json.dumps(L, ensure_ascii=False)); sys.exit()
L = json.loads(Path(a[0]).read_text()); M = json.loads(Path(a[1]).read_text())
s = (ROOT / 'index.html').read_text()
decl = [(m.start(), m.group(1)) for m in re.finditer(r'(?:const|let|var) ([A-Z][A-Z0-9_]{2,})\s*=', s)]; dp = [d[0] for d in decl]
sc, order = {}, []
for x in L:
    if not ok(x['sp']): continue
    k = bisect.bisect(dp, x['pos']); nm = decl[k - 1][1] if k else '?'
    if x['b'] not in sc:
        sc[x['b']] = {'ch': x['ch'] or '', 'src': SRC.get(nm, '기타'), 'l': []}; order.append(x['b'])
    sc[x['b']]['l'].append([x['i'], x['sp'], x['t']])
scenes = [sc[k] for k in order]; pos = {id(v): n for n, v in enumerate(scenes)}
scenes.sort(key=lambda v: (ORDER.index(v['src']) if v['src'] in ORDER else 99, pos[id(v)]))
ver = subprocess.check_output(['git', 'rev-parse', '--short', 'HEAD'], cwd=ROOT).decode().strip()
ap = ROOT / 'tools/dialogue-editor/applied.json'
cur = {l[0]: l[2] for v in scenes for l in v['l']}
done = {}
for r in (json.loads(ap.read_text()) if ap.exists() else []):
    if cur.get(r['i']) == r['new']: done[str(r['i'])] = [r['old'], r.get('day', '')]
out = {'done': done, 'ver': ver, 'names': {k: v for k, v in M['n'].items() if ok(k)}, 'col': {k: v for k, v in M['f'].items() if ok(k) and v}, 'ch': M['ch'], 'scenes': scenes}
Path(a[2]).write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':'))); print(len(scenes), sum(len(v['l']) for v in scenes))
