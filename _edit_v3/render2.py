import json, subprocess, math, re, random, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
P=json.load(open('plan.json')); WH=json.load(open('words.json'))
SRC='video_all.mp4'; W,H=1080,1920; FPS=30
DUR=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',SRC]))
RAQM=ImageFont.Layout.RAQM
BURG=(94,28,51); GOLD=(207,174,98); INK=(26,22,20); WHITE=(255,255,255); CREAM=(250,240,226)
def AR(sz,b=True): return ImageFont.truetype('fonts/IBMPlexSansArabic-'+('Bold' if b else 'SemiBold')+'.ttf',sz,layout_engine=RAQM)
def JO(sz,v='SemiBold'):
    f=ImageFont.truetype('fonts/Jost.ttf',sz,layout_engine=RAQM); f.set_variation_by_name(v); return f
def CZ(sz):
    f=ImageFont.truetype('fonts/Cinzel.ttf',sz); f.set_variation_by_name('Black'); return f
def ease(x): x=min(1,max(0,x)); return 1-(1-x)**3
def eio(x): x=min(1,max(0,x)); return 0.5-0.5*math.cos(math.pi*x)
def back(x):
    x=min(1,max(0,x)); c=1.9; return 1+(c+1)*(x-1)**3+c*(x-1)**2
def is_lat(s): return bool(re.search(r'[A-Za-zÀ-ÿ0-9%]',s)) and not re.search(r'[؀-ۿ]',s)
def fade(im,a):
    if a>=0.999: return im
    im=im.copy(); im.putalpha(im.getchannel('A').point(lambda v:int(v*max(0,a)))); return im
def scaled(im,s):
    s=max(0.01,s); return im.resize((max(1,int(im.width*s)),max(1,int(im.height*s))),Image.BICUBIC)
# ---------- tokens ----------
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
SIZE=76; cache={}
def word_sprite(text,kw):
    k=(text,kw)
    if k in cache: return cache[k]
    lat=is_lat(text); f=JO(int(SIZE*0.92)) if lat else AR(SIZE)
    kd=dict(anchor='ls',direction='ltr' if lat else 'rtl',language='fr' if lat else 'ar')
    b=f.getbbox(text,**kd); asc,desc=f.getmetrics()
    px=24 if kw else 4; w=b[2]-b[0]+2*px+40; h=asc+desc+50; bl=25+asc; x0=20+px-b[0]
    im=Image.new('RGBA',(w,h),(0,0,0,0))
    if kw:
        bg=GOLD if lat else BURG; fg=INK if lat else WHITE
        top=bl-int(SIZE*0.88); bot=bl+int(SIZE*0.30)
        sh=Image.new('RGBA',(w,h),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((20,top+6,w-20,bot+6),radius=14,fill=(0,0,0,120)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)))
        d=ImageDraw.Draw(im); d.rounded_rectangle((20,top,w-20,bot),radius=14,fill=bg)
        d.text((x0,bl),text,font=f,fill=fg,**kd)
    else:
        sh=Image.new('RGBA',(w,h),(0,0,0,0)); ImageDraw.Draw(sh).text((x0,bl+3),text,font=f,fill=(0,0,0,210),stroke_width=4,stroke_fill=(0,0,0,210),**kd)
        im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)))
        ImageDraw.Draw(im).text((x0,bl),text,font=f,fill=WHITE,stroke_width=1,stroke_fill=(30,10,20,120),**kd)
    cache[k]=(im,bl,lat); return cache[k]
MAXW=920; GAP=14
def layout(g):
    items=[(t,)+word_sprite(t['t'],t['kw']) for t in g]
    lines=[[]];lw=0
    for it in items:
        w=it[1].width-40
        if lines[-1] and lw+w>MAXW: lines.append([]);lw=0
        lines[-1].append(it); lw+=w+GAP
    out=[]
    for line in lines:
        runs=[]
        for it in line:
            if it[3] and runs and runs[-1][0]=='L': runs[-1][1].append(it)
            else: runs.append(('L' if it[3] else 'A',[it]))
        out.append([it for r in reversed(runs) for it in r[1]])
    return out
def cap_y(ts):
    for s,e,y in P['caption_y']:
        if s<=ts<e: return y
    return 0.8
