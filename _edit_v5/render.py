import json, subprocess, math, re, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
P=json.load(open('plan.json')); WH=json.load(open('words.json'))
U='/root/.claude/uploads/5afdc5eb-c100-558d-a506-4ec8e42566b0'
SRC='base.mov'; W,H=1080,1920; FPS=30
DUR=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',SRC]))
FX='fonts/Almarai-ExtraBold.ttf'; RAQM=ImageFont.Layout.RAQM
GREEN=(94,140,49); LGREEN=(176,222,112); KRAFT=(214,180,125); TERRA=(192,68,46); CREAM=(250,243,228); WHITE=(255,255,255)
def ease(x): x=min(1,max(0,x)); return 1-(1-x)**3
def eio(x): x=min(1,max(0,x)); return 0.5-0.5*math.cos(math.pi*x)
def back(x):
    x=min(1,max(0,x)); c=1.7; return 1+(c+1)*(x-1)**3+c*(x-1)**2
def is_lat(s): return bool(re.search(r'[A-Za-zÀ-ÿ0-9]',s)) and not re.search(r'[؀-ۿ]',s)
def font(sz): return ImageFont.truetype(FX,sz,layout_engine=RAQM)
def tw(f,text,lat):
    return dict(direction='ltr' if lat else 'rtl',language='fr' if lat else 'ar')
# ---------- tokens/timing ----------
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
    for i,t in enumerate(flat): t['s']=st[i]
    groups+=parts
for gi,g in enumerate(groups):
    nxt=groups[gi+1][0]['s'] if gi+1<len(groups) else DUR
    ge=min(nxt,g[-1]['s']+1.3)
    for t in g: t['gs']=g[0]['s']; t['ge']=ge
json.dump(groups,open('captions_timed.json','w'),ensure_ascii=False,indent=1)
# ---------- caption sprites ----------
SIZE=78; cache={}
def word_sprite(text,kw):
    k=(text,kw)
    if k in cache: return cache[k]
    lat=is_lat(text); f=font(int(SIZE*(0.9 if lat else 1.0)*(1.08 if kw else 1)))
    kw_=dict(anchor='ls',**tw(f,text,lat)); b=f.getbbox(text,**kw_); asc,desc=f.getmetrics()
    w=b[2]-b[0]+60; h=asc+desc+60; bl=30+asc; x0=30-b[0]
    im=Image.new('RGBA',(w,h),(0,0,0,0))
    sh=Image.new('RGBA',(w,h),(0,0,0,0)); ImageDraw.Draw(sh).text((x0,bl+4),text,font=f,fill=(0,0,0,200),stroke_width=4,stroke_fill=(0,0,0,200),**kw_)
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)))
    ImageDraw.Draw(im).text((x0,bl),text,font=f,fill=LGREEN if kw else WHITE,stroke_width=2,stroke_fill=(15,25,10,160),**kw_)
    ul=(30,bl+16,w-30,bl+26)   # underline box
    cache[k]=(im,bl,lat,ul); return cache[k]
MAXW=900; GAP=-30
def layout(g):
    items=[(t,)+word_sprite(t['t'],t['kw']) for t in g]
    lines=[[]];lw=0
    for it in items:
        w=it[1].width-60
        if lines[-1] and lw+w>MAXW: lines.append([]);lw=0
        lines[-1].append(it); lw+=w+30
    out=[]
    for line in lines:
        runs=[]
        for it in line:
            if it[3] and runs and runs[-1][0]=='L': runs[-1][1].append(it)
            else: runs.append(('L' if it[3] else 'A',[it]))
        out.append([it for r in reversed(runs) for it in r[1]])
    return out
