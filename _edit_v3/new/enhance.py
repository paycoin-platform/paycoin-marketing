# Match the re-recorded line (tasli7_2) to the original voice: spectral EQ match, light room, level match
import numpy as np,wave
SR=48000
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
def wr(p,x):
    w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
def db(x): return 20*np.log10(np.sqrt((x**2).mean())+1e-12)
o=rd('new/orig.wav')[25*SR:34*SR]; n=rd('new/t2.wav')
N=4096;H=N//4;win=np.hanning(N)
def spec(x):
    fr=[x[i:i+N]*win for i in range(0,len(x)-N,N//2)]; fr=[f for f in fr if db(f)>-40]
    return np.mean([np.abs(np.fft.rfft(f))**2 for f in fr],0)
so,sn=spec(o),spec(n); fq=np.fft.rfftfreq(N,1/SR)
# smooth on log-frequency (1/3 octave)
def sm(s):
    out=np.empty_like(s)
    for i,f in enumerate(fq):
        m=(fq>=f/2**(1/6))&(fq<=f*2**(1/6)) if f>0 else (fq<20)
        out[i]=s[m].mean()
    return out
g=np.sqrt(sm(so)/sm(sn)); g/=np.sqrt((g**2*sm(sn)).sum()/sm(sn).sum())
g=np.clip(g,10**(-12/20),10**(10/20)); g[fq<70]=np.minimum(g[fq<70],0.3)
# STFT apply
x=np.concatenate([np.zeros(N),n,np.zeros(N)]); y=np.zeros_like(x); ws=np.zeros_like(x)
for i in range(0,len(x)-N,H):
    f=np.fft.rfft(x[i:i+N]*win)*g; y[i:i+N]+=np.fft.irfft(f)*win; ws[i:i+N]+=win**2
y=(y/np.maximum(ws,1e-6))[N:N+len(n)]
# light room: short diffuse tail
rng=np.random.default_rng(3); t=np.arange(int(0.3*SR))/SR
ir=rng.standard_normal(len(t))*np.exp(-t*6.9/0.28); ir[:int(0.012*SR)]=0; ir/=np.sqrt((ir**2).sum())
wet=np.convolve(y,ir)[:len(y)]
y=y+wet*10**(-17/20)
# level match on speech frames (90th percentile of 50ms frames)
def p90(x): return np.percentile([db(x[i:i+2400]) for i in range(0,len(x)-2400,2400)],90)
y*=10**((p90(o)-p90(y))/20)
print('gain dB range',round(20*np.log10(g.min()),1),round(20*np.log10(g.max()),1),'p90',p90(o),p90(y))
wr('new/t2_enh.wav',y)