def zoom_at(ts):
    for s,e,z0,z1,x,y in P['zooms']:
        if s-0.15<=ts<e:
            k=eio((ts-(s-0.15))/0.25); z=z0+(z1-z0)*eio((ts-s)/(e-s)); return 1+(z-1)*k,x,y
    return 1.0,0.5,0.5
# ---------- effect sprites ----------
def stamp_sprite(text):
    f=AR(120); kd=dict(direction='rtl',language='ar'); b=f.getbbox(text,**kd); w=b[2]-b[0]+90; h=b[3]-b[1]+70
    im=Image.new('RGBA',(w+20,h+20),(0,0,0,0)); d=ImageDraw.Draw(im); col=(200,30,45)
    d.rounded_rectangle((10,10,10+w,10+h),radius=18,outline=col+(255,),width=10)
    d.rounded_rectangle((24,24,w-4,h-4),radius=12,outline=col+(255,),width=3)
    d.text((10+45-b[0],10+35-b[1]),text,font=f,fill=col+(255,),**kd)
    a=np.array(im); m=np.array(Image.effect_noise(im.size,90).filter(ImageFilter.GaussianBlur(1)))   # grungy ink
    a[...,3]=(a[...,3]*(np.clip((m.astype(np.float32)-60)/80,0.35,1))).astype(np.uint8)
    return Image.fromarray(a)
def seal_sprite(rot):
    S=260; im=Image.new('RGBA',(S+40,S+40),(0,0,0,0)); c=(S/2+20,S/2+20)
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).ellipse((24,30,S+16,S+26),fill=(0,0,0,120)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10)))
    d=ImageDraw.Draw(im); pts=[]
    for i in range(48):
        r=S/2 if i%2==0 else S/2-14; a=math.radians(i*7.5+rot); pts.append((c[0]+r*math.cos(a),c[1]+r*math.sin(a)))
    d.polygon(pts,fill=GOLD); d.ellipse((c[0]-S/2+30,c[1]-S/2+30,c[0]+S/2-30,c[1]+S/2-30),outline=BURG,width=5)
    f1=CZ(66); f2=CZ(42)
    for txt,f,dy in (('100%',f1,-24),('PURE',f2,36)):
        b=f.getbbox(txt); d.text((c[0]-(b[0]+b[2])/2,c[1]+dy-(b[1]+b[3])/2),txt,font=f,fill=BURG)
    return im
page=Image.open('page/page3.jpg').convert('RGB').crop((0,168,739,1250))
def screen_sprite():
    if 'scr' in cache: return cache['scr']
    hgt=640; sc=hgt/page.height; img=page.resize((int(page.width*sc),hgt),Image.LANCZOS)
    B=10; R=28; w,h=img.width+2*B,img.height+2*B
    out=Image.new('RGBA',(w+60,h+60),(0,0,0,0))
    sh=Image.new('RGBA',out.size,(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((30,42,30+w,42+h),radius=R+B,fill=(0,0,0,140)); out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    ImageDraw.Draw(out).rounded_rectangle((30,30,30+w,30+h),radius=R+B,fill=(20,20,20))
    m=Image.new('L',img.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,img.width-1,img.height-1),radius=R,fill=255)
    ii=img.convert('RGBA'); ii.putalpha(m); out.alpha_composite(ii,(30+B,30+B))
    cache['scr']=out; return out
EMO=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109)
def emoji(ch,size):
    k=('e',ch,size)
    if k in cache: return cache[k]
    e=Image.new('RGBA',(140,140),(0,0,0,0)); ImageDraw.Draw(e).text((0,0),ch,font=EMO,embedded_color=True); e=e.crop(e.getbbox()).resize((size,size),Image.LANCZOS)
    cache[k]=e; return e
