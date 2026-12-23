"""Sunday HQ: pulls the newest real NFL stats and rewrites the season file. GitHub runs this by itself.
Stats, schedule, rosters and injuries: nflverse (nflverse.com). Rankings: FantasyPros consensus through DynastyProcess."""
import csv, collections, json, os, re, sys, time, urllib.request
from datetime import datetime
from zoneinfo import ZoneInfo
HERE = os.path.dirname(os.path.abspath(__file__))
SEASON, END = 2026, int(os.environ.get('HQ_END', 18))
CACHE = os.environ.get('HQ_CACHE')  # only used for testing
R = f'https://github.com/nflverse/nflverse-data/releases/download'
URL = {'stats': f'{R}/stats_player/stats_player_week_{SEASON}.csv', 'team': f'{R}/stats_team/stats_team_week_{SEASON}.csv', 'inj': f'{R}/injuries/injuries_{SEASON}.csv',
       'ros': f'{R}/weekly_rosters/roster_weekly_{SEASON}.csv', 'games': 'https://raw.githubusercontent.com/nflverse/nfldata/master/data/games.csv', 'fp': 'https://raw.githubusercontent.com/dynastyprocess/data/master/files/db_fpecr_latest.csv'}
NFL = dict(ARI='Cardinals', ATL='Falcons', BAL='Ravens', BUF='Bills', CAR='Panthers', CHI='Bears', CIN='Bengals', CLE='Browns', DAL='Cowboys', DEN='Broncos', DET='Lions', GB='Packers', HOU='Texans', IND='Colts', JAX='Jaguars', KC='Chiefs', LAC='Chargers', LAR='Rams', LV='Raiders', MIA='Dolphins', MIN='Vikings', NE='Patriots', NO='Saints', NYG='Giants', NYJ='Jets', PHI='Eagles', PIT='Steelers', SEA='Seahawks', SF='49ers', TB='Buccaneers', TEN='Titans', WAS='Commanders')
FIX = {'LA': 'LAR', 'JAC': 'JAX', 'WSH': 'WAS'}
tm = lambda t: FIX.get(t, t)
nm = lambda s: re.sub(r'[^a-z]', '', re.sub(r'\b(jr|sr|ii|iii|iv|v)\b\.?', '', s.lower()))
F = lambda v: float(v) if v not in ('', 'NA', None) else 0.0
def table(k):
    if CACHE: return list(csv.DictReader(open(f'{CACHE}/{k}.csv', encoding='utf-8')))
    for t in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(URL[k], headers={'User-Agent': 'sunday-hq'}), timeout=90) as r: return list(csv.DictReader(r.read().decode('utf-8').splitlines()))
        except Exception as e:
            if t == 3: sys.exit(f'Could not download {k}: {e}')
            time.sleep(10 * (t + 1))
GL = {'QB': ['cmp', 'att', 'py', 'pt', 'int', 'car', 'ry', 'rt'], 'RB': ['car', 'ry', 'rt', 'rec', 'tgt', 'cy', 'ct'], 'WR': ['rec', 'tgt', 'cy', 'ct'], 'TE': ['rec', 'tgt', 'cy', 'ct'], 'K': ['fg', 'fga', 'xp']}
def base(pos, s):
    if pos == 'QB': return s['py'] / 25 + s['pt'] * 4 - s['int'] * 2 + s['ry'] / 10 + s['rt'] * 6
    if pos == 'K': return s['fg'] * 3 + s['xp']
    return s['rec'] + s['cy'] / 10 + s['ct'] * 6 + (s['ry'] / 10 + s['rt'] * 6 if pos == 'RB' else 0)
pts = lambda pos, s: base('K', s) + s['f4'] + 2 * s['f5'] if pos == 'K' else s['ppr']
def dpt(a): pa = a[3]; return a[0] + a[1] * 2 + a[2] * 6 + a[4] + (10 if pa == 0 else 7 if pa < 7 else 4 if pa < 14 else 1 if pa < 21 else 0 if pa < 28 else -1 if pa < 35 else -4)
num = lambda x: str(int(x)) if x == int(x) else str(round(x, 1))

