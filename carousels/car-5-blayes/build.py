HEAD='<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="style.css"><style>.card{border-radius:16px}.field{border-radius:12px}{css}</style></head><body>{body}</body></html>'
LOGO='<img class="logo" src="logo.png">'
def pg(n):return f'<div class="pg">0{n} / 08</div>'
def lbl(t):return f'<div class="lbl">{t}</div>'
COMMON='''.txt h1{font-size:64px}.txt .body{font-size:32px;margin-top:28px}
.num{font-family:'JetBrains Mono';font-weight:700;font-size:150px;line-height:1;color:#FF6A00;text-shadow:0 0 40px rgba(255,106,0,.45);margin-bottom:22px}
.mono{font-family:'JetBrains Mono';letter-spacing:2px}'''
S={}
S[1]=('''.pill{position:absolute;right:60px;top:52px;font-family:'JetBrains Mono';font-size:19px;letter-spacing:2.5px;color:#FFB170;border:1.5px solid rgba(255,177,112,.45);padding:10px 16px;border-radius:10px}
.lbl{top:64px}
h1{position:absolute;left:60px;right:60px;top:150px;font-size:80px}
.body{position:absolute;left:62px;right:80px;top:470px;font-size:34px}
.ph{position:absolute;left:44px;right:30px;top:610px;height:620px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,106,0,.35);box-shadow:0 0 80px rgba(255,106,0,.25)}
.ph div{position:absolute;inset:0;background:url(img_cover.png) center 70%/cover}
.ph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,7,.55),rgba(5,5,7,0) 35%)}
.logo{bottom:56px;right:60px;z-index:2}.sw{position:absolute;left:64px;bottom:70px;font-family:'JetBrains Mono';font-size:19px;letter-spacing:3px;color:#6F7487}.sw b{color:#FF6A00;font-size:26px;font-weight:500}''',
lbl('<b>✦</b> 5 BLAYES')+'''<div class="pill">[COD OPERATIONS // TOF]</div>
<div class="glow" style="left:90px;top:500px;width:900px;height:900px"></div>
<h1><span class="o">5 blayes</span> tkhasser fihom commande 9bal ma tconfirmiha.</h1>
<div class="body">Kol commande tdhi3 bin les messages, flous el pub khallastha men jibek.</div>
<div class="ph"><div></div></div>
<div class="sw">SWIPE <b>↗</b></div>'''+LOGO)
# 2 WhatsApp
def chat(name,msg,t,unread,hl=False,op=1):
    badge=f'<div style="min-width:34px;height:34px;border-radius:17px;background:#F43F5E;color:#fff;font-weight:800;font-size:17px;display:flex;align-items:center;justify-content:center;padding:0 8px;box-shadow:0 0 14px rgba(244,63,94,.6)">{unread}</div>' if unread else ''
    bd='border:1.5px solid rgba(244,63,94,.6);background:rgba(244,63,94,.07);' if hl else ''
    return f'''<div style="display:flex;align-items:center;gap:16px;padding:16px 14px;border-radius:14px;{bd}opacity:{op}"><div style="width:58px;height:58px;border-radius:50%;background:#1E2030;flex:none"></div><div style="flex:1;min-width:0"><div style="font-weight:800;font-size:21px">{name}</div><div style="font-size:16px;color:#8E93A6;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{msg}</div></div><div style="text-align:right"><div class="mono" style="font-size:14px;color:{'#F43F5E' if unread else '#5C6175'}">{t}</div><div style="margin-top:6px;display:flex;justify-content:flex-end">{badge}</div></div></div>'''
