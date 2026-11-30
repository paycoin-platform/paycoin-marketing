# Animated sketch intro (0 -> 5.967s) from the Higgsfield drawing
import math, random, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops
W,H=1080,1920; FPS=30; DUR=5.967; N=round(DUR*FPS)
src=Image.open('gen/g1.png').convert('RGB')
sc=W/src.width; base=src.resize((W,int(src.height*sc)),Image.LANCZOS)
oy=(base.height-H)//2; base=base.crop((0,oy,W,oy+H))
paper=Image.new('RGB',(W,H),(250,249,246))
rnd=random.Random(3)
def ease(x): x=min(1,max(0,x)); return 1-(1-x)**3
def eio(x): x=min(1,max(0,x)); return 0.5-0.5*math.cos(math.pi*x)
def back(x):
    x=min(1,max(0,x)); c=1.7; return 1+(c+1)*(x-1)**3+c*(x-1)**2
# pencil-reveal mask: noisy top->bottom wipe
noise=np.array(Image.effect_noise((W//60,H//60),70).resize((W,H),Image.BICUBIC).filter(ImageFilter.GaussianBlur(6)),np.float32)/255
yy=np.linspace(0,1,H)[:,None]*np.ones((1,W))
def reveal(p):
    thr=p*1.35-0.2
    m=np.clip((thr-(yy*0.85+noise*0.3))*4,0,1)
    return Image.fromarray((m*255).astype(np.uint8))
def sketch_line(d,pts,p,col,w):
    # draw polyline up to fraction p with 3 slightly jittered passes (pencil feel)
    seg=[(pts[i],pts[i+1]) for i in range(len(pts)-1)]
    L=[math.dist(a,b) for a,b in seg]; tot=sum(L); left=tot*p
    for k,(jx,jy,a) in enumerate([(0,0,255),(2,-1,150),(-2,2,110)]):
        rem=left
        for (a0,b0),l in zip(seg,L):
            if rem<=0: break
            f=min(1,rem/l); e=(a0[0]+(b0[0]-a0[0])*f,a0[1]+(b0[1]-a0[1])*f)
            d.line([(a0[0]+jx,a0[1]+jy),(e[0]+jx,e[1]+jy)],fill=col+(a,),width=w if k==0 else max(2,w-4))
            rem-=l
def coin(d,cx,cy,r,a):
    g=(70,70,70,int(230*a))
    for j in range(2): d.ellipse((cx-r+j*2,cy-r*0.9-j,cx+r+j*2,cy+r*0.9-j),outline=g,width=4)
    d.ellipse((cx-r*0.7,cy-r*0.62,cx+r*0.7,cy+r*0.62),outline=(90,90,90,int(160*a)),width=3)
    d.text((cx-14,cy-15),'DT',fill=g)
RED=(196,48,43); GREEN=(64,140,58)
coins=[(x,y,dl) for x,y,dl in [(0.16,0.27,0.0),(0.27,0.22,0.15),(0.36,0.29,0.3),(0.66,0.27,0.08),(0.78,0.21,0.22),(0.88,0.29,0.36)]]
from PIL import ImageFont
FT=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf',30)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p','intro.mp4'],stdin=subprocess.PIPE)
for fi in range(N):
    t=fi/FPS
    m=reveal(ease(t/1.25))
    fr=Image.composite(base,paper,m).convert('RGBA')
    ov=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    # coins: "tosrof 3la cha3rha"
    for x,y,dl in coins:
        s=1.35+dl
        if s<=t<4.0:
            p=back((t-s)/0.35); a=1-ease((t-3.6)/0.4) if t>3.6 else 1
            bob=8*math.sin((t-s)*5+dl*9); r=int(44*p)
            if r>2:
                d2=ImageDraw.Draw(ov); d2.font=FT; coin(d2,int(x*W),int(y*H+bob),r,a)
    # result marks
    if t>=3.1:  # check over long hair
        cx,cy=0.26*W,0.27*H
        sketch_line(d,[(cx-75,cy),(cx-20,cy+60),(cx+85,cy-70)],ease((t-3.1)/0.35),GREEN,16)
        p=ease((t-3.0)/0.4); r=120
        if p>0: d.arc((cx-r,cy-r,cx+r,cy+r),-90,-90+360*p,fill=GREEN+(200,),width=10)
    if t>=3.5:  # cross over short hair
        cx,cy=0.76*W,0.27*H
        sketch_line(d,[(cx-65,cy-65),(cx+65,cy+65)],ease((t-3.5)/0.2),RED,16)
        sketch_line(d,[(cx+65,cy-65),(cx-65,cy+65)],ease((t-3.68)/0.2),RED,16)
        p=ease((t-3.45)/0.4); r=120
        if p>0: d.arc((cx-r,cy-r,cx+r,cy+r),-90,-90+360*p,fill=RED+(200,),width=10)
    if t>=3.85:  # not-equal on divider
        cx,cy=0.5*W,0.27*H
        sketch_line(d,[(cx-60,cy-22),(cx+60,cy-22)],ease((t-3.85)/0.15),RED,14)
        sketch_line(d,[(cx-60,cy+22),(cx+60,cy+22)],ease((t-3.98)/0.15),RED,14)
        sketch_line(d,[(cx+34,cy-70),(cx-34,cy+70)],ease((t-4.12)/0.18),RED,14)
    fr.alpha_composite(ov)
    # hand-drawn "boil": tiny offset every 3 frames
    if (fi//3)%2: fr=ImageChops.offset(fr,1,1)
    # camera: slow push, then "choufou el far9" push toward the right girl (thin hair)
    z=1.0+0.05*eio(t/4.7); cx,cy=0.5,0.5
    if t>4.72:
        p=eio((t-4.72)/1.25); z=1.05+0.55*p; cx=0.5+0.26*p; cy=0.5-0.02*p
    if z>1.001:
        cw,ch=W/z,H/z; x0=min(max(cx*W-cw/2,0),W-cw); y0=min(max(cy*H-ch/2,0),H-ch)
        fr=fr.resize((W,H),Image.BICUBIC,box=(x0,y0,x0+cw,y0+ch))
    # vignette-ish paper warmth at end flash
    if t>DUR-0.12:
        fr=Image.blend(fr.convert('RGB'),Image.new('RGB',(W,H),(255,255,255)),ease((t-(DUR-0.12))/0.12)).convert('RGBA')
    enc.stdin.write(fr.convert('RGB').tobytes())
enc.stdin.close(); enc.wait(); print('intro frames',N)