# ---- schedule and which weeks are completely finished
G = [x for x in table('games') if x['season'] == str(SEASON) and x['game_type'] == 'REG']
sched, score, kick, ev, ET = {w: {} for w in range(1, 19)}, {}, {w: {} for w in range(1, 19)}, {w: {} for w in range(1, 19)}, ZoneInfo('America/New_York')
for x in G:
    w, h, a = int(x['week']), tm(x['home_team']), tm(x['away_team'])
    sched[w][h] = 'vs ' + a; sched[w][a] = 'at ' + h
    if x['home_score'] not in ('', 'NA'): score[w, h] = int(x['home_score']); score[w, a] = int(x['away_score'])
    t = x['gametime'] if re.match(r'\d+:\d+', x['gametime'] or '') else '13:00'
    ms = int(datetime.strptime(x['gameday'] + ' ' + t, '%Y-%m-%d %H:%M').replace(tzinfo=ET).timestamp() * 1000)
    kick[w][h] = kick[w][a] = ms
    if x['espn'] not in ('', 'NA'): ev[w][x['espn']] = [h, a, ms]
stats, team = [x for x in table('stats') if x['season_type'] == 'REG'], [x for x in table('team') if x['season_type'] == 'REG']
have = collections.defaultdict(set)
for x in stats: have[int(x['week'])].add(tm(x['team']))
haveT = collections.defaultdict(set)
for x in team: haveT[int(x['week'])].add(tm(x['team']))
LAST = 0
for w in range(1, 19):
    if all((w, t) in score and t in have[w] and t in haveT[w] for t in sched[w]): LAST = w
    else: break
LAST = min(LAST, int(os.environ.get('HQ_LAST', 99)))
if LAST < 1: sys.exit('No finished weeks yet')
teams = sorted(sched[1]); bye = {t: ([w for w in range(1, 19) if t not in sched[w]] or [0])[0] for t in teams}
NOW = min(LAST + 1, 18)

# ---- rankings
def ranks(rows):
    o = {}
    for x in rows:
        if x['page_type'] == 'redraft-overall': o.setdefault(nm(x['player']) + '|' + ('DST' if x['pos'] in ('DST', 'D/ST', 'DEF') else x['pos']), F(x['ecr']))
    for x in rows:
        if x['page_type'] in ('redraft-k', 'redraft-dst'): o[nm(x['player']) + '|' + ('K' if x['page_type'].endswith('k') else 'DST')] = 500 + F(x['ecr'])
    return o
now, pre, order = ranks(table('fp')), json.load(open(f'{HERE}/pre26.json')), json.load(open(f'{HERE}/order26.json', encoding='utf-8'))
oldpos = collections.defaultdict(list)
for k in order: n, p = k.split('|'); oldpos[n].append(p)

# ---- every player's real weeks
PL = {}
for x in stats:
    pos, w = x['position'], int(x['week'])
    pos = 'RB' if pos in ('HB', 'FB') else pos
    if w > LAST or (pos not in GL and x['player_display_name'] not in oldpos): continue
    g = lambda k: F(x[k])
    p = PL.setdefault(x['player_id'], {'n': x['player_display_name'], 'pos': collections.Counter(), 'w': {}, 'tw': {}, 'id': x['player_id']})
    p['pos'][pos] += 1; p['tw'][w] = tm(x['team'])
    p['w'][w] = dict(cmp=g('completions'), att=g('attempts'), py=g('passing_yards'), pt=g('passing_tds'), int=g('passing_interceptions'), car=g('carries'), ry=g('rushing_yards'), rt=g('rushing_tds'), rec=g('receptions'), tgt=g('targets'), cy=g('receiving_yards'), ct=g('receiving_tds'),
                     fg=g('fg_made'), fga=g('fg_att'), xp=g('pat_made'), f4=g('fg_made_40_49'), f5=g('fg_made_50_59') + g('fg_made_60_'), ppr=g('fantasy_points_ppr'), list=x['fg_made_list'])
ros, rook, eid = collections.defaultdict(dict), {}, {}
for x in table('ros'):
    if x.get('game_type', 'REG') != 'REG' and int(x['week']) > 18: continue
    i = x['gsis_id']; ros[i][int(x['week'])] = (x['status'], tm(x['team'])); rook[i] = x['years_exp'] in ('0', '')
    if x['espn_id'] not in ('', 'NA'): eid[i] = x['espn_id'].split('.')[0]
inj = collections.defaultdict(dict)
for x in table('inj'):
    if x['game_type'] == 'REG': inj[x['gsis_id']][int(x['week'])] = (x['report_primary_injury'] or x['practice_primary_injury'], x['report_status'])