S[2]=(COMMON+'''.txt{position:absolute;left:64px;width:440px;top:300px}.num{color:#FF8E2B}
.cardw{position:absolute;left:540px;right:50px;top:200px;height:960px;padding:26px 20px;overflow:hidden}
.cardw:after{content:"";position:absolute;left:0;right:0;bottom:0;height:260px;background:linear-gradient(rgba(14,15,22,0),#0E0F16 85%)}''',
'<div class="grid"></div><div class="glow" style="right:-260px;top:300px;width:900px;height:900px;opacity:.7"></div>'+lbl('01 / 05 ⋄ WHATSAPP')+pg(2)+'''
<div class="txt"><div class="num">01</div><h1>Chat WhatsApp b9a louta.</h1><div class="body">Client b3ath message fi nos ellil, el message b9a lteh7t bin les discussions w el bi3a mchet.</div></div>
<div class="card cardw"><div style="display:flex;align-items:center;gap:12px;padding:0 10px 18px;border-bottom:1px solid rgba(255,255,255,.06)"><img src="whatsapp_color.svg" style="height:34px"><span style="font-weight:800;font-size:24px">Discussions</span><span class="mono" style="margin-left:auto;font-size:15px;color:#F43F5E">● 47 NON LUS</span></div>
<div style="display:flex;flex-direction:column;gap:6px;margin-top:12px">'''+
chat('Fournisseur','Ok el stock yousel ghodwa','09:14',3)+chat('Livreur Sousse','Colis #3102 livré','09:02',1)+chat('Groupe famille','📷 Photo','08:51',12)+chat('Client · Sfax','Salem, mazel famma taille L ?','08:40',2)+chat('Pub Meta','Nouveau lead','08:12',5)+chat('Client · Gabès','Bonsoir, nheb ncommandi zouz…','02:47',1,True,.85)+chat('Client · Nabeul','Prix ?','Hier',0,False,.5)+'''</div></div>'''+LOGO)
# 3 tabs
def tab(x,y,rot,logo,h,title,extra=''):
    return f'''<div class="card" style="position:absolute;left:{x}px;top:{y}px;width:470px;height:{h}px;transform:perspective(1400px) rotateY(18deg) rotateZ({rot}deg);padding:0;overflow:hidden;border:1px solid rgba(255,255,255,.12);box-shadow:0 40px 70px rgba(0,0,0,.7),0 0 0 1px rgba(255,106,0,.15)">
<div style="height:52px;background:#14151E;display:flex;align-items:center;gap:10px;padding:0 16px;border-bottom:1px solid rgba(255,255,255,.06)"><i style="width:11px;height:11px;border-radius:50%;background:#2A2C3A"></i><i style="width:11px;height:11px;border-radius:50%;background:#2A2C3A"></i><div style="margin-left:12px;height:34px;padding:0 14px;border-radius:9px 9px 0 0;background:#0E0F16;display:flex;align-items:center;gap:10px">{logo}<span style="font-weight:700;font-size:16px;color:#C9CCD6">{title}</span></div></div>
<div style="padding:22px">{''.join(f'<div class="ph" style="width:{w}%;margin-bottom:16px;opacity:.7"></div>' for w in (80,55,70,40,65))}{extra}</div></div>'''
S[3]=(COMMON+'''.txt{position:absolute;left:620px;right:60px;top:420px}''',
'<div class="grid"></div><div class="glow" style="left:-200px;top:300px;width:900px;height:900px;opacity:.8"></div>'+lbl('02 / 05 ⋄ ONGLETS')+pg(3)+
tab(40,250,-4,'<span style="font-weight:800;font-size:16px;color:#7E57C2">Woo</span>',360,'WooCommerce')+
tab(70,500,2,'<img src="converty.svg" style="height:26px;filter:brightness(0) invert(1)">',360,'')+
tab(30,760,-2,'<span style="width:18px;height:18px;border-radius:4px;background:#2A2C3A"></span>',340,'Boutique · Admin','<div style="position:absolute;right:26px;top:80px;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;border:1.5px solid #FF6A00;color:#FFB170;font-family:JetBrains Mono;font-size:15px;font-weight:700;letter-spacing:1px;box-shadow:0 0 20px rgba(255,106,0,.5)">● NOUVELLE COMMANDE</div>')+
'''<div class="txt"><div class="num">02</div><h1>Onglets mte3 el boutique mfar9in.</h1><div class="body">Bin Converty w WooCommerce, commande jdida todkhol w enti ma tchla9ch biha.</div></div>'''+LOGO)
# 4 call log
def call(t,lab,sub,col,op):
    return f'''<div style="display:flex;align-items:center;gap:20px;padding:22px 26px;border-bottom:1px solid rgba(255,255,255,.06);opacity:{op}"><div style="width:58px;height:58px;border-radius:50%;background:rgba(244,63,94,.1);border:1.5px solid {col};display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" fill="none" stroke="{col}" stroke-width="1.8" stroke-linejoin="round"/></svg></div><div style="flex:1"><div style="font-weight:800;font-size:24px">{lab}</div><div class="mono" style="font-size:15px;color:{col};margin-top:4px">{sub}</div></div><div class="mono" style="font-size:22px;color:#8E93A6">{t}</div></div>'''
