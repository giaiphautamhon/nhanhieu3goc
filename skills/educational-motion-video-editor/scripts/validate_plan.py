import json, sys, math
p=json.load(open(sys.argv[1],encoding='utf-8'))
def check(ok,msg):
    if not ok: raise ValueError(msg)
d=p['source_duration']; check(math.isfinite(d) and d>0,'invalid source duration')
last=0; total=0
check(bool(p['keep']),'empty EDL')
for k in p['keep']:
    a,b=k['start'],k['end']; check(0<=last<=a<b<=d,'invalid/overlapping keep'); last=b; total+=b-a
if p.get('mode')=='effects-only': check(abs(total-d)<1e-6,'effects-only must retain timeline')
last=0
for k in p.get('beats',[]):
    a,b=k['start'],k['end']; check(0<=last<=a<b<=total+1e-6,'invalid beat'); last=b
print(json.dumps({'status':'structural pass only','edited_duration':total}))
