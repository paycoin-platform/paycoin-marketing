import json, subprocess, math, numpy as np, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
P=json.load(open('plan.json')); WH=json.load(open('words.json'))
SRC='joined.mp4'; W,H=1080,1920; FPS=30; T0=P['trim_start']
DUR=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',SRC]))-T0
FB='/usr/share/fonts/opentype/inter/Inter-Black.otf'
WHITE=(255,255,255);MINT=(124,242,201);YEL=(255,225,77)
# ---- word timing ----
groups=[]
for s,e,txt in P['segments']:
    ws=[w['s'] for w in WH if s-0.05<=w['s']<e]
    parts=[g.strip().split() for g in txt.split('|')]
    flat=[w for g in parts for w in g]; n=len(flat)
    starts=[ws[min(len(ws)-1,int(i*len(ws)/n))] if ws else s+(e-s)*i/n for i in range(n)]
    # make strictly increasing for duplicates
    for i in range(1,n):
        if starts[i]<=starts[i-1]: starts[i]=starts[i-1]+0.12
    i=0
    for g in parts:
        words=[]
        for w in g:
            kw=w.count('*')>=2 or ('*' in w); clean=w.replace('*','')
            # e*routine -> partial keyword: treat whole as keyword
            words.append({'t':clean.upper(),'kw':kw,'s':starts[i]}); i+=1
        groups.append(words)
for gi,g in enumerate(groups):
    nxt=groups[gi+1][0]['s'] if gi+1<len(groups) else T0+DUR
    g_end=min(nxt, g[-1]['s']+1.2)
    for wi,w in enumerate(g): w['e']=g[wi+1]['s'] if wi+1<len(g) else g_end
    for w in g: w['gs']=g[0]['s']; w['ge']=g_end
json.dump(groups,open('captions_timed.json','w'),ensure_ascii=False,indent=1)
# ---- text sprites ----
cache={}
def sprite(text,size,fill,stroke=10):
    k=(text,size,fill)
    if k in cache: return cache[k]
    f=ImageFont.truetype(FB,size); asc,desc=f.getmetrics(); b=f.getbbox(text,stroke_width=stroke,anchor='ls')
    pad=30; w=b[2]-b[0]+2*pad; h=asc+desc+2*pad+2*stroke
    im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im); bl=pad+stroke+asc
    sh=Image.new('RGBA',(w,h),(0,0,0,0)); ImageDraw.Draw(sh).text((pad-b[0]+4,bl+8),text,font=f,anchor='ls',fill=(0,0,0,150),stroke_width=stroke,stroke_fill=(0,0,0,150))
    sh=sh.filter(ImageFilter.GaussianBlur(6)); im.alpha_composite(sh)
    d.text((pad-b[0],bl),text,font=f,anchor='ls',fill=fill,stroke_width=stroke,stroke_fill=(10,10,20))
    im.bl=bl; cache[k]=(im,bl); return cache[k]