S[4]=(COMMON+'''.txt{position:absolute;left:64px;right:64px;top:130px}.txt h1{font-size:68px}.num{font-size:110px;margin-bottom:16px}
.txt .body{color:#C9CCD6}.txt .body b{color:#FFB170;font-weight:800}
.cardw{position:absolute;left:44px;right:30px;top:690px;height:470px;overflow:hidden}
.cardw:after{content:"";position:absolute;left:0;right:0;bottom:0;height:220px;background:linear-gradient(rgba(14,15,22,0),#0E0F16 90%)}''',
'<div class="dots"></div><div class="glow" style="left:140px;top:600px;width:800px;height:800px;opacity:.6"></div>'+lbl('03 / 05 ⋄ APPELS')+pg(4)+'''
<div class="txt"><div class="num">03</div><h1>Client ma jawebch w ma rja3tlouch.</h1><div class="body">Yestanna se3a, <b>yebred 3lih el 7mes</b>, w yechri men boutique okhra.</div></div>
<div class="card cardw"><div style="display:flex;justify-content:space-between;padding:22px 26px;border-bottom:1px solid rgba(255,255,255,.06)"><span class="k">Journal d'appels · Client #3111</span><span class="k" style="color:#F43F5E">0 RAPPEL</span></div>'''+
call('14:02','Appel entrant manqué','✕ MA JAWEBCH','#F43F5E',1)+call('14:40','Rappel ?','— AUCUN','#8E93A6',.6)+call('15:02','Commande ailleurs','— PERDU','#8E93A6',.35)+'''</div>'''+LOGO)
# 5 photo right
S[5]=(COMMON+'''.txt{position:absolute;left:64px;width:440px;top:380px}
.ph{position:absolute;left:540px;right:44px;top:170px;height:1000px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:url(img_note.png) 40% center/cover}
.t{position:absolute;font-family:'JetBrains Mono';font-size:15px;letter-spacing:2px;padding:7px 11px;border-radius:8px;background:rgba(5,5,7,.75)}''',
'<div class="grid"></div>'+lbl('04 / 05 ⋄ NOTES')+pg(5)+'''
<div class="txt"><div class="num">04</div><h1>Note m9ayda fi wara9a w dhy3et.</h1><div class="body">T9ayed el ville el jdida fi wara9a, tetlef, w el livreur yel9a el numéro ghalet.</div></div>
<div class="ph"></div>
<div class="t" style="left:566px;top:196px;color:#F43F5E;border:1px solid rgba(244,63,94,.5)">✕ VILLE ?</div>
<div class="t" style="right:70px;top:196px;color:#F43F5E;border:1px solid rgba(244,63,94,.5)">✕ N° GHALET</div>
<div class="t" style="left:566px;bottom:206px;color:#8E93A6;border:1px solid rgba(255,255,255,.15)">NOTE PAPIER ⋄ PERDUE</div>'''+LOGO)
# 6 doublon
S[6]=(COMMON+'''.txt{position:absolute;left:620px;right:60px;top:420px}
.cw{position:absolute;left:44px;width:540px}
.cw img{width:100%;border-radius:16px;display:block;box-shadow:0 30px 60px rgba(0,0,0,.6)}
.dup{position:absolute;left:44px;width:540px;top:604px;display:flex;justify-content:center}
.dup span{display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border-radius:12px;background:#1A0D12;border:1.5px solid #F43F5E;color:#FFB3BF;font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:2px;box-shadow:0 0 30px rgba(244,63,94,.45)}''',
'<div class="grid"></div><div class="glow" style="left:-150px;top:300px;width:900px;height:900px;opacity:.6"></div>'+lbl('05 / 05 ⋄ DOUBLON')+pg(6)+'''
<svg width="200" height="700" style="position:absolute;left:12px;top:330px"><path d="M60 40 C-10 200,-10 500,60 650" fill="none" stroke="#FF8E2B" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round"/></svg>
<svg width="200" height="700" style="position:absolute;left:470px;top:330px"><path d="M100 40 C180 200,180 500,100 650" fill="none" stroke="#FF8E2B" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round"/></svg>
<div class="cw" style="top:330px"><div class="k" style="margin-bottom:12px">Commande 1</div><img src="card_orig.png"></div>
<div class="dup"><span>⚠ DUPLICATE DETECTED</span></div>
<div class="cw" style="top:720px"><div class="k" style="margin-bottom:12px;color:#F43F5E">Commande 2 · nafs el client</div><img src="card_dup.png" style="outline:2px solid rgba(244,63,94,.7)"></div>
<div class="txt"><div class="num">05</div><h1>Doublon tkonfirma zouz marrat.</h1><div class="body">Nafs el client 3ada marrtin fel site, tab3ath zouz colis w tkhalles retour men jibek.</div></div>'''+LOGO)
# 7 solution
S[7]=('''.lbl{color:#7EF0C6}
h1{position:absolute;left:62px;right:60px;top:120px;font-size:76px}
.g{color:#10B981;text-shadow:0 0 30px rgba(16,185,129,.45)}
.body{position:absolute;left:64px;right:64px;top:315px;font-size:31px}
.phone{position:absolute;left:245px;top:470px;width:590px;height:1000px;border-radius:56px;background:#0B0C12;border:2px solid rgba(255,255,255,.14);padding:14px;box-shadow:0 0 0 1px rgba(255,106,0,.3),0 0 90px rgba(255,106,0,.3),0 40px 80px rgba(0,0,0,.8)}
.phone div{width:100%;height:100%;border-radius:44px;background:#F4F5F8 url(app_list.png) top/100% auto no-repeat;overflow:hidden}
.chip{position:absolute;display:flex;align-items:center;gap:10px;padding:14px 18px;border-radius:14px;background:#0E0F16;border:1px solid rgba(255,255,255,.1);font-family:'JetBrains Mono';font-size:18px;font-weight:700;letter-spacing:1.5px;box-shadow:0 20px 40px rgba(0,0,0,.6)}
.fade{position:absolute;left:0;right:0;bottom:0;height:200px;background:linear-gradient(rgba(5,5,7,0),#050507 80%)}''',
'<div class="dots"></div><div class="glow" style="left:140px;top:500px;width:800px;height:800px"></div>'+lbl('✦ EL 7AL')+pg(7)+'''
<h1><span class="g">Liste wahda</span> tnadhem el fawdha.</h1>
<div class="body">PayCoin E-com tjma3 les stores lkoll, t'actualisi kol 10 secondes w tnabbhek 3al doublon wa7dha.</div>
<div class="phone"><div></div></div>
<div class="chip" style="left:30px;top:620px"><img src="converty.svg" style="height:42px;filter:brightness(0) invert(1)"></div>
<div class="chip" style="left:30px;top:720px"><img src="woocommerce.svg" style="height:30px"></div>
<div class="chip" style="left:30px;top:820px;color:#C9CCD6"><img src="shopify.svg" style="height:28px">Shopify</div>
<div class="chip" style="right:30px;top:620px;color:#FFB170;border-color:rgba(255,106,0,.5)">↻ 10 S</div>
<div class="chip" style="right:30px;top:720px;color:#FFB3BF;border-color:rgba(244,63,94,.5)">⚠ DOUBLON</div>
<div class="chip" style="right:30px;top:820px;color:#7EF0C6;border-color:rgba(16,185,129,.5)">✓ CONFIRMED</div>
<div class="fade"></div>'''+LOGO)
# 8 CTA
S[8]=('''.biglogo{position:absolute;left:50%;top:200px;width:200px;height:200px;margin-left:-100px;border-radius:46px;box-shadow:0 0 0 1.5px rgba(255,142,43,.5),0 0 90px rgba(255,142,43,.5)}
h1{position:absolute;left:70px;right:70px;top:480px;text-align:center;font-size:90px}
.cta{position:absolute;left:50%;top:790px;transform:translateX(-50%);padding:28px 56px;border-radius:16px;background:#FF6A00;color:#050507;font-family:'JetBrains Mono';font-weight:700;font-size:46px;letter-spacing:5px;box-shadow:0 0 60px rgba(255,106,0,.55);white-space:nowrap}
.body{position:absolute;left:110px;right:110px;top:950px;text-align:center;font-size:33px}''',
'<div class="grid"></div><div class="glow" style="left:-60px;top:0;width:1200px;height:1200px;background:radial-gradient(circle,rgba(255,142,43,.26),rgba(255,142,43,0) 60%)"></div>'+pg(8)+lbl('<b>✦</b> PAYCOIN E-COM')+'''
<img class="biglogo" src="logo.png">
<h1>Tkhalli flous el sponsoring tdhi3?</h1>
<div class="cta">ECOMTIPS ↗</div>
<div class="body">Enregistri el carrousel bech terja3lou, w khalli kelma ECOMTIPS fel commentairet.</div>''')
for i,(c,b) in S.items():
    open(f's{i}.html','w').write(HEAD.replace('{css}',c).replace('{body}',b))
