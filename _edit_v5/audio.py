# Original SFX + music for vid 5 (all synthesized; no copyrighted audio)
import numpy as np, wave
SR=48000; rng=np.random.default_rng(55)
def save(name,x,norm=0.89):
    x=np.asarray(x,np.float32)
    if x.ndim==1: x=np.stack([x,x],1)
    x=x/max(1e-9,np.abs(x).max())*norm
    with wave.open(name,'wb') as w:
        w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def t(d): return np.arange(int(d*SR))/SR
def lp(x,a):
    a=np.broadcast_to(np.asarray(a,float),x.shape); y=np.empty_like(x); s=0.0
    for i in range(len(x)): s+=a[i]*(x[i]-s); y[i]=s
    return y
def hp(x,a): return x-lp(x,a)
def osc(f,tt): return np.sin(2*np.pi*np.cumsum(np.broadcast_to(f,tt.shape))/SR)
# --- SFX ---
d=0.28;tt=t(d); nz=hp(lp(rng.standard_normal(len(tt)),0.05+0.5*(tt/d)),0.05)*np.sin(np.pi*tt/d)**2
blip=osc(500+2500*(tt/d)**2,tt)*np.exp(-((tt-d*0.8)/0.04)**2)*0.5
save('sfx/zip.wav',nz*0.8+blip)
def sq(f,tt): return np.tanh(3*np.sin(2*np.pi*f*tt))
a=t(0.18); b=t(0.32); e1=sq(392,a)*np.minimum(1,a*300)*np.exp(-a*6); e2=sq(294,b)*np.minimum(1,b*300)*np.exp(-b*7)
x=np.zeros(int(0.55*SR)); x[:len(e1)]+=e1; x[int(0.17*SR):int(0.17*SR)+len(e2)]+=e2; save('sfx/error.wav',lp(x,0.25))
x=np.zeros(int(4.0*SR))
for i in range(8):
    tt=t(0.06); f=2600 if i%2==0 else 2000; c=(np.sin(2*np.pi*f*tt)+hp(rng.standard_normal(len(tt)),0.5)*0.6)*np.exp(-tt*90)
    j=int(i*0.5*SR); x[j:j+len(c)]+=c
save('sfx/ticktock.wav',x)
x=np.zeros(int(1.6*SR))
for i,m in enumerate([76,79,83,88]):
    tt=t(1.2); f=440*2**((m-69)/12); c=(np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*f*2.01*tt)+0.2*np.sin(2*np.pi*f*3.4*tt))*np.exp(-tt*4)*np.minimum(1,tt*500)
    j=int(i*0.07*SR); x[j:j+len(c)]+=c
for k in range(14):
    tt=t(0.4); f=rng.uniform(4000,8000); c=np.sin(2*np.pi*f*tt)*np.exp(-tt*14)*0.3; j=int(rng.uniform(0.15,0.8)*SR); x[j:j+len(c)]+=c
save('sfx/chime.wav',x)
d=0.9;tt=t(d); save('sfx/thump.wav',osc(70*np.exp(-tt*5)+42,tt)*np.exp(-tt*5)+0.3*lp(rng.standard_normal(len(tt)),0.1)*np.exp(-tt*35))
d=0.5;tt=t(d); save('sfx/air.wav',hp(lp(rng.standard_normal(len(tt)),0.02+0.15*np.sin(np.pi*tt/d)),0.01)*np.sin(np.pi*tt/d)**3)
# --- MUSIC: 104 BPM afro-chill: Rhodes + marimba + light percussion ---
DUR=55.04; BPM=104; beat=60/BPM; bar=4*beat; OFFER=50.38
N=int((DUR+3)*SR); mix=np.zeros((N,2))
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); sig=sig[:max(0,N-i)]
    if sig.ndim==1: sig=np.stack([sig*min(1,1-pan),sig*min(1,1+pan)],1)
    mix[i:i+len(sig)]+=sig*g
def m2f(m): return 440*2**((m-69)/12)
def rhodes(ns,d):
    tt=t(d); s=0
    for m in ns:
        f=m2f(m); s=s+(np.sin(2*np.pi*f*tt+0.6*np.sin(2*np.pi*f*tt)*np.exp(-tt*3)))*np.exp(-tt*0.9)
    trem=1+0.15*np.sin(2*np.pi*4.5*tt); return s*trem*np.minimum(1,tt*80)*np.minimum(1,(d-tt)*8)
def marimba(m,d=0.5):
    tt=t(d); f=m2f(m); return (np.sin(2*np.pi*f*tt)+0.35*np.sin(2*np.pi*f*3.9*tt)*np.exp(-tt*25))*np.exp(-tt*9)*np.minimum(1,tt*900)
def kick():
    tt=t(0.4); return osc(120*np.exp(-tt*30)+48,tt)*np.exp(-tt*7)
def rim():
    tt=t(0.08); return (np.sin(2*np.pi*1700*tt)*0.6+hp(rng.standard_normal(len(tt)),0.4))*np.exp(-tt*70)
def shk():
    tt=t(0.06); return hp(rng.standard_normal(len(tt)),0.7)*np.exp(-tt*80)
def conga(f):
    tt=t(0.25); return osc(f*(1+0.3*np.exp(-tt*40)),tt)*np.exp(-tt*14)
def clap():
    tt=t(0.25); return hp(rng.standard_normal(len(tt)),0.15)*np.exp(-tt*22)
def sub(m,d):
    tt=t(d); return np.sin(2*np.pi*m2f(m)*tt)*np.minimum(1,tt*150)*np.minimum(1,(d-tt)*40)
prog=[([62,65,69,72,76],38),([55,59,64,65,69],43),([60,64,67,71,74],36),([57,60,64,67,71],45)]  # Dm9 G13 Cmaj9 Am9
scale=[62,64,67,69,72,74,76,79]
b=0.0;k=0
while b<DUR:
    ns,root=prog[k%4]; offer=b>=OFFER-bar*0.5
    add(rhodes(ns,bar),b,0.06)
    add(sub(root,beat*1.4),b,0.28); add(sub(root,beat*0.5),b+beat*1.5,0.2); add(sub(root+7,beat*1.2),b+beat*2.5,0.22)
    pat=[0,1.5,2.5,3.25] if k%2==0 else [0,1.5,2.75]
    for p in pat: add(kick(),b+p*beat,0.75 if k>0 else 0.4)
    for p in (1,3): add(rim(),b+p*beat,0.18,pan=-0.2)
    for s16 in range(16): add(shk(),b+s16*beat/4+(0.015 if s16%2 else 0),0.035 if s16%2 else 0.05,pan=0.35)
    for p,f in ((0.5,220),(1.75,330),(2.5,220),(3.5,330)): add(conga(f),b+p*beat,0.12,pan=0.3)
    if offer:
        for p in (1,3): add(clap(),b+p*beat,0.25)
    rr=np.random.default_rng(k%4)   # repeating motif every 4 bars
    for s8 in range(8):
        if rr.random()<0.55: add(marimba(scale[rr.integers(0,len(scale))]+(12 if offer else 0)),b+s8*beat/2,0.09,pan=(-.4 if s8%2 else .4))
    k+=1; b+=bar
mix=mix[:int(DUR*SR)]; f=int(1.5*SR); mix[-f:]*=np.linspace(1,0,f)[:,None]
save('sfx/music.wav',mix,0.85); print('ok')
