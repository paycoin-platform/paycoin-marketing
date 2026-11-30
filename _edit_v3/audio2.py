# Original SFX + music for vid 3 v2 (synthesized, copyright-free)
import numpy as np, wave
SR=48000; rng=np.random.default_rng(303)
def save(n,x,norm=0.89):
    x=np.asarray(x,np.float32)
    if x.ndim==1: x=np.stack([x,x],1)
    x=x/max(1e-9,np.abs(x).max())*norm
    w=wave.open(n,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
def t(d): return np.arange(int(d*SR))/SR
def lp(x,a):
    a=np.broadcast_to(np.asarray(a,float),x.shape); y=np.empty_like(x); s=0.0
    for i in range(len(x)): s+=a[i]*(x[i]-s); y[i]=s
    return y
def hp(x,a): return x-lp(x,a)
def osc(f,tt): return np.sin(2*np.pi*np.cumsum(np.broadcast_to(f,tt.shape))/SR)
def m2f(m): return 440*2**((m-69)/12)
# ---- SFX ----
tt=t(0.7); save('sfx/stamp.wav',osc(110*np.exp(-tt*18)+45,tt)*np.exp(-tt*9)+0.6*lp(rng.standard_normal(len(tt)),0.25)*np.exp(-tt*40))
d=1.0;tt=t(d); sw=hp(rng.standard_normal(len(tt)),0.2)*np.exp(-(d-tt)*4)*(tt/d)**2
sp=np.zeros(len(tt))
for k in range(16):
    f=rng.uniform(3000,8000); j=int(rng.uniform(0.6,0.95)*SR); s=np.sin(2*np.pi*f*t(0.3))*np.exp(-t(0.3)*15); sp[j:j+len(s)]+=s[:len(sp)-j]*0.4
save('sfx/swellup.wav',sw+sp)
tt=t(0.12); save('sfx/bub.wav',osc(500+1500*(tt/0.12),tt)*np.exp(-tt*35)*np.minimum(1,tt*900))
tt=t(1.5); save('sfx/golddong.wav',sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*k) for a,f,k in [(1,1318.5,2.5),(.6,1975.5,3.5),(.35,2637,5),(.2,3951,7)])*np.minimum(1,tt*600))
d=0.45;tt=t(d); save('sfx/swipeup.wav',hp(lp(rng.standard_normal(len(tt)),0.03+0.4*(tt/d)),0.03)*np.sin(np.pi*tt/d)**2+0.15*osc(300+1500*(tt/d)**2,tt)*np.sin(np.pi*tt/d))
tt=t(0.06); save('sfx/tap.wav',(np.sin(2*np.pi*1800*tt)+hp(rng.standard_normal(len(tt)),0.5)*0.5)*np.exp(-tt*120))
# party popper: pop + confetti crackle + ascending fanfare chime
x=np.zeros(int(2.0*SR)); tt=t(0.15); x[:len(tt)]+=hp(rng.standard_normal(len(tt)),0.1)*np.exp(-tt*40)*1.2
for k in range(60):
    j=int(rng.uniform(0.05,1.0)*SR); c=hp(rng.standard_normal(200),0.5)*np.exp(-np.arange(200)/40); x[j:j+200]+=c*rng.uniform(0.1,0.35)
for i,m in enumerate([72,76,79,84,88]):
    tt=t(1.2); s=(np.sin(2*np.pi*m2f(m)*tt)+0.3*np.sin(2*np.pi*m2f(m)*2*tt))*np.exp(-tt*3.5)*np.minimum(1,tt*600); j=int((0.1+i*0.07)*SR); x[j:j+len(s)]+=s[:len(x)-j]*0.5
save('sfx/party.wav',x)
tt=t(0.6); save('sfx/whoom.wav',hp(lp(rng.standard_normal(len(tt)),0.02+0.06*np.sin(np.pi*tt/0.6)),0.005)*np.sin(np.pi*tt/0.6)**2+0.4*osc(60+40*tt,tt)*np.sin(np.pi*tt/0.6)**2)
# ---- MUSIC ----
DUR=39.3; N=int((DUR+2)*SR); mix=np.zeros((N,2))
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR)
    if i<0: sig=sig[-i:]; i=0
    sig=sig[:max(0,N-i)]
    if sig.ndim==1: sig=np.stack([sig*min(1,1-pan),sig*min(1,1+pan)],1)
    mix[i:i+len(sig)]+=sig*g
