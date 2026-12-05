# Short original outro jingle for vid 5 ending (synthesized, no copyrighted audio)
import numpy as np, wave
SR=48000; rng=np.random.default_rng(7)
def t(d): return np.arange(int(d*SR))/SR
def lp(x,a):
    y=np.empty_like(x); s=0.0
    for i,v in enumerate(x): s+=a*(v-s); y[i]=s
    return y
def hp(x,a): return x-lp(x,a)
def osc(f,tt): return np.sin(2*np.pi*np.cumsum(np.broadcast_to(f,tt.shape))/SR)
def m2f(m): return 440*2**((m-69)/12)
DUR=4.75; N=int(DUR*SR); mix=np.zeros((N,2))
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); sig=sig[:max(0,N-i)]
    if sig.ndim==1: sig=np.stack([sig*min(1,1-pan),sig*min(1,1+pan)],1)
    mix[i:i+len(sig)]+=sig*g
def bell(m,d=1.6):
    tt=t(d); f=m2f(m)
    return (np.sin(2*np.pi*f*tt+1.2*np.sin(2*np.pi*f*3.5*tt)*np.exp(-tt*6))*np.exp(-tt*2.2))*np.minimum(1,tt*600)
def pad(ns,d):
    tt=t(d); s=sum(np.sin(2*np.pi*m2f(m)*tt*(1+dt))+0 for m in ns for dt in (-0.002,0.002))
    return s*np.minimum(1,tt*4)*np.minimum(1,(d-tt)*2)
def sub(m,d):
    tt=t(d); return np.sin(2*np.pi*m2f(m)*tt)*np.minimum(1,tt*150)*np.exp(-tt*1.2)
def kick():
    tt=t(0.45); return osc(130*np.exp(-tt*30)+45,tt)*np.exp(-tt*6)
def clap():
    tt=t(0.3); return hp(rng.standard_normal(len(tt)),0.15)*np.exp(-tt*20)
def shim(d):
    tt=t(d); return hp(rng.standard_normal(len(tt)),0.6)*np.sin(np.pi*tt/d)**2
BPM=104; b=60/BPM
# bar 1: Gmaj9 -> A sus, bar 2: D major landing with arpeggio + ring out
add(pad([55,59,62,66,69],2*b),0.0,0.05); add(sub(43,2*b),0,0.3)
add(pad([57,62,64,69,71],2*b),2*b,0.05); add(sub(45,2*b),2*b,0.3)
mel=[(0,74),(0.5,76),(1,78),(1.5,81),(2,79),(2.5,78),(3,76),(3.5,73)]
for p,m in mel: add(bell(m,1.0),p*b,0.11,pan=(-.3 if p%1 else .3))
for p in (0,1.5,2,3): add(kick(),p*b,0.7)
for p in (1,3): add(clap(),p*b,0.22)
add(shim(0.9),3.1*b,0.05)
L=4*b
add(pad([50,57,62,66,69,74],DUR-L),L,0.06); add(sub(38,2.5),L,0.45); add(kick(),L,0.9); add(clap(),L,0.18)
for i,m in enumerate([74,78,81,86]): add(bell(m,2.2),L+i*0.11,0.12,pan=(-.35,.35,-.15,.15)[i])
mix[-int(0.6*SR):]*=np.linspace(1,0,int(0.6*SR))[:,None]
mix=mix/np.abs(mix).max()*0.85
w=wave.open('sfx/jingle.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix*32767).astype('<i2').tobytes()); w.close(); print('ok',L)