# ---------- B-roll cards ----------
CS=380; R=38; BORDER=9
mask=Image.new('L',(CS,CS),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,CS-1,CS-1),radius=R,fill=255)
frame_img=Image.new('RGBA',(CS+2*BORDER,CS+2*BORDER),(0,0,0,0)); ImageDraw.Draw(frame_img).rounded_rectangle((0,0,CS+2*BORDER-1,CS+2*BORDER-1),radius=R+BORDER,fill=CREAM+(255,))
BR=[]
for name,start,dur,ss,cy,side,rot in P['brolls']:
    src=f'{U}/{name}.mp4'
    avail=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))-ss
    fac=max(1.0,dur/avail)   # slow down short clips to reach dur
    yoff=int(max(0,min(1920-1080,cy*1920-540)))
    raw=subprocess.run(['ffmpeg','-v','error','-ss',str(ss),'-i',src,'-vf',f'setpts={fac}*PTS,fps=30,crop=1080:1080:0:{yoff},scale={CS}:{CS},{P["cc"]}','-t',str(dur),'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
    fr=np.frombuffer(raw,np.uint8).reshape(-1,CS,CS,3)
    BR.append(dict(start=start,dur=dur,frames=fr,side=side,rot=rot)); print(name,len(fr),'frames fac',round(fac,2))
def card(b,ts):
    i=min(len(b['frames'])-1,int((ts-b['start'])*FPS)); fr=Image.fromarray(b['frames'][i]).convert('RGBA'); fr.putalpha(mask)
    im=frame_img.copy(); im.alpha_composite(fr,(BORDER,BORDER))
    pad=40; out=Image.new('RGBA',(im.width+2*pad,im.height+2*pad),(0,0,0,0))
    sh=Image.new('RGBA',out.size,(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((pad,pad+14,pad+im.width,pad+im.height+14),radius=R+BORDER,fill=(0,0,0,130))
    out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14))); out.alpha_composite(im,(pad,pad))
    return out
# ---------- typographic elements ----------
def title_sprite(text):
    k=('title',text)
    if k in cache: return cache[k]
    f=font(60); kw_=dict(anchor='ls',direction='rtl',language='ar'); b=f.getbbox(text,**kw_); asc,_=f.getmetrics()
    tw_=b[2]-b[0]; h=104; xw=h; w=tw_+xw+70
    im=Image.new('RGBA',(w+40,h+40),(0,0,0,0))
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((20,28,20+w,28+h),radius=h//2,fill=(0,0,0,120)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10)))
    d=ImageDraw.Draw(im); d.rounded_rectangle((20,20,20+w,20+h),radius=h//2,fill=TERRA)
    cx=20+w-h//2; cyy=20+h//2; r=h//2-14; d.ellipse((cx-r,cyy-r,cx+r,cyy+r),fill=WHITE)
    q=r*0.45; d.line((cx-q,cyy-q,cx+q,cyy+q),fill=TERRA,width=9); d.line((cx-q,cyy+q,cx+q,cyy-q),fill=TERRA,width=9)
    d.text((20+30-b[0],20+h/2+asc*0.36),text,font=f,fill=WHITE,**kw_)
    cache[k]=im; return im
def timer_sprite(p):
    S=300; im=Image.new('RGBA',(S+60,S+120),(0,0,0,0)); c=(30+S/2,30+S/2)
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).ellipse((30,40,30+S,40+S),fill=(0,0,0,110)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(12)))
    d=ImageDraw.Draw(im); d.ellipse((30,30,30+S,30+S),fill=CREAM+(250,))
    d.arc((52,52,8+S,8+S),0,360,fill=(225,214,190),width=22)
    d.arc((52,52,8+S,8+S),-90,-90+360*p,fill=GREEN,width=22)
    f1=font(84); f2=font(40)
    txt='15-45'; b=f1.getbbox(txt); d.text((c[0]-(b[0]+b[2])/2,c[1]-18-(b[1]+b[3])/2),txt,font=f1,fill=GREEN)
    b=f2.getbbox('min'); d.text((c[0]-(b[0]+b[2])/2,c[1]+52-(b[1]+b[3])/2),'min',font=f2,fill=TERRA)
    return im
def offer_sprite():
    if 'offer' in cache: return cache['offer']
    f1=font(70); f2=font(46)
    l1='HAPPY FRIDAY'; l2='Quantité limitée'; b1=f1.getbbox(l1); b2=f2.getbbox(l2)
    w1=b1[2]-b1[0]+80; w2=b2[2]-b2[0]+64; Wd=max(w1,w2)+60
    im=Image.new('RGBA',(Wd,280),(0,0,0,0))
    sh=Image.new('RGBA',im.size,(0,0,0,0)); dd=ImageDraw.Draw(sh); dd.rounded_rectangle((30,34,30+w1,34+116),radius=30,fill=(0,0,0,120)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10)))
    d=ImageDraw.Draw(im); d.rounded_rectangle((30,26,30+w1,26+116),radius=30,fill=GREEN)
    d.text((30+w1/2-(b1[0]+b1[2])/2,84-(b1[1]+b1[3])/2),l1,font=f1,fill=WHITE)
    x2=30+w1-w2-10; d.rounded_rectangle((x2,160,x2+w2,160+84),radius=42,fill=TERRA)
    d.text((x2+w2/2-(b2[0]+b2[2])/2,202-(b2[1]+b2[3])/2),l2,font=f2,fill=WHITE)
    cache['offer']=im; return im
# ---------- zoom ----------
def zoom_at(ts):
    z=1.0; cx,cy=P['zoom_center']
    for s,e,z0,z1 in P['zooms']:
        if s-0.2<=ts<e+0.2:
            inside=z0+(z1-z0)*eio((ts-s)/(e-s))
            k=min(eio((ts-(s-0.2))/0.25), eio((e+0.2-ts)/0.25))
            z=max(z,1+(inside-1)*k)
    return z,cx,cy
