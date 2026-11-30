# Synthesizes original SFX + background music (no copyrighted audio).
import numpy as np, wave, json, sys
SR=48000
rng=np.random.default_rng(7)
def save(name,x,st=True):
    x=np.asarray(x,np.float32); 
    if x.ndim==1: x=np.stack([x,x],1)
    x=x/max(1e-9,np.abs(x).max())*0.89
    with wave.open(name,'wb') as w:
        w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def t(d): return np.arange(int(d*SR))/SR
def lp(x,a):  # one-pole lowpass with per-sample coefficient array or scalar
    y=np.zeros_like(x);s=0.0;a=np.broadcast_to(a,x.shape)
    for i in range(len(x)): s+=a[i]*(x[i]-s);y[i]=s
    return y
def env(n,att,rel):
    e=np.ones(n);A=int(att*SR);R=int(rel*SR)
    e[:A]=np.linspace(0,1,A); e[-R:]*=np.linspace(1,0,R)**2; return e
# whoosh: noise through sweeping lowpass, stereo pan sweep
d=0.45;n=int(d*SR);tt=t(d);x=rng.standard_normal(n)
cut=0.02+0.35*np.sin(np.pi*tt/d)**2
y=lp(x,cut)-lp(lp(x,cut),0.01); e=np.sin(np.pi*tt/d)**1.5
pan=tt/d; save('sfx/whoosh.wav',np.stack([y*e*(1-pan*.6),y*e*(.4+pan*.6)],1))
# pop: pitch-dropping sine blip
d=0.12;tt=t(d);f=900*np.exp(-tt*25)+250;ph=2*np.pi*np.cumsum(f)/SR
save('sfx/pop.wav',np.sin(ph)*np.exp(-tt*38)*env(len(tt),0.002,0.02))
# ding: bell (inharmonic partials)
d=1.4;tt=t(d);b=sum(a*np.sin(2*np.pi*1568*r*tt)*np.exp(-tt*k) for a,r,k in [(1,1,3),(.5,2.76,6),(.3,5.4,9),(.2,2.0,4)])
save('sfx/ding.wav',b*env(len(tt),0.003,0.1))
# riser: noise + rising tone, 1.5s
d=1.5;tt=t(d);x=rng.standard_normal(len(tt));nz=lp(x,0.02+0.4*(tt/d)**2)
f=200+1200*(tt/d)**2;tone=np.sin(2*np.pi*np.cumsum(f)/SR)
save('sfx/riser.wav',(nz*0.7+tone*0.25)*(tt/d)**2*env(len(tt),0.01,0.03))
# hit: sub boom + noise transient
d=1.0;tt=t(d);f=120*np.exp(-tt*8)+40
boom=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*4.5);cr=lp(rng.standard_normal(len(tt)),0.3)*np.exp(-tt*30)
save('sfx/hit.wav',boom+0.5*cr)

# ---- MUSIC: 100 BPM pop/lofi groove, original ----
BPM=100;beat=60/BPM;dur=float(sys.argv[1]);first_downbeat=float(sys.argv[2])
N=int((dur+2)*SR);mix=np.zeros((N,2))
def add(sig,at,gain=1.0,pan=0.0):
    i=int(at*SR)
    if i<0: sig=sig[-i:];i=0
    sig=sig[:max(0,N-i)]
    if sig.ndim==1: sig=np.stack([sig*(1-max(pan,0)),sig*(1+min(pan,0))],1)
    mix[i:i+len(sig)]+=sig*gain
def kick():
    tt=t(0.4);f=150*np.exp(-tt*30)+48;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*9)
def clap():
    tt=t(0.25);nz=rng.standard_normal(len(tt));nz=nz-lp(nz,0.08);return nz*np.exp(-tt*22)
def hat(o=False):
    tt=t(0.12 if not o else 0.3);nz=rng.standard_normal(len(tt));nz=nz-lp(nz,0.5);return nz*np.exp(-tt*(60 if not o else 14))
def midi(m): return 440*2**((m-69)/12)
def pad(notes,d):
    tt=t(d);s=np.zeros(len(tt))
    for m in notes:
        for det in (-0.08,0.08):
            f=midi(m)*2**(det/12);s+=2*((tt*f)%1)-1
    s=lp(s,0.035);return s*env(len(tt),0.25,0.4)
def pluck(m,d=0.35):
    tt=t(d);f=midi(m);s=np.sign(np.sin(2*np.pi*f*tt))*0.5+np.sin(2*np.pi*2*f*tt)*0.5
    return lp(s,0.12)*np.exp(-tt*9)
def bass(m,d):
    tt=t(d);return np.sin(2*np.pi*midi(m)*tt)*env(len(tt),0.005,0.06)
prog=[([60,64,67,71],48),([57,60,64,67],45),([53,57,60,64],41),([55,59,62,65],43)]  # Cmaj7 Am7 Fmaj7 G7
bar=4*beat
start=first_downbeat-np.ceil(first_downbeat/bar)*bar   # grid aligned so a bar starts at first_downbeat
k=0;b0=start
while b0<dur+bar:
    notes,root=prog[k%4]
    add(pad(notes,bar+0.3),b0,0.16)
    for s8 in range(8):
        at=b0+s8*beat/2
        add(pluck(notes[(s8*3)%4]+12),at,0.07,pan=(0.4 if s8%2 else -0.4))
        add(hat(s8%4==3),at+ (0.02 if s8%2 else 0),0.06 if s8%2 else 0.09)
    add(bass(root,beat*1.5),b0,0.30);add(bass(root,beat*0.5),b0+beat*1.5,0.22);add(bass(root+7,beat*1.5),b0+beat*2,0.25)
    add(kick(),b0,0.9);add(kick(),b0+beat*2.5,0.6);add(kick(),b0+beat*2,0.7)
    add(clap(),b0+beat,0.35);add(clap(),b0+beat*3,0.35)
    k+=1;b0+=bar
mix=mix[:int(dur*SR)]
# intro filter (first_downbeat = the "drop"): lowpassed before it
i=int(first_downbeat*SR)
for c in range(2): mix[:i,c]=lp(mix[:i,c],0.04)*0.8
fade=int(1.2*SR);mix[-fade:]*=np.linspace(1,0,fade)[:,None]
save('sfx/music.wav',mix)
print('bar',bar,'grid start',start)