def happy_sprite():
    if 'hap' in cache: return cache['hap']
    f=CZ(96); t='HAPPY FRIDAY'; b=f.getbbox(t); w=b[2]-b[0]+120; h=170
    im=Image.new('RGBA',(w+40,h+120),(0,0,0,0))
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).rectangle((20,32,20+w,32+h),fill=(0,0,0,130)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(12)))
    d=ImageDraw.Draw(im); d.rectangle((20,20,20+w,20+h),fill=BURG)
    d.rectangle((20,20+h-12,20+w,20+h),fill=GOLD)
    d.text((20+w/2-(b[0]+b[2])/2,20+h/2-6-(b[1]+b[3])/2),t,font=f,fill=WHITE)
    f2=JO(44,'Medium'); s2='by Herbioty'; b2=f2.getbbox(s2); bw=b2[2]-b2[0]+50
    d.rounded_rectangle((20+w/2-bw/2,20+h+14,20+w/2+bw/2,20+h+80),radius=33,fill=GOLD)
    d.text((20+w/2-(b2[0]+b2[2])/2,20+h+47-(b2[1]+b2[3])/2),s2,font=f2,fill=INK)
    cache['hap']=im; return im
rng=random.Random(5)
bubbles=[(rng.uniform(0.03,0.97),rng.uniform(0,1.0),rng.uniform(14,46),rng.uniform(0.18,0.35)) for _ in range(34)]
confetti=[(rng.uniform(0,1),rng.uniform(-0.3,0),rng.uniform(0.18,0.34),rng.uniform(0,6.28),rng.choice([GOLD,BURG,WHITE,(232,205,140)]),rng.uniform(-1,1)) for _ in range(70)]
# ---------- render ----------
dec=subprocess.Popen(['ffmpeg','-v','error','-i',SRC,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','video_fx.mp4'],stdin=subprocess.PIPE)
STAMP=stamp_sprite(P['stamp'][2]); LAY={}; fi=0
while True:
    raw=dec.stdout.read(W*H*3)
    if len(raw)<W*H*3: break
    ts=fi/FPS; fi+=1
    im=Image.frombuffer('RGB',(W,H),raw)
    z,cx,cy=zoom_at(ts)
    if z>1.001:
        cw,ch=W/z,H/z; x0=min(max(cx*W-cw/2,0),W-cw); y0=min(max(cy*H-ch/2,0),H-ch)
        im=im.resize((W,H),Image.BICUBIC,box=(x0,y0,x0+cw,y0+ch))
    im=im.convert('RGBA'); ov=Image.new('RGBA',(W,H),(0,0,0,0))
    for f in P['flash']:
        if f<=ts<f+0.35: im.alpha_composite(Image.new('RGBA',(W,H),(255,248,235,int(210*(1-ease((ts-f)/0.35))))))
    # stamp
    s,e,txt,x,y,rot=P['stamp']
    if s<=ts<e:
        p=ease((ts-s)/0.18); sc=1.7-0.7*p; a=min(1,(ts-s)/0.08)*(1-ease((ts-(e-0.25))/0.25) if ts>e-0.25 else 1)
        sp=scaled(STAMP.rotate(rot,resample=Image.BICUBIC,expand=True),sc); im.alpha_composite(fade(sp,a),(int(x*W-sp.width/2),int(y*H-sp.height/2)))
    # foam bubbles
    s,e=P['bubbles']
    if s<=ts<e:
        dd=ImageDraw.Draw(ov); fa=min(1,(ts-s)/0.3)*min(1,(e-ts)/0.3)
        for bx,ph,r,sp in bubbles:
            yy=(1.05-((ts-s)*sp+ph)%1.1)*H; xx=bx*W+12*math.sin(ts*2+ph*9)
            if 0.35*W<xx<0.65*W and 0.3*H<yy<0.8*H: continue   # keep the bowl clear
            dd.ellipse((xx-r,yy-r,xx+r,yy+r),outline=(255,255,255,int(200*fa)),width=3,fill=(255,255,255,int(40*fa)))
            dd.ellipse((xx-r*0.45,yy-r*0.55,xx-r*0.1,yy-r*0.2),fill=(255,255,255,int(170*fa)))
    # seal
    s,e,x,y=P['seal']
    if s<=ts<e:
        sp=seal_sprite((ts-s)*25); sc=back((ts-s)/0.4)*(1-ease((ts-(e-0.25))/0.25) if ts>e-0.25 else 1)
        sp=scaled(sp,sc); im.alpha_composite(sp,(int(x*W-sp.width/2),int(y*H-sp.height/2)))
    # product page screenshot (above her raised finger) + tap ripple
    s,e,x,y=P['screen']
    if s<=ts<e:
        sp=screen_sprite(); p=back((ts-s)/0.4); pout=ease((ts-(e-0.25))/0.25) if ts>e-0.25 else 0
        sp=scaled(sp,(0.5+0.5*p)*(1-0.3*pout)); dy=int((1-ease((ts-s)/0.4))*60)
        px,py=int(x*W-sp.width/2),int(y*H-sp.height/2)+dy; im.alpha_composite(fade(sp,min(1,(ts-s)/0.15)*(1-pout)),(px,py))
        tp=P['tap']
        if tp<=ts<tp+0.7:
            q=(ts-tp)/0.7; r=20+70*ease(q); ccx,ccy=px+sp.width*0.50,py+30+10+(1187-168)/1082*(sp.height-80)
            dd=ImageDraw.Draw(ov); dd.ellipse((ccx-r,ccy-r,ccx+r,ccy+r),outline=(255,255,255,int(255*(1-q))),width=8)
            dd.ellipse((ccx-22,ccy-22,ccx+22,ccy+22),fill=(255,255,255,int(200*(1-q))))
    # HAPPY FRIDAY celebration
    s,e=P['happy']
    if s<=ts<e:
        dd=ImageDraw.Draw(ov)
        for cxx,cy0,spd,ph,col,sw in confetti:
            yy=(cy0+(ts-s)*spd)*H
            if yy>0.32*H: continue
            xx=cxx*W+30*math.sin((ts-s)*3+ph); ang=(ts-s)*6*sw+ph; L=16
            dd.polygon([(xx+L*math.cos(ang),yy+L*0.5*math.sin(ang)),(xx-L*math.cos(ang),yy-L*0.5*math.sin(ang)),(xx-L*math.cos(ang)+4,yy-L*0.5*math.sin(ang)+8),(xx+L*math.cos(ang)+4,yy+L*0.5*math.sin(ang)+8)],fill=col+(235,))
        sp=happy_sprite(); p=ease((ts-s)/0.35); sc=back((ts-s)/0.45)
        sp=scaled(sp,0.9+0.1*sc); x=int(W/2-sp.width/2+(1-p)*-W); im.alpha_composite(sp,(x,int(0.15*H-sp.height/2)))
        if ts>s+0.35:
            g=emoji('🎁',120); gs=back((ts-s-0.35)/0.35); g2=scaled(g,gs).rotate(10*math.sin((ts-s)*6),resample=Image.BICUBIC,expand=True)
            im.alpha_composite(g2,(int(W/2+sp.width/2-80-g2.width/2),int(0.15*H-sp.height/2-30-g2.height/2+40)))
    im.alpha_composite(ov)
    # captions
    for gi,g in enumerate(groups):
        gs,ge=g[0]['gs'],g[0]['ge']
        if not (gs<=ts<ge): continue
        if gi not in LAY: LAY[gi]=layout(g)
        lines=LAY[gi]; lh=int(SIZE*1.42); yc=cap_y(ts)*H; ytop=yc-lh*len(lines)/2
        gout=1.0 if ts<ge-0.12 else max(0,(ge-ts)/0.12)
        for li,line in enumerate(lines):
            tot=sum(it[1].width-40 for it in line)+GAP*(len(line)-1); x=(W-tot)/2; base_y=ytop+li*lh+lh*0.7
            for t,sp,bl,lat in line:
                w=sp.width-40
                if ts>=t['s']-0.02:
                    if t['kw']:
                        sc=0.35+0.65*back((ts-t['s'])/0.32); a=min(1,(ts-t['s'])/0.1)
                    else:
                        sc=1.0; a=ease((ts-t['s'])/0.2)
                    spr=fade(scaled(sp,sc) if abs(sc-1)>0.01 else sp,a*gout)
                    dy=0 if t['kw'] else int(12*(1-ease((ts-t['s'])/0.2)))
                    cxw=x-20+sp.width/2; im.alpha_composite(spr,(int(cxw-spr.width/2),int(base_y-bl*sc+dy)))
                x+=w+GAP
    enc.stdin.write(im.convert('RGB').tobytes())
enc.stdin.close(); enc.wait(); print('frames',fi,'dur',DUR)