def pizz(m):
    tt=t(0.45); f=m2f(m); return (np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*2*f*tt)*np.exp(-tt*20))*np.exp(-tt*10)*np.minimum(1,tt*900)
def musicbox(m):
    tt=t(1.0); f=m2f(m); return (np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*f*4.2*tt)*np.exp(-tt*12))*np.exp(-tt*4)*np.minimum(1,tt*900)
def pad(ns,d,dark=False):
    tt=t(d); s=sum(np.sin(2*np.pi*m2f(m)*tt)+0.3*np.sin(2*np.pi*m2f(m)*1.003*tt+1) for m in ns)
    a=min(0.6,d/3); return s*np.minimum(1,tt/a)*np.minimum(1,(d-tt)/a)
def k808(m,d):
    tt=t(d); f=m2f(m)*(1+1.5*np.exp(-tt*25)); return np.tanh(1.6*osc(f,tt))*np.exp(-tt*1.6)*np.minimum(1,(d-tt)*30)
def kick():
    tt=t(0.3); return osc(160*np.exp(-tt*40)+50,tt)*np.exp(-tt*10)
def snap():
    tt=t(0.15); return (hp(rng.standard_normal(len(tt)),0.3)*np.exp(-tt*45)+0.3*np.sin(2*np.pi*1200*tt)*np.exp(-tt*60))
def hat(o=False):
    tt=t(0.2 if o else 0.05); return hp(rng.standard_normal(len(tt)),0.65)*np.exp(-tt*(18 if o else 90))
def bell(m):
    tt=t(1.2); f=m2f(m); return sum(a*np.sin(2*np.pi*f*r*tt)*np.exp(-tt*k) for a,r,k in [(1,1,3),(.4,2.76,6),(.25,5.4,9)])
# intro 0-6: curious pizzicato + music box (110 bpm-ish feel)
pat=[67,71,74,71,67,72,76,72]
for i in range(int(6.0/0.27)):
    add(pizz(pat[i%8]-12),0.05+i*0.27,0.16,pan=(-.3 if i%2 else .3))
for i,m in enumerate([79,83,86,83]): add(musicbox(m),0.1+i*1.08,0.08)
# problem 6-13.13: minor pad, slow heartbeat, sparse piano
add(pad([57,60,64],7.3),5.95,0.05); 
for b in np.arange(6.1,13.0,0.95): add(kick(),b,0.35); add(kick(),b+0.22,0.22)
for i,m in enumerate([69,72,76,74,72,71,69]): add(musicbox(m-12),6.2+i*0.98,0.07)
# drop at 13.133: 92 bpm trap-pop (Cmaj7 Am7 Fmaj7 G)
BPM=92; beat=60/BPM; bar=4*beat; D=13.133
prog=[([60,64,67,71],36),([57,60,64,67],33),([53,57,60,64],29),([55,59,62,65],31)]
b=D;k=0
while b<DUR:
    ns,root=prog[k%4]; party=b>=35.0
    add(pad([n+12 for n in ns],bar+0.2),b,0.035)
    add(k808(root,beat*2.2),b,0.32); add(k808(root,beat*1.0),b+beat*2.5,0.24); add(k808(root+7,beat*0.9),b+beat*3.25,0.2)
    for p in (0,2.5) if k%2==0 else (0,1.75,2.5): add(kick(),b+p*beat,0.55)
    for p in (1,3): add(snap(),b+p*beat,0.3)
    for s8 in range(8):
        add(hat(s8==7),b+s8*beat/2,0.07 if s8%2 else 0.05,pan=0.25)
        if k%2==1 and s8>=6:   # hat roll
            for r in range(3): add(hat(),b+s8*beat/2+r*beat/6,0.04)
    for i,m in enumerate([ns[3]+12,ns[2]+12,ns[1]+12,ns[2]+12]): add(pizz(m),b+i*beat+beat/2,0.08,pan=(-.35 if i%2 else .35))
    if party:
        for i in range(4): add(bell(ns[i%4]+24),b+i*beat,0.06)
    k+=1; b+=bar
mix=mix[:int(DUR*SR)]; f=int(1.2*SR); mix[-f:]*=np.linspace(1,0,f)[:,None]
save('sfx/music.wav',mix,0.85); print('ok')