def chip_sprite(text,bg,fg):
    k=('chip',text)
    if k in cache: return cache[k]
    f=ImageFont.truetype(FB,62); b=f.getbbox(text); tw,th=b[2]-b[0],b[3]-b[1]
    pad=40; w,h=tw+2*pad,th+2*30
    im=Image.new('RGBA',(w+30,h+30),(0,0,0,0))
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((15,21,15+w,21+h),radius=h//2,fill=(0,0,0,120))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)))
    d=ImageDraw.Draw(im); d.rounded_rectangle((15,15,15+w,15+h),radius=h//2,fill=bg)
    d.text((15+pad-b[0],15+30-b[1]),text,font=f,fill=fg)
    cache[k]=im; return im
def hexc(h): return tuple(int(h[i:i+2],16) for i in (1,3,5))
def ease(x): x=min(1,max(0,x)); return 1-(1-x)**3
def back(x):
    x=min(1,max(0,x)); c=1.9; return 1+(c+1)*(x-1)**3+c*(x-1)**2
# ---- zoom ----
def zoom_at(ts):
    z,cx,cy=1.0,0.5,0.5
    for s,e,z0,z1,x,y,kind in P['zooms']:
        if s<=ts<e:
            p=(ts-s)/(e-s)
            if kind=='punch': z=z0+(z1-z0)*p; z*= 1+0.10*math.exp(-(ts-s)/0.08)
            else:
                pe=0.5-0.5*math.cos(math.pi*p); z=z0+(z1-z0)*pe
            cx,cy=x,y
    for c in P['cuts']:
        if 0<=ts-c<0.35: z*=1+0.07*math.exp(-(ts-c)/0.09)   # punch-in bump on each cut
    return z,cx,cy
def cap_y(ts):
    for s,e,y in P['caption_y']:
        if s<=ts<e: return y
    return 0.7
# ---- pipes ----
dec=subprocess.Popen(['ffmpeg','-v','error','-ss',str(T0),'-i',SRC,'-t',str(DUR),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','video_fx.mp4'],stdin=subprocess.PIPE)
fi=0; MAXW=960
while True:
    raw=dec.stdout.read(W*H*3)
    if len(raw)<W*H*3: break
    ts=T0+fi/FPS; fi+=1
    im=Image.frombuffer('RGB',(W,H),raw)
    z,cx,cy=zoom_at(ts)
    if z>1.001:
        cw,ch=W/z,H/z; x0=min(max(cx*W-cw/2,0),W-cw); y0=min(max(cy*H-ch/2,0),H-ch)
        im=im.resize((W,H),Image.BILINEAR,box=(x0,y0,x0+cw,y0+ch))
    im=im.convert('RGBA')
    # chips
    for s,e,txt,bg,fg in P['chips']:
        if s<=ts<e:
            sp=chip_sprite(txt,hexc(bg),hexc(fg))
            pin=ease((ts-s)/0.3); pout=ease((ts-(e-0.25))/0.25) if ts>e-0.25 else 0
            x=int(-sp.width+(60+sp.width)*pin - (60+sp.width)*pout); y=int(0.135*H)
            im.alpha_composite(sp,(x,y))
    # captions
    for g in groups:
        if g[0]['gs']<=ts<g[0]['ge']:
            base=84; ge=g[0]['ge']; gs=g[0]['gs']
            gscale=0.75+0.25*back((ts-gs)/0.16)
            if ts>ge-0.08: gscale*=max(0.0,(ge-ts)/0.08)
            items=[]
            for w in g:
                active= w['s']<=ts<w['e']; spoken= ts>=w['s']
                col= YEL if active else (MINT if w['kw'] else WHITE)
                size= int(base*(1.22 if w['kw'] else 1.0))
                sp,bl=sprite(w['t'],size,col)
                sc=gscale*(1.0+0.16*(1-ease((ts-w['s'])/0.18)) if active else gscale)
                if not spoken: sc*=1.0
                alpha=1.0 if spoken else 0.55
                items.append((sp,sc,alpha,bl))
            # line wrap
            lines=[[]];lw=0;space=-12
            for it in items:
                ww=it[0].width*gscale
                if lines[-1] and lw+ww>MAXW: lines.append([]);lw=0
                lines[-1].append(it);lw+=ww+space
            yc=cap_y(ts)*H; lh=int(base*1.38*gscale)
            ytop=yc-lh*len(lines)/2
            for li,line in enumerate(lines):
                tot=sum(it[0].width*gscale+space for it in line)-space
                x=(W-tot)/2; ymid=ytop+li*lh+lh/2
                for sp,sc,alpha,bl in line:
                    s2=sp if abs(sc-1)<0.01 else sp.resize((max(1,int(sp.width*sc)),max(1,int(sp.height*sc))),Image.BILINEAR)
                    if alpha<1: s2=s2.copy(); s2.putalpha(s2.getchannel('A').point(lambda v:int(v*alpha)))
                    cxw=x+sp.width*gscale/2
                    base_y=ymid+base*0.36*gscale  # shared baseline
                    im.alpha_composite(s2,(int(cxw-s2.width/2),int(base_y-bl*s2.height/sp.height)))
                    x+=sp.width*gscale+space
    enc.stdin.write(im.convert('RGB').tobytes())
enc.stdin.close(); enc.wait(); print('frames',fi,'dur',DUR)
