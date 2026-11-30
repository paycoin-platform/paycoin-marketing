# Original music for vid 2: soft piano intro (problem) -> tropical-house drop at 8.77s (solution),
# short breakdown on "résultat" (33.9-35.38), back in on the smile, outro on packshot.
import numpy as np, wave, sys
from synth import save, lp, hp, t, reverb, SR
rng=np.random.default_rng(5)
DUR=45.03; BPM=118; beat=60/BPM; bar=4*beat
DROP=8.77; BRK0=33.92; BRK1=35.38; END=DUR
N=int((DUR+3)*SR); mix=np.zeros((N,2))
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR)
    if i<0: sig=sig[-i:]; i=0
    sig=sig[:max(0,N-i)]
    if sig.ndim==1: sig=np.stack([sig*min(1,1-pan),sig*min(1,1+pan)],1)
    mix[i:i+len(sig)]+=sig*g
def m2f(m): return 440*2**((m-69)/12)
def piano(m,d=1.6):
    tt=t(d); f=m2f(m); s=sum(a*np.sin(2*np.pi*f*k*tt)*np.exp(-tt*(2.2+k*1.3)) for k,a in [(1,1),(2,.45),(3,.22),(4,.12)])
    return s*np.minimum(1,tt*300)
def pad(ns,d):
    tt=t(d); s=sum(np.sin(2*np.pi*m2f(m)*tt+0.3*np.sin(2*np.pi*5*tt))+0.4*np.sin(2*np.pi*m2f(m)*2.005*tt) for m in ns)
    a=min(0.4,d/3); e=np.minimum(1,tt/a)*np.minimum(1,(d-tt)/a); return s*e
def pluck(ns,d=0.22):
    tt=t(d); s=sum(np.sign(np.sin(2*np.pi*m2f(m+12)*tt))*0.4+np.sin(2*np.pi*m2f(m+12)*tt) for m in ns)
    return lp(s,0.18)*np.exp(-tt*14)*np.minimum(1,tt*500)
def kick():
    tt=t(0.35); f=140*np.exp(-tt*35)+50; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*8)
def clap():
    tt=t(0.3); n=hp(rng.standard_normal(len(tt)),0.12); e=np.exp(-tt*20)*(1+0.6*(np.sin(2*np.pi*90*tt)>0)*(tt<0.03)); return n*e
def shaker():
    tt=t(0.07); return hp(rng.standard_normal(len(tt)),0.6)*np.exp(-tt*70)
def obass(m,d):
    tt=t(d); f=m2f(m); s=np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*2*f*tt); return s*np.minimum(1,tt*200)*np.minimum(1,(d-tt)*60)*np.exp(-tt*2)
# progression (uplifting): F  C  G  Am   (roots for bass)
prog=[([65,69,72,76],41),([60,64,67,71],36),([62,67,71,74],43),([64,67,69,72],45)]
introprog=[([57,60,64],45),([53,57,60],41),([55,59,62],43),([52,55,59],40)]   # Am F G Em (sad intro)
# grid: a bar starts at DROP
g0=DROP-np.ceil(DROP/bar)*bar
b=g0;k=0
while b<END+bar:
    inbrk = BRK0-0.05<=b<BRK1-0.05
    if b<DROP-0.01:
        ns,root=introprog[k%4]
        add(pad(ns,bar+0.4),b,0.05)
        for i,m in enumerate([ns[0]+12,ns[1]+12,ns[2]+12,ns[1]+12]):
            add(piano(m),b+i*beat,0.10,pan=(-.3 if i%2 else .3))
    else:
        ns,root=prog[k%4]
        add(pad(ns,bar+0.3),b,0.045)
        for s8 in range(8):
            at=b+s8*beat/2
            if s8%2==1: add(pluck(ns),at,0.075,pan=(.35 if s8%4==1 else -.35))
        if not (BRK0-0.05<=b+bar*0.5<BRK1):   # drums + bass unless in breakdown
            for q in range(4):
                add(kick(),b+q*beat,0.8)
                add(obass(root,beat*0.45),b+q*beat+beat/2,0.32)
                if q%2: add(clap(),b+q*beat,0.22)
            for s16 in range(16): add(shaker(),b+s16*beat/4+(0.012 if s16%2 else 0),0.05 if s16%2 else 0.03,pan=0.3)
        else:
            for i,m in enumerate([ns[0]+12,ns[2]+12,ns[3]+12,ns[1]+24]): add(piano(m),b+i*beat,0.09)
    k+=1; b+=bar
mix=mix[:int(DUR*SR)]
f=int(1.5*SR); mix[-f:]*=np.linspace(1,0,f)[:,None]
save('sfx/music.wav',mix,0.85); print('music ok, grid start',g0,'bar',bar)
