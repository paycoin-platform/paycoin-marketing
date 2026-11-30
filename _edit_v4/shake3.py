import subprocess,numpy as np,sys
import sys
SRC=sys.argv[1]; B=[0]+[float(x) for x in sys.argv[2:]]
def frames(s,e,crop):
    w,h=crop[0],crop[1]
    p=subprocess.run(['ffmpeg','-v','error','-ss',str(s),'-to',str(e),'-i',SRC,'-vf',f'crop={w}:{h}:{crop[2]}:{crop[3]},format=gray','-f','rawvideo','-'],capture_output=True).stdout
    return np.frombuffer(p,np.uint8).reshape(-1,h,w).astype(np.float32)
def pc(a,b):
    A=np.fft.fft2(a-a.mean());Bf=np.fft.fft2(b-b.mean());R=A*np.conj(Bf);R/=np.abs(R)+1e-9
    r=np.fft.ifft2(R).real; y,x=np.unravel_index(r.argmax(),r.shape)
    if y>r.shape[0]//2:y-=r.shape[0]
    if x>r.shape[1]//2:x-=r.shape[1]
    return x,y
for i in range(4):
    res=[]
    for crop in [(128,256,0,1150),(128,256,952,1150)]:   # sofa strips left/right edges
        F=frames(B[i],B[i+1],crop); d=[pc(F[j],F[j-1]) for j in range(1,len(F))]
        res.append(np.array(d))
    d=np.median(np.stack(res),0)   # agreement of both sides
    x=np.cumsum(d[:,0]); y=np.cumsum(d[:,1]); k=np.ones(15)/15
    jx=x-np.convolve(x,k,'same'); jy=y-np.convolve(y,k,'same')
    jumps=np.where(np.abs(d).max(1)>6)[0]
    print(f'part{i+1}: jitter x={np.sqrt(np.mean(jx[10:-10]**2)):.2f} y={np.sqrt(np.mean(jy[10:-10]**2)):.2f} range x={x.max()-x.min():.0f} y={y.max()-y.min():.0f} jumps@ {[round(B[i]+j/30,2) for j in jumps][:8]}')
