CSS='''@font-face{font-family:Cairo;src:url(fonts/cairo-arabic.woff2) format('woff2');font-weight:200 1000;unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:Cairo;src:url(fonts/cairo-latin.woff2) format('woff2');font-weight:200 1000;unicode-range:U+0000-00FF,U+2000-206F,U+2190-21FF,U+2600-27BF}
@font-face{font-family:'JetBrains Mono';src:url(fonts/JetBrainsMono-700-latin.woff2) format('woff2');font-weight:700}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:#050507;font-family:Cairo,sans-serif;color:#F5F1EA;position:relative}
#ph{position:absolute;inset:0;background-size:cover;background-position:center top}
#sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,7,.55) 0%,rgba(5,5,7,0) 16%,rgba(5,5,7,0) 42%,rgba(5,5,7,.88) 64%,#050507 80%)}
#gl{position:absolute;left:-200px;bottom:-300px;width:1000px;height:800px;border-radius:50%;background:radial-gradient(circle,rgba(255,106,0,.18),rgba(255,106,0,0) 62%)}
.logo{position:absolute;left:56px;top:52px;width:84px;height:84px;border-radius:20px;box-shadow:0 0 0 1px rgba(255,106,0,.4),0 10px 30px rgba(0,0,0,.6)}
.tag{position:absolute;right:56px;top:66px;font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:3px;color:#FFB170;padding:12px 18px;border-radius:12px;background:rgba(5,5,7,.55);border:1px solid rgba(255,177,112,.35);backdrop-filter:blur(8px)}
.tx{position:absolute;right:64px;left:64px;bottom:96px;direction:rtl;text-align:right}
h1{font-weight:900;font-size:104px;white-space:nowrap;line-height:1.18;letter-spacing:-.5px;text-shadow:0 4px 30px rgba(0,0,0,.6)}
h1 .o{color:#FF6A00;text-shadow:0 0 40px rgba(255,106,0,.5)}
.s{margin-top:26px;font-weight:700;font-size:40px;line-height:1.5;color:#FFB170}
.bar{width:120px;height:6px;border-radius:6px;background:#FF6A00;margin:0 0 30px auto;box-shadow:0 0 18px #FF6A00}
.chip{position:absolute;direction:rtl;display:flex;align-items:center;gap:16px;padding:20px 26px;border-radius:20px;background:rgba(14,15,22,.82);backdrop-filter:blur(12px);font-weight:800;font-size:34px;box-shadow:0 20px 50px rgba(0,0,0,.6)}
.chip i{font-style:normal;width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;flex:none}
.r{border:2px solid #F43F5E}.r i{background:#F43F5E;color:#fff;box-shadow:0 0 20px rgba(244,63,94,.7)}
.g{border:2px solid #10B981}.g i{background:#10B981;color:#fff;box-shadow:0 0 20px rgba(16,185,129,.7)}
.n{font-family:'JetBrains Mono';font-weight:700}
.chip small{display:block;font-size:22px;font-weight:600;color:#9FA3B5;margin-top:2px}'''
D=[
 ('40-appels','40 APPELS','','right:60px;top:200px','r','✆','<span class="n">40</span> Appel فايت','Client يستنّاو الـ Confirmation',
  '<span class="n">40</span> Client طلبوك…<br><span class="o">وإنت ما لحقتش.</span>','الـ Confirmation موش خدمتك. خلّيها علينا.'),
 ('8-sweya3','8 SWEYA3','','left:60px;top:220px','r','⏱','<span class="n">08:00</span> في التيليفون','نهار كامل يمشي',
  '<span class="n">8</span> سوايع في التيليفون…<br><span class="o">وقتاش تبيع؟</span>','PayCoin E-com تكونفيرمي وتحضّر الـ Colis، وإنت ركّز على الـ Pub.'),
 ('colis-re9ed','COD ALERT','','left:60px;top:560px','r','!','<span class="n">4</span> أيّام بلا حركة','Colis في الـ Dépôt',
  'Colis راقد <span class="n">4</span> أيّام<br>في الـ Dépôt…<br><span class="o">وإنت ما تعرفش.</span>','كي يشكي الـ Client، يكون الـ Retour تسجّل.'),
 ('myth-fact','ADS & PROFIT','','left:60px;top:300px','g','✓','<bdi dir="ltr"><span class="n">28</span> Commande Livrée</bdi>','من Post واحد',
  'ما تلوّجش على<br>Créa جديدة.<br><span class="o">أحسن Post عندك<br>هو الـ Ad.</span>','شوف شنوّة جابلك بيع حقيقي، وعمللو Sponsoring.'),
 ('02h00','META ADS','','right:60px;top:520px','r','❚❚','الـ Campagne وقفت','<span class="n">02:14</span> · الكارطة ما تعدّاتش',
  'إنت راقد…<br><span class="o">والـ Pub وقفت <span class="n">02:00</span>.</span>','شارجي بالدينار، والـ Sponsoring ما يقصّش.'),
 ('mythe-telifoun','MYTHE','','left:60px;top:200px','g','✓','Commande تكونفيرمات','من غير ما تهزّ التيليفون',
  'موش لازم تكلّم<br>كل Client بيدك.<br><span class="o">خلّي وقتك للـ Meta Ads.</span>','الـ Confirmation تتخدم في بلاصتك.'),
 ('carte-refusee','PAIEMENT','','left:60px;top:560px','r','✕','الخلاص ترفض','Meta Ads · الـ Campagne وقفت',
  'الكارطة ترفضت…<br><span class="o">والـ Campagne وقفت.</span>','شارجي بالدينار، والـ Sponsoring ما يقصّش.'),
]
for k,(slug,tag,_,pos,cl,ic,c1,c2,h,s) in enumerate(D,1):
    html=f'''<!DOCTYPE html><html lang="ar"><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div id="ph" style="background-image:url(p{k}.png)"></div><div id="sh"></div><div id="gl"></div>
<img class="logo" src="logo.png"><div class="tag">✦ {tag}</div>
<div class="chip {cl}" style="{pos}"><i>{ic}</i><div>{c1}<small>{c2}</small></div></div>
<div class="tx"><div class="bar"></div><h1><span id=hs style=display:inline-block>{h}</span></h1><div class="s">{s}</div></div>
<script>document.fonts.ready.then(()=>{{const h=document.querySelector('h1');let f=104;const hs=document.getElementById('hs');while(hs.getBoundingClientRect().width>h.clientWidth&&f>50){{f-=2;h.style.fontSize=f+'px'}}}})</script>
</body></html>'''
    open(f'{k:02d}-{slug}.html','w').write(html)
