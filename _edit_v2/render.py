import json, subprocess, math, re
from PIL import Image, ImageDraw, ImageFont, ImageFilter
P=json.load(open('plan.json')); WH=json.load(open('words.json'))
SRC='joined.mp4'; W,H=1080,1920; FPS=30; T0=P['trim_start']
DUR=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',SRC]))-T0
FX='fonts/Tajawal-ExtraBold.ttf'; FBK='fonts/Tajawal-Black.ttf'
BURG=(123,22,49); BLUE=(30,63,168); WHITE=(255,255,255)
RAQM=ImageFont.Layout.RAQM
def is_latin(s): return bool(re.search(r'[A-Za-zÀ-ÿ0-9]',s))
# ---------- tokens + timing ----------
def tokenize(txt):
    toks=[];kw=False;cur=''
    def flush():
        nonlocal cur
        for p in ([cur.strip()] if kw else cur.split()):
            if p: toks.append({'t':p,'kw':kw})
        cur=''
    for ch in txt:
        if ch=='*': flush(); kw=not kw
        else: cur+=ch
    flush(); return toks
groups=[]
for s,e,txt in P['segments']:
    ws=[w['s'] for w in WH if s-0.05<=w['s']<e]
    parts=[tokenize(g) for g in txt.split('|')]
    flat=[t for g in parts for t in g]; n=len(flat)
    st=[ws[min(len(ws)-1,int(i*len(ws)/n))] if ws else s+(e-s)*i/n for i in range(n)]
    for i in range(1,n):
        if st[i]<=st[i-1]: st[i]=st[i-1]+0.12
    for i,t in enumerate(flat): t['s']=max(st[i],T0)
    groups+=parts
for gi,g in enumerate(groups):
    nxt=groups[gi+1][0]['s'] if gi+1<len(groups) else T0+DUR
    ge=min(nxt,g[-1]['s']+1.4)
    for t in g: t['gs']=g[0]['s']; t['ge']=ge
json.dump(groups,open('captions_timed.json','w'),ensure_ascii=False,indent=1)
# ---------- sprites ----------
SIZE=88; cache={}
def word_sprite(text,kw):
    k=(text,kw)
    if k in cache: return cache[k]
    lat=is_latin(text) and not re.search(r'[؀-ۿ]',text)
    f=ImageFont.truetype(FX,SIZE if not lat else int(SIZE*0.86),layout_engine=RAQM)
    kwd=dict(direction='ltr' if lat else 'rtl',language='fr' if lat else 'ar',anchor='ls')
    b=f.getbbox(text,**kwd); asc,desc=f.getmetrics()
    padx=26 if kw else 8; pady=14
    w=b[2]-b[0]+2*padx+24; h=asc+desc+2*pady+24; bl=12+pady+asc
    im=Image.new('RGBA',(w,h),(0,0,0,0))
    x0=12+padx-b[0]
    if not kw:
        sh=Image.new('RGBA',(w,h),(0,0,0,0))
        ImageDraw.Draw(sh).text((x0,bl+3),text,font=f,fill=(0,0,0,210),stroke_width=3,stroke_fill=(0,0,0,210),**kwd)
        im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)))
        ImageDraw.Draw(im).text((x0,bl),text,font=f,fill=WHITE,stroke_width=2,stroke_fill=(20,10,15,140),**kwd)
    else:
        ImageDraw.Draw(im).text((x0,bl),text,font=f,fill=WHITE,**kwd)
    pill=(12,12+pady+asc-int(SIZE*0.95)-4,w-12,bl+int(SIZE*0.30))
    cache[k]=(im,bl,lat,pill); return cache[k]
def rr(size,box,rad,fill):
    im=Image.new('RGBA',size,(0,0,0,0)); ImageDraw.Draw(im).rounded_rectangle(box,radius=rad,fill=fill); return im
