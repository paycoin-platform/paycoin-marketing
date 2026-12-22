HEAD='<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="style.css"><style>.card{border-radius:16px}.field{border-radius:12px}{css}</style></head><body>{body}</body></html>'
LOGO='<img class="logo" src="logo.png">'
def pg(n):return f'<div class="pg">0{n} / 06</div>'
def lbl(t):return f'<div class="lbl">{t}</div>'
G='#10B981'
CHK='<svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#10B981" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
COMMON='''.mono{font-family:'JetBrains Mono';letter-spacing:1.5px}
.txt h1{font-size:58px;line-height:1.1}.txt .body{font-size:31px;margin-top:28px}
.step{display:inline-block;font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:3px;color:#FF6A00;border:1.5px solid rgba(255,106,0,.6);padding:9px 14px;border-radius:10px;margin-bottom:28px}
.pill{display:inline-flex;align-items:center;gap:10px;padding:9px 14px;border-radius:10px;font-family:'JetBrains Mono';font-weight:700;font-size:17px;letter-spacing:1.5px}
.gp{color:#7EF0C6;background:rgba(16,185,129,.12);border:1.5px solid #10B981}
.dot{width:10px;height:10px;border-radius:50%;flex:none}
.row{display:flex;align-items:center;justify-content:space-between}
.sec{font-size:15px;color:#6F7487;letter-spacing:2px;font-family:'JetBrains Mono';text-transform:uppercase}'''
S={}
S[1]=(COMMON+'''#ph{position:absolute;inset:0;background:url(img_cover.png) center top/cover}
#sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,7,.5) 0%,rgba(5,5,7,0) 16%,rgba(5,5,7,0) 40%,rgba(5,5,7,.9) 62%,#050507 78%)}
h1{position:absolute;left:60px;right:60px;top:760px;font-size:84px}
.body{position:absolute;left:60px;right:60px;top:1135px;font-size:36px}
.chip{position:absolute;display:flex;align-items:center;gap:14px;padding:18px 24px;border-radius:18px;background:rgba(14,15,22,.82);backdrop-filter:blur(12px);font-weight:800;font-size:30px;box-shadow:0 20px 50px rgba(0,0,0,.6)}
.logo{top:48px;bottom:auto;left:56px;right:auto}''',
'<div id="ph"></div><div id="sh"></div>'+lbl('<b>✦</b> META ADS ⋄ 3 KHOTWAT').replace('class="lbl"','class="lbl" style="left:auto;right:60px"')+LOGO+'''
<div class="chip" style="left:60px;top:440px;border:2px solid rgba(255,106,0,.6)"><img src="logo.png" style="height:40px;border-radius:10px"><span style="font-family:'JetBrains Mono'">+500 TND</span></div>
<div class="chip" style="left:60px;top:540px;border:2px solid #10B981"><img src="meta_color.svg" style="height:28px">Meta Ads<span class="pill gp" style="font-size:16px;padding:6px 10px"><span class="dot" style="background:#10B981;width:8px;height:8px"></span>ACTIVE</span></div>
<h1>3 خطوات:<br>شارجي <span class="o">بالدينار</span><br>والـ Meta&nbsp;Ads تخدم.</h1>
<div class="body">من غير Carte&nbsp;internationale، ومن غير Paiement&nbsp;refusé.</div>''')
S[2]=(COMMON+'''.txt{position:absolute;left:64px;width:450px;top:330px}
.cw{position:absolute;left:550px;right:44px;top:250px;height:850px;padding:34px 28px;background:rgba(20,21,30,.75);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(10px);box-shadow:0 0 0 1px rgba(255,106,0,.2),0 30px 80px rgba(0,0,0,.6)}
.opt{display:flex;align-items:center;gap:14px;height:78px;padding:0 18px;border-radius:12px;background:#0E0F16;border:1.5px solid rgba(255,255,255,.08);margin-top:14px;font-weight:700;font-size:21px}
.rad{width:22px;height:22px;border-radius:50%;border:2px solid #5C6175}''',
'<div class="grid"></div><div class="glow" style="right:-200px;top:300px;width:900px;height:900px;opacity:.8"></div>'+lbl('01 / 03 ⋄ RECHARGE')+pg(2)+'''
<div class="txt"><div class="step">STEP 01</div><h1>Recharge<br>بالدينار التونسي</h1><div class="body">تصبّ الـ Solde في الـ Wallet بـ Virement ولا Carte&nbsp;locale، والـ Taux واضح قبل ما تخلّص.</div></div>
<div class="card cw">
 <div class="row"><div style="display:flex;align-items:center;gap:12px;font-weight:800;font-size:26px"><img src="logo.png" style="height:34px;border-radius:8px">Recharger le wallet</div><span style="color:#6F7487;font-size:26px">✕</span></div>
 <div class="sec" style="margin-top:34px">Montant</div>
 <div class="field" style="margin-top:12px;height:96px;border-color:rgba(255,106,0,.6)"><span style="font-family:'Russo One';font-size:46px">500</span><span class="mono" style="font-size:22px;color:#FFB170;margin-left:auto">TND</span></div>
 <div class="sec" style="margin-top:30px">Moyen de paiement</div>
 <div class="opt" style="border-color:#FF6A00"><span class="rad" style="border-color:#FF6A00;background:radial-gradient(#FF6A00 40%,transparent 45%)"></span>Virement bancaire</div>
 <div class="opt"><span class="rad"></span>Carte locale</div>
 <div style="margin-top:30px;padding:20px;border-radius:12px;border:1px dashed rgba(255,255,255,.15)">
  <div class="row mono" style="font-size:17px;color:#8E93A6"><span>TAUX</span><span style="color:#10B981">✓ AFFICHÉ AVANT PAIEMENT</span></div>
  <div class="row mono" style="font-size:17px;color:#8E93A6;margin-top:12px"><span>SOLDE APRÈS</span><span style="color:#FFB170;font-weight:700">500 TND</span></div>
 </div>
 <div style="margin-top:28px;height:76px;border-radius:12px;background:#FF6A00;color:#050507;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:24px">Confirmer la recharge</div>
</div>'''+LOGO)
def led(t,amt,op):return f'''<div class="row" style="padding:20px 6px;border-bottom:1px solid rgba(255,255,255,.06);opacity:{op}"><div style="display:flex;align-items:center;gap:16px"><span class="mono" style="font-size:20px;color:#8E93A6">{t}</span><img src="meta_color.svg" style="height:18px"><span style="font-weight:700;font-size:20px">Dépense réelle</span></div><div style="display:flex;align-items:center;gap:12px"><span class="mono" style="font-size:20px;font-weight:700">−{amt} TND</span><span class="dot" style="background:#10B981;box-shadow:0 0 8px #10B981"></span></div></div>'''
S[3]=(COMMON+'''.txt{position:absolute;left:620px;right:60px;top:380px}
.cw{position:absolute;left:44px;width:540px;top:200px;height:960px;padding:30px 24px;overflow:hidden}
.cw:after{content:"";position:absolute;left:0;right:0;bottom:0;height:200px;background:linear-gradient(rgba(14,15,22,0),#0E0F16 90%)}''',
'<div class="grid"></div><div class="glow" style="left:-200px;top:300px;width:900px;height:900px;opacity:.7"></div>'+lbl('02 / 03 ⋄ LEDGER')+pg(3)+'''
<div class="card cw"><div class="row" style="padding:0 6px 20px;border-bottom:1px solid rgba(255,255,255,.08)"><span class="sec" style="color:#C9CCD6">Spend ledger</span><span class="pill gp" style="font-size:15px;padding:6px 10px"><span class="dot" style="background:#10B981;width:8px;height:8px"></span>LIVE</span></div>
 <div class="row" style="padding:22px 6px;border-bottom:1px solid rgba(255,106,0,.3);background:rgba(255,106,0,.06)"><span class="mono" style="font-size:20px;color:#FFB170">14:25</span><span class="mono" style="font-size:17px;color:#FFB170">↻ SYNCHRO…</span></div>'''+
led('14:20','13,20',1)+led('14:15','12,10',1)+led('14:10','12,75',.9)+led('14:05','11,35',.8)+led('14:00','13,85',.65)+led('13:55','12,45',.5)+led('13:50','12,90',.4)+'''</div>
<div class="txt"><div class="step">STEP 02</div><h1>Spend Ledger<br>كل 5 دقايق</h1><div class="body">الـ Budget يتحسب في وقتو: PayCoin تخلّص Meta على كل Dépense&nbsp;réelle، من غير Double&nbsp;facturation.</div>
<div class="pill" style="margin-top:32px;color:#C9CCD6;border:1.5px solid rgba(255,255,255,.2)">🔒 LEDGER SÉCURISÉ</div></div>'''+LOGO)
S[4]=(COMMON+'''.txt{position:absolute;left:64px;width:450px;top:330px}
.cw{position:absolute;left:550px;right:44px;top:300px;height:700px;padding:34px 28px}
.bar{height:14px;border-radius:8px;background:#1E2030;margin-top:16px;overflow:hidden}
.tog{width:96px;height:52px;border-radius:52px;background:#2A2C3A;position:relative;flex:none}
.tog i{position:absolute;left:6px;top:6px;width:40px;height:40px;border-radius:50%;background:#8E93A6}''',
'<div class="grid"></div><div class="glow" style="right:-200px;top:300px;width:900px;height:900px;opacity:.7"></div>'+lbl('03 / 03 ⋄ AUTO-PAUSE')+pg(4)+'''
<div class="txt"><div class="pill" style="color:#FFB3BF;background:rgba(244,63,94,.1);border:1.5px solid #F43F5E;margin-bottom:28px">⚠ PROTECTION ANTI-BLOCAGE</div><h1>Auto-Pause باش<br>الـ Compte ما يتحرقش</h1><div class="body">كي الـ Solde قريب يوفى، الـ App تنبّهك وتعمل Pause نظيفة قبل ما Meta تبلوكي الـ Compte.</div></div>
<div class="card cw">
 <div class="sec">Solde wallet</div>
 <div class="row" style="margin-top:10px"><span style="font-family:'Russo One';font-size:52px">38 TND</span><span class="mono" style="font-size:16px;color:#FF8E2B">SEUIL 45 TND</span></div>
 <div class="bar"><div style="width:14%;height:100%;background:#FF8E2B;box-shadow:0 0 12px #FF8E2B"></div></div>
 <div style="margin-top:34px;display:flex;gap:16px;align-items:center;padding:20px;border-radius:12px;background:rgba(255,142,43,.08);border:1.5px solid rgba(255,142,43,.5)">
  <svg width="40" height="40" viewBox="0 0 24 24" style="flex:none"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 20a2 2 0 0 0 4 0" fill="none" stroke="#FF8E2B" stroke-width="1.8" stroke-linejoin="round"/><circle cx="18" cy="6" r="3" fill="#FF8E2B"/></svg>
  <div><div style="font-weight:800;font-size:21px;color:#FFD3A8">Solde قريب يوفى</div><div style="font-size:16px;color:#C9A98A;margin-top:3px">Campagne mise en pause automatiquement</div></div></div>
 <div style="margin-top:30px;padding:24px 20px;border-radius:12px;background:#14151E;border:1px solid rgba(255,255,255,.08)">
  <div class="row"><div><div style="display:flex;align-items:center;gap:10px;font-weight:800;font-size:22px"><img src="meta_color.svg" style="height:20px">Campagne</div><div class="pill" style="margin-top:14px;color:#FFB170;border:1.5px solid rgba(255,142,43,.6);font-size:16px">⏸ PAUSED SAFELY</div></div><div class="tog"><i></i></div></div></div>
 <div style="margin-top:30px;display:flex;align-items:center;gap:16px;padding:20px;border-radius:12px;border:1px solid rgba(16,185,129,.35)">
  <svg width="40" height="40" viewBox="0 0 24 24" style="flex:none"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" fill="none" stroke="#10B981" stroke-width="1.6"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round"/></svg>
  <div><div class="sec" style="color:#7EF0C6">Compte publicitaire</div><div style="font-weight:800;font-size:21px;margin-top:4px">Vérifié · sain</div></div></div>
</div>'''+LOGO)
def rec(n,t,s):return f'''<div class="row" style="padding:38px 34px;border-bottom:1px solid rgba(255,255,255,.07)"><div style="display:flex;align-items:center;gap:30px"><span style="font-family:'JetBrains Mono';font-weight:700;font-size:72px;color:#FF6A00;text-shadow:0 0 26px rgba(255,106,0,.4)">{n}</span><div><div style="font-weight:800;font-size:34px">{t}</div><div class="sec" style="margin-top:6px">{s}</div></div></div><div style="width:56px;height:56px;border-radius:50%;background:rgba(16,185,129,.12);border:1.5px solid #10B981;display:flex;align-items:center;justify-content:center">{CHK}</div></div>'''
S[5]=(COMMON+'''h1{position:absolute;left:60px;right:60px;top:130px;font-size:80px;line-height:1.06}
.cw{position:absolute;left:44px;right:44px;top:420px;padding:0;overflow:hidden;box-shadow:0 0 0 1px rgba(255,106,0,.25),0 0 80px rgba(255,106,0,.15)}
.foot{position:absolute;left:60px;right:180px;top:1060px;font-family:'JetBrains Mono';font-size:31px;line-height:1.6;letter-spacing:1px;color:#FFB170}''',
'<div class="dots"></div><div class="glow" style="left:140px;top:350px;width:800px;height:800px"></div>'+lbl('<b>✦</b> RECAP')+pg(5)+'''
<h1>الفرق باين في<br>Dashboard واحد</h1>
<div class="card cw">'''+rec('01','Recharge TND','TND ⋄ Virement / Carte locale')+rec('02','Synchro 5 min','Spend ledger ⋄ dépense réelle')+rec('03','Zero blocage','Auto-pause ⋄ compte protégé').replace('border-bottom:1px solid rgba(255,255,255,.07)','',0)+'''</div>
<div class="foot">Solde بالدينار ⋄ Meta Active ⋄ Compte محمي من Blocage الخلاص.</div>'''+LOGO)
S[6]=('''.toplogo{position:absolute;left:50%;top:150px;width:120px;height:120px;margin-left:-60px;border-radius:28px;box-shadow:0 0 0 1.5px rgba(255,106,0,.45),0 0 60px rgba(255,106,0,.35)}
h1{position:absolute;left:70px;right:70px;top:350px;text-align:center;font-size:92px;line-height:1.06}
.cta{position:absolute;left:50%;top:700px;transform:translateX(-50%);padding:32px 60px;border-radius:16px;background:#FF6A00;color:#050507;font-family:'JetBrains Mono';font-weight:700;font-size:44px;letter-spacing:4px;box-shadow:0 0 70px rgba(255,106,0,.6),0 20px 40px rgba(0,0,0,.5);white-space:nowrap}
.mc{position:absolute;left:150px;right:150px;top:900px;padding:28px 32px;border-radius:16px;background:#0E0F16;border:1px solid rgba(255,255,255,.1);text-align:center}
.mc .k{font-size:16px;color:#FFB170;letter-spacing:3px}
.mc .b{font-weight:600;font-size:30px;line-height:1.42;color:#F5F1EA;margin-top:12px}
.panel{position:absolute;background:#0B0C12;border:1px solid rgba(255,255,255,.05);border-radius:16px;transform:rotate(-8deg)}''',
'<div class="grid"></div><div class="panel" style="left:-80px;top:560px;width:360px;height:420px"></div><div class="panel" style="right:-90px;top:520px;width:360px;height:460px;transform:rotate(9deg)"></div><div class="glow" style="left:-60px;top:250px;width:1200px;height:1000px;background:radial-gradient(circle,rgba(255,106,0,.26),rgba(255,106,0,0) 60%)"></div>'+pg(6)+lbl('<b>✦</b> PAYCOIN')+'''
<img class="toplogo" src="logo.png">
<h1>اكتب <span class="o">STRATEGY</span><br>في الـ Commentaire</h1>
<div class="cta">COMMENT STRATEGY ↗</div>
<div class="mc"><div class="k">⋄ PREMIER TOP-UP</div><div class="b">نبعثولك كيفاش تفعّل الـ Wallet مع Remise&nbsp;spéciale على الـ Frais في أوّل Top-up.</div></div>''')
for i,(c,b) in S.items():
    h=HEAD.replace('{css}',c).replace('{body}',b).replace('</head>','<link rel="stylesheet" href="ar.css"></head>')
    if i==6: h=h.replace('<body>','<body class="center">')
    open(f's{i}.html','w').write(h)
