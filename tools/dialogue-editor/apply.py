#!/usr/bin/env python3
"""대사 편집기에서 고친 줄을 index.html과 사신기.md에 반영한다.
   ArtifactData list(collection edits, out_dir=DIR)로 받은 JSON 파일들이 있는 폴더를 준다.
   python3 tools/dialogue-editor/apply.py DIR [--dry]
각 줄은 원래 문장(old)이 지금 index.html에 그대로 있을 때만 바꾼다(같은 화자, 원래 번호에 가장 가까운 것). 못 찾은 줄은 알린다."""
import json, sys, importlib.util as iu
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sp = iu.spec_from_file_location('audit', ROOT / 'tools/dialogue-audit.py'); A = iu.module_from_spec(sp); sp.loader.exec_module(A)
dry = '--dry' in sys.argv
E = []
for f in Path(sys.argv[1]).rglob('*.json'):
    d = json.loads(f.read_text()); d = d.get('data', d); E.append((f.stem, d))
L, _ = A.load(); s = (ROOT / 'index.html').read_text(); md = (ROOT / '사신기.md').read_text()
rep, miss = [], []
for k, e in E:
    sp_ = e.get('sp') or None
    c = [x for x in L if x['t'] == e['old'] and x['sp'] == sp_]
    if not c: miss.append((k, e['old'])); continue
    x = min(c, key=lambda x: abs(x['i'] - e['i']))
    new = e['new'].replace('\\', '\\\\').replace('"', '\\"') if s[x['pos'] - 1] == '"' else e['new'].replace("'", "\\'")
    rep.append((x['pos'], len(e['old']), new, e))
for p, n, new, e in sorted(rep, key=lambda r: -r[0]):
    s = s[:p] + new + s[p + n:]
mdn = 0
for _, _, _, e in rep:
    o = '— ' + e['old']
    if md.count(o) == 1: md = md.replace(o, '— ' + e['new']); mdn += 1
    else: print('사신기.md 확인 필요:', e['old'][:40], md.count(o))
print(f'반영 {len(rep)}줄 · 사신기.md {mdn}줄 · 못 찾음 {len(miss)}줄')
for k, o in miss: print('  못 찾음', k, o[:50])
if not dry:
    (ROOT / 'index.html').write_text(s); (ROOT / '사신기.md').write_text(md)
    # 반영한 줄은 applied.json에 남겨 편집기에 「반영됨」으로 계속 표시한다
    import datetime; ap = ROOT / 'tools/dialogue-editor/applied.json'
    old = json.loads(ap.read_text()) if ap.exists() else []; day = datetime.date.today().isoformat()
    for _, _, _, e in rep:
        prev = next((r for r in old if r['i'] == e['i'] and r['new'] == e['old']), None)
        old = [r for r in old if r is not prev]
        old.append({'i': e['i'], 'ch': e.get('ch', ''), 'sp': e.get('sp', ''), 'old': prev['old'] if prev else e['old'], 'new': e['new'], 'day': day})
    ap.write_text(json.dumps(sorted(old, key=lambda r: r['i']), ensure_ascii=False, indent=0))
