# Verifies every T()/E()/mk() phrase resolves against the SRT words (reports fallbacks)
import re, json, unicodedata, glob
def L(n):
    t=open('src/data/%s.ts'%n,encoding='utf-8').read(); return json.loads(t[t.index('= [')+2:t.rindex(';')])
W=L('words'); SC={s['id']:s for s in L('scenes')}
P=re.compile(r'[।,?!"\'“”‘’—\-:;()\[\]….]')
norm=lambda s:re.sub(r'\s+',' ',P.sub('',unicodedata.normalize('NFC',s))).strip()
def sw(i): return [w for w in W if SC[i]['s']-0.01<=w['s']<SC[i]['e']]
def find(i,ph,n=0):
    ws=sw(i);p=norm(ph).split(' ')
    for k in range(len(p),0,-1):
        for nn in (n,0):
            c=0
            for j in range(len(ws)-k+1):
                if all(ws[j+m]['n']==p[m] for m in range(k)):
                    if c==nn: return ws[j]['s'],ws[j+k-1]['e'],k==len(p) and nn==n
                    c+=1
    return None
bad=0;tot=0
for f in sorted(glob.glob('src/scenes/scenes*.tsx'))+['src/Video.tsx']:
    src=open(f,encoding='utf-8').read(); cur=None
    for ln in src.split('\n'):
        m=re.search(r'const id = (\d+)',ln)
        if m: cur=int(m.group(1))
        items=[]
        for m in re.finditer(r"\b[TE]\((id|\d+), '([^']+)'(?:, (\d+))?\)",ln):
            items.append((cur if m.group(1)=='id' else int(m.group(1)),m.group(2),int(m.group(3) or 0)))
        m=re.search(r"\{who: '[a-z]+', text: '.*?', a: '([^']+)'(?:, an: (\d+))?(?:, b: '([^']+)')?(?:, bn: (\d+))?",ln)
        if m:
            items.append((cur,m.group(1),int(m.group(2) or 0)))
            if m.group(3): items.append((cur,m.group(3),int(m.group(4) or 0)))
        for i,ph,n in items:
            tot+=1; r=find(i,ph,n)
            if r is None or not r[2]:
                bad+=1; print('FALLBACK' if r else 'MISSING',f.split('/')[-1],'scene',i,repr(ph),n)
print('checked',tot,'bad',bad)
