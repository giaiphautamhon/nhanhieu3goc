import json,sys
p=json.load(open(sys.argv[1],encoding='utf-8')); errors=[]; end=0
for i,s in enumerate(p['scenes']):
    if abs(s['start']-end)>0.05 or s['end']<=s['start']: errors.append(f'scene {i}: invalid timing')
    for k in ('narration','purpose','action','emotion','camera','continuity'):
        if not s.get(k): errors.append(f'scene {i}: missing {k}')
    end=s['end']
if abs(end-p['duration'])>0.05: errors.append('duration mismatch')
if '--final' in sys.argv:
    for i in range(6):
        g=p.get('gates',{}).get(f'G{i}',{})
        if g.get('status')!='PASS' or not g.get('evidence'): errors.append(f'G{i}: missing PASS evidence')
print('\n'.join(errors) if errors else 'STRUCTURE PASS (not perceptual QC)'); sys.exit(bool(errors))