P = []
for i, p in PL.items():
    c = p['pos'].most_common(1)[0][0]; o = oldpos.get(p['n'], [])
    pos = c if c in o or not o else o[0]
    if pos not in GL: continue
    line = {}
    for w, s in p['w'].items():
        if pos == 'QB' and s['att'] + s['car'] == 0 and s['ppr'] == 0: continue
        if pos in ('RB', 'WR', 'TE') and s['tgt'] + s['car'] + s['rec'] == 0 and abs(s['ppr']) < .01: continue
        if pos == 'K' and s['fga'] + s['xp'] == 0: continue
        line[w] = s
    k = nm(p['n']) + '|' + pos; tot = sum(pts(pos, s) for s in p['w'].values())
    p.update(pos=pos, line=line, now=now.get(k, 999), pre=pre.get(k, 999), key=p['n'] + '|' + pos)
    ok = (len(line) >= 4 or p['now'] < 900 or p['pre'] < 900) if pos == 'K' else (tot >= (20 if pos == 'QB' else 12) or p['now'] < 230 or p['pre'] < 260)
    if line and (ok or p['key'] in order): P.append(p)
# two players with one name: keep the one the file already knows, otherwise the bigger season
best = {}
for p in P:
    q = best.get(p['key'])
    if not q or sum(pts(p['pos'], s) for s in p['line'].values()) > sum(pts(q['pos'], s) for s in q['line'].values()): best[p['key']] = p
P = list(best.values())
D = {t: {} for t in teams}
for x in team:
    w, t = int(x['week']), tm(x['team'])
    if w <= LAST: D[t][w] = [round(F(x['def_sacks'])), round(F(x['def_interceptions']) + F(x['fumble_recovery_opp'])), round(F(x['def_tds']) + F(x['special_teams_tds'])), score[w, sched[w][t][3:]], 2 * round(F(x['def_safeties']))]

# ---- projections: half what he has done, half where the experts rank him now
curve = {}
for p in P: p['g'] = len(p['line']); p['sum'] = sum(pts(p['pos'], s) for s in p['line'].values()); p['ppg'] = p['sum'] / p['g']
for pos in GL: curve[pos] = sorted((p['ppg'] for p in P if p['pos'] == pos and p['g'] >= LAST * .5), reverse=True) or [8]
def at(pos, r):
    c = curve[pos]; w = c[max(0, r - 2):r + 3]; return sum(w) / len(w) if w else max(1.5, c[-1] * .8)
for key, o in (('now', 'rn'), ('pre', 'rp')):
    for pos in GL:
        for i, p in enumerate(sorted((p for p in P if p['pos'] == pos and p[key] < 900), key=lambda p: p[key])): p[o] = i
GP = max(1, LAST - 1)
for p in P:
    pos, av = p['pos'], .6 + .4 * min(1, p['g'] / max(1, GP - 1))
    if pos == 'K': p['vn'] = 8 + (p['ppg'] - 8) * .45; p['vp'] = 9.2 - p['rp'] * .07 if 'rp' in p else 6.6
    else:
        p['vn'] = (.6 * p['ppg'] + .4 * at(pos, p['rn'])) * av if 'rn' in p else p['ppg'] * (.25 + .75 * min(1, p['g'] / GP)) * .92
        p['vp'] = at(pos, p['rp']) * .93 if 'rp' in p else min(9 if pos == 'QB' else 5.5, curve[pos][-1])
al = collections.defaultdict(lambda: collections.defaultdict(list))
for p in P:
    r, t, cur = ros[p['id']], {}, None
    for w in range(1, 19): cur = p['tw'].get(w) or (r[w][1] if w in r else None) or cur; t[w] = cur
    first = next(v for v in t.values() if v); p['t'] = {w: v or first for w, v in t.items()}
    for w, s in p['line'].items():
        if p['t'][w] in sched[w]: al[p['pos']][sched[w][p['t'][w]][3:]].append((w, pts(p['pos'], s)))
for t in D:
    for w, a in D[t].items(): al['DST'][sched[w][t][3:]].append((w, dpt(a)))
dvp = {}
for pos in al: v = {t: sum(x for _, x in l) / len({w for w, _ in l}) for t, l in al[pos].items()}; dvp[pos] = {t: i + 1 for i, (t, _) in enumerate(sorted(v.items(), key=lambda x: x[1]))}