def ease(x): x=min(1,max(0,x)); return 1-(1-x)**3
def eio(x): x=min(1,max(0,x)); return 0.5-0.5*math.cos(math.pi*x)
# step card
def step_sprite(num,name):
    k=('step',num)
    if k in cache: return cache[k]
    fn=ImageFont.truetype(FBK,52); ft=ImageFont.truetype(FX,50)
    tb=ft.getbbox(name); tw=tb[2]-tb[0]; hh=96; sq=96
    w=sq+tw+60; im=Image.new('RGBA',(w+40,hh+40),(0,0,0,0))
    sh=rr(im.size,(20,26,20+w,26+hh),24,(0,0,0,110)).filter(ImageFilter.GaussianBlur(10)); im.alpha_composite(sh)
    d=ImageDraw.Draw(im); d.rounded_rectangle((20,20,20+w,20+hh),radius=24,fill=(255,255,255,240))
    d.rounded_rectangle((20,20,20+sq,20+hh),radius=24,fill=BURG); d.rectangle((20+sq-24,20,20+sq,20+hh),fill=BURG)
    nb=fn.getbbox(num); d.text((20+sq/2-(nb[0]+nb[2])/2,20+hh/2-(nb[1]+nb[3])/2),num,font=fn,fill=WHITE)
    d.text((20+sq+30-tb[0],20+hh/2-(tb[1]+tb[3])/2),name,font=ft,fill=BLUE)
    cache[k]=im; return im
