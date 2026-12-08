#!/usr/bin/env python3
"""사신전기 대사 점검: index.html의 모든 [화자,대사] 줄을 뽑아 규칙 위반 후보를 찾는다.

사용:
  python3 tools/dialogue-audit.py            # 항목별 개수
  python3 tools/dialogue-audit.py --show 군주챙김   # 그 항목의 줄을 앞뒤 대사와 함께
  python3 tools/dialogue-audit.py --dump out.json  # 모든 줄(번호·위치·화자·장) JSON

후보일 뿐이다. 문맥을 읽고 사람이 판단한다(.claude/skills/spirit-war-dialogue 참고).
"""
import bisect, json, re, sys
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent / 'index.html'
LORD = {'o_hero', 'ruler:qing', 'ruler:xuan', 'ruler:bai', 'ruler:zhu'}
SUB = {'o_un', 'o_muk', 'o_dan', 'o_yeon', 'o_seol', 'o_dog', 'o_bi', 'o_hong', 'o_ha', 'o_ho', 'o_eun', 'o_sa'}
MALE = {'o_hero', 'ruler:qing', 'ruler:xuan', 'o_muk', 'o_un', 'o_yeon', 'o_dog', 'o_ho', 'o_eun', 'o_hong', 'o_mujin', 'o_baek'}
MALE_SUB = MALE & SUB

def load():
    s = SRC.read_text(encoding='utf8')
    pat = re.compile(r'\[(null|"[a-z_:]{1,16}"|\'[a-z_:]{1,16}\')\s*,\s*("((?:[^"\\]|\\.)*)"|\'((?:[^\'\\]|\\.)*)\')')
    chs = [(m.start(), m.group(1) or m.group(2) or m.group(3)) for m in re.finditer(r'"id":"([cx]\d+)"|"([cx]\d+)":\[|[\s{,]([cx]\d+):\{', s)]
    cp = [c[0] for c in chs]
    L, blocks, prev, cur = [], [], None, None
    for m in pat.finditer(s):
        sp = m.group(1); sp = None if sp == 'null' else sp[1:-1]
        t = m.group(3) if m.group(3) is not None else m.group(4)
        if not re.search('[가-힣]', t):
            continue
        k = bisect.bisect(cp, m.start())
        L.append({'i': len(L), 'pos': m.start(2) + 1, 'sp': sp, 't': t, 'ch': chs[k - 1][1] if k else None})
        if prev is not None and re.fullmatch(r'\s*(,\s*\{[^\[\]]*\})?\]\s*,\s*', s[prev:m.start()]):
            cur.append(L[-1]['i'])
        else:
            cur = [L[-1]['i']]; blocks.append(cur)
        L[-1]['b'] = len(blocks) - 1
        prev = m.end()
    return L, blocks

def end_of(t):
    return re.sub(r'[\s.!?…」~,]+$', '', t)

def checks(L, blocks):
    out = {}
    def add(k, i): out.setdefault(k, []).append(i)
    for b in blocks:
        for n, i in enumerate(b):
            x = L[i]; t = x['t']; sp = x['sp']
            nb = [L[j]['sp'] for j in b[max(0, n - 1):n] + b[n + 1:n + 2]]
            if len(t) > 60: add('길이60초과', i)
            if re.search('["\'—–]', t): add('따옴표·줄표', i)
            if re.search(r'(소|구려|겠소|하오|리다)$', end_of(t)) or re.search(r'(?<!십)(?<!니)시오$', end_of(t)): add('옛말투', i)
            # 아랫사람 → 군주
            if sp in SUB and any(s in LORD for s in nb):
                e = end_of(t)
                if sp in MALE_SUB and re.search(r'(다|냐|라|해|어|아|야|군|네|소|오|구려|게|자|마|지)$', e) and not re.search(r'(니다|니까|시오|십시오|시지요|지요|습니까|입니다|옵니다|소서)$', e):
                    add('신하하대', i)
                if re.search(r'잖아|됐어요|그만하세요|하지 마세요|지금 당장|잘해요|치사', t): add('신하무례', i)
            # 군주가 손수 챙김
            if sp in LORD and re.search(r'직접 (가|가서|챙|보|들)|내가 (챙|들게|들지|가 볼|가서 볼|찾겠|찾을게)|내 손으로|손수|몸소|(할|갈|볼|챙길|들)게[.!?…]*$', t):
                add('군주챙김', i)
            # AI 티(휴머나이저 §1·§2·§3을 한국어 대사에 맞춤)
            if re.search(r'(이|가|은|는)? ?아니라[, ]', t) and sp: add('AI_아니라대조', i)
            if re.search(r'^(그게|그것이|그거면|그것만이) (전부|답|끝|다)[다이야요]?[.!…]*$|^(됐|끝났|그거)다\.$', t): add('AI_한줄맺음', i)
            if re.search(r'(의 언어|의 무게|는 거울|보다 무겁|은 칼이다|이 곧 )', t): add('AI_격언', i)
    return out

def main():
    L, blocks = load()
    res = checks(L, blocks)
    a = sys.argv[1:]
    if '--dump' in a:
        Path(a[a.index('--dump') + 1]).write_text(json.dumps(L, ensure_ascii=False), encoding='utf8'); print('dumped', len(L)); return
    if '--show' in a:
        k = a[a.index('--show') + 1]
        for i in res.get(k, []):
            b = blocks[L[i]['b']]; n = b.index(i)
            ctx = [L[j] for j in b[max(0, n - 2):n + 2]]
            print(f"#{i} [{L[i]['ch']}] " + ' / '.join(('>>' if c['i'] == i else '') + f"[{c['sp'] or '서술'}] {c['t']}" for c in ctx))
        return
    print('대사', len(L), '줄')
    for k in ['길이60초과', '따옴표·줄표', '옛말투', '신하하대', '신하무례', '군주챙김', 'AI_아니라대조', 'AI_한줄맺음', 'AI_격언']:
        print(f'{k}\t{len(res.get(k, []))}')

if __name__ == '__main__':
    main()
