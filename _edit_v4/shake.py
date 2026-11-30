import re,sys,numpy as np
for i in range(1,5):
    xs=[];ys=[];rs=[]
    for line in open(f'p{i}.trf'):
        if not line.startswith('Frame'): continue
        lm=re.findall(r'LM (-?\d+) (-?\d+) \d+ \d+ \d+ ([\d.]+) ([\d.]+)',line)
        if lm:
            v=np.array([[float(a),float(b)] for a,b,_,_ in lm]); xs.append(np.median(v[:,0])); ys.append(np.median(v[:,1]))
        else: xs.append(0); ys.append(0)
    x=np.cumsum(xs); y=np.cumsum(ys)
    k=np.ones(15)/15
    jx=x-np.convolve(x,k,'same'); jy=y-np.convolve(y,k,'same')
    print(f'part{i}: frames={len(xs)} jitter_rms px x={np.sqrt(np.mean(jx[10:-10]**2)):.2f} y={np.sqrt(np.mean(jy[10:-10]**2)):.2f}  drift x={x.max()-x.min():.0f} y={y.max()-y.min():.0f}')