# ---------- render ----------
dec=subprocess.Popen(['ffmpeg','-v','error','-i',SRC,'-vf',P['cc'],'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','video_fx.mp4'],stdin=subprocess.PIPE)
LAY={}; fi=0
while True:
    raw=dec.stdout.read(W*H*3)
    if len(raw)<W*H*3: break
    ts=fi/FPS; fi+=1
    im=Image.frombuffer('RGB',(W,H),raw)
    z,cx,cy=zoom_at(ts)
    if z>1.001:
        cw,ch=W/z,H/z; x0=min(max(cx*W-cw/2,0),W-cw); y0=min(max(cy*H-ch/2,0),H-ch)
        im=im.resize((W,H),Image.BICUBIC,box=(x0,y0,x0+cw,y0+ch))
    im=im.convert('RGBA')
    # B-roll cards
    for b in BR:
        s,e=b['start'],b['start']+b['dur']
        if s<=ts<e:
            c=card(b,ts); pin=back((ts-s)/0.38); pout=ease((ts-(e-0.25))/0.25) if ts>e-0.25 else 0
            sc=max(0.01,(0.6+0.4*pin)*(1-0.4*pout)); rot=b['rot']*(1-0.5*pout)+(1-ease((ts-s)/0.4))*b['rot']*2
            c=c.rotate(rot,resample=Image.BICUBIC,expand=True); c=c.resize((max(1,int(c.width*sc)),max(1,int(c.height*sc))),Image.BICUBIC)
            a=min(1,ease((ts-s)/0.2))*(1-pout)
            if a<0.999: c.putalpha(c.getchannel('A').point(lambda v:int(v*a)))
            ccx=(36+CS/2+BORDER) if b['side']=='L' else (W-36-CS/2-BORDER)
            slide=(1-ease((ts-s)/0.38))*(-120 if b['side']=='L' else 120)
            im.alpha_composite(c,(int(ccx+slide-c.width/2),int(0.50*H-c.height/2)))
    # error titles
    for s,e,txt in P['titles']:
        if s<=ts<e:
            sp=title_sprite(txt); p=back((ts-s)/0.35); pout=ease((ts-(e-0.2))/0.2) if ts>e-0.2 else 0
            sc=max(0.01,p*(1-pout)); s2=sp.resize((max(1,int(sp.width*sc)),max(1,int(sp.height*sc))),Image.BICUBIC)
            im.alpha_composite(s2,(int(W/2-s2.width/2),int(0.655*H-s2.height/2)))
    # timer
    s,e=P['timer']
    if s<=ts<e:
        sp=timer_sprite(eio((ts-s-0.3)/(e-s-0.8))); p=back((ts-s)/0.35); pout=ease((ts-(e-0.25))/0.25) if ts>e-0.25 else 0
        sc=max(0.01,p*(1-pout)); s2=sp.resize((max(1,int(sp.width*sc)),max(1,int(sp.height*sc))),Image.BICUBIC)
        im.alpha_composite(s2,(int(210-s2.width/2),int(0.50*H-s2.height/2)))
    # offer
    s,e=P['offer']
    if s<=ts<e:
        sp=offer_sprite(); p=back((ts-s)/0.4); pulse=1+0.03*math.sin((ts-s)*6)
        sc=max(0.01,p*pulse); s2=sp.rotate(4,resample=Image.BICUBIC,expand=True); s2=s2.resize((max(1,int(s2.width*sc)),max(1,int(s2.height*sc))),Image.BICUBIC)
        dy=int((1-ease((ts-s)/0.4))*-160)
        im.alpha_composite(s2,(int(W/2-s2.width/2),int(0.125*H-s2.height/2)+dy))
    # captions
    for gi,g in enumerate(groups):
        gs,ge=g[0]['gs'],g[0]['ge']
        if not (gs<=ts<ge): continue
        if gi not in LAY: LAY[gi]=layout(g)
        lines=LAY[gi]; lh=int(SIZE*1.35); yc=0.775*H; ytop=yc-lh*len(lines)/2
        gout=1.0 if ts<ge-0.12 else max(0,(ge-ts)/0.12)
        for li,line in enumerate(lines):
            tot=sum(it[1].width-60 for it in line)+30*(len(line)-1); x=(W-tot)/2
            base_y=ytop+li*lh+lh*0.7
            for t,sp,bl,lat,ul in line:
                w=sp.width-60
                if ts>=t['s']-0.02:
                    p=ease((ts-t['s'])/0.18)
                    spr=sp
                    if t['kw']:
                        sc=1+0.18*(1-ease((ts-t['s'])/0.25))*(p>0)
                        spr=sp.copy(); d=ImageDraw.Draw(spr)
                        uw=int((ul[2]-ul[0])*ease((ts-t['s']-0.1)/0.25))
                        if uw>4:
                            bx=(ul[0],ul[1],ul[0]+uw,ul[3]) if lat else (ul[2]-uw,ul[1],ul[2],ul[3])
                            d.rounded_rectangle(bx,radius=5,fill=TERRA+(255,))
                        if abs(sc-1)>0.01: spr=spr.resize((int(spr.width*sc),int(spr.height*sc)),Image.BICUBIC)
                    else: sc=1
                    a=min(1,(0.0+p))*gout
                    if a<0.999: spr=spr.copy(); spr.putalpha(spr.getchannel('A').point(lambda v:int(v*a)))
                    dy=int(14*(1-p)); cxw=x-30+sp.width/2
                    im.alpha_composite(spr,(int(cxw-spr.width/2),int(base_y-bl*sc+dy)))
                x+=w+30
    enc.stdin.write(im.convert('RGB').tobytes())
enc.stdin.close(); enc.wait(); print('frames',fi,'dur',DUR)
