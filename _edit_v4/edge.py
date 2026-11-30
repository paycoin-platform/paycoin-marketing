import subprocess,numpy as np,sys
def track(src,ss=None,to=None):
    a=['ffmpeg','-v','error']+(['-ss',str(ss),'-to',str(to)] if ss is not None else [])+['-i',src,'-vf','format=gray','-f','rawvideo','-']
    p=subprocess.Popen(a,stdout=subprocess.PIPE); ys=[]
    while True:
        b=p.stdout.read(1080*1920)
        if len(b)<1080*1920: break
        f=np.frombuffer(b,np.uint8).reshape(1920,1080).astype(np.float32)
        out=[]
        for x0 in (10,970):
            col=f[700:1500,x0:x0+100].mean(1); g=np.abs(np.diff(np.convolve(col,np.ones(5)/5,'same')))
            i=g[5:-5].argmax()+5
            # subpixel
            if 0<i<len(g)-1:
                d=(g[i-1]-g[i+1])/(2*(g[i-1]-2*g[i]+g[i+1])+1e-9); i+=d
            out.append(700+i)
        ys.append(out)
    return np.array(ys)
def stats(y):
    y=np.median(y,1); k=np.ones(15)/15; j=y-np.convolve(y,k,'same')
    return f'edge y jitter rms={np.sqrt(np.mean(j[10:-10]**2)):.2f}px  range={y.max()-y.min():.1f}px'
B=[0,12.794,26.377,40.285,54.467]
for n in (1,2,3,4):
    print(f'part{n} original  ',stats(track('joined.mov',B[n-1],B[n])))
    if n!=2: print(f'part{n} stabilized',stats(track(f's{n}.mov')))
