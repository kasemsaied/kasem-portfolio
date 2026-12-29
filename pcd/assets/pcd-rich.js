/* PCD home life: hero imagery, counters, visual cards EN/AR */
(function(){
function run(){
if(document.querySelector('.pcd-life'))return;
var p=location.pathname;var home=/\/pcd\/(index\.html)?$/.test(p)||/\/pcd\/ar\/(index\.html)?$/.test(p);
if(!home)return;
var ar=p.indexOf('/ar/')>-1||document.documentElement.lang==='ar';
var base=ar?'../assets/':'assets/';var root=ar?'../../':'../';
var waEl=document.querySelector('a[href*="wa.me"]');var wa=waEl?waEl.href:'contact.html';
var sky='https://commons.wikimedia.org/wiki/Special:FilePath/Riyadh%20Skyline.jpg?width=1920';
var U=function(id){return 'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=1000&q=80';};
var css=document.createElement('style');css.textContent=[
'html,body{overflow-x:hidden!important}body{background:#070706!important}',
'section,.wrap,.container,main>.wrap,footer .wrap{max-width:min(1720px,97vw)!important;margin-left:auto!important;margin-right:auto!important}',
'.pcd-hero{position:relative!important;overflow:hidden!important;isolation:isolate;width:100vw!important;max-width:none!important;margin-inline:calc(50% - 50vw)!important;min-height:92vh;display:flex!important;flex-direction:column;justify-content:center;padding:clamp(70px,9vh,120px) clamp(20px,6vw,110px)!important;box-sizing:border-box;text-align:center}',
'.pcd-hero:before{content:"";position:absolute;inset:-4%;z-index:-2;background:url('+sky+') center 38%/cover no-repeat;animation:pcdZoom 22s ease-in-out infinite alternate;filter:saturate(1.15)}',
'.pcd-hero:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(5,5,4,.72),rgba(20,14,2,.45) 45%,rgba(5,5,4,.92)),linear-gradient(115deg,rgba(212,175,55,.42),transparent 45%,rgba(212,175,55,.25)),radial-gradient(900px 420px at 50% 0,rgba(240,212,122,.35),transparent 65%)}',
'@keyframes pcdZoom{from{transform:scale(1)}to{transform:scale(1.09) translateY(-1.5%)}}',
'.pcd-hero>*{position:relative;z-index:2;max-width:1180px;margin-left:auto!important;margin-right:auto!important;text-shadow:0 3px 24px rgba(0,0,0,.75)}',
'.pcd-hero h1{font-size:clamp(40px,6.2vw,88px)!important;line-height:1.12!important}',
'.pcd-life{width:100vw;margin-inline:calc(50% - 50vw);color:#f3ead2;font-family:inherit}',
'.pl-band{padding:clamp(44px,6vw,92px) clamp(18px,5vw,90px);box-sizing:border-box}',
'.pl-dark{background:radial-gradient(1000px 460px at 90% 0,rgba(212,175,55,.22),transparent 60%),linear-gradient(160deg,#15110a,#070706 65%)}',
'.pl-gold{background:linear-gradient(135deg,#f0d47a,#c49a35 55%,#8a6a1d);color:#1c1405}',
'.pl-cream{background:linear-gradient(160deg,#f7efdb,#e9dcc0);color:#241a08}',
'.pl-in{max-width:1680px;margin:0 auto}.pl-k{text-align:center;letter-spacing:.22em;text-transform:uppercase;font-size:13px;font-weight:800;opacity:.85}',
'.pl-band h2{text-align:center;font-size:clamp(30px,4.4vw,58px);line-height:1.2;margin:10px 0 12px}.pl-dark h2{color:#ecca6a}',
'.pl-sub{text-align:center;max-width:920px;margin:0 auto 34px;line-height:1.85;font-size:17px;opacity:.92}',
'.pl-count{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;max-width:1400px;margin:0 auto}',
'.pl-count div{text-align:center;padding:26px 12px;border:1px solid rgba(28,20,5,.35);border-radius:20px;background:rgba(255,255,255,.22);backdrop-filter:blur(4px)}',
'.pl-count b{display:block;font-size:clamp(38px,5vw,64px);line-height:1}.pl-count span{display:block;margin-top:8px;font-weight:700;line-height:1.5}',
'.pl-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}',
'.pl-card{position:relative;overflow:hidden;border-radius:24px;min-height:340px;border:1px solid rgba(212,175,55,.5);box-shadow:0 24px 50px rgba(0,0,0,.35);background:#111}',
'.pl-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s ease}.pl-card:hover img{transform:scale(1.08)}',
'.pl-card .cap{position:absolute;inset:auto 0 0;padding:64px 24px 22px;background:linear-gradient(transparent,rgba(0,0,0,.92));color:#fff}',
'.pl-card h3{color:#f0d47a;font-size:25px;margin:0 0 6px}.pl-card p{margin:0;line-height:1.7;opacity:.94}',
'.pl-proj{min-height:460px}.pl-proj img{object-position:top center}.pl-tag{display:inline-block;background:linear-gradient(145deg,#f0d47a,#c49a35);color:#171106;font-weight:800;border-radius:999px;padding:5px 14px;font-size:13px;margin-bottom:10px}',
'.pl-strip{display:flex;gap:18px;overflow-x:auto;padding:8px 4px 22px;scroll-snap-type:x mandatory}.pl-strip .pl-card{flex:0 0 min(520px,84vw);min-height:330px;scroll-snap-align:start}',
'.pl-auth{display:grid;grid-template-columns:minmax(300px,520px) 1fr;gap:clamp(26px,5vw,72px);align-items:center}',
'.pl-auth .ph{position:relative}.pl-auth .ph img{width:100%;height:min(640px,78vh);object-fit:cover;object-position:top;border-radius:28px;border:2px solid rgba(212,175,55,.7);box-shadow:0 34px 70px rgba(0,0,0,.45);display:block}',
'.pl-auth .ph:after{content:"";position:absolute;inset:auto 0 0;height:38%;border-radius:0 0 28px 28px;background:linear-gradient(transparent,rgba(10,7,1,.72))}',
'.pl-auth h2{text-align:start}.pl-auth p{line-height:1.95;font-size:18px}.pl-chips{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0}',
'.pl-chips span{border:1px solid rgba(212,175,55,.65);border-radius:999px;padding:8px 16px;font-weight:700;background:rgba(212,175,55,.12)}',
'.pl-time{display:grid;grid-template-columns:repeat(5,1fr);gap:0;position:relative;margin-top:44px}',
'.pl-time:before{content:"";position:absolute;top:34px;inset-inline:8% 8%;height:3px;background:linear-gradient(90deg,transparent,#b8912f,#b8912f,transparent)}',
'.pl-step{text-align:center;padding:0 14px;position:relative}.pl-step b{display:flex;align-items:center;justify-content:center;width:68px;height:68px;margin:0 auto 16px;border-radius:50%;background:linear-gradient(145deg,#f0d47a,#b8912f);color:#171106;font-size:26px;box-shadow:0 14px 30px rgba(0,0,0,.25);position:relative;z-index:1}',
'.pl-step h3{margin:0 0 8px;font-size:21px}.pl-step p{line-height:1.75;margin:0;opacity:.9}',
'.pl-packs{display:grid;grid-template-columns:repeat(5,1fr);gap:18px;align-items:stretch}',
'.pl-pack{border-radius:24px;overflow:hidden;background:linear-gradient(170deg,#211a0d,#0c0a07);color:#f3ead2;border:1px solid rgba(212,175,55,.5);display:flex;flex-direction:column;transition:transform .35s ease}.pl-pack:hover{transform:translateY(-8px)}',
'.pl-pack .top{height:110px;background-size:cover;background-position:center;position:relative}.pl-pack .top:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(212,175,55,.15),rgba(12,10,7,.95))}',
'.pl-pack .bd{padding:20px;text-align:center;flex:1;display:flex;flex-direction:column}.pl-pack h3{color:#ecca6a;margin:0 0 8px;font-size:21px}.pl-pack .pr{font-size:24px;font-weight:900;color:#fff;line-height:1.45}.pl-pack p{line-height:1.75;opacity:.92;flex:1}',
'.pl-pack.hot{outline:3px solid #ecca6a;transform:scale(1.03)}.pl-pack.hot:hover{transform:scale(1.03) translateY(-8px)}',
'.pl-cta{display:inline-block;background:linear-gradient(145deg,#f0d47a,#c49a35);color:#171106!important;font-weight:900;border-radius:999px;padding:13px 30px;text-decoration:none;margin:6px;box-shadow:0 14px 30px rgba(0,0,0,.28);transition:transform .25s}.pl-cta:hover{transform:translateY(-3px)}',
'.pl-faq{max-width:1080px;margin:0 auto;display:grid;gap:14px}.pl-faq details{background:rgba(255,255,255,.65);border:1px solid rgba(140,105,30,.45);border-radius:18px;padding:20px 24px}',
'.pl-faq summary{cursor:pointer;font-weight:900;font-size:19px;list-style:none}.pl-faq summary::-webkit-details-marker{display:none}.pl-faq summary:after{content:" +";color:#8a6a1d}.pl-faq details[open] summary:after{content:" \2013"}.pl-faq p{line-height:1.9;margin:12px 0 2px}',
'.pl-rev{opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform .8s ease}.pl-rev.in{opacity:1;transform:none}',
'@media(max-width:1150px){.pl-grid{grid-template-columns:repeat(2,1fr)}.pl-packs{grid-template-columns:repeat(3,1fr)}.pl-time{grid-template-columns:repeat(2,1fr);gap:30px}.pl-time:before{display:none}}',
'@media(max-width:720px){.pcd-hero{min-height:88vh;padding-inline:18px!important}.pl-count{grid-template-columns:repeat(2,1fr)}.pl-grid,.pl-packs,.pl-auth{grid-template-columns:1fr}.pl-card{min-height:300px}.pl-proj{min-height:360px}.pl-time{grid-template-columns:1fr}.pl-auth h2{text-align:center}.pl-pack.hot{transform:none}}',
'@media(prefers-reduced-motion:reduce){.pcd-hero:before{animation:none}.pl-rev{opacity:1;transform:none;transition:none}}'
].join(' ');document.head.appendChild(css);
var h1=document.querySelector('h1');var hero=h1?h1.closest('section,header,div'):null;
if(hero){hero.classList.add('pcd-hero');}
var T=ar?{
count:[[3,'مواقع حية منفذة ثنائية اللغة'],[6,'عروض Signature عند الطلب'],[25,'عاماً خبرة تنفيذية'],[5,'باقات واضحة الأسعار']],
secK:'القطاعات',secH:'مصمم للشركات التي تُقيَّم من أول زيارة',secS:'حضور رقمي يليق بالمقاولين والمصانع وشركات التجارة والمكاتب التنفيذية في السعودية والخليج.',
secs:[['المقاولات والهندسة','مشاريع وقدرات واعتمادات تُعرض بثقة أمام العملاء والجهات.'],['الصناعة','منتجات وخطوط إنتاج ومواصفات واضحة لصنّاع القرار.'],['التجارة والتوزيع','كتالوجات وعلامات وقنوات تواصل تصل بالطلب أسرع.'],['المكاتب التنفيذية','هوية قيادية وحضور شخصي يليق بمجالس الإدارة.'],['القانون والاستشارات','مصداقية هادئة وتخصصات واضحة دون مبالغة.'],['اللوجستيات','خدمات وتغطية وأسطول يُعرض بصرياً لا بنصوص فقط.']],
proK:'أعمال منفذة',proH:'ثلاثة مواقع حية — افتحها وتحقق بنفسك',proS:'لا شعارات عملاء وهمية ولا أرقام مخترعة: روابط حية تعمل الآن.',
pros:[['موقع ثنائي اللغة','حضور شركة متكامل بالعربية والإنجليزية.'],['ملف تنفيذي شخصي','هوية قيادية ومسار مهني موثق.'],['Exquisite System Industry','أنظمة ألمنيوم وتظليل وشترات وتسليم مفتاح.']],live:'حي الآن',visit:'زيارة الموقع',
sigK:'Signature',sigH:'عروض خاصة تُفتح عند الطلب',sigS:'ستة عروض بصرية محمية تُشارك مع العملاء الجادين فقط عبر واتساب — دون روابط عامة.',sig:'عرض Signature',ask:'اطلب الوصول عبر واتساب',
authK:'من يقف خلف PCD',authH:'قاسم سعيد',authP:'أكثر من 25 عاماً في المكاتب التنفيذية بالرياض — من بينها STC وجهات حكومية وشبه حكومية (خلفية مهنية، وليست قائمة عملاء). أبني حضور الشركات كما يُبنى انطباع مجلس الإدارة: دقة، هيبة، ووضوح بلا مبالغة.',
chips:['الرياض، السعودية','عربي + إنجليزي بجودة متساوية','مسؤول واحد من البداية للنهاية','دعم ما بعد الإطلاق'],
procK:'العملية',procH:'من أول مكالمة إلى الإطلاق',steps:[['اكتشاف','مكالمة قصيرة نفهم فيها شركتك وهدفك.'],['محتوى','نصوص عربية وإنجليزية تُراجع معك.'],['تصميم','هوية بصرية تليق بمكانتك.'],['إطلاق','نشر وربط نطاق واختبار كامل.'],['دعم','تحديثات وتقارير وتحسين مستمر.']],
packK:'الباقات',packH:'أسعار واضحة من أول يوم',packS:'خمس باقات بلا مفاجآت — التفاصيل الكاملة في صفحة الباقات.',packs:[['الانطلاقة','ابتداءً من 4,500 ر.س','موقع تعريفي أنيق للبداية الصحيحة.'],['الاحترافية','ابتداءً من 9,500 ر.س','حضور شركات متكامل ثنائي اللغة.'],['التنفيذية','ابتداءً من 18,000 ر.س','هوية قيادية وموقع بمستوى مجالس الإدارة.'],['Signature','ابتداءً من 35,000 ر.س','تجربة بصرية استثنائية عند الطلب.'],['الشريك الرقمي','ابتداءً من 2,500 ر.س / شهرياً','إدارة وتطوير مستمر بعد الإطلاق.']],allPacks:'كل الباقات',
faqK:'الأسئلة الشائعة',faqH:'قبل أن تسأل',faqs:[['كم يستغرق بناء الموقع؟','غالباً من أسبوعين إلى ستة أسابيع حسب الباقة وجاهزية المحتوى، ويُتفق على الجدول قبل البدء.'],['هل الموقع بالعربية والإنجليزية فعلاً؟','نعم، بجودة متساوية في اللغتين وليس ترجمة آلية، مع اتجاه RTL كامل للعربية.'],['من يكتب المحتوى؟','نكتب النصوص معاً: تزودنا بالحقائق، ونصوغها باحتراف ثم تراجعها وتعتمدها.'],['ماذا بعد الإطلاق؟','دعم وتحديثات وتقارير، أو باقة الشريك الرقمي لإدارة مستمرة.'],['كيف أرى عروض Signature؟','اطلبها عبر واتساب وسنشاركك العرض المناسب لقطاعك مباشرة.']]
}:{
count:[[3,'Live bilingual websites executed'],[6,'Signature demos on request'],[25,'Years of executive experience'],[5,'Clear fixed-price tiers']],
secK:'Sectors',secH:'Built for companies judged at first visit',secS:'A digital presence worthy of contractors, manufacturers, trading groups and executive offices across Saudi Arabia and the Gulf.',
secs:[['Contracting & Engineering','Projects, capabilities and approvals presented with confidence.'],['Industry & Manufacturing','Products, lines and specifications decision-makers can scan.'],['Trading & Distribution','Catalogues, brands and contact paths that speed up enquiries.'],['Executive Offices','Leadership identity and personal presence fit for the boardroom.'],['Legal & Advisory','Quiet credibility and clear specialisms, without exaggeration.'],['Logistics','Services, coverage and fleet shown visually, not just in text.']],
proK:'Executed work',proH:'Three live websites — open and verify',proS:'No invented client logos, no made-up numbers: live links that work right now.',
pros:[['Bilingual corporate website','A complete company presence in Arabic and English.'],['Executive personal profile','Leadership identity and a documented career path.'],['Exquisite System Industry','Aluminum, shading, shutters and turn-key building systems.']],live:'Live now',visit:'Visit website',
sigK:'Signature',sigH:'Private demos, opened on request',sigS:'Six protected visual demos shared with serious enquiries only, via WhatsApp — no public links.',sig:'Signature demo',ask:'Request access on WhatsApp',
authK:'Behind PCD',authH:'Kasem Saied',authP:'25+ years inside Riyadh executive offices — including STC and government and semi-government entities (professional background, not a client list). I build company presence the way a boardroom impression is built: precision, gravitas, and clarity without exaggeration.',
chips:['Riyadh, Saudi Arabia','Arabic + English, equal quality','One accountable person, end to end','Support after launch'],
procK:'Process',procH:'From first call to launch',steps:[['Discover','A short call to understand your company and goal.'],['Content','Arabic and English copy reviewed with you.'],['Design','A visual identity worthy of your standing.'],['Launch','Publishing, domain and full testing.'],['Support','Updates, reports and continuous improvement.']],
packK:'Packages',packH:'Clear pricing from day one',packS:'Five tiers, no surprises — full details on the packages page.',packs:[['Launch','From SAR 4,500','An elegant company website to start right.'],['Professional','From SAR 9,500','A complete bilingual corporate presence.'],['Executive','From SAR 18,000','Leadership identity at boardroom level.'],['Signature','From SAR 35,000','An exceptional visual experience, on request.'],['Digital Partner','From SAR 2,500 / month','Ongoing management and growth after launch.']],allPacks:'All packages',
faqK:'FAQ',faqH:'Before you ask',faqs:[['How long does a website take?','Usually two to six weeks depending on tier and content readiness, agreed before we start.'],['Is it truly Arabic and English?','Yes — equal quality in both languages, never machine translation, with full RTL for Arabic.'],['Who writes the content?','We write it together: you provide the facts, we craft the copy, you review and approve.'],['What happens after launch?','Support, updates and reports, or the Digital Partner tier for ongoing management.'],['How do I see the Signature demos?','Ask on WhatsApp and we will share the demo that fits your sector directly.']]
};
var secImg=[U('photo-1541888946425-d81bb19240f5'),U('photo-1581091226825-a6a2a5aee158'),U('photo-1586528116311-ad8dd3c8310d'),U('photo-1497366216548-37526070297c'),U('photo-1505664194779-8beaceb93744'),U('photo-1519003722824-194d4455a60c')];
var proLinks=['https://kasemsaied.github.io/kasem-portfolio/arabic-bilingual-excellence/','https://kasemsaied.github.io/kasem-portfolio/','https://kasemsaied.github.io/exquisite-system/'];
var proImg=['https://s0.wp.com/mshots/v1/'+encodeURIComponent(proLinks[0])+'?w=1200','https://s0.wp.com/mshots/v1/'+encodeURIComponent(proLinks[1])+'?w=1200',secImg[1]];
var packImg=[secImg[3],secImg[0],sky,secImg[4],secImg[2]];
function band(cls,inner){return '<section class="pl-band '+cls+'"><div class="pl-in pl-rev">'+inner+'</div></section>';}
function head(k,h,s){return '<div class="pl-k">'+k+'</div><h2>'+h+'</h2>'+(s?'<p class="pl-sub">'+s+'</p>':'');}
var html='';
html+=band('pl-gold','<div class="pl-count">'+T.count.map(function(c){return '<div><b data-count="'+c[0]+'">0</b><span>'+c[1]+'</span></div>';}).join('')+'</div>');
html+=band('pl-dark',head(T.secK,T.secH,T.secS)+'<div class="pl-grid">'+T.secs.map(function(s,i){return '<article class="pl-card"><img loading="lazy" src="'+secImg[i]+'" alt="'+s[0]+'"><div class="cap"><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div></article>';}).join('')+'</div>');
html+=band('pl-cream',head(T.proK,T.proH,T.proS)+'<div class="pl-grid">'+T.pros.map(function(s,i){return '<article class="pl-card pl-proj"><img loading="lazy" src="'+proImg[i]+'" alt="'+s[0]+'"><div class="cap"><span class="pl-tag">'+T.live+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p><p><a class="pl-cta" href="'+proLinks[i]+'">'+T.visit+'</a></p></div></article>';}).join('')+'</div>');
html+=band('pl-dark',head(T.sigK,T.sigH,T.sigS)+'<div class="pl-strip">'+[0,1,2,3,4,5].map(function(i){return '<article class="pl-card"><img loading="lazy" src="'+(i===0?sky:secImg[i])+'" alt="'+T.sig+' 0'+(i+1)+'"><div class="cap"><span class="pl-tag">0'+(i+1)+' / 06</span><h3>'+T.sig+' 0'+(i+1)+'</h3><p><a class="pl-cta" href="'+wa+'">'+T.ask+'</a></p></div></article>';}).join('')+'</div>');
html+=band('pl-gold','<div class="pl-auth"><div class="ph"><img src="'+root+'assets/kasem-saied.jpg" alt="Kasem Saied"></div><div><div class="pl-k" style="text-align:start">'+T.authK+'</div><h2>'+T.authH+'</h2><p>'+T.authP+'</p><div class="pl-chips">'+T.chips.map(function(c){return '<span>'+c+'</span>';}).join('')+'</div><a class="pl-cta" href="'+wa+'">WhatsApp</a></div></div>');
html+=band('pl-cream',head(T.procK,T.procH,'')+'<div class="pl-time">'+T.steps.map(function(s,i){return '<div class="pl-step"><b>'+(i+1)+'</b><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>';}).join('')+'</div>');
html+=band('pl-dark',head(T.packK,T.packH,T.packS)+'<div class="pl-packs">'+T.packs.map(function(s,i){return '<article class="pl-pack'+(i===2?' hot':'')+'"><div class="top" style="background-image:url('+packImg[i]+')"></div><div class="bd"><h3>'+s[0]+'</h3><div class="pr">'+s[1]+'</div><p>'+s[2]+'</p><a class="pl-cta" href="packages.html">'+T.allPacks+'</a></div></article>';}).join('')+'</div>');
html+=band('pl-cream',head(T.faqK,T.faqH,'')+'<div class="pl-faq">'+T.faqs.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';}).join('')+'</div>');
var wrap=document.createElement('div');wrap.className='pcd-life';wrap.innerHTML=html;
if(hero&&hero.parentNode){hero.parentNode.insertBefore(wrap,hero.nextSibling);}else{document.body.insertBefore(wrap,document.body.firstChild);}
var exCard=document.querySelectorAll('.pl-proj')[2];if(exCard){fetch(location.origin+'/exquisite-system/').then(function(r){return r.text();}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');var imgs=[].slice.call(d.querySelectorAll('img'));var sh=imgs.filter(function(i){return /Shutters/i.test(i.alt||'');})[0];var tk=imgs.filter(function(i){return /Turn-key/i.test(i.alt||'');})[0];if(!sh||!tk)return;var old=exCard.querySelector('img');if(old)old.remove();var comp=document.createElement('div');comp.setAttribute('aria-label','Exquisite: Shutters and Turn-key');comp.style.cssText='position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:3px;background:#0b2b33';[[sh,ar?'الشترات':'Shutters'],[tk,ar?'تسليم مفتاح':'Turn-key']].forEach(function(pair){var f=document.createElement('figure');f.style.cssText='position:relative;margin:0;overflow:hidden';var im=document.createElement('img');im.src=pair[0].src;im.alt=pair[1];im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';var lb=document.createElement('figcaption');lb.textContent=pair[1];lb.style.cssText='position:absolute;top:14px;inset-inline-start:14px;z-index:2;background:rgba(4,32,40,.88);color:#fff;font-weight:800;padding:7px 14px;border-radius:10px;font-size:18px';f.appendChild(im);f.appendChild(lb);comp.appendChild(f);});exCard.insertBefore(comp,exCard.firstChild);}).catch(function(){});} var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.pl-rev').forEach(function(el){io.observe(el);});
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var end=+e.target.getAttribute('data-count'),t0=null;function tick(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1400);e.target.textContent=Math.round(end*(1-Math.pow(1-k,3)))+(k===1&&end>=6?'+':'');if(k<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);});},{threshold:.4});
document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