def cta_sprite(l1,l2):
    if 'cta' in cache: return cache['cta']
    f1=ImageFont.truetype(FBK,58); f2=ImageFont.truetype(FX,48)
    b1=f1.getbbox(l1); b2=f2.getbbox(l2); w1=b1[2]-b1[0]+80; w2=b2[2]-b2[0]+70
    W2=max(w1,w2)+40; im=Image.new('RGBA',(W2,260),(0,0,0,0))
    sh=rr(im.size,((W2-w1)//2,26,(W2+w1)//2,126),50,(0,0,0,120)).filter(ImageFilter.GaussianBlur(10)); im.alpha_composite(sh)
    d=ImageDraw.Draw(im)
    d.rounded_rectangle(((W2-w1)//2,20,(W2+w1)//2,120),radius=50,fill=BLUE)
    d.text((W2/2-(b1[0]+b1[2])/2,70-(b1[1]+b1[3])/2),l1,font=f1,fill=WHITE)
    d.rounded_rectangle(((W2-w2)//2,140,(W2+w2)//2,224),radius=42,fill=BURG)
    d.text((W2/2-(b2[0]+b2[2])/2,182-(b2[1]+b2[3])/2),l2,font=f2,fill=WHITE)
    cache['cta']=im; return im
def zoom_at(ts):
    for s,e,z0,z1,x,y in P['zooms']:
        if s<=ts<e: return z0+(z1-z0)*eio((ts-s)/(e-s)),x,y
    return 1.0,0.5,0.5
def cap_y(ts):
    for s,e,y in P['caption_y']:
        if s<=ts<e: return y
    return 0.72
# ---------- layout (RTL with LTR runs) ----------
MAXW=940; GAP=6
def layout(g):
    items=[(t,)+word_sprite(t['t'],t['kw']) for t in g]
    lines=[[]];lw=0
    for it in items:
        w=it[1].width-24
        if lines[-1] and lw+w>MAXW: lines.append([]);lw=0
        lines[-1].append(it); lw+=w+GAP
    out=[]
    for line in lines:
        runs=[]
        for it in line:
            if it[3] and runs and runs[-1][0]=='L': runs[-1][1].append(it)
            else: runs.append(('L' if it[3] else 'A',[it]))
        vis=[it for r in reversed(runs) for it in r[1]]   # RTL: last run leftmost; LTR runs keep order
        out.append(vis)
    return out
dec=subprocess.Popen(['ffmpeg','-v','error','-ss',str(T0),'-i',SRC,'-t',str(DUR),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','video_fx.mp4'],stdin=subprocess.PIPE)
LAY={}
fi=0
while True:
    raw=dec.stdout.read(W*H*3)
    if len(raw)<W*H*3: break
    ts=T0+fi/FPS; fi+=1
    im=Image.frombuffer('RGB',(W,H),raw)
    z,cx,cy=zoom_at(ts)
    if z>1.001:
        cw,ch=W/z,H/z; x0=min(max(cx*W-cw/2,0),W-cw); y0=min(max(cy*H-ch/2,0),H-ch)
        im=im.resize((W,H),Image.BICUBIC,box=(x0,y0,x0+cw,y0+ch))
    im=im.convert('RGBA')
    for f in P['flashes']:
        if f-0.04<=ts<f+0.3:
            a=int(200*(1-ease((ts-f+0.04)/0.34))); im.alpha_composite(Image.new('RGBA',(W,H),(255,250,245,a)))
    # step cards (slide in from right)
    for s,e,num,name in P['steps']:
        if s<=ts<e:
            sp=step_sprite(num,name); pin=ease((ts-s)/0.35); pout=ease((ts-(e-0.25))/0.25) if ts>e-0.25 else 0
            x=int(W-(sp.width-20+40)*pin+(sp.width+60)*pout); im.alpha_composite(sp,(x,int(0.115*H)))
    # CTA
    s,e,l1,l2=P['cta']
    if s<=ts<e:
        sp=cta_sprite(l1,l2); p=ease((ts-s)/0.35); sc=0.85+0.15*p
        s2=sp.resize((int(sp.width*sc),int(sp.height*sc)),Image.BICUBIC); s2.putalpha(s2.getchannel('A').point(lambda v:int(v*p)))
        im.alpha_composite(s2,(int(W/2-s2.width/2),int(0.325*H)))
    # captions
    for gi,g in enumerate(groups):
        gs,ge=g[0]['gs'],g[0]['ge']
        if not (gs<=ts<ge): continue
        if gi not in LAY: LAY[gi]=layout(g)
        lines=LAY[gi]; lh=int(SIZE*1.45); yc=cap_y(ts)*H; ytop=yc-lh*len(lines)/2
        gout=1.0 if ts<ge-0.12 else max(0,(ge-ts)/0.12)
        for li,line in enumerate(lines):
            tot=sum(it[1].width-24 for it in line)+GAP*(len(line)-1); x=(W-tot)/2
            base_y=ytop+li*lh+lh*0.68
            for t,sp,bl,lat,pill in line:
                w=sp.width-24; p=ease((ts-t['s'])/0.2)
                if ts>=t['s']-0.02:
                    dy=int(16*(1-p)); px=int(x-12); py=int(base_y-bl+dy)
                    if t['kw']:
                        col=BLUE if lat else BURG
                        pw=int((pill[2]-pill[0])*ease((ts-t['s'])/0.18))
                        if pw>8:
                            pl=Image.new('RGBA',sp.size,(0,0,0,0)); d=ImageDraw.Draw(pl)
                            sh=Image.new('RGBA',sp.size,(0,0,0,0))
                            bx=(pill[0],pill[1],pill[0]+pw,pill[3]) if lat else (pill[2]-pw,pill[1],pill[2],pill[3])
                            ImageDraw.Draw(sh).rounded_rectangle((bx[0],bx[1]+5,bx[2],bx[3]+5),radius=22,fill=(0,0,0,110))
                            pl.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))
                            d.rounded_rectangle(bx,radius=22,fill=col+(255,))
                            pl.alpha_composite(sp); spr=pl
                        else: spr=sp
                    else: spr=sp
                    a=p*gout
                    if a<0.999: spr=spr.copy(); spr.putalpha(spr.getchannel('A').point(lambda v:int(v*a)))
                    im.alpha_composite(spr,(px,py))
                x+=w+GAP
    enc.stdin.write(im.convert('RGB').tobytes())
enc.stdin.close(); enc.wait(); print('frames',fi,'dur',DUR)