rows = {}
for p in P:
    pos, t, seg, ws, outs, lab = p['pos'], p['t'], [], [], [], None
    for w in range(1, 19):
        if not seg or seg[-1][0] != t[w]: seg.append([t[w], w])
    for w in range(1, LAST + 1):
        s = p['line'].get(w)
        if not s: ws.append(''); continue
        v = [num(s[k]) for k in GL[pos]] + [str(round((pts(pos, s) - base(pos, s)) * 10))]
        if pos == 'K': v.append(s['list'].replace(';', '.') if s['list'] not in ('NA', '') else '')
        ws.append(','.join(v))
    ij, r = inj[p['id']], ros[p['id']]; st = ''
    for w in range(1, NOW + 1):
        if w in ij and ij[w][0] not in ('', 'NA') and 'Not injury' not in ij[w][0]: lab = ij[w][0]
        st = r[w][0] if w in r else st
        if w in p['line'] or t[w] not in sched[w]: continue
        rep = (ij.get(w) or ('', ''))[1]
        l = (lab or 'injured reserve') + '*' if st == 'RES' else (lab or 'inactive') if rep in ('Out', 'Doubtful') else ''
        if w <= LAST or l: outs.append(f"{w}{re.sub('[|,;]', '', l).lower()}")
    rs = 0 if pos in ('QB', 'K') else sum(s['rec'] for s in p['line'].values()) / max(1, p['sum'])
    rows[p['key']] = (p['vn'], '|'.join([p['n'], pos, ','.join(a + (str(w) if w > 1 else '') for a, w in seg), num(round(p['vn'], 1)), num(round(p['vp'], 1)), str(round(rs * 100)), '1' if rook.get(p['id']) else '', ';'.join(ws), ','.join(outs), eid.get(p['id'], '')]))
dst = {}
for t in D:
    z = 'sanfranciscoers' if t == 'SF' else NFL[t].lower(); k = [x for x in pre if x.endswith('|DST') and x.split('|')[0].endswith(z)]; rk = pre[k[0]] - 500 if k else 25
    a = [dpt(v) for v in D[t].values()]; v = 6.5 + (sum(a) / len(a) - 6.5) * .5
    dst[NFL[t] + ' defense|DST'] = (v, '|'.join([NFL[t] + ' defense', 'DST', t, num(round(v, 1)), num(round(max(4.5, 8.4 - rk * .1), 1)), '0', '', ';'.join(','.join(map(str, D[t][w][:4] + [D[t][w][4] * 10])) if w in D[t] else '' for w in range(1, LAST + 1)), '', '']))
# saved leagues point at players by position in this list, so the order can only ever grow
allr = {**rows, **dst}; gone = [k for k in order if k not in allr]
if gone and LAST >= 15: sys.exit(f'Refusing to update, players went missing: {gone[:5]}')
new = [k for k, _ in sorted(((k, v[0]) for k, v in allr.items() if k not in set(order)), key=lambda x: -x[1])]
if new and not CACHE: order += new
elif CACHE: order = [k for k in order if k in allr] + new
out = {'season': SEASON, 'last': LAST, 'end': END, 'bye': bye, 'sched': [' '.join(f'{h}@{a[3:]}' for h, a in sorted(sched[w].items()) if a.startswith('at')) for w in range(1, 19)], 'dvp': dvp,
       'kick': {w: kick[w] for w in range(1, 19)}, 'ev': {w: ev[w] for w in range(max(1, LAST), 19)}, 'rows': '\n'.join(allr[k][1] for k in order)}
path = os.environ.get('HQ_OUT', f'{HERE}/data26.json')
try: prev = json.load(open(path, encoding='utf-8'))
except Exception: prev = {}
if {k: v for k, v in prev.items() if k not in ('stamp', 'asof')} == json.loads(json.dumps(out)): print('Nothing new. Finished weeks:', LAST); sys.exit(0)
t = datetime.now(ET); out['stamp'] = int(t.timestamp()); out['asof'] = f'{t:%B} {t.day}, {t.year}'
txt = json.dumps(out, separators=(',', ':'), ensure_ascii=False)
open(path, 'w', encoding='utf-8').write(txt)
if not os.environ.get('HQ_OUT'):
    json.dump(order, open(f'{HERE}/order26.json', 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    open(f'{HERE}/real26.js', 'w', encoding='utf-8').write('/* Real 2026 season, written by update.py. Stats: nflverse. Rankings: FantasyPros consensus through DynastyProcess. */\nconst REAL=' + txt.replace('</', '<\\/').replace('\u2028', '') + ';\n')
print(f'Updated. Finished weeks: {LAST}, players: {len(order)}, new: {new[:8]}, size: {len(txt) // 1024} KB')
