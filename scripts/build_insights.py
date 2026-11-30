"""Aggregate OpenReview stats + poster summaries -> data/insights.json for the Insights tab.

Run from work/:  python3 ../scripts/build_insights.py ..
Inputs: or_stats.json, papers_main.json, sum_poster.json.  Main-track (conf) papers only.
"""
import ast, collections as C, json, os, re, statistics as st, sys

SITE = sys.argv[1] if len(sys.argv) > 1 else '..'
ors = json.load(open('or_stats.json'))
papers = json.load(open('papers_main.json'))
sp = json.load(open('sum_poster.json')) if os.path.exists('sum_poster.json') else {}

ALIAS = {'reinforcement_learning': 'RL', 'vision': 'computer_vision', 'health': 'ai_4_health',
         'sociotechnical': 'sociotechnical_ai', 'physical_sciences': 'ai_4_physical_sciences',
         'sustainability': 'ai_4_sustainability', 'social_sciences': 'ai_4_social_sciences'}

def kind(dec):
    d = dec.lower()
    return 'oral' if 'oral' in d else 'spot' if 'spotlight' in d else 'poster'

rows = []
for pid, s in ors.items():
    if s.get('track') != 'conf' or not s.get('ratings') or pid not in papers:
        continue
    rows.append(dict(id=pid, k=kind(s['decision']), area=ALIAS.get(s['area'], s['area']),
                     avg=s['avg'], std=s['std'], conf=s.get('conf'), r=s['ratings'],
                     sub=s.get('sub') or {}, rev=s.get('revised', 0)))

def r2(x): return round(x, 2)
def summ(xs):
    a = [x['avg'] for x in xs]
    return dict(n=len(a), mean=r2(st.mean(a)), med=r2(st.median(a))) if a else dict(n=0)

BINS = [i / 2 for i in range(2, 13)]  # 1.0 .. 6.0
def hist(xs):
    h = [0] * (len(BINS) - 1)
    for x in xs:
        i = min(int((x['avg'] - 1) * 2), len(h) - 1); h[max(i, 0)] += 1
    return h

by_k = {k: [x for x in rows if x['k'] == k] for k in ('oral', 'spot', 'poster')}
SUBS = ['quality', 'clarity', 'significance', 'originality']
def submean(xs):
    out = {}
    for s in SUBS:
        v = [x['sub'][s] for x in xs if x['sub'].get(s) is not None]
        out[s] = r2(st.mean(v)) if v else None
    return out

areas = C.defaultdict(list)
for x in rows: areas[x['area']].append(x)
area_out = []
for a, xs in areas.items():
    if len(xs) < 20: continue
    area_out.append(dict(a=a, **summ(xs), hi=sum(1 for x in xs if x['k'] != 'poster'),
                         std=r2(st.mean(x['std'] for x in xs))))
area_out.sort(key=lambda x: -x['n'])

def pick(xs, key, n=30):
    return [dict(id=x['id'], t=(papers[x['id']].get('title') or '').lower(), avg=x['avg'], std=x['std'], r=x['r'], k=x['k']) for x in sorted(xs, key=key)[:n]]

contro = pick([x for x in rows if len(x['r']) >= 3], lambda x: (-x['std'], -x['avg']))
top = pick(rows, lambda x: (-x['avg'], x['std']))
under = pick([x for x in rows if x['k'] != 'poster'], lambda x: (x['avg'], -x['std']), 15)

# institutions (accepted main-track papers, raw affiliation strings)
inst = C.defaultdict(list)
for x in rows:
    raw = papers[x['id']].get('inst') or '[]'
    try: names = ast.literal_eval(raw) if isinstance(raw, str) else raw
    except Exception: names = []
    for n in set(names or []):
        inst[n].append(x)
inst_out = sorted(([dict(name=n, n=len(xs), mean=r2(st.mean(x['avg'] for x in xs)),
                         hi=sum(1 for x in xs if x['k'] != 'poster')) for n, xs in inst.items() if len(xs) >= 15]),
                  key=lambda x: -x['n'])[:25]

# datasets/benchmarks named on posters
ds = C.Counter(); disp = {}
for v in sp.values():
    for d in set((v.get('datasets') or [])):
        if not isinstance(d, str): continue
        k = re.sub(r'[^a-z0-9]+', '', d.lower())
        if len(k) < 2: continue
        ds[k] += 1; disp.setdefault(k, d.strip())
ds_out = [dict(name=disp[k], n=c) for k, c in ds.most_common(30)]

out = dict(
    n=len(rows), n_poster_sum=len(sp), bins=BINS, all=dict(**summ(rows), hist=hist(rows)),
    kinds={k: dict(**summ(v), hist=hist(v), sub=submean(v),
                   conf=r2(st.mean(x['conf'] for x in v if x['conf'])) if v else None) for k, v in by_k.items()},
    rev=dict(n=sum(1 for x in rows if x['rev']), revised=summ([x for x in rows if x['rev']]),
             none=summ([x for x in rows if not x['rev']])),
    areas=area_out, contro=contro, top=top, under=under, inst=inst_out, datasets=ds_out)
os.makedirs(os.path.join(SITE, 'data'), exist_ok=True)
json.dump(out, open(os.path.join(SITE, 'data', 'insights.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('insights', out['n'], {k: v['n'] for k, v in out['kinds'].items()}, 'areas', len(area_out), 'inst', len(inst_out), 'ds', len(ds_out))
