import numpy as np, wave
SR=48000; rng=np.random.default_rng(21)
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
def reverb(x,dec=1.2,mix=0.25):
    n=int(dec*SR); ir=rng.standard_normal(n)*np.exp(-np.arange(n)/SR*5/dec); ir=lp(ir,0.3)
    y=np.convolve(x,ir)[:len(x)+n]; y/=np.abs(y).max()+1e-9
    out=np.zeros(len(y)); out[:len(x)]+=x/ (np.abs(x).max()+1e-9); return out*(1-mix)+y*mix
# tick: soft UI/keyboard click
tt=t(0.05); save('sfx/tick.wav',hp(rng.standard_normal(len(tt)),0.4)*np.exp(-tt*160)+0.4*np.sin(2*np.pi*3200*tt)*np.exp(-tt*200))
# notif: two-tone chime (E6 -> A6), soft
def tone(f,d,k): tt=t(d); return (np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt))*np.exp(-tt*k)*np.minimum(1,tt*400)
n1=tone(1318.5,0.6,7); n2=tone(1760,0.9,5); x=np.zeros(int(1.1*SR)); x[:len(n1)]+=n1; x[int(0.12*SR):int(0.12*SR)+len(n2)]+=n2
save('sfx/notif.wav',reverb(x,0.8,0.2))
# swell: reverse cymbal, 1.2 s
d=1.2;tt=t(d); cy=hp(rng.standard_normal(len(tt)),0.25)*np.exp(-tt*3.2); save('sfx/swell.wav',(cy[::-1]*np.minimum(1,(d-tt)*60)))
# impact: sub drop + bright clap + tail
d=1.6;tt=t(d); f=90*np.exp(-tt*6)+38; sub=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*2.8)
clap=hp(rng.standard_normal(len(tt)),0.15)*np.exp(-tt*25); save('sfx/impact.wav',sub+0.35*reverb(clap,1.0,0.35)[:len(tt)])
# swish: airy band-passed noise with tonal glide
d=0.35;tt=t(d); env=np.sin(np.pi*tt/d)**2; nz=hp(lp(rng.standard_normal(len(tt)),0.05+0.25*tt/d),0.02)
gl=np.sin(2*np.pi*np.cumsum(600+1400*tt/d)/SR)*0.12
pan=tt/d; y=(nz+gl)*env; save('sfx/swish.wav',np.stack([y*(1-0.7*pan),y*(0.3+0.7*pan)],1))
# bloop: water drop (fast rising sine)
d=0.22;tt=t(d); f=400+1800*(tt/d)**0.6; save('sfx/bloop.wav',np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*22)*np.minimum(1,tt*800))
# shimmer: sparkle (random high partials, staggered)
d=1.6;x=np.zeros(int(d*SR))
for i in range(22):
    at=int(rng.uniform(0,0.7)*SR); f=rng.uniform(2500,7000); tt=t(0.5)
    s=np.sin(2*np.pi*f*tt)*np.exp(-tt*rng.uniform(8,16)); x[at:at+len(s)]+=s*rng.uniform(.3,1)
save('sfx/shimmer.wav',reverb(x,1.0,0.3)[:int(d*SR)]*np.minimum(1,np.linspace(8,0,int(d*SR))))
# pling: bright coin-like pluck (two quick notes)
a=tone(1975.5,0.25,18); b=tone(2637,0.7,7); x=np.zeros(int(0.9*SR)); x[:len(a)]+=a; x[int(0.07*SR):int(0.07*SR)+len(b)]+=b
save('sfx/pling.wav',x)
print('sfx ok')
