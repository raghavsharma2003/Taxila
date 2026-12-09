import json,os
D='/tmp/claude-0/s/024893540977/scratchpad/d42/builder-gr/'
B=D+'before/m/';A=D+'after/m/'
fb=set(f for f in os.listdir(B) if f.endswith('.json'));fa=set(f for f in os.listdir(A) if f.endswith('.json'))
print('files before',len(fb),'after',len(fa),'only before',sorted(fb-fa),'only after',sorted(fa-fb))
n=0
for f in sorted(fb&fa):
  tb=json.load(open(B+f))['director'];ta=json.load(open(A+f))['director']
  first=None
  for i,(x,y) in enumerate(zip(tb,ta)):
    if x.get('who')!=y.get('who') or x.get('text')!=y.get('text') or x.get('read')!=y.get('read'):
      first=i;break
  if first is None and len(tb)==len(ta): continue
  if first is None: first=min(len(tb),len(ta))
  n+=1
  prev=next((tb[j] for j in range(first-1,-1,-1) if tb[j].get('who')!='child'),{})
  x=tb[first] if first<len(tb) else {};y=ta[first] if first<len(ta) else {}
  print(f"\n## {f} turn {first}\n  before-turn teacher: {str(prev.get('text'))[:160]}\n  BEFORE {x.get('who')}: {str(x.get('text'))[:120]} read={x.get('read')}\n  AFTER  {y.get('who')}: {str(y.get('text'))[:120]} read={y.get('read')}")
  # following teacher turns
  nb=next((tb[j] for j in range(first+1,len(tb)) if tb[j].get('who')!='child'),{});na=next((ta[j] for j in range(first+1,len(ta)) if ta[j].get('who')!='child'),{})
  print(f"  next teacher BEFORE: {str(nb.get('text'))[:160]}\n  next teacher AFTER : {str(na.get('text'))[:160]}")
print('\nfiles whose walk changed:',n)
