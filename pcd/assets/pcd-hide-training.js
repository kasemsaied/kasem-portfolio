/* PCD: keep training demos hidden WITHOUT breaking card grids.
   Legitimate text cards whose overlay pointed at portfolio/case-studies are
   kept and retargeted. Portfolio/Case Studies boxes become honest boxes:
   Executed Projects (3 live) and Signature Demos (6, WhatsApp request).
   Training-demo cards/links (EN+AR) removed; no 349 claim; orphan rows balanced. */
(function () {
  'use strict';(function(){try{if(document.querySelector('script[src*="pcd-rich"]'))return;var cs=document.currentScript;var src=cs&&cs.src?cs.src.replace(/pcd-hide-training\.js.*$/,'pcd-rich.js?v=kasem1612'):'assets/pcd-rich.js?v=kasem1612';var sc=document.createElement('script');sc.src=src;sc.defer=true;document.head.appendChild(sc);}catch(e){}})();
  if (document.documentElement.dataset.pcdBalanced) return;
  document.documentElement.dataset.pcdBalanced = '1';
  var ar = (document.documentElement.lang || '').indexOf('ar') === 0 ||
           document.documentElement.dir === 'rtl' || /\/ar\//.test(location.pathname);
  var WA = 'https://wa.me/966553075340?text=' + encodeURIComponent(ar ?
    'مرحباً، أرغب في الاطلاع على النماذج المميزة من PCD.' :
    'Hello, I would like to see the PCD Signature Demos.');
  var LIVE = /(shutter-gate|exquisite-system|executive.html|case-studies.html#executive)/i;
  var DEMO = /(portfolio\.html|case-studies\.html|istabraq|qistas|sabeel|nama-|sari-|rawda|rawd-|damascus|halboun|training)/i;
  function isDemo(a) {
    var h = (a.getAttribute('href') || '').trim();
    if (!h || LIVE.test(h)) return false;
    if (DEMO.test(h)) return true;
    if (/^\.\.\/\.\.\/[a-z][a-z0-9-]*\/(ar\/)?(#.*)?$/i.test(h)) return true;
    return /^\.\.\/[a-z][a-z0-9-]*\/(ar\/)?(#.*)?$/i.test(h) && !/books|pcd/.test(h);
  }
  var T = ar ? {
    executed: ['المشاريع المنفذة', '3 مشاريع منفذة ومتاحة مباشرة: الموقع الشخصي لكاسم، وShutter Gate، وExquisite.', 'عرض المشاريع المنفذة', 'index.html'],
    signature: ['النماذج المميزة — عند الطلب', '6 نماذج مميزة تُعرض عند الطلب عبر واتساب. لا يوجد معرض تدريبي عام.', 'اطلبها عبر واتساب', WA],
    assess: ['تقييم مجاني للموقع', 'أرسل رابط موقعك الحالي وسنرد بتقييم واضح وخطوات عملية تالية.', 'ابدأ التقييم', 'contact.html'],
    lead: '3 مشاريع منفذة ومتاحة مباشرة، و6 نماذج مميزة تُعرض عند الطلب عبر واتساب. لا يوجد معرض تدريبي عام.',
    live: 'مشاريع منفذة ومتاحة', demos: 'نماذج مميزة عند الطلب'
  } : {
    executed: ['Executed Projects', '3 live executed projects: Kasem personal, Shutter Gate and Exquisite.', 'See executed projects', 'index.html'],
    signature: ['Signature Demos - Available on Request', '6 signature demos, shared on request via WhatsApp. There is no public training portfolio.', 'Request on WhatsApp', WA],
    assess: ['Free Website Assessment', 'Send your current website and receive a clear assessment with practical next steps.', 'Start the assessment', 'contact.html'],
    lead: '3 live executed projects, plus 6 signature demos available on request via WhatsApp. There is no public training portfolio.',
    live: 'Live executed projects', demos: 'Signature demos on request'
  };
  function boxHTML(kind) {
    var b = T[kind];
    return '<a class="box-overlay" href="' + b[3] + '" aria-label="' + b[0] + '"></a>' +
      '<h3>' + b[0] + '</h3><p>' + b[1] + '</p><span class="more">' + b[2] + '</span>';
  }
  function makeBox(kind) {
    var d = document.createElement('div');
    d.className = 'card boxwrap pcd-replacement';
    d.innerHTML = boxHTML(kind);
    return d;
  }
  var st = document.createElement('style');
  st.textContent = '.grid{align-items:stretch}.grid>.card{height:100%;box-sizing:border-box;' +
    'display:flex;flex-direction:column}.grid>.card .more{margin-top:auto;padding-top:14px}' +
    '.stats{align-items:stretch}.stats>.stat{height:auto;min-height:0;display:flex;flex-direction:column;justify-content:center}.stat b{font-size:clamp(28px,4vw,42px);line-height:1.1;overflow-wrap:break-word}.pcd-orphan{grid-column:1/-1;text-align:center}' +
    '.pcd-orphan p{max-width:760px;margin-inline:auto}.pcd-replacement{position:relative}.logo-img,.logo-img *{animation:none!important;transform:none!important}.pcd-logo-text{display:flex;align-items:center;gap:12px;color:#f7ead0}.pcd-logo-text>b{font-size:34px;letter-spacing:3px;color:#e8c877;border:1px solid #c9a227;border-radius:10px;padding:2px 10px}.pcd-logo-text>span{font-size:17px;letter-spacing:2px;text-transform:uppercase;line-height:1.25}.pcd-logo-text small{display:block;font-size:10px;letter-spacing:1px;color:#cbbd93;text-transform:none}';
  document.head.appendChild(st);
  if (/(portfolio|case-studies)\.html$/.test(location.pathname) &&
      !document.querySelector('meta[name="robots"]')) {
    var m = document.createElement('meta');
    m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.appendChild(m);
  }
  if (/(portfolio|case-studies)\.html$/.test(location.pathname)) return; /* direct URL only: unlinked + noindex */  (function(){try{var ms=document.createElement('style');ms.textContent='body .page-hero,body .subhero,body section.hero:not(.pcd-hero){background:#fff7e8!important;color:#14213d!important}body .page-hero h1,body .subhero h1{color:#0b1f3a!important}body .pcd-hero{align-items:flex-start!important;text-align:start!important}body .pcd-hero>*{margin-inline:0!important;max-width:620px!important}body .pcd-hero .btn,body .pcd-hero a.btn{align-self:flex-start!important}section:not(.hero){padding:42px 4%!important}.wrap,.container,.pl-inner{max-width:1180px!important;margin-inline:auto!important}.pl-band{padding:42px 4%!important}.pl-sub,section:not(.hero) .sub{color:#24304a!important;opacity:1!important;max-width:760px!important;margin-bottom:22px!important}.stats{gap:12px!important;max-width:980px!important;margin-inline:auto!important}.stat{padding:12px 14px!important}.stat b{font-size:28px!important}.stat span{font-size:13px!important}.pl-grid,.grid{gap:16px!important}.pl-card{min-height:250px!important}.pl-card .cap{padding:16px!important}.pl-proj{min-height:270px!important}.card{padding:20px!important}h2{margin-bottom:12px!important}body header{padding:8px 3%!important;gap:14px!important}body .logo-img{width:min(385px,78vw)!important}body header nav{gap:8px!important}body header nav a{padding:9px 16px!important;font-size:16.5px!important}.hero{text-align:start!important}.hero h1,.hero .sub,.hero>p{margin-inline:0!important;max-width:620px!important;text-align:start!important}.hero .btn{margin-inline-end:12px!important}.hero .stats,.stats{margin-top:200px!important}.hero{padding-bottom:70px!important}@media(max-width:760px){.hero h1,.hero .sub,.hero>p{max-width:100%!important}.hero .stats,.stats{margin-top:90px!important}}.pcd-lift{transition:transform .35s ease,box-shadow .35s ease,border-color .35s ease;cursor:pointer}.pcd-reveal{opacity:0;transform:translateY(26px)}.pcd-reveal.pcd-in{opacity:1;transform:none;transition:opacity .7s ease,transform .7s ease,box-shadow .35s ease}.pcd-lift:hover{transform:translateY(-8px) scale(1.015);box-shadow:0 22px 45px rgba(122,90,0,.30),0 0 0 2px rgba(201,162,39,.55);border-color:#c9a227!important}.pcd-lift img{transition:transform .45s ease}.pcd-lift:hover img{transform:scale(1.06)}.pcd-lift .icon,.pcd-lift .ic,.pcd-lift .num,.pcd-lift .pl-num{display:inline-block;transition:transform .45s ease}.pcd-lift:hover .icon,.pcd-lift:hover .ic,.pcd-lift:hover .num,.pcd-lift:hover .pl-num{transform:translateY(-4px) rotate(-6deg) scale(1.15)}details.pcd-lift:hover{transform:translateY(-4px)}@media(prefers-reduced-motion:reduce){.pcd-lift,.pcd-reveal{transition:none!important;opacity:1!important;transform:none!important}}';document.head.appendChild(ms);function dest(el){var h=(el.querySelector('h3,h4')||{}).textContent||'';var t=h+' '+(el.textContent||'');if(/Signature Demos|النماذج المميزة/.test(t))return WA;if(/Engineering|الهندسة/.test(h))return 'industries.html#engineering';if(/Industry|Industrial|الصناعة|الصناعي/.test(h))return 'industries.html#industry';if(/Trading|Trade|التجارة|التجاري/.test(h))return 'industries.html#trading';if(/Executive|التنفيذي|القيادات/.test(h)&&!/Package|باقة/.test(t))return 'industries.html#executives';if(/Law|Legal|القانون|المحاماة|القانوني/.test(h))return 'industries.html#law';if(/Logistics|اللوجست/.test(h))return 'industries.html#logistics';var a=el.querySelector('a[href]');if(a)return a.href;if(el.classList.contains('pl-pack')||el.classList.contains('pcd-pack')||/Starter|Signature Package|باقة/.test(t))return 'packages.html';if(el.classList.contains('pl-step')||/Discover|Content|Design|Launch|Support|الاكتشاف|المحتوى|التصميم|الإطلاق|الدعم/.test(h))return 'process.html';return '';}function bind(){document.querySelectorAll('.card,.boxwrap,.pl-card,.pl-proj,.pl-pack,.pl-step,.pcd-card,.pcd-pack,.stat,details').forEach(function(el){if(el.dataset.pcdLift)return;el.dataset.pcdLift='1';el.classList.add('pcd-lift','pcd-reveal');el.addEventListener('click',function(ev){if(ev.target.closest('a,button,input,textarea,select,summary'))return;if(el.tagName==='DETAILS'){el.open=!el.open;return;}var d=dest(el);if(d)location.href=d;});});if(window.IntersectionObserver){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('pcd-in');io.unobserve(e.target);}});},{threshold:.08});document.querySelectorAll('.pcd-reveal:not(.pcd-in)').forEach(function(el){io.observe(el);});}else{document.querySelectorAll('.pcd-reveal').forEach(function(el){el.classList.add('pcd-in');});}}document.querySelectorAll('h2,h3').forEach(function(h){var t=h.textContent||'';var id=/Engineering|الهندسة/.test(t)?'engineering':/Industry|الصناعة/.test(t)?'industry':/Trading|التجارة/.test(t)?'trading':/Executive|التنفيذي/.test(t)?'executives':/Law|Legal|القانون/.test(t)?'law':/Logistics|اللوجست/.test(t)?'logistics':'';if(id&&!document.getElementById(id)){(h.closest('.card,section,article,div')||h).id=id;}});if(location.hash){var tg=document.querySelector(location.hash);if(tg)setTimeout(function(){tg.scrollIntoView({behavior:'smooth',block:'center'});},400);}setTimeout(bind,350);setTimeout(bind,1600);setTimeout(bind,3200);var pg=location.pathname.split('/').pop();if(pg===''||pg==='index.html'){var f=document.createElement('iframe');f.style.cssText='position:absolute;width:2px;height:2px;opacity:0;pointer-events:none;border:0';f.src=location.origin+'/exquisite-system/';f.onload=function(){var tries=0;var iv=setInterval(function(){tries++;try{var imgs=[].slice.call(f.contentDocument.querySelectorAll('img'));var arts=[].slice.call(f.contentDocument.querySelectorAll('article'));function pick(rx){var a=arts.filter(function(x){return rx.test(x.textContent||'');})[0];return a?a.querySelector('img'):null;}var sh=pick(/Shutter systems/)||imgs.filter(function(i){return /industrial roller shutter doors/i.test(i.alt);})[0];var tk=pick(/Turn-key packages/)||imgs.filter(function(i){return /Office building with large aluminum-framed glazing/i.test(i.alt);})[0];if(sh&&tk){function split(){var c=document.createElement('div');c.className='exq-split';c.style.cssText='position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:3px;background:#0b2b33;direction:ltr';[sh,tk].forEach(function(src){var im=document.createElement('img');im.src=src.src;im.alt=src.alt;im.style.cssText='position:static;width:100%;height:100%;object-fit:cover;display:block';c.appendChild(im);});return c;}var card=document.querySelectorAll('.pl-proj')[2];if(card&&!card.querySelector('.exq-split')){var old=card.querySelector('img');if(old)old.remove();card.insertBefore(split(),card.firstChild);}document.querySelectorAll('img[src*="exquisite-aluminum-shading"]').forEach(function(old){var w=document.createElement('span');w.style.cssText='position:relative;display:block;width:100%;height:'+(old.offsetHeight||260)+'px;overflow:hidden';old.parentNode.replaceChild(w,old);w.appendChild(split());});}if(sh&&tk){clearInterval(iv);f.remove();}if(tries>12){clearInterval(iv);f.remove();}}catch(e){}},900);};document.body.appendChild(f);}}catch(e){}})();var PORTFOLIO_HEAD = /portfolio|case stud|training|معرض|دراسات الحالة|نماذج تدريبية|أعمالنا/i;
  (function(){try{var ms=document.createElement('style');ms.textContent='body .page-hero,body .subhero,body section.hero:not(.pcd-hero){background:#fff7e8!important;color:#14213d!important}body .page-hero h1,body .subhero h1{color:#0b1f3a!important}body .pcd-hero{align-items:flex-start!important;text-align:start!important}body .pcd-hero>*{margin-inline:0!important;max-width:620px!important}body .pcd-hero .btn,body .pcd-hero a.btn{align-self:flex-start!important}section:not(.hero){padding:42px 4%!important}.wrap,.container,.pl-inner{max-width:1180px!important;margin-inline:auto!important}.pl-band{padding:42px 4%!important}.pl-sub,section:not(.hero) .sub{color:#24304a!important;opacity:1!important;max-width:760px!important;margin-bottom:22px!important}.stats{gap:12px!important;max-width:980px!important;margin-inline:auto!important}.stat{padding:12px 14px!important}.stat b{font-size:28px!important}.stat span{font-size:13px!important}.pl-grid,.grid{gap:16px!important}.pl-card{min-height:250px!important}.pl-card .cap{padding:16px!important}.pl-proj{min-height:270px!important}.card{padding:20px!important}h2{margin-bottom:12px!important}body header{padding:8px 3%!important;gap:14px!important}body .logo-img{width:min(385px,78vw)!important}body header nav{gap:8px!important}body header nav a{padding:9px 16px!important;font-size:16.5px!important}.hero{text-align:start!important}.hero h1,.hero .sub,.hero>p{margin-inline:0!important;max-width:620px!important;text-align:start!important}.hero .btn{margin-inline-end:12px!important}.hero .stats,.stats{margin-top:200px!important}.hero{padding-bottom:70px!important}@media(max-width:760px){.hero h1,.hero .sub,.hero>p{max-width:100%!important}.hero .stats,.stats{margin-top:90px!important}}.pcd-lift{transition:transform .35s ease,box-shadow .35s ease,border-color .35s ease;cursor:pointer}.pcd-reveal{opacity:0;transform:translateY(26px)}.pcd-reveal.pcd-in{opacity:1;transform:none;transition:opacity .7s ease,transform .7s ease,box-shadow .35s ease}.pcd-lift:hover{transform:translateY(-8px) scale(1.015);box-shadow:0 22px 45px rgba(122,90,0,.30),0 0 0 2px rgba(201,162,39,.55);border-color:#c9a227!important}.pcd-lift img{transition:transform .45s ease}.pcd-lift:hover img{transform:scale(1.06)}.pcd-lift .icon,.pcd-lift .ic,.pcd-lift .num,.pcd-lift .pl-num{display:inline-block;transition:transform .45s ease}.pcd-lift:hover .icon,.pcd-lift:hover .ic,.pcd-lift:hover .num,.pcd-lift:hover .pl-num{transform:translateY(-4px) rotate(-6deg) scale(1.15)}details.pcd-lift:hover{transform:translateY(-4px)}@media(prefers-reduced-motion:reduce){.pcd-lift,.pcd-reveal{transition:none!important;opacity:1!important;transform:none!important}}';document.head.appendChild(ms);function dest(el){var h=(el.querySelector('h3,h4')||{}).textContent||'';var t=h+' '+(el.textContent||'');if(/Signature Demos|النماذج المميزة/.test(t))return WA;if(/Engineering|الهندسة/.test(h))return 'industries.html#engineering';if(/Industry|Industrial|الصناعة|الصناعي/.test(h))return 'industries.html#industry';if(/Trading|Trade|التجارة|التجاري/.test(h))return 'industries.html#trading';if(/Executive|التنفيذي|القيادات/.test(h)&&!/Package|باقة/.test(t))return 'industries.html#executives';if(/Law|Legal|القانون|المحاماة|القانوني/.test(h))return 'industries.html#law';if(/Logistics|اللوجست/.test(h))return 'industries.html#logistics';var a=el.querySelector('a[href]');if(a)return a.href;if(el.classList.contains('pl-pack')||el.classList.contains('pcd-pack')||/Starter|Signature Package|باقة/.test(t))return 'packages.html';if(el.classList.contains('pl-step')||/Discover|Content|Design|Launch|Support|الاكتشاف|المحتوى|التصميم|الإطلاق|الدعم/.test(h))return 'process.html';return '';}function bind(){document.querySelectorAll('.card,.boxwrap,.pl-card,.pl-proj,.pl-pack,.pl-step,.pcd-card,.pcd-pack,.stat,details').forEach(function(el){if(el.dataset.pcdLift)return;el.dataset.pcdLift='1';el.classList.add('pcd-lift','pcd-reveal');el.addEventListener('click',function(ev){if(ev.target.closest('a,button,input,textarea,select,summary'))return;if(el.tagName==='DETAILS'){el.open=!el.open;return;}var d=dest(el);if(d)location.href=d;});});if(window.IntersectionObserver){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('pcd-in');io.unobserve(e.target);}});},{threshold:.08});document.querySelectorAll('.pcd-reveal:not(.pcd-in)').forEach(function(el){io.observe(el);});}else{document.querySelectorAll('.pcd-reveal').forEach(function(el){el.classList.add('pcd-in');});}}document.querySelectorAll('h2,h3').forEach(function(h){var t=h.textContent||'';var id=/Engineering|الهندسة/.test(t)?'engineering':/Industry|الصناعة/.test(t)?'industry':/Trading|التجارة/.test(t)?'trading':/Executive|التنفيذي/.test(t)?'executives':/Law|Legal|القانون/.test(t)?'law':/Logistics|اللوجست/.test(t)?'logistics':'';if(id&&!document.getElementById(id)){(h.closest('.card,section,article,div')||h).id=id;}});if(location.hash){var tg=document.querySelector(location.hash);if(tg)setTimeout(function(){tg.scrollIntoView({behavior:'smooth',block:'center'});},400);}setTimeout(bind,350);setTimeout(bind,1600);setTimeout(bind,3200);var pg=location.pathname.split('/').pop();if(pg===''||pg==='index.html'){var f=document.createElement('iframe');f.style.cssText='position:absolute;width:2px;height:2px;opacity:0;pointer-events:none;border:0';f.src=location.origin+'/exquisite-system/';f.onload=function(){var tries=0;var iv=setInterval(function(){tries++;try{var imgs=[].slice.call(f.contentDocument.querySelectorAll('img'));var arts=[].slice.call(f.contentDocument.querySelectorAll('article'));function pick(rx){var a=arts.filter(function(x){return rx.test(x.textContent||'');})[0];return a?a.querySelector('img'):null;}var sh=pick(/Shutter systems/)||imgs.filter(function(i){return /industrial roller shutter doors/i.test(i.alt);})[0];var tk=pick(/Turn-key packages/)||imgs.filter(function(i){return /Office building with large aluminum-framed glazing/i.test(i.alt);})[0];if(sh&&tk){function split(){var c=document.createElement('div');c.className='exq-split';c.style.cssText='position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:3px;background:#0b2b33;direction:ltr';[sh,tk].forEach(function(src){var im=document.createElement('img');im.src=src.src;im.alt=src.alt;im.style.cssText='position:static;width:100%;height:100%;object-fit:cover;display:block';c.appendChild(im);});return c;}var card=document.querySelectorAll('.pl-proj')[2];if(card&&!card.querySelector('.exq-split')){var old=card.querySelector('img');if(old)old.remove();card.insertBefore(split(),card.firstChild);}document.querySelectorAll('img[src*="exquisite-aluminum-shading"]').forEach(function(old){var w=document.createElement('span');w.style.cssText='position:relative;display:block;width:100%;height:'+(old.offsetHeight||260)+'px;overflow:hidden';old.parentNode.replaceChild(w,old);w.appendChild(split());});}if(sh&&tk){clearInterval(iv);f.remove();}if(tries>12){clearInterval(iv);f.remove();}}catch(e){}},900);};document.body.appendChild(f);}}catch(e){}})();var PORTFOLIO_HEAD = /portfolio|case stud|training|معرض|دراسات الحالة|نماذج تدريبية|أعمالنا/i; var replaced = 0; document.querySelectorAll('a.card,a.stat,a.boxlink').forEach(function (a) { if (!isDemo(a)) return; var head = a.querySelector('h2,h3,h4'); var ht = head ? head.textContent : ''; if (a.classList.contains('card') && PORTFOLIO_HEAD.test(ht)) { var kind = replaced++ % 2 === 0 ? 'executed' : 'signature'; a.classList.add('pcd-replacement'); a.setAttribute('href', T[kind][3]); a.setAttribute('aria-label', T[kind][0]); a.innerHTML = '<h3>' + T[kind][0] + '</h3><p>' + T[kind][1] + '</p><span class="more">' + T[kind][2] + '</span>'; } else { a.setAttribute('href', a.classList.contains('stat') ? 'index.html' : 'contact.html'); } });
  Array.prototype.slice.call(document.querySelectorAll('.card')).forEach(function (card) {
    var links = Array.prototype.slice.call(card.querySelectorAll('a')).filter(isDemo);
    if (!links.length) return;
    var head = card.querySelector('h2,h3,h4');
    var headText = head ? head.textContent : '';
    if (card.querySelector('a[href*="shutter-gate"],a[href*="exquisite-system"]')) { links.forEach(function (a) { a.remove(); }); return; } if (card.querySelector('.browser,img,.screen')) { card.remove(); return; }
    if (PORTFOLIO_HEAD.test(headText)) {
      card.classList.add('boxwrap', 'pcd-replacement');
      card.innerHTML = boxHTML(replaced++ % 2 === 0 ? 'executed' : 'signature');
      return;
    }
    links.forEach(function (a) {
      if (a.classList.contains('box-overlay')) {
        a.setAttribute('href', 'contact.html');
        if (headText) a.setAttribute('aria-label', headText.trim());
      } else if (a.classList.contains('btn')) {
        a.setAttribute('href', WA); a.textContent = T.signature[2];
      } else { a.remove(); }
    });
  });
  document.querySelectorAll('.pcd-filter').forEach(function (el) { el.remove(); });
  Array.prototype.slice.call(document.querySelectorAll('a')).filter(isDemo).forEach(function (a) {
    if (a.closest('nav,footer,header')) { (a.closest('li') || a).remove(); return; }
    if (a.classList.contains('btn')) { a.setAttribute('href', WA); a.textContent = T.signature[2]; return; }
    if (a.classList.contains('tag') || a.classList.contains('chip')) { a.remove(); return; }
    a.setAttribute('href', WA);
    if (PORTFOLIO_HEAD.test(a.textContent)) a.textContent = T.signature[0];
  });
  document.querySelectorAll('h2,h3').forEach(function (h) {

(function(){try{var ns=document.createElement('style');ns.textContent='html,body{background:#fff7e8!important;color:#14213d!important}body::before{background:none!important}main{background:#fff7e8!important}section:not(.hero){background-color:#fff7e8!important;color:#14213d!important}.dark,.pl-dark,.pl-cream,.pl-gold{background:#fff7e8!important;color:#14213d!important}section:not(.hero) h1,section:not(.hero) h2,section:not(.hero) h3,section:not(.hero) h4,body .pl-dark h2,body .pl-cream h2,body .pl-gold h2{color:#0b1f3a!important}section:not(.hero) p,section:not(.hero) li{color:#2b3446!important}.card,.boxwrap,.stat,.pl-pack,.pl-step{background:#ffffff!important;color:#14213d!important;border:1px solid #d8c9a3!important}.card h2,.card h3,.boxwrap h3,.stat b,.pl-pack h3,.pl-step h3{color:#0b1f3a!important}.card p,.boxwrap p,.stat span,.pl-pack p,.pl-step p{color:#2b3446!important}.kicker,.eyebrow,.pl-k{color:#7a5a00!important;opacity:1!important}a{color:#0b3a6e}.btn{background:#0b1f3a!important;color:#f0d47a!important;border:1.5px solid #c9a227!important}.btn.gold,.btn-primary{background:#c9a227!important;color:#0b1f3a!important}input,textarea,select{background:#ffffff!important;color:#14213d!important;border:1px solid #cbbd97!important}footer{background:#0b1f3a!important;color:#fff7e8!important}footer p,footer li,footer span{color:#fff7e8!important}footer a{color:#f0d47a!important}body .pl-faq details{background:#ffffff!important;color:#14213d!important;border:1px solid #d8c9a3!important}body .pl-faq summary{color:#0b1f3a!important}body .pl-faq details p{color:#2b3446!important}body .pl-card .cap,body .pl-card .cap p{color:#ffffff!important}body .pl-card .cap h3{color:#f0d47a!important}header{padding:14px 4%!important;gap:20px!important}.logo-img{width:min(470px,82vw)!important;max-width:82vw!important;height:auto!important}header nav{display:flex!important;flex-wrap:wrap!important;gap:10px!important;justify-content:flex-end!important}header nav a{background:#000000!important;color:#f0d47a!important;border:1.5px solid #c9a227!important;border-radius:999px!important;padding:13px 22px!important;font-size:19px!important;font-weight:800!important;letter-spacing:.3px!important;text-shadow:none!important;box-shadow:0 6px 18px rgba(0,0,0,.35)!important}header nav a:hover,header nav a.active{background:#000000!important;color:#ffe9a8!important;border-color:#ffe9a8!important;box-shadow:0 0 0 2px rgba(255,233,168,.35),0 8px 22px rgba(0,0,0,.4)!important}@media(max-width:760px){.logo-img{width:min(360px,86vw)!important}header nav{justify-content:center!important}header nav a{font-size:17px!important;padding:11px 18px!important}}';document.head.appendChild(ns);}catch(e){}})();    if (/live case studies|case studies|portfolio|دراسات حالة|دراسة حالة|أعمالنا|معرض الأعمال/i.test(h.textContent) &&
        !h.closest('.pcd-replacement')) {
      var sec = h.closest('section');
      h.textContent = T.executed[0];
    }
  });
  document.querySelectorAll('p.lead,.lead,.pcd-intro').forEach(function (p) {
    if (/349|training|case stud|portfolio|تدريب|معرض|دراسة/.test(p.textContent)) p.textContent = T.lead;
  });
  document.querySelectorAll('h1,h2').forEach(function (h) {
    if (/349/.test(h.textContent)) h.textContent = T.executed[0] + ' - ' + T.signature[0];
  });
  document.querySelectorAll('.stats,.pcd-stats').forEach(function (g) { if (!/349|500|Search|بحث|tier|مستويات/i.test(g.textContent)) return; var L = ar ? [['3','مشاريع منفذة ومتاحة','index.html'],['6','نماذج مميزة عند الطلب',WA],['EN+AR','لغتان متساويتان','../index.html'],['5','مستويات أسعار','packages.html']] : [['3','Live executed projects','index.html'],['6','Signature demos on request',WA],['EN+AR','Equal languages','ar/index.html'],['5','Price tiers','packages.html']]; g.innerHTML = L.map(function (x) { return '<a class="stat boxlink" href="' + x[2] + '"><b>' + x[0] + '</b><span>' + x[1] + '</span></a>'; }).join(''); }); document.querySelectorAll('.stat').forEach(function (s) {
    if (/349/.test(s.textContent)) s.innerHTML = '<b>3</b><span>' + T.live + '</span>';
    else if (/\b500\b/.test(s.textContent)) s.innerHTML = '<b>6</b><span>' + T.demos + '</span>';
  });
  document.querySelectorAll('.tag,.chip').forEach(function (t) {
    if (/349|portfolio|tier|training|معرض|مستويات/i.test(t.textContent)) t.remove();
  });
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function (n) {
    if (/ثلاثمئة|three hundred forty/i.test(n.nodeValue)) { n.nodeValue = T.lead; } else if (!n.parentElement.closest('.pcd-replacement') && /349|training portfolio|معرض تدريبي|24\s*(years|عام)/.test(n.nodeValue)) {
      n.nodeValue = n.nodeValue.replace(/349/g, '3')
        .replace(/training portfolio/gi, 'signature demos on request')
        .replace(/معرض تدريبي/g, 'نماذج مميزة عند الطلب').replace(/\b24(\+?\s*(?:years|yrs))/gi, '25$1').replace(/24\s*عام/g, '25 عام');
    }
  });
  document.querySelectorAll('meta[content]').forEach(function (meta) {
    var c = meta.getAttribute('content');
    if (c && /349/.test(c)) meta.setAttribute('content', T.lead);
  });
  document.querySelectorAll('img.logo-img').forEach(function (img) { var s = document.createElement('span'); s.className = 'pcd-logo-text'; s.innerHTML = '<b>PCD</b><span>Premium Corporate Digital<small>Corporate Websites - Executive Branding</small></span>'; img.replaceWith(s); }); document.querySelectorAll('a').forEach(function (a) { var h = a.getAttribute('href'); if (!h || h === '#' || /^javascript:/i.test(h)) a.setAttribute('href', 'contact.html'); }); var filledOrphan = false;
  function restoreExecuted() { var grids = Array.prototype.slice.call(document.querySelectorAll('.grid')); var grid = grids.filter(function (g) { return g.querySelector('a[href*="shutter-gate"]') && g.querySelector('a[href*="exquisite-system"]'); })[0]; if (!grid || grid.dataset.pcdKasem) return; grid.dataset.pcdKasem = '1'; var exLink = grid.querySelector('a[href*="exquisite-system"]'); var exCard = exLink.closest('.card,.boxwrap,article,li') || grid.children[1]; var exImg = exCard && exCard.querySelector('img'); if (exImg) { exImg.src = (ar ? '../assets/' : 'assets/') + 'exquisite-aluminum-shading.svg'; exImg.alt = ar ? 'إكويزيت — أنظمة ألمنيوم وتظليل وستائر رولر' : 'Exquisite — Aluminum systems and Shading and roller blinds'; } var exP = exCard && exCard.querySelector('p'); if (exP) exP.textContent = ar ? 'أنظمة ألمنيوم وتظليل وستائر رولر لمبانٍ سكنية وتجارية.' : 'Aluminum systems, shading and roller blinds for residential and commercial buildings.'; var cards = Array.prototype.slice.call(document.querySelectorAll('.card,.boxwrap,article')); var kasem = cards.filter(function (c) { return c.parentElement && c.parentElement.classList.contains('grid') && c.querySelector('img') && /Executive Portfolio|Kasem Saied|قاسم سعيد/.test(c.textContent); })[0]; if (!kasem && exCard) kasem = exCard.cloneNode(true); if (!kasem) return; if (kasem.tagName === 'A') { var wrap = document.createElement('article'); wrap.className = kasem.className; if (kasem.parentNode) kasem.parentNode.removeChild(kasem); kasem = wrap; } kasem.classList.add('pcd-kasem-personal'); var href = ar ? '../../executive.html' : '../executive.html'; kasem.innerHTML = '<a class="shot-link" href="' + href + '" target="_blank" rel="noopener"><img style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:top;border-radius:12px" src="https://s0.wp.com/mshots/v1/https%3A%2F%2Fkasemsaied.github.io%2Fkasem-portfolio%2Fexecutive.html?w=720" alt="' + (ar ? 'الموقع الشخصي لقاسم سعيد — دعم موثوق لرؤساء مجالس الإدارة والرؤساء التنفيذيين والمؤسسين' : 'Kasem Saied personal website — Trusted support for Chairmen, CEOs and Founders') + '" loading="lazy"></a><h3><a class="title-link" href="' + href + '" target="_blank" rel="noopener">' + (ar ? 'قاسم سعيد — الموقع الشخصي' : 'Kasem Saied — Personal Website') + '</a></h3><p>' + (ar ? 'ملف تنفيذي: دعم موثوق لرؤساء مجالس الإدارة والرؤساء التنفيذيين والمؤسسين، بخبرة 25 عامًا.' : 'Executive profile — trusted support for Chairmen, CEOs & Founders, with 25 years of experience.') + '</p>'; grid.insertBefore(kasem, grid.firstChild); } restoreExecuted(); function balance() {
    document.querySelectorAll('.grid').forEach(function (grid) {
      var kids = Array.prototype.slice.call(grid.children);
      kids.forEach(function (c) { c.classList.remove('pcd-orphan'); });
      if (!kids.length) {
        if (!grid.dataset.pcdFilled) {
          grid.dataset.pcdFilled = '1';
          ['executed', 'signature', 'assess'].forEach(function (k) { grid.appendChild(makeBox(k)); });
        }
        return;
      }
      if (grid.querySelector('a[href*="executive.html"]')) { grid.style.gridTemplateColumns = window.innerWidth >= 900 ? 'repeat(2,minmax(0,1fr))' : ''; } var cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
      if ((kids.length === 2 || kids.length === 3) && cols >= 2 && grid.querySelector('a[href*="shutter-gate"]') && !grid.dataset.pcdSig) { grid.dataset.pcdSig = '1'; grid.appendChild(makeBox('signature')); return; } if (cols < 2 || kids.length <= cols || kids.length % cols !== 1) return;
      if (!filledOrphan && !grid.querySelector('.pcd-replacement')) {
        filledOrphan = true;
        var kinds = ['executed', 'signature', 'assess'];
        for (var i = 0; i < cols - 1; i++) grid.appendChild(makeBox(kinds[i % 3]));
      } else {
        kids[kids.length - 1].classList.add('pcd-orphan');
      }
    });
  }
  balance();
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(balance, 200); });
})();

/* PCD enrichment: wide layout + rich visual sections, EN/AR equal (2026-12-29) */
(function(){
function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f();}
ready(function(){
if(document.querySelector('.pcd-rich'))return;
if(/\/(portfolio|case-studies)\.html$/.test(location.pathname))return;
var ar=/\/ar\//.test(location.pathname)||document.documentElement.lang==='ar';
var base=ar?'../assets/':'assets/', wa=(document.querySelector('a[href*="wa.me"]')||{}).href||'contact.html';
var css=document.createElement('style');css.textContent=[
'body{background:radial-gradient(1100px 520px at 85% -5%,rgba(212,175,55,.20),transparent 60%),radial-gradient(900px 500px at 8% 18%,rgba(212,175,55,.10),transparent 55%),repeating-linear-gradient(45deg,rgba(212,175,55,.025) 0 1px,transparent 1px 26px),#070707!important;overflow-x:hidden}',
'section,.wrap,.container,main>.wrap,footer .wrap{max-width:min(1680px,96vw)!important;margin-left:auto!important;margin-right:auto!important}',
'section{padding-left:clamp(16px,2.5vw,44px)!important;padding-right:clamp(16px,2.5vw,44px)!important}',
'.hero,header.hero,section.hero{max-width:none!important;width:100%;background:linear-gradient(rgba(5,5,5,.55),rgba(5,5,5,.78)),radial-gradient(1000px 480px at 50% 0%,rgba(230,195,90,.38),transparent 62%),repeating-linear-gradient(45deg,rgba(230,195,90,.07) 0 1px,transparent 1px 30px),repeating-linear-gradient(-45deg,rgba(230,195,90,.05) 0 1px,transparent 1px 30px),linear-gradient(135deg,#241a05,#070707 55%,#2b1f06)!important}',
'.grid,.stats,.homecards,.cards,.row,.inner,.case,.founder{max-width:min(1680px,96vw)!important;margin-left:auto!important;margin-right:auto!important}.grid{align-items:stretch!important}.grid>*{height:100%}.card,.box,.tile{height:100%}',
'img{max-width:100%}',
'.pcd-rich{max-width:min(1680px,96vw);margin:0 auto;padding:clamp(28px,4vw,64px) clamp(16px,2.5vw,44px);color:#f3ead2;font-family:inherit}',
'.pcd-rich h2{color:#7a5a00;font-size:clamp(26px,3.4vw,44px);margin:34px 0 8px;text-align:center}',
'.pcd-rich .sub{text-align:center;opacity:.88;max-width:900px;margin:0 auto 22px;line-height:1.8}',
'.pcd-trust{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin:6px 0 10px;align-items:stretch}',
'.pcd-trust div,.pcd-card,.pcd-pack,.pcd-faq details{background:linear-gradient(160deg,rgba(212,175,55,.14),#ffffff);border:1px solid rgba(212,175,55,.45);border-radius:18px;padding:20px;height:100%;box-sizing:border-box}',
'.pcd-trust b{display:block;color:#7a5a00;font-size:22px;text-align:center}.pcd-trust span{display:block;text-align:center;line-height:1.6}',
'.pcd-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch}',
'.pcd-card{text-align:center}.pcd-card .ic{font-size:42px;line-height:1.2}.pcd-card h3,.pcd-pack h3{color:#7a5a00;margin:8px 0}.pcd-card p,.pcd-pack p{line-height:1.75;opacity:.92}',
'.pcd-card img{width:100%;height:210px;object-fit:cover;object-position:top;border-radius:12px;border:1px solid rgba(212,175,55,.4);display:block;background:#111}',
'.pcd-time{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;align-items:stretch}',
'.pcd-time div{text-align:center;padding:26px 14px 18px;background:#ffffff;border:1px solid rgba(212,175,55,.4);border-radius:16px;height:100%;box-sizing:border-box;line-height:1.7}',
'.pcd-time b{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:0 auto 10px;border-radius:50%;background:linear-gradient(145deg,#f0d47a,#b8912f);color:#171106;font-size:20px}',
'.pcd-packs{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;align-items:stretch}.pcd-pack{text-align:center}.pcd-pack .pr{color:#fff;font-size:20px;font-weight:700}',
'.pcd-faq{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}.pcd-faq summary{cursor:pointer;color:#7a5a00;font-weight:700;line-height:1.7}.pcd-faq p{line-height:1.8}',
'.pcd-quote{text-align:center;font-size:clamp(18px,2.2vw,26px);line-height:1.9;background:linear-gradient(160deg,rgba(212,175,55,.16),transparent);border:1px dashed rgba(212,175,55,.6);border-radius:20px;padding:30px}',
'.pcd-cta{display:inline-block;background:linear-gradient(145deg,#f0d47a,#c49a35);color:#171106!important;font-weight:800;padding:13px 26px;border-radius:999px;text-decoration:none;margin:6px}',
'@media(max-width:1100px){.pcd-trust,.pcd-time,.pcd-packs{grid-template-columns:repeat(2,1fr)}.pcd-grid{grid-template-columns:repeat(2,1fr)}}',
'@media(max-width:640px){.pcd-trust,.pcd-time,.pcd-packs,.pcd-grid,.pcd-faq{grid-template-columns:1fr}.pcd-card img{height:190px}section{padding-left:16px!important;padding-right:16px!important}}'
].join('\n');document.head.appendChild(css);
var T=ar?{
trust:[['3','مواقع حية ثنائية اللغة'],['EN + AR','العربية والإنجليزية بجودة متساوية'],['الرياض','حضور سعودي ومسؤولية واضحة'],['واتساب','طلب مباشر ورد واضح'],['ما بعد الإطلاق','دعم وتقارير وتحسين مستمر']],
secH:'قطاعات نخدمها',secS:'حضور رقمي يليق بالشركات الصناعية والتجارية والمكاتب التنفيذية في السعودية.',
sec:[['⚙️','الهندسة والمقاولات','مشاريع وقدرات واعتمادات تظهر بثقة قبل الاجتماع الأول.'],['🏭','الصناعة والتصنيع','منتجات وخطوط إنتاج وفروع بصفحات عربية وإنجليزية متساوية.'],['⇄','التجارة والتوزيع','كتالوجات ووكالات وقنوات تواصل واضحة للعملاء والشركاء.'],['◆','التنفيذيون والمكاتب الخاصة','ملفات قيادية راقية تحفظ الخصوصية وتبني الثقة.'],['⚖️','القانون والاستشارات','خدمات وخبرات بصياغة دقيقة ومظهر مؤسسي هادئ.'],['⛟','اللوجستيات والخدمات','أسطول وتغطية وعمليات تشرح قدرتك في ثوانٍ.']],
projH:'مشاريع منفذة',projS:'ثلاثة مواقع حية منفذة، وستة نماذج مميزة تُشارك عند الطلب عبر واتساب — لا يوجد معرض تدريبي عام.',
proj:[['Kasem Saied','الموقع الشخصي التنفيذي — دعم موثوق لرؤساء مجالس الإدارة والرؤساء التنفيذيين والمؤسسين.','https://s0.wp.com/mshots/v1/https%3A%2F%2Fkasemsaied.github.io%2Fkasem-portfolio%2F?w=900'],['Shutter Gate','شركة صناعية — مشاريع وفروع، باللغتين.','https://s0.wp.com/mshots/v1/https%3A%2F%2Fkasemsaied.github.io%2Fkasem-portfolio%2Fshutter-gate%2F?w=900'],['Exquisite System','أنظمة ألمنيوم وتظليل وستائر رول للمباني السكنية والتجارية.',base+'exquisite-aluminum-shading.svg']],
demo:'اطلب النماذج المميزة عبر واتساب',
procH:'رحلة العمل',proc:['اكتشاف وتقييم مجاني','استراتيجية ومحتوى باللغتين','تصميم وبناء','مراجعة وإطلاق','دعم ونمو بعد الإطلاق'],
packH:'الباقات باختصار',packS:'أسعار واضحة من البداية — التفاصيل الكاملة في صفحة الباقات.',packs:[['Starter','5,000 ر.س'],['Executive','10,000 ر.س'],['Corporate','20,000 ر.س'],['Premium','من 45,000 ر.س'],['Enterprise','من 90,000 ر.س']],packBtn:'عرض الباقات',
faqH:'أسئلة شائعة',faq:[['هل العربية مساوية للإنجليزية فعلًا؟','نعم — نفس الصفحات والمحتوى والجودة في اللغتين، وليست ترجمة مختصرة.'],['كم يستغرق بناء الموقع؟','يعتمد على النطاق، ونلتزم بجدول واضح من البداية دون مفاجآت.'],['هل توجد نماذج إضافية؟','نعم، ستة نماذج مميزة تُشارك عند الطلب عبر واتساب.'],['ماذا بعد الإطلاق؟','نسخ احتياطي وأمان وتقارير شهرية وتحسين مستمر ضمن خدمة ما بعد الإطلاق.']],
quoteH:'شهادات العملاء',quote:'مكان مخصص لشهادات العملاء — سننشر هنا شهادات حقيقية بأسماء أصحابها عند توفرها، دون أي شهادات مختلقة.',
cta:'ابدأ بتقييم مجاني'}
:{
trust:[['3','Live bilingual websites'],['EN + AR','Arabic and English, equal quality'],['Riyadh','Saudi presence, clear accountability'],['WhatsApp','Direct request, clear reply'],['After-service','Support, reports & continuous improvement']],
secH:'Sectors We Serve',secS:'A digital presence worthy of Saudi industrial and trading companies and executive offices.',
sec:[['⚙️','Engineering & Contracting','Projects, capability and credentials that build trust before the first meeting.'],['🏭','Industry & Manufacturing','Products, production lines and branches — equal Arabic and English pages.'],['⇄','Trading & Distribution','Catalogues, agencies and clear channels for clients and partners.'],['◆','Executives & Private Offices','Refined leadership profiles that protect privacy and build trust.'],['⚖️','Law & Advisory','Services and expertise in precise wording and a calm corporate look.'],['⛟','Logistics & Services','Fleet, coverage and operations that explain your capability in seconds.']],
projH:'Executed Projects',projS:'3 live executed projects, plus 6 signature demos shared on request via WhatsApp — there is no public training portfolio.',
proj:[['Kasem Saied','Executive personal website — trusted support for Chairmen, CEOs and Founders.','https://s0.wp.com/mshots/v1/https%3A%2F%2Fkasemsaied.github.io%2Fkasem-portfolio%2F?w=900'],['Shutter Gate','Industrial company website — projects and branches, both languages.','https://s0.wp.com/mshots/v1/https%3A%2F%2Fkasemsaied.github.io%2Fkasem-portfolio%2Fshutter-gate%2F?w=900'],['Exquisite System','Aluminum systems, shading and roller blinds for residential and commercial buildings.',base+'exquisite-aluminum-shading.svg']],
demo:'Request signature demos on WhatsApp',
procH:'How We Work',proc:['Discovery & free assessment','Strategy & bilingual content','Design & build','Review & launch','After-service & growth'],
packH:'Packages at a Glance',packS:'Clear prices from the start — full details on the Packages page.',packs:[['Starter','SAR 5,000'],['Executive','SAR 10,000'],['Corporate','SAR 20,000'],['Premium','from SAR 45,000'],['Enterprise','from SAR 90,000']],packBtn:'View packages',
faqH:'Frequently Asked Questions',faq:[['Is Arabic truly equal to English?','Yes — the same pages, content and quality in both languages, never a shortened translation.'],['How long does a website take?','It depends on scope, with a clear schedule agreed from the start and no surprises.'],['Are more demos available?','Yes — 6 signature demos are shared on request via WhatsApp.'],['What happens after launch?','Backups, security, monthly reports and continuous improvement under after-service care.']],
quoteH:'Client Testimonials',quote:'Reserved for client testimonials — real, named testimonials will be published here as they are received. No invented quotes.',
cta:'Start with a free assessment'};
var s=document.createElement('section');s.className='pcd-rich';s.setAttribute('aria-label',T.secH);
s.innerHTML='<div class="pcd-trust">'+T.trust.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div>'
+'<h2>'+T.secH+'</h2><p class="sub">'+T.secS+'</p><div class="pcd-grid">'+T.sec.map(function(x){return '<div class="pcd-card"><div class="ic">'+x[0]+'</div><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div>';}).join('')+'</div>'
+'<h2>'+T.projH+'</h2><p class="sub">'+T.projS+'</p><div class="pcd-grid">'+T.proj.map(function(p){return '<div class="pcd-card"><img loading="lazy" src="'+p[2]+'" alt="'+p[0]+'"><h3>'+p[0]+'</h3><p>'+p[1]+'</p></div>';}).join('')+'</div>'
+'<p style="text-align:center"><a class="pcd-cta" href="'+wa+'">'+T.demo+'</a></p>'
+'<h2>'+T.procH+'</h2><div class="pcd-time">'+T.proc.map(function(p,i){return '<div><b>'+(i+1)+'</b>'+p+'</div>';}).join('')+'</div>'
+'<h2>'+T.packH+'</h2><p class="sub">'+T.packS+'</p><div class="pcd-packs">'+T.packs.map(function(p){return '<div class="pcd-pack"><h3>'+p[0]+'</h3><p class="pr">'+p[1]+'</p></div>';}).join('')+'</div>'
+'<p style="text-align:center"><a class="pcd-cta" href="packages.html">'+T.packBtn+'</a><a class="pcd-cta" href="'+wa+'">WhatsApp</a></p>'
+'<h2>'+T.faqH+'</h2><div class="pcd-faq">'+T.faq.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';}).join('')+'</div>'
+'<h2>'+T.quoteH+'</h2><div class="pcd-quote">'+T.quote+'<br><a class="pcd-cta" href="'+wa+'">'+T.cta+'</a></div>';
var foot=document.querySelector('footer');
if(foot&&foot.parentNode)foot.parentNode.insertBefore(s,foot);else document.body.appendChild(s);
});
})();

/* PCD polish 2026-12-29: softer brightness, balanced industries grid, sector icons, clickable home stats/sectors (EN+AR) */
(function(){if(window.__pcdPolish)return;window.__pcdPolish=1;
function run(){
var ar=/\/ar\//.test(location.pathname),page=(location.pathname.split('/').pop()||'index.html');
var st=document.createElement('style');st.textContent=[
'body{background:#e7dbc0!important}',
'section:not(.hero):not(.page-hero),.subhero{background:#e7dbc0!important}',
'.tile,.card,.boxwrap,.pl-card,.pl-proj,.pl-pack,.pcd-card,.pcd-pack,.pcd-trust div,.pcd-time div{background:#f2e9d3!important;box-shadow:0 8px 22px rgba(90,70,30,.13)!important}',
'.hero,.page-hero{filter:brightness(.94)}',
'header .logo-img,header img{filter:brightness(.95)}',
'.tile h3{display:flex;align-items:center;gap:11px;text-align:start}',
'.pcd-sec-ic{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:14px;font-size:24px;line-height:1;background:linear-gradient(145deg,#122a4d,#0b1f3a);border:1px solid #c9a227;box-shadow:0 6px 14px rgba(11,31,58,.28)}',
'.tile:hover .pcd-sec-ic{transform:translateY(-2px) scale(1.06)}',
'.pcd-sec-ic{transition:transform .3s ease}',
'.stat,.pcd-trust div{cursor:pointer}',
'.stat:hover,.pcd-trust div:hover{outline:2px solid #c9a227;outline-offset:2px}',
'@media(min-width:1001px){.pcd-ind-grid{grid-template-columns:repeat(4,1fr)!important}}',
'@media(min-width:641px) and (max-width:1000px){.pcd-ind-grid{grid-template-columns:repeat(3,1fr)!important}}',
'@media(max-width:640px){.pcd-ind-grid{grid-template-columns:repeat(2,1fr)!important}.pcd-sec-ic{width:38px;height:38px;font-size:20px}}'
].join('\n');document.head.appendChild(st);
var icons=[[/Engineering|الهندسة/,'🏗️'],[/Industrial|Industry|الصناعة/,'🏭'],[/Trading|التجارية|التجارة/,'🤝'],[/Executive|التنفيذية|التنفيذيون/,'👔'],[/Family|المكاتب الاستثمارية|المكاتب الخاصة/,'🏛️'],[/Real Estate|العقاري/,'🏢'],[/Consulting|الاستشارات/,'📊'],[/Law|Legal|المحاماة|القانون/,'⚖️'],[/Logistics|اللوجستيات/,'🚚'],[/Professional|المهنية/,'📋'],[/Healthcare|Clinics|الرعاية الصحية/,'🩺'],[/Education|التعليم/,'🎓'],[/Executed|المشاريع المنفذة|مشاريع منفذة/,'🏆']];
function iconFor(t){for(var i=0;i<icons.length;i++)if(icons[i][0].test(t))return icons[i][1];return '◆';}
/* Industries: balanced 4x3 grid (Healthcare/Executed fill the last row, no gap), icon aligned with each sector name */
document.querySelectorAll('.tile').forEach(function(tile){
 var h=tile.querySelector('h3');if(!h)return;
 if(tile.parentElement)tile.parentElement.classList.add('pcd-ind-grid');
 if(!h.querySelector('.pcd-sec-ic')){var s=document.createElement('span');s.className='pcd-sec-ic';s.setAttribute('aria-hidden','true');s.textContent=iconFor(h.textContent);h.insertBefore(s,h.firstChild);}
 if(/Executed|المشاريع المنفذة/.test(h.textContent))tile.setAttribute('href','index.html#executed-projects');
});
/* Anchor for Executed Projects on home */
document.querySelectorAll('h2').forEach(function(h){if(/^(Executed Projects|مشاريع منفذة)$/.test(h.textContent.trim())){h.id='executed-projects';h.style.scrollMarginTop='110px';}});
if(location.hash==='#executed-projects'){var tg=document.getElementById('executed-projects');if(tg)setTimeout(function(){tg.scrollIntoView({behavior:'smooth',block:'start'});},350);}
/* Home stat boxes -> right place */
var waEl=document.querySelector('a[href*="wa.me"]');var wa=waEl?waEl.href:'contact.html';
function statDest(t){
 if(/Live bilingual|مواقع حية/.test(t))return 'index.html#executed-projects';
 if(/EN \+ AR|Arabic and English|العربية والإنجليزية/.test(t))return ar?'../index.html':'ar/index.html';
 if(/Riyadh|الرياض/.test(t))return 'contact.html';
 if(/WhatsApp|واتساب/.test(t))return wa;
 if(/After|ما بعد الإطلاق|الدعم/.test(t))return 'process.html';
 return null;}
document.querySelectorAll('.stat,.pcd-trust div').forEach(function(el){
 if(el.closest('a')||el.dataset.pcdStat)return;var d=statDest(el.textContent);if(!d)return;
 el.dataset.pcdStat='1';el.setAttribute('role','link');el.tabIndex=0;
 el.addEventListener('click',function(){location.href=d;});
 el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();location.href=d;}});
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,60);});else setTimeout(run,60);
})();

/* PCD polish 2: bigger sharper logo; top stat boxes brown-black, gold writing, clickable EN+AR */
(function(){
function run(){
var ar=/\/ar\//.test(location.pathname);
if(!document.getElementById('pcd-polish2')){var st=document.createElement('style');st.id='pcd-polish2';st.textContent=[
'header .logo-img,header .logo img,header a img{width:385px!important;max-width:385px!important;height:auto!important;max-height:96px!important;object-fit:contain;image-rendering:auto;filter:contrast(1.09) saturate(1.14) brightness(1.03) drop-shadow(0 4px 10px rgba(0,0,0,.45))!important}',
'@media(max-width:900px){header .logo-img,header .logo img,header a img{width:300px!important;max-width:72vw!important}}',
'.pcd-trust div,.stat{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;border:1px solid #c9a227!important;border-radius:16px!important;color:#e9c766!important;box-shadow:0 10px 24px rgba(20,12,2,.45)!important;cursor:pointer;transition:transform .25s ease,box-shadow .25s ease}',
'.pcd-trust div b,.pcd-trust div strong,.stat b,.stat strong,.stat .num{color:#f3d27a!important}',
'.pcd-trust div span,.pcd-trust div small,.stat span,.stat small{color:#d9b95c!important}',
'.pcd-trust div:hover,.stat:hover{transform:translateY(-3px);box-shadow:0 16px 30px rgba(20,12,2,.55),0 0 0 2px #e9c766!important}'
].join('\n');document.head.appendChild(st);}
var waEl=document.querySelector('a[href*="wa.me"]');var wa=waEl?waEl.href:'contact.html';
function dest(t){
 if(/Live bilingual|مواقع حية/.test(t)||/^\s*3\b/.test(t))return 'index.html#executed-projects';
 if(/EN \+ AR|Arabic and English|العربية والإنجليزية/.test(t))return ar?'../index.html':'ar/index.html';
 if(/Riyadh|الرياض/.test(t))return 'contact.html';
 if(/WhatsApp|واتساب/.test(t))return wa;
 if(/After|ما بعد الإطلاق|الدعم|خدمة ما بعد/.test(t))return 'process.html';
 return null;}
document.querySelectorAll('.pcd-trust div,.stat').forEach(function(el){
 if(el.closest('a')||el.dataset.pcdStat2)return;var d=dest(el.textContent);if(!d)return;
 el.dataset.pcdStat2='1';el.setAttribute('role','link');el.tabIndex=0;el.title=el.textContent.trim();
 el.addEventListener('click',function(){location.href=d;});
 el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();location.href=d;}});
});
}
[60,500,1400,3000].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){[60,500,1400].forEach(function(ms){setTimeout(run,ms);});});
})();

/* PCD polish 3: exact live thumbnails; How We Work / Packages / FAQ boxes brown-black gold clickable EN+AR */
(function(){
var BOX='.pcd-time div,.pl-step,.step-card,.process-step,.pl-pack,.pcd-pack,.package-card,.pl-faq,.faq-item,.faq details,.pcd-faq details,details.faq';
function run(){
if(!document.getElementById('pcd-polish3')){var st=document.createElement('style');st.id='pcd-polish3';st.textContent=[
BOX+'{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;border:1px solid #c9a227!important;border-radius:16px!important;color:#e9c766!important;box-shadow:0 10px 24px rgba(20,12,2,.45)!important;cursor:pointer;transition:transform .25s ease,box-shadow .25s ease}',
'.pcd-time div *,.pl-step *,.step-card *,.process-step *,.pl-pack *,.pcd-pack *,.package-card *,.pl-faq *,.faq-item *,.faq details *,.pcd-faq details *,details.faq *{color:#e9c766!important}',
'.pl-pack h3,.pcd-pack h3,.pl-faq summary,.faq-item h3,.faq summary{color:#f3d27a!important}',
BOX.split(',').map(function(s){return s+':hover';}).join(',')+'{transform:translateY(-3px);box-shadow:0 16px 30px rgba(20,12,2,.55),0 0 0 2px #e9c766!important}',
'.pl-proj img,.proj img{object-fit:cover!important;object-position:top center!important}'
].join('\n');document.head.appendChild(st);}
/* Exact live-page screenshot thumbnails (fresh mshots, no cached 404 / illustration) */
var shots=[[/Shutter Gate|بوابة الشتر/i,'https://s0.wp.com/mshots/v1/https%3A%2F%2Fkasemsaied.github.io%2Fshutter-gate%2F%3Fv%3D20261229?w=900','https://kasemsaied.github.io/shutter-gate/'],[/Exquisite|إكسكويزيت|اكسكويزيت/i,'https://s0.wp.com/mshots/v1/https%3A%2F%2Fkasemsaied.github.io%2Fexquisite-system%2F%3Fv%3D20261229?w=900','https://kasemsaied.github.io/exquisite-system/']];
document.querySelectorAll('img').forEach(function(img){
 var card=img.closest('.pl-proj,.proj,.pcd-card');var label=(img.alt||'')+' '+((card&&card.textContent)||'');
 shots.forEach(function(s){if(s[0].test(label)&&img.dataset.pcdShot!==s[2]){img.dataset.pcdShot=s[2];img.src=s[1];var a=img.closest('a');if(a)a.href=s[2];}});
});
document.querySelectorAll('.pl-proj,.proj,.pcd-card').forEach(function(card){
 shots.forEach(function(s){if(s[0].test(card.textContent)){card.querySelectorAll('a').forEach(function(a){if(/shutter|exquisite|mshots/i.test(a.href))a.href=s[2];});}});
});
var waEl=document.querySelector('a[href*="wa.me"]');var wa=waEl?waEl.href:'contact.html';
var onPackages=/packages\.html/.test(location.pathname);
function bind(sel,dest,flag){document.querySelectorAll(sel).forEach(function(el){
 if(el.dataset[flag])return;el.dataset[flag]='1';el.setAttribute('role','link');el.tabIndex=0;
 el.addEventListener('click',function(e){if(e.target.closest('a,summary,button'))return;location.href=typeof dest==='function'?dest(el):dest;});
 el.addEventListener('keydown',function(e){if(e.key==='Enter'){location.href=typeof dest==='function'?dest(el):dest;}});
});}
bind('.pcd-time div,.pl-step,.step-card,.process-step','process.html','pcdWork');
bind('.pl-pack,.pcd-pack,.package-card',function(){return onPackages?wa:'packages.html';},'pcdPack');
/* FAQ: toggle open/close */
document.querySelectorAll('.pl-faq,.faq-item,.faq details,.pcd-faq details,details.faq').forEach(function(el){
 if(el.dataset.pcdFaq)return;el.dataset.pcdFaq='1';el.style.cursor='pointer';
 el.addEventListener('click',function(e){if(e.target.closest('a'))return;if(el.tagName==='DETAILS')return;var d=el.querySelector('details');if(d&&e.target!==d.querySelector('summary'))d.open=!d.open;else el.classList.toggle('open');});
});
}
[60,500,1400,3000].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){[60,500,1400].forEach(function(ms){setTimeout(run,ms);});});
})();

/* PCD polish 4: Behind PCD smaller box/photo, larger label, gold-cream pills EN+AR */
(function(){
function run(){
if(!document.getElementById('pcd-polish4')){var st=document.createElement('style');st.id='pcd-polish4';st.textContent=[
'.pcd-behind{max-width:1160px!important;margin-left:auto!important;margin-right:auto!important;padding:26px 34px!important}',
'.pcd-behind img{width:270px!important;max-width:270px!important;height:330px!important;object-fit:cover!important;object-position:top center!important}',
'.pcd-behind-label{font-size:23px!important;letter-spacing:.34em!important;font-weight:800!important;color:#f3d27a!important}',
'.pcd-behind h2{font-size:clamp(34px,4vw,52px)!important;margin:8px 0!important}',
'.pcd-behind .pill,.pcd-behind .chip,.pcd-behind .tag,.pcd-behind li,.pcd-behind .pcd-pill{color:#f7e7b8!important;background:rgba(201,162,39,.18)!important;border:1px solid #c9a227!important}',
'@media(max-width:760px){.pcd-behind img{width:210px!important;max-width:210px!important;height:260px!important}.pcd-behind-label{font-size:18px!important}}'
].join('\n');document.head.appendChild(st);}
document.querySelectorAll('p,span,div,h2,h3').forEach(function(el){
 if(el.children.length)return;var t=el.textContent.trim();
 if(/^(BEHIND PCD|خلف PCD|من خلف PCD|وراء PCD)$/i.test(t)){
  el.classList.add('pcd-behind-label');
  var box=el.closest('section,article,div');
  while(box&&!box.querySelector('img'))box=box.parentElement;
  if(box)box.classList.add('pcd-behind');
  var scope=box||document;
  scope.querySelectorAll('span,li').forEach(function(p){
   if(p.children.length||p===el)return;var pt=p.textContent.trim();
   if(pt.length>3&&pt.length<60&&/Riyadh|Arabic|English|accountable|Support|Chairman|Confidentiality|Amanah|الرياض|العربية|الإنجليزية|الدعم|الأمانة|السرية/.test(pt))p.classList.add('pcd-pill');
  });
 }
});
}
[60,500,1400,3000].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){[60,500,1400].forEach(function(ms){setTimeout(run,ms);});});
})();

/* PCD polish 5: KS beige/gold diamond pattern identity EN+AR all pages; boxes stay brown-black gold */
(function(){
function run(){
if(document.getElementById('pcd-polish5'))return;var st=document.createElement('style');st.id='pcd-polish5';st.textContent=[
'body,section:not(.hero):not(.page-hero),.subhero{background-color:#efe3c8!important;background-image:linear-gradient(45deg,rgba(176,141,62,.14) 25%,transparent 25%,transparent 75%,rgba(176,141,62,.14) 75%),linear-gradient(-45deg,rgba(176,141,62,.14) 25%,transparent 25%,transparent 75%,rgba(176,141,62,.14) 75%),linear-gradient(45deg,rgba(255,252,240,.5) 25%,transparent 25%,transparent 75%,rgba(255,252,240,.5) 75%)!important;background-size:34px 34px,34px 34px,34px 34px!important;background-position:0 0,17px 17px,17px 0!important}',
'.pcd-trust div,.stat,.pcd-time div,.pl-step,.pl-pack,.pcd-pack,.pl-faq,.faq-item,.faq details,.pcd-faq details{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;color:#e9c766!important;border:1px solid #c9a227!important}'
].join('\n');document.head.appendChild(st);
}
[60,600,1600].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,60);});
})();

/* PCD polish 6: FAQ Before you ask brown-black, gold question, cream answer EN+AR */
(function(){function run(){if(document.getElementById('pcd-polish6'))return;var st=document.createElement('style');st.id='pcd-polish6';st.textContent=[
'details{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;border:1px solid #c9a227!important;border-radius:16px!important;color:#f7e7b8!important;box-shadow:0 10px 24px rgba(20,12,2,.45)!important}',
'details summary{color:#f3d27a!important;font-weight:700;cursor:pointer}',
'details p,details div,details li,details span{color:#f7e7b8!important}',
'details:hover{box-shadow:0 16px 30px rgba(20,12,2,.55),0 0 0 2px #e9c766!important}'
].join('\n');document.head.appendChild(st);}
[60,600,1600].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,60);});})();

/* PCD polish 7: Services/Industries/Executed/Signature/Why/Process/Packages/Blog/Free Assessment boxes brown-black gold, right page EN+AR */
(function(){function run(){
if(!document.getElementById('pcd-polish7')){var st=document.createElement('style');st.id='pcd-polish7';st.textContent=[
'a.card,.card,.boxwrap,.pcd-card,.tile{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;border:1px solid #c9a227!important;color:#f7e7b8!important;box-shadow:0 10px 24px rgba(20,12,2,.45)!important}',
'a.card *,.card *,.boxwrap *,.pcd-card *,.tile *{color:#f7e7b8!important}',
'a.card h3,.card h3,.boxwrap h3,.pcd-card h3,.tile h3{color:#f3d27a!important}',
'a.card:hover,.card:hover,.boxwrap:hover,.tile:hover{box-shadow:0 16px 30px rgba(20,12,2,.55),0 0 0 2px #e9c766!important}'
].join('\n');document.head.appendChild(st);}
var waEl=document.querySelector('a[href*="wa.me"]');var wa=waEl?waEl.href:'contact.html';
var map=[[/^Services$|خدماتنا|الخدمات/,'services.html'],[/^Industries$|القطاعات/,'industries.html'],[/Executed Projects|المشاريع المنفذة/,'index.html#executed-projects'],[/Signature|التوقيع|العروض الخاصة/,'__WA__'],[/Why PCD|لماذا/,'why-pcd.html'],[/Process|العملية|كيف نعمل/,'process.html'],[/^Packages$|الباقات/,'packages.html'],[/^Blog$|المدونة/,'blog.html'],[/Free Assessment|التقييم المجاني/,'contact.html']];
document.querySelectorAll('a.card,.boxwrap a,a.boxwrap').forEach(function(a){
 var h=a.querySelector('h3');var t=(h?h.textContent:a.textContent).trim();
 map.forEach(function(m){if(m[0].test(t))a.href=m[1]==='__WA__'?wa:m[1];});
});
}
[60,600,1600,3000].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){[60,600,1600].forEach(function(ms){setTimeout(run,ms);});});})();

/* PCD polish 8: A1-A3, stat 3/6/EN+AR/5, executed project boxes brown-black gold clickable EN+AR */
(function(){function run(){
if(!document.getElementById('pcd-polish8')){var st=document.createElement('style');st.id='pcd-polish8';st.textContent=[
'.pcd-darkbox{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;border:1px solid #c9a227!important;border-radius:16px!important;color:#f7e7b8!important;box-shadow:0 10px 24px rgba(20,12,2,.45)!important;cursor:pointer}',
'.pcd-darkbox *{color:#f7e7b8!important}',
'.pcd-darkbox h3,.pcd-darkbox b,.pcd-darkbox strong{color:#f3d27a!important}',
'.pcd-darkbox:hover{box-shadow:0 16px 30px rgba(20,12,2,.55),0 0 0 2px #e9c766!important}'
].join('\n');document.head.appendChild(st);}
var ar=/\/ar\//.test(location.pathname);
var waEl=document.querySelector('a[href*="wa.me"]');var wa=waEl?waEl.href:'contact.html';
function mark(el,dest){if(!el)return;el.classList.add('pcd-darkbox');if(dest&&!el.dataset.pcdDark){el.dataset.pcdDark='1';el.addEventListener('click',function(e){if(e.target.closest('a')&&el.tagName!=='A')return;if(el.tagName!=='A')location.href=dest;});}}
document.querySelectorAll('a,article,.pcd-card,.stat,.pcd-trust div').forEach(function(el){
 var t=el.textContent.trim();
 if(/^(A1|A2|A3)\b/.test(t)||/Clear response times|Backup, security|Monthly report|أوقات استجابة|النسخ الاحتياطي|التقرير الشهري/.test(t))mark(el,el.tagName==='A'?null:'process.html');
 if(/^(3 Live|6 Signature|EN\+AR|5 Price|3 مشاريع|6 عروض|5 باقات|5 مستويات)/.test(t))mark(el,null);
});
var proj=[[/Kasem Saied|قاسم سعيد/,'https://kasemsaied.github.io/kasem-portfolio/'],[/Shutter Gate|بوابة الشتر/,'https://kasemsaied.github.io/shutter-gate/'],[/Exquisite|إكسكويزيت|اكسكويزيت/,'https://kasemsaied.github.io/exquisite-system/'],[/Signature demo|Signature Demos|عروض التوقيع|العروض الخاصة/,'__WA__']];
document.querySelectorAll('article,.pcd-card').forEach(function(card){
 var h=card.querySelector('h3');if(!h)return;var t=h.textContent;
 proj.forEach(function(p){if(p[0].test(t)){var d=p[1]==='__WA__'?wa:p[1];mark(card,d);card.querySelectorAll('a').forEach(function(a){if(/Visit|Request|Open|زيارة|طلب|فتح/.test(a.textContent))a.href=d;});}});
});
}
[60,600,1600,3000].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){[60,600,1600].forEach(function(ms){setTimeout(run,ms);});});})();

/* PCD polish 9: all remaining white boxes same brown-black gold identity EN+AR */
(function(){function run(){if(document.getElementById('pcd-polish9'))return;var st=document.createElement('style');st.id='pcd-polish9';st.textContent=[
'main article,main a:has(>h2),main a:has(>h3),.box,.panel,.pcd-quote,.cta-box,.assessment-box{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;border:1px solid #c9a227!important;border-radius:16px!important;color:#f7e7b8!important;box-shadow:0 10px 24px rgba(20,12,2,.45)!important}',
'main article *,main a:has(>h2) *,main a:has(>h3) *,.box *,.panel *,.pcd-quote *{color:#f7e7b8!important}',
'main article h2,main article h3,main a h2,main a h3,.pcd-quote h2{color:#f3d27a!important}',
'main article:hover,main a:has(>h3):hover{box-shadow:0 16px 30px rgba(20,12,2,.55),0 0 0 2px #e9c766!important}'
].join('\n');document.head.appendChild(st);}
[60,600,1600].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,60);});})();

/* PCD polish 10: hero contrast, tiles/trust dark, balanced grid force */
(function(){function run(){if(document.getElementById('pcd-polish10'))return;var st=document.createElement('style');st.id='pcd-polish10';st.textContent=[
'body .subhero,body .page-hero{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;background-image:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;color:#f7e7b8!important}',
'body .subhero h1,body .page-hero h1,body .subhero h2{color:#f3d27a!important}',
'body .subhero p,body .page-hero p{color:#f7e7b8!important}',
'body .tile,body .pcd-trust div,body .pcd-trust a,body .stat{background:linear-gradient(150deg,#241407,#120a04 60%,#1d1005)!important;border:1px solid #c9a227!important;color:#f7e7b8!important}',
'body .tile *,body .pcd-trust div *,body .pcd-trust a *,body .stat *{color:#f7e7b8!important}',
'body .tile h3,body .pcd-trust b{color:#f3d27a!important}',
'@media(min-width:1001px){body .grid:has(>.tile),body .pcd-ind-grid{grid-template-columns:repeat(4,1fr)!important}}'
].join('\n');document.head.appendChild(st);}
[60,600,1600].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,60);});})();

/* Kasem global EN/AR: beige diamond-pattern background, logo left + nav right, gentle diamond/name motion, name shadow, larger cream hero subtitle. */
(function(){function run(){
if(!document.getElementById('pcd-kasem-global')){var st=document.createElement('style');st.id='pcd-kasem-global';var pat='background-color:#f2e3c0!important;background-image:repeating-linear-gradient(45deg,transparent 0 35px,rgba(169,130,55,.32) 35px 37px),repeating-linear-gradient(-45deg,transparent 0 35px,rgba(169,130,55,.32) 35px 37px),radial-gradient(circle at 50% 50%,rgba(255,250,230,.6) 0 17px,rgba(222,196,143,.35) 18px,transparent 20px)!important;background-size:74px 74px,74px 74px,74px 74px!important;';st.textContent=[
'html body{'+pat+'}',
'body main,body .pl-band,body .pl-dark,body .pl-gold,body .pl-cream,body .pcd-life{'+pat+'}',
'body header{direction:ltr!important;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important}',
'body header>a:first-child{order:1!important;margin-left:0!important;margin-right:auto!important}',
'body header nav{order:2!important;margin-left:auto!important;margin-right:0!important;justify-content:flex-end!important}',
'body .logo-img .gem{animation:pcdHomeGem 9s ease-in-out infinite!important;transform-box:fill-box;transform-origin:center}',
'body .logo-img .gem-shine{animation:pcdHomeGemShine 9s ease-in-out infinite!important}',
'body .logo-img .sparkle{animation:pcdHomeSparkle 9s ease-in-out infinite!important;transform-box:fill-box;transform-origin:center}',
'body .logo-img .logo-letter{animation:pcdHomeLetter 9s ease-in-out infinite!important;transform-box:fill-box;transform-origin:center;filter:drop-shadow(0 5px 4px rgba(0,0,0,.72)) drop-shadow(0 0 7px rgba(255,214,120,.28))}',
'body .logo-img .word-shine{animation:pcdHomeWordShine 9s ease-in-out infinite!important}',
'@keyframes pcdHomeGem{0%,14%,74%,100%{transform:translate(0,0) rotate(0deg) scale(1)}20%{transform:translate(-12px,0) rotate(-3deg) scale(.98)}34%{transform:translate(48px,0) rotate(4deg) scale(1.05);filter:drop-shadow(0 0 14px rgba(255,214,120,.95))}43%{transform:translate(27px,-4px) rotate(-2deg) scale(1.02)}55%{transform:translate(8px,0) rotate(1deg) scale(1.01)}}',
'@keyframes pcdHomeLetter{0%,30%,64%,100%{transform:translateY(0) scale(1);filter:brightness(1) drop-shadow(0 5px 4px rgba(0,0,0,.72)) drop-shadow(0 0 7px rgba(255,214,120,.28))}39%{transform:translateY(-8px) scale(1.06);filter:brightness(1.4) drop-shadow(0 8px 6px rgba(0,0,0,.78)) drop-shadow(0 0 12px rgba(255,214,120,.55))}48%{transform:translateY(3px) scale(.99);filter:brightness(1.12) drop-shadow(0 4px 3px rgba(0,0,0,.7))}}',
'@keyframes pcdHomeGemShine{0%,25%,58%,100%{opacity:0;transform:translateX(-150px) skewX(-18deg)}36%{opacity:.9;transform:translateX(10px) skewX(-18deg)}47%{opacity:0;transform:translateX(150px) skewX(-18deg)}}',
'@keyframes pcdHomeSparkle{0%,29%,56%,100%{opacity:0;transform:scale(.4) rotate(0deg)}38%{opacity:1;transform:scale(1.3) rotate(22deg)}47%{opacity:.35;transform:scale(.8) rotate(38deg)}}',
'@keyframes pcdHomeWordShine{0%,33%,68%,100%{opacity:0;transform:translateX(-430px) skewX(-18deg)}42%{opacity:.8;transform:translateX(-80px) skewX(-18deg)}58%{opacity:0;transform:translateX(640px) skewX(-18deg)}}',
'body .pcd-hero .sub,html[dir=rtl] body .pcd-hero .sub{font-size:clamp(25px,2vw,31px)!important;line-height:1.65!important;color:#fff8e6!important;font-weight:600!important;max-width:780px!important;text-shadow:0 2px 14px rgba(0,0,0,.88),0 0 3px rgba(0,0,0,.95)!important}',
'@media(prefers-reduced-motion:reduce){body .logo-img .gem,body .logo-img .gem-shine,body .logo-img .sparkle,body .logo-img .logo-letter,body .logo-img .word-shine{animation:none!important}}'
].join(' ');document.head.appendChild(st);}
var h=document.querySelector('header');if(!h)return;function set(el,p,v){if(el)el.style.setProperty(p,v,'important');}
set(h,'direction','ltr');set(h,'display','flex');set(h,'flex-direction','row');set(h,'flex-wrap','wrap');set(h,'align-items','center');set(h,'justify-content','space-between');
var logo=h.querySelector(':scope>a')||h.querySelector('a.logo');var nav=h.querySelector(':scope>nav');
set(logo,'order','1');set(logo,'margin-left','0');set(logo,'margin-right','auto');set(logo,'flex','0 0 auto');
set(nav,'order','2');set(nav,'margin-left','auto');set(nav,'margin-right','0');set(nav,'justify-content','flex-end');set(nav,'display','flex');set(nav,'flex-wrap','wrap');
}
[0,300,1000,2500].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem contrast: Behind PCD pills bright cream/gold, no blur/opacity/shadow, larger; all boxes checked. */
(function(){function run(){
if(!document.getElementById('pcd-kasem-contrast')){var st=document.createElement('style');st.id='pcd-kasem-contrast';st.textContent=[
'body .pl-chips span,body .pl-chips a{background:#241407!important;color:#fff3cf!important;border:2px solid #e9c766!important;font-size:19px!important;font-weight:800!important;line-height:1.5!important;padding:12px 22px!important;opacity:1!important;filter:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;text-shadow:none!important;box-shadow:none!important}',
'body .pl-auth p{color:#241a08!important;opacity:1!important;filter:none!important;text-shadow:none!important;font-size:20px!important}',
'body .pl-sub{color:#2a1c07!important;opacity:1!important;filter:none!important;text-shadow:none!important;font-size:19px!important;font-weight:600!important}',
'body .pl-card .cap h3{color:#ffe9a8!important;opacity:1!important;text-shadow:none!important}',
'body .pl-card .cap p{color:#fff8e6!important;opacity:1!important;filter:none!important;text-shadow:none!important;font-size:17px!important}',
'body .pl-count div{background:#241407!important;color:#fff3cf!important;opacity:1!important;filter:none!important;backdrop-filter:none!important}',
'body .pl-count b{color:#f3d27a!important}body .pl-count span{color:#fff3cf!important;opacity:1!important;font-size:17px!important;font-weight:700!important}',
'body .pl-pack{background:#241407!important;opacity:1!important}body .pl-pack .bd,body .pl-pack .bd *{color:#fff3cf!important;opacity:1!important;filter:none!important;text-shadow:none!important}body .pl-pack h3{color:#f3d27a!important;font-size:24px!important}',
'body .pl-faq details{background:#fffdf5!important;color:#14213d!important;opacity:1!important;filter:none!important}body .pl-faq summary{color:#14213d!important;opacity:1!important}body .pl-faq p{color:#241a08!important;opacity:1!important;font-size:18px!important}',
'body .pl-step h3{color:#14213d!important;opacity:1!important}body .pl-step p{color:#241a08!important;opacity:1!important;filter:none!important;text-shadow:none!important;font-size:17px!important}',
'body .tile,body .stat,body .box,body .panel,body .card,body main article{opacity:1!important;filter:none!important;backdrop-filter:none!important}',
'body .tile *,body .stat *,body main article *{opacity:1!important;filter:none!important;text-shadow:none!important}'
].join(' ');document.head.appendChild(st);}
document.querySelectorAll('.pl-chips span,.pl-chips a').forEach(function(el){[['background','#241407'],['color','#fff3cf'],['font-size','19px'],['font-weight','800'],['opacity','1'],['filter','none'],['backdrop-filter','none'],['text-shadow','none'],['box-shadow','none'],['padding','12px 22px']].forEach(function(p){el.style.setProperty(p[0],p[1],'important');});});
}
[0,400,1200,3000].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: Process numbers dark on gold; Packages brown-black boxes, golden writing. */
(function(){function run(){
if(!document.getElementById('pcd-kasem-process-pack')){var st=document.createElement('style');st.id='pcd-kasem-process-pack';st.textContent=[
'body .pl-step b,body .pcd-time b,body .step-num,body .num-circle{background:linear-gradient(145deg,#f3d27a,#d9ae45)!important;color:#170d02!important;font-size:32px!important;font-weight:900!important;width:76px!important;height:76px!important;min-width:76px!important;border:3px solid #8a6414!important;opacity:1!important;filter:none!important;text-shadow:none!important;box-shadow:none!important}',
'body .pl-step{background:linear-gradient(150deg,#241407,#120a04)!important;color:#fff3cf!important;opacity:1!important}',
'body .pl-step h3{color:#f3d27a!important;opacity:1!important;font-size:23px!important}',
'body .pl-step p{color:#fff3cf!important;opacity:1!important;filter:none!important;text-shadow:none!important;font-size:17px!important}',
'body .pl-pack,body .pcd-pack,body .package-card,body .price-card{background:linear-gradient(155deg,#2b1807,#120a04 65%,#1d1005)!important;color:#fff3cf!important;border:2px solid #c49a35!important;opacity:1!important;filter:none!important;backdrop-filter:none!important}',
'body .pl-pack *,body .pcd-pack *,body .package-card *,body .price-card *{color:#fff3cf!important;opacity:1!important;filter:none!important;text-shadow:none!important}',
'body .pl-pack h3,body .pcd-pack h3,body .package-card h3,body .price-card h3,body .pl-pack .price,body .package-card .price{color:#f3d27a!important;font-size:26px!important;font-weight:900!important}',
'body .pl-pack a,body .package-card a{background:linear-gradient(145deg,#f3d27a,#c49a35)!important;color:#170d02!important;font-weight:900!important}',
'body .pl-faq details{background:linear-gradient(150deg,#241407,#120a04)!important;color:#fff3cf!important}body .pl-faq summary{color:#f3d27a!important}body .pl-faq p{color:#fff3cf!important}'
].join(' ');document.head.appendChild(st);}
document.querySelectorAll('.pl-step b,.pcd-time b,.step-num,.num-circle').forEach(function(el){[['color','#170d02'],['font-size','32px'],['font-weight','900'],['opacity','1'],['text-shadow','none']].forEach(function(p){el.style.setProperty(p[0],p[1],'important');});});
}
[0,400,1200,3000].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: Packages photo = 2/3 box height, brown-black/golden-cream; FAQ brown-black (not white). */
(function(){function run(){
if(!document.getElementById('pcd-kasem-pack-faq')){var st=document.createElement('style');st.id='pcd-kasem-pack-faq';st.textContent=[
'body .pl-pack,body .pcd-pack,body .package-card,body .price-card{display:flex!important;flex-direction:column!important;min-height:660px!important;background:linear-gradient(155deg,#2b1807,#120a04 65%,#1d1005)!important;color:#fff3cf!important;border:2px solid #c49a35!important;overflow:hidden!important;opacity:1!important}',
'body .pl-pack .ph,body .pcd-pack .ph,body .package-card .ph,body .price-card .ph,body .pl-pack .top{flex:0 0 66%!important;height:440px!important;min-height:440px!important;overflow:hidden!important}',
'body .pl-pack img,body .pcd-pack img,body .package-card img,body .price-card img{width:100%!important;height:440px!important;min-height:440px!important;object-fit:cover!important;object-position:center!important;display:block!important;opacity:1!important;filter:none!important}',
'body .pl-pack .bd,body .package-card .bd{flex:1 1 auto!important;background:transparent!important;padding:22px!important}',
'body .pl-pack *,body .pcd-pack *,body .package-card *,body .price-card *{color:#fff3cf!important;opacity:1!important;filter:none!important;text-shadow:none!important}',
'body .pl-pack h3,body .pcd-pack h3,body .package-card h3,body .price-card h3{color:#f3d27a!important;font-size:27px!important;font-weight:900!important}',
'body .pl-pack p,body .package-card p{color:#fff3cf!important;font-size:18px!important;line-height:1.6!important}',
'body .pl-pack a,body .package-card a{background:linear-gradient(145deg,#f3d27a,#c49a35)!important;color:#170d02!important;font-weight:900!important}',
'body .pl-faq details,body .faq details,body main details{background:linear-gradient(150deg,#2b1807,#120a04)!important;color:#fff3cf!important;border:2px solid #c49a35!important;opacity:1!important;filter:none!important;backdrop-filter:none!important}',
'body .pl-faq summary,body .faq summary,body main details summary{color:#f3d27a!important;background:transparent!important;opacity:1!important;font-size:20px!important;font-weight:800!important;text-shadow:none!important}',
'body .pl-faq p,body .faq p,body main details p{color:#fff3cf!important;opacity:1!important;font-size:18px!important;line-height:1.7!important;text-shadow:none!important}'
].join(' ');document.head.appendChild(st);}}
[0,400,1200,3000].forEach(function(ms){setTimeout(run,ms);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: correct clear Shutter Gate employer logo (not site screenshot). */
(function(){function run(){document.querySelectorAll('img[alt="Shutter Gate logo"]').forEach(function(img){var want='https://kasemsaied.github.io/kasem-portfolio/assets/logos/shutter-gate.svg?v=kasem70g';if(img.src!==want)img.src=want;img.style.setProperty('object-fit','contain','important');img.style.setProperty('background','#ffffff','important');img.style.setProperty('padding','10px','important');img.style.setProperty('width','100%','important');img.style.setProperty('height','92px','important');img.style.setProperty('opacity','1','important');img.style.setProperty('filter','none','important');});}
[0,500,1500,3500,6000].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: Services/Sectors boxes 3 up 3 down, equal, larger clear cream writing. */
(function(){function run(){if(document.getElementById('pcd-kasem-services'))return;var st=document.createElement('style');st.id='pcd-kasem-services';st.textContent=[
'html body .pcd-life .pl-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:26px!important;align-items:stretch!important}',
'html body .pcd-life .pl-card{min-height:460px!important;height:100%!important;display:flex!important;flex-direction:column!important;background:linear-gradient(155deg,#2b1807,#120a04)!important}',
'html body .pcd-life .pl-card img{height:260px!important;width:100%!important;object-fit:cover!important}',
'html body .pcd-life .pl-card .cap{flex:1 1 auto!important;padding:24px!important;background:transparent!important}',
'html body .pcd-life .pl-card .cap h3{font-size:27px!important;line-height:1.35!important;color:#f3d27a!important;font-weight:900!important}',
'html body .pcd-life .pl-card .cap p{font-size:20px!important;line-height:1.65!important;color:#fff8e6!important;font-weight:700!important;opacity:1!important}',
'@media(max-width:1000px){html body .pcd-life .pl-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}',
'@media(max-width:640px){html body .pcd-life .pl-grid{grid-template-columns:1fr!important}}'
].join(' ');document.head.appendChild(st);}
[0,500,1500,3500].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: Security S1-S6 (only 6) 3 up 3 down equal, larger clear writing. */
(function(){function run(){if(document.getElementById('pcd-kasem-security'))return;var st=document.createElement('style');st.id='pcd-kasem-security';st.textContent=[
'html body .pcd-sec,html body .security-grid,html body .sec-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:26px!important;align-items:stretch!important}',
'html body .pcd-sec>a,html body .pcd-sec>div,html body .security-grid>*{min-height:300px!important;height:100%!important;padding:30px!important;background:linear-gradient(155deg,#2b1807,#120a04)!important;color:#fff3cf!important;border:1px solid #c49a35!important}',
'html body .pcd-sec h3,html body .security-grid h3{font-size:27px!important;line-height:1.35!important;color:#f3d27a!important;font-weight:900!important}',
'html body .pcd-sec p,html body .security-grid p{font-size:20px!important;line-height:1.65!important;color:#fff8e6!important;font-weight:700!important;opacity:1!important}',
'html body .pcd-sec b,html body .pcd-sec strong{font-size:24px!important;color:#f3d27a!important;font-weight:900!important}',
'@media(max-width:1000px){html body .pcd-sec,html body .security-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}',
'@media(max-width:640px){html body .pcd-sec,html body .security-grid{grid-template-columns:1fr!important}}'
].join(' ');document.head.appendChild(st);}
[0,500,1500,3500].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: Sectors bigger, clear logos/icons, writing +20% black on cream (readable). */
(function(){function run(){if(!document.getElementById('pcd-kasem-sectors')){var st=document.createElement('style');st.id='pcd-kasem-sectors';st.textContent=[
'html body .pcd-sectors .pl-card{min-height:560px!important;background:#fff7e0!important;border:2px solid #c49a35!important}',
'html body .pcd-sectors .pl-card img{height:320px!important;width:100%!important;object-fit:cover!important;opacity:1!important;filter:none!important}',
'html body .pcd-sectors .pl-card .cap{background:#fff7e0!important;padding:28px!important}',
'html body .pcd-sectors .pl-card .cap h3{font-size:32px!important;line-height:1.35!important;color:#111111!important;font-weight:900!important}',
'html body .pcd-sectors .pl-card .cap p{font-size:24px!important;line-height:1.65!important;color:#111111!important;font-weight:700!important;opacity:1!important}'
].join(' ');document.head.appendChild(st);}
document.querySelectorAll('h2').forEach(function(h){if(/sector|القطاعات/i.test(h.textContent)){var sec=h.closest('section')||h.parentElement;var grid=sec&&sec.querySelector('.pl-grid');if(grid)grid.classList.add('pcd-sectors');}});}
[0,500,1500,3500].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: yellow boxes cream all pages; Who heading golden; employer logos equal own links; Sectors/How/Packages white black-gold photos navy circles. */
(function(){function run(){if(!document.getElementById('pcd-kasem-cream')){var st=document.createElement('style');st.id='pcd-kasem-cream';st.textContent=['html body .pl-cta,html body .pl-gold,html body .cta,html body .gold-box,html body .btn,html body .btn2,html body .pl-btn{background:#f7ecd2!important;background-image:none!important;color:#241a08!important;border:2px solid #c9a227!important}','html body .pl-cta h2,html body .pl-gold h2,html body .cta h2{color:#8a6414!important;-webkit-text-fill-color:#8a6414!important}','html body .pl-cta p,html body .pl-gold p,html body .cta p{color:#241a08!important}'].join(' ');document.head.appendChild(st);}
document.querySelectorAll('h2').forEach(function(h){var tx=h.textContent||'';if(/Who stands|من يقف/i.test(tx)){h.style.setProperty('color','#f3d27a','important');h.style.setProperty('-webkit-text-fill-color','#f3d27a','important');}});
var links={'Shutter Gate':'https://shutter-gate.com/','STC':'https://www.stc.com.sa/','Sumou':'https://www.sumou.com.sa/','Henkel':'https://www.henkel.com/','alfanar':'https://www.alfanar.com/'};
document.querySelectorAll('img[alt$=" logo"]').forEach(function(im){var name=(im.alt||'').replace(/ logo$/,'');if(!links[name])return;im.style.cssText='width:128px!important;height:72px!important;object-fit:contain!important;background:#ffffff!important;border-radius:14px!important;padding:8px!important;box-sizing:border-box!important;display:block!important';var box=im.parentElement;box.style.cssText='width:128px!important;height:72px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important';box.title=name+' — official website';if(!box.dataset.pcdLink){box.dataset.pcdLink='1';box.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();window.open(links[name],'_blank','noopener');},true);}});
['Sectors We Serve','How We Work','Packages at a Glance'].forEach(function(name){var h=Array.from(document.querySelectorAll('h2')).find(function(x){return (x.textContent||'').indexOf(name)>-1});if(!h)return;var sec=h.closest('section')||h.parentElement.parentElement;var heads=Array.from(sec.querySelectorAll('h3')).filter(function(t){return t.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_PRECEDING;});if(name==='Sectors We Serve')heads=heads.slice(0,6);if(name==='How We Work')heads=heads.slice(0,5);if(name==='Packages at a Glance')heads=heads.slice(0,4);heads.forEach(function(t,idx){var card=t.closest('a')||t.parentElement;if(card.classList&&(card.classList.contains('cap')||card.classList.contains('bd')))card=card.parentElement;card.style.setProperty('background','#ffffff','important');card.style.setProperty('background-image','none','important');card.style.setProperty('color','#111111','important');card.style.setProperty('border','2px solid #c9a227','important');t.style.setProperty('color','#8a6414','important');t.style.setProperty('-webkit-text-fill-color','#8a6414','important');card.querySelectorAll('p,.pr,.price').forEach(function(p){p.style.setProperty('color','#111111','important');p.style.setProperty('-webkit-text-fill-color','#111111','important');p.style.setProperty('font-weight','700','important');});card.querySelectorAll('.cap,.bd').forEach(function(d){d.style.setProperty('background','#ffffff','important');d.style.setProperty('background-image','none','important');});if(name==='Sectors We Serve'&&!card.querySelector('img.pcd-sector-photo')){var photos=['https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80','https://commons.wikimedia.org/wiki/Special:FilePath/Riyadh%20Skyline.jpg?width=900'];var old=card.querySelector('img');if(old){old.src=photos[idx%photos.length];old.className+=' pcd-sector-photo';old.style.cssText='width:100%!important;height:210px!important;object-fit:cover!important;border-radius:14px!important;display:block!important;opacity:1!important;filter:none!important';}else{var im=document.createElement('img');im.className='pcd-sector-photo';im.src=photos[idx%photos.length];im.alt=t.textContent.trim()+' executive luxury Saudi Arabia';im.style.cssText='width:100%;height:210px;object-fit:cover;border-radius:14px;margin:0 0 16px;display:block;border:2px solid #c9a227';card.insertBefore(im,card.firstChild);}}if(name==='How We Work'){card.querySelectorAll('b').forEach(function(b){b.style.setProperty('background','#0b1f3a','important');b.style.setProperty('background-image','none','important');b.style.setProperty('color','#ffffff','important');b.style.setProperty('-webkit-text-fill-color','#ffffff','important');b.style.setProperty('border','2px solid #c9a227','important');b.style.setProperty('border-radius','50%','important');});}});});}
[0,400,1200,3000,6000,10000].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: creamy diamond background like personal site, seamless full page, not plain beige. */
(function(){function run(){if(document.getElementById('pcd-kasem-diamond'))return;var st=document.createElement('style');st.id='pcd-kasem-diamond';st.textContent=['html,body{background-color:#f3e8cf!important;background-image:radial-gradient(circle at center,rgba(150,110,35,.38) 1.6px,transparent 2.2px),repeating-linear-gradient(45deg,rgba(150,110,35,.16) 0 1px,transparent 1px 58px),repeating-linear-gradient(-45deg,rgba(150,110,35,.16) 0 1px,transparent 1px 58px)!important;background-size:58px 58px,58px 58px,58px 58px!important;background-position:0 0,0 0,0 0!important;background-attachment:fixed!important}','html body main,html body .pcd-life,html body .pl-wrap,html body section.pl-sec,html body .page-hero,html body .subhero,html body .hero{background:transparent!important;background-image:none!important}'].join(' ');document.head.appendChild(st);}[0,500,1500,3500].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: How We Work top boxes white black/golden navy circles white numbers; sector photos correct. */
(function(){function run(){var h=Array.from(document.querySelectorAll('h2')).find(function(x){return (x.textContent||'').indexOf('How We Work')>-1});if(h){var sec=h.closest('section')||h.parentElement.parentElement;Array.from(sec.querySelectorAll('a')).filter(function(a){return a.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_PRECEDING;}).slice(0,5).forEach(function(card){card.style.setProperty('background','#ffffff','important');card.style.setProperty('background-image','none','important');card.style.setProperty('color','#111111','important');card.style.setProperty('-webkit-text-fill-color','#111111','important');card.style.setProperty('border','2px solid #c9a227','important');card.querySelectorAll('b,span').forEach(function(b){if(/^[1-5]$/.test(b.textContent.trim())){b.style.setProperty('background','#0b1f3a','important');b.style.setProperty('background-image','none','important');b.style.setProperty('color','#ffffff','important');b.style.setProperty('-webkit-text-fill-color','#ffffff','important');b.style.setProperty('border','2px solid #c9a227','important');b.style.setProperty('border-radius','50%','important');}});});}
var photos=['https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80','https://commons.wikimedia.org/wiki/Special:FilePath/Riyadh%20Skyline.jpg?width=900','https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80'];document.querySelectorAll('img.pcd-sector-photo').forEach(function(im,i){if(photos[i]&&im.src!==photos[i])im.src=photos[i];});}
[0,500,1500,3500,7000,11000].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: yellow CTA boxes cream eye-friendly all pages; diamond seamless through beige panel. */
(function(){function run(){document.querySelectorAll('div,section').forEach(function(el){if(el.closest('header,nav'))return;var cs=getComputedStyle(el);var bg=cs.backgroundImage||'';if(bg.indexOf('linear-gradient')>-1&&/255,\s*(19[0-9]|2[0-4][0-9])/.test(bg)&&el.offsetHeight>120&&el.offsetWidth>500){el.style.setProperty('background','#f7ecd2','important');el.style.setProperty('background-image','none','important');el.style.setProperty('color','#241a08','important');el.querySelectorAll('h2,h3').forEach(function(h){h.style.setProperty('color','#8a6414','important');h.style.setProperty('-webkit-text-fill-color','#8a6414','important');});el.querySelectorAll('p').forEach(function(p){p.style.setProperty('color','#241a08','important');});}var c=cs.backgroundColor||'';if(el.offsetWidth>1000&&/^rgb\(23[0-9],\s*2[0-2][0-9],\s*1[7-9][0-9]\)$/.test(c)){el.style.setProperty('background','transparent','important');el.style.setProperty('background-image','none','important');}});}
[0,600,1800,4000,8000].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: diamond seamless through main beige panel. */
(function(){function run(){document.querySelectorAll('main,main>div,main>section,.pcd-life,.pl-wrap').forEach(function(el){el.style.setProperty('background','transparent','important');el.style.setProperty('background-image','none','important');});}
[0,600,2000,5000].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: persistent How white navy + seamless panel. */
(function(){function run(){document.querySelectorAll('main,main>div,main>section,.pcd-life,.pl-wrap').forEach(function(el){el.style.setProperty('background','transparent','important');el.style.setProperty('background-image','none','important');});var h=Array.from(document.querySelectorAll('h2')).find(function(x){return (x.textContent||'').indexOf('How We Work')>-1});if(!h)return;var all=Array.from(document.querySelectorAll('a'));var start=all.findIndex(function(a){return a.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_PRECEDING;});if(start<0)return;all.slice(start,start+5).forEach(function(card){card.style.setProperty('background','#ffffff','important');card.style.setProperty('background-image','none','important');card.style.setProperty('color','#111111','important');card.style.setProperty('-webkit-text-fill-color','#111111','important');card.style.setProperty('border','2px solid #c9a227','important');card.querySelectorAll('*').forEach(function(b){if(/^[1-5]$/.test(b.textContent.trim())&&b.children.length===0){b.style.setProperty('background','#0b1f3a','important');b.style.setProperty('background-image','none','important');b.style.setProperty('color','#ffffff','important');b.style.setProperty('-webkit-text-fill-color','#ffffff','important');b.style.setProperty('border','2px solid #c9a227','important');b.style.setProperty('border-radius','50%','important');}});});}
var n=0;var iv=setInterval(function(){run();if(++n>60)clearInterval(iv);},1000);run();})();

(function(){function run(){document.querySelectorAll('body>div,body>section,.wrap,.container').forEach(function(el){if(el.offsetWidth>900&&!el.closest('header')){el.style.setProperty('background','transparent','important');el.style.setProperty('background-image','none','important');}});document.querySelectorAll('a').forEach(function(card){if(!/^[1-5]\s+(Discovery|Strategy|Design|Build|Launch)/.test(card.textContent.trim()))return;card.style.setProperty('background','#ffffff','important');card.style.setProperty('background-image','none','important');card.style.setProperty('color','#111111','important');card.style.setProperty('-webkit-text-fill-color','#111111','important');card.style.setProperty('border','2px solid #c9a227','important');card.querySelectorAll('*').forEach(function(b){if(/^[1-5]$/.test(b.textContent.trim())&&b.children.length===0){b.style.setProperty('background','#0b1f3a','important');b.style.setProperty('background-image','none','important');b.style.setProperty('color','#ffffff','important');b.style.setProperty('-webkit-text-fill-color','#ffffff','important');b.style.setProperty('border-radius','50%','important');}});});}var n=0;var iv=setInterval(function(){run();if(++n>60)clearInterval(iv);},1000);run();})();


/* Kasem: creamy diamond seamless full page below hero (v2). One fixed pattern on body; every wide section/band below the hero is transparent so the pattern runs through with no seams. Cards and dark panels stay opaque. */
(function(){function clear(el){el.style.setProperty('background','transparent','important');el.style.setProperty('background-image','none','important');el.style.setProperty('background-color','transparent','important');el.style.setProperty('box-shadow','none','important');el.style.setProperty('border-top-color','transparent','important');el.style.setProperty('border-bottom-color','transparent','important');}
function run(){if(!document.getElementById('pcd-diamond-seamless-v2')){var st=document.createElement('style');st.id='pcd-diamond-seamless-v2';st.textContent='html,body{background-color:#f4e9d0!important;background-image:radial-gradient(circle at center,rgba(146,106,32,.50) 1.8px,transparent 2.6px),linear-gradient(45deg,transparent 48.5%,rgba(146,106,32,.34) 49.5%,rgba(146,106,32,.34) 50.5%,transparent 51.5%),linear-gradient(-45deg,transparent 48.5%,rgba(146,106,32,.34) 49.5%,rgba(146,106,32,.34) 50.5%,transparent 51.5%)!important;background-size:56px 56px,56px 56px,56px 56px!important;background-position:0 0,0 0,0 0!important;background-attachment:fixed!important}';document.head.appendChild(st);}
document.querySelectorAll('main,main>div,main>section,body>div,body>section,.pcd-life,.pl-wrap,.pl-band,.pl-cream,.pl-dark,.pl-gold,.wrap,.container,section:not(.hero):not(.pcd-hero):not(.page-hero)').forEach(function(el){if(el.closest('header,nav,footer')||el.classList.contains('hero')||el.classList.contains('pcd-hero'))return;clear(el);});
document.querySelectorAll('div,section').forEach(function(el){if(el.closest('header,nav,footer,a,article')||el.offsetWidth<900||el.offsetHeight<80)return;var cs=getComputedStyle(el);if(parseFloat(cs.borderTopLeftRadius)>8)return;var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(cs.backgroundColor||'');var light=m&&+m[1]>220&&+m[2]>200&&+m[3]>155;var creamGrad=(cs.backgroundImage||'').indexOf('linear-gradient')>-1&&/255,\s*(19[0-9]|2[0-4][0-9])/.test(cs.backgroundImage);if(light||creamGrad)clear(el);});}
var n=0;var iv=setInterval(function(){run();if(++n>150)clearInterval(iv);},400);run();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);})();


/* Kasem diamond v3: earlier blocks set body background inline !important, which beats a stylesheet. Set the pattern inline on html/body too, repeatedly, and keep wide sections transparent. */
(function(){var img='radial-gradient(circle at center,rgba(146,106,32,.50) 1.8px,transparent 2.6px),linear-gradient(45deg,transparent 48.5%,rgba(146,106,32,.34) 49.5%,rgba(146,106,32,.34) 50.5%,transparent 51.5%),linear-gradient(-45deg,transparent 48.5%,rgba(146,106,32,.34) 49.5%,rgba(146,106,32,.34) 50.5%,transparent 51.5%)';
function paint(el){if(!el)return;el.style.setProperty('background-color','#f4e9d0','important');el.style.setProperty('background-image',img,'important');el.style.setProperty('background-size','56px 56px,56px 56px,56px 56px','important');el.style.setProperty('background-position','0 0,0 0,0 0','important');el.style.setProperty('background-attachment','fixed','important');el.style.setProperty('background-repeat','repeat','important');}
function clear(el){el.style.setProperty('background','transparent','important');el.style.setProperty('background-image','none','important');el.style.setProperty('background-color','transparent','important');el.style.setProperty('box-shadow','none','important');el.style.setProperty('border-top-color','transparent','important');el.style.setProperty('border-bottom-color','transparent','important');}
function run(){paint(document.documentElement);paint(document.body);
document.querySelectorAll('main,main>div,main>section,body>div,body>section,.pcd-life,.pl-wrap,.pl-band,.pl-cream,.pl-dark,.pl-gold,.wrap,.container,section:not(.hero):not(.pcd-hero):not(.page-hero)').forEach(function(el){if(el.closest('header,nav,footer'))return;clear(el);});
document.querySelectorAll('div,section').forEach(function(el){if(el.closest('header,nav,footer,a,article')||el.offsetWidth<900||el.offsetHeight<80)return;var cs=getComputedStyle(el);if(parseFloat(cs.borderTopLeftRadius)>8)return;var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(cs.backgroundColor||'');if(m&&+m[1]>220&&+m[2]>200&&+m[3]>155)clear(el);});}
var n=0;var iv=setInterval(function(){run();if(++n>200)clearInterval(iv);},300);run();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);})();

/* Kasem: sector cards black/golden on cream; Executive prestige boardroom (not corridor). */
(function(){function run(){if(!document.getElementById('pcd-sector-contrast')){var st=document.createElement('style');st.id='pcd-sector-contrast';st.textContent='html body .pl-card .cap{background:linear-gradient(180deg,#fffaf0,#f7ecd2)!important;border-top:3px solid #c9a227!important}html body .pl-card .cap h3{color:#171106!important;-webkit-text-fill-color:#171106!important;text-shadow:none!important}html body .pl-card .cap p{color:#33270f!important;-webkit-text-fill-color:#33270f!important;text-shadow:none!important;font-weight:600!important}html body .pl-card .cap .pl-tag{background:linear-gradient(145deg,#f0d47a,#c9a227)!important;color:#171106!important}';document.head.appendChild(st);}document.querySelectorAll('.pl-card img').forEach(function(im){if(im.src.indexOf('photo-1497366216548-37526070297c')>-1)im.src='https://images.unsplash.com/photo-1571624436279-b272aff752b5?auto=format&fit=crop&w=1000&q=80';});}[0,500,1500,3500,7000].forEach(function(ms){setTimeout(run,ms);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

/* Kasem: enforce sector text inline (beats later stylesheets). */
(function(){function run(){document.querySelectorAll('.pl-card .cap').forEach(function(cap){cap.style.setProperty('background','linear-gradient(180deg,#fffaf0,#f7ecd2)','important');cap.style.setProperty('border-top','3px solid #c9a227','important');var h=cap.querySelector('h3');if(h){h.style.setProperty('color','#171106','important');h.style.setProperty('-webkit-text-fill-color','#171106','important');}cap.querySelectorAll('p').forEach(function(p){p.style.setProperty('color','#33270f','important');p.style.setProperty('-webkit-text-fill-color','#33270f','important');p.style.setProperty('font-weight','600','important');});});document.querySelectorAll('.pl-card img').forEach(function(im){if(im.src.indexOf('photo-1497366216548-37526070297c')>-1)im.src='https://images.unsplash.com/photo-1571624436279-b272aff752b5?auto=format&fit=crop&w=1000&q=80';});}var n=0;var iv=setInterval(function(){run();if(++n>25)clearInterval(iv);},700);run();})();

/* Inner pages EN+AR: remove duplicated Home sections appended after own content (Sectors/Executed/How/Packages/FAQ/Testimonials). Where Packages at a Glance remains (home), fill its blank long boxes with features and shrink them. */
(function(){var file=(location.pathname.split('/').pop()||'index.html').toLowerCase();var inner=['services.html','industries.html','why-pcd.html','process.html','packages.html','blog.html','contact.html'];var heads=['Sectors We Serve','Executed Projects','How We Work','Packages at a Glance','Frequently Asked Questions','Client Testimonials','قطاعات نخدمها','مشاريع منفذة','رحلة العمل','الباقات باختصار','أسئلة شائعة','شهادات العملاء'];
function norm(s){return (s||'').replace(/\s+/g,' ').trim();}
function region(){var best=null;document.querySelectorAll('section,div').forEach(function(el){if(el.closest('header,footer,nav'))return;var hs=Array.from(el.querySelectorAll('h2')).map(function(h){return norm(h.textContent);});var n=heads.filter(function(x){return hs.indexOf(x)>-1;}).length;if(n>=4&&(!best||best.contains(el)))best=el;});return best;}
function glance(r){if(!document.getElementById('pcd-glance-fix')){var st=document.createElement('style');st.id='pcd-glance-fix';st.textContent='.pcd-glance-box{min-height:0!important;height:auto!important;align-self:start!important;padding:22px 20px!important}.pcd-glance-feats{list-style:none;margin:14px 0 0;padding:0;font-size:15px;line-height:1.55}.pcd-glance-feats li{margin:6px 0}.pcd-glance-feats li:before{content:"✓ ";color:#c9a227;font-weight:700}';document.head.appendChild(st);}
var ar=/ar/.test(document.documentElement.lang||'')||document.documentElement.dir==='rtl';
var feats=ar?{Starter:['موقع 5 صفحات','عربي وإنجليزي متساوٍ','زر واتساب مباشر','أساسيات الظهور في Google'],Executive:['موقع 10 صفحات','ملف تنفيذي راقٍ','كتابة محتوى احترافية','تحسين ظهور Google'],Corporate:['موقع 20 صفحة','مشاريع وفروع واعتمادات','ملفات للتحميل','تقارير زيارات'],Premium:['تصميم مخصص بالكامل','تكاملات وأنظمة','محتوى متقدم باللغتين','دعم ذو أولوية'],Enterprise:['فروع وشركات متعددة','بوابات خاصة','اتفاقية مستوى خدمة','مدير حساب مخصص']}:{Starter:['5-page website','Equal EN + AR','Direct WhatsApp button','Google basics'],Executive:['10-page website','Executive profile','Professional copywriting','Google visibility'],Corporate:['20-page website','Projects, branches, credentials','Downloadable files','Visit reports'],Premium:['Fully custom design','Integrations','Advanced bilingual content','Priority support'],Enterprise:['Multi-branch / group','Private portals','Service-level agreement','Dedicated account manager']};
r.querySelectorAll('a').forEach(function(a){var h=a.querySelector('h3');if(!h)return;var name=norm(h.textContent);if(!feats[name]||a.querySelector('.pcd-glance-feats'))return;a.classList.add('pcd-glance-box');var ul=document.createElement('ul');ul.className='pcd-glance-feats';feats[name].forEach(function(f){var li=document.createElement('li');li.textContent=f;ul.appendChild(li);});a.appendChild(ul);});}
function run(){var r=region();if(!r)return;if(inner.indexOf(file)>-1)r.remove();else glance(r);}
var n=0;var iv=setInterval(function(){run();if(++n>40)clearInterval(iv);},500);run();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);})();
/* PCD card photos loader: Services/Industries/Packages/Blog EN+AR only; home excluded inside pcd-card-photos.js. */(function(){try{if(document.querySelector('script[src*="pcd-card-photos"]'))return;var cs=document.currentScript;var src=cs&&cs.src?cs.src.replace(/pcd-hide-training\.js.*$/,'pcd-card-photos.js?v=20261229-1'):(/\/ar\//.test(location.pathname)?'../assets/pcd-card-photos.js?v=20261229-1':'assets/pcd-card-photos.js?v=20261229-1');var s=document.createElement('script');s.src=src;(document.head||document.documentElement).appendChild(s);}catch(e){}})();

(function(){var c=document.currentScript;var b=c&&c.src?c.src.replace(/[^/]+$/,''):'assets/';var s=document.createElement('script');s.src=b+'pcd-photos.js?v=20261229-1';s.defer=true;document.body.appendChild(s);})();

/* Ribbon nav: active/clicked white bg dark text; others black bg gold text (EN + AR). */
(function(){var st=document.createElement('style');st.textContent='header nav a{background:#050505!important;background-image:none!important;color:#e6c25a!important;border:1px solid rgba(230,194,90,.75)!important;text-shadow:none!important}header nav a.active,header nav a[aria-current="page"],header nav a:active,header nav a.pcd-nav-clicked{background:#ffffff!important;background-image:none!important;color:#171006!important;border-color:#ffffff!important;box-shadow:0 2px 14px rgba(255,255,255,.35)!important}';document.head.appendChild(st);function norm(p){p=p.replace(/\/+$/,'');if(!p||/\/pcd(\/ar)?$/.test(p))p+='/index.html';return p}var here=norm(location.pathname);document.querySelectorAll('header nav a[href]').forEach(function(a){try{var u=new URL(a.getAttribute('href'),location.href);if(u.origin===location.origin&&norm(u.pathname)===here){a.classList.add('active');a.setAttribute('aria-current','page')}}catch(e){}a.addEventListener('click',function(){document.querySelectorAll('header nav a.pcd-nav-clicked').forEach(function(x){x.classList.remove('pcd-nav-clicked')});a.classList.add('pcd-nav-clicked')})})})();

/* Home sectors + blog photos mirror titles; creamy large boxes; employer logo pills. */
(function(){
var Q='?auto=format&fit=crop&w=640&q=68';
function U(id){return 'https://images.unsplash.com/photo-'+id+Q}
var st=document.createElement('style');
st.textContent='.pcd-creamy{background:linear-gradient(145deg,#fffdf4,#fff3d6)!important;background-image:linear-gradient(145deg,#fffdf4,#fff3d6)!important;color:#171006!important;border-color:rgba(184,134,11,.45)!important}'+'.pcd-creamy h1,.pcd-creamy h2,.pcd-creamy h3,.pcd-creamy h4,.pcd-creamy p,.pcd-creamy li,.pcd-creamy span,.pcd-creamy div{color:#171006!important;text-shadow:none!important}'+'.pcd-creamy .btn,.pcd-creamy .cta-btn{color:#171006!important}'+'.card,.tile,.pl-card,.price-card,.blog-card{background:linear-gradient(145deg,#fffdf4,#fff3d6)!important;color:#171006!important}'+'.card h3,.card p,.card li,.tile h3,.tile p,.pl-card h3,.pl-card p{color:#171006!important;text-shadow:none!important}'+'.pcd-emp-row{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:16px;width:100%}'+'@media(max-width:900px){.pcd-emp-row{grid-template-columns:repeat(2,1fr)}}'+'.pcd-emp-pill{display:flex;align-items:center;justify-content:center;gap:8px;min-height:64px;padding:10px 14px;border-radius:999px;background:#fff8e7!important;color:#171006!important;border:1px solid rgba(184,134,11,.55);box-shadow:0 4px 16px rgba(0,0,0,.18);text-decoration:none!important;font-weight:800;font-size:15px;text-align:center;box-sizing:border-box}'+'.pcd-emp-pill img{width:44px;height:34px;object-fit:contain;flex:0 0 auto;background:transparent!important}'+'.pcd-emp-pill span{color:#171006!important}';
document.head.appendChild(st);
function titleOf(el){var h=el.querySelector('h2,h3,h4');return ((h&&h.textContent)||el.getAttribute('aria-label')||'').trim()}
var SECTORS=[[/contracting|مقاولات|هندسة/i,'1541888946425-d81bb19240f5'],[/industry|manufacturing|صناعة|تصنيع/i,'1581091226825-a6a2a5aee158'],[/trading|distribution|تجارة|توزيع/i,'1578575437130-527eed3abbec'],[/executive|تنفيذي/i,'1517502884422-41eaead166d4'],[/legal|قانون/i,'1564596823821-79b97151055e'],[/logistics|لوجست/i,'1601584115197-04ecc0da31d7']];
var BLOG=[[/arabic|english|عربي|إنجليزي|انجليزي/i,'1456513080510-7bf3a84b82f8'],[/prove|before the first meeting|يثبت|اجتماع/i,'1517502884422-41eaead166d4'],[/cost|price|تكلفة|سعر/i,'1554224155-6726b3ff858f']];
function setImg(img,id,alt){if(!img)return;img.src=U(id);img.removeAttribute('srcset');img.loading='lazy';img.decoding='async';try{img.fetchPriority='low'}catch(e){}if(alt)img.alt=alt}
document.querySelectorAll('article,a,div').forEach(function(el){var t=titleOf(el);if(!t||t.length>90)return;var img=el.querySelector(':scope > img, :scope img');if(!img||img.closest('.pcd-emp-row'))return;var isHome=/\/(pcd\/(ar\/)?)?(index\.html)?$/.test(location.pathname);var rules=isHome?SECTORS:(/blog/.test(location.pathname)?BLOG:[]);for(var i=0;i<rules.length;i++){if(rules[i][0].test(t)){setImg(img,rules[i][1],t);break}}});
/* Creamy: any remaining large gold/yellow box outside header/footer/hero/nav. */
document.querySelectorAll('main div,main section,main article,main a').forEach(function(el){if(el.closest('header,footer,nav,.hero,.page-hero,.subhero'))return;var r=el.getBoundingClientRect();if(r.width<320||r.height<130)return;var cs=getComputedStyle(el),bg=(cs.backgroundImage+' '+cs.backgroundColor);var m=bg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/g)||[];var gold=m.some(function(c){var p=c.match(/\d+/g).map(Number);return p[0]>175&&p[1]>120&&p[1]<215&&p[2]<125});if(gold)el.classList.add('pcd-creamy')});
/* Employer logos: exact personal-site files/links, oval cream pill logo+name, equal, own link, inside experience box. */
var EMP=[['Shutter Gate','shutter-gate.svg','https://kasemsaied.github.io/shutter-gate/'],['STC','stc.svg','https://www.stc.com.sa/'],['Sumou','sumou.svg','https://www.sumouholding.com/'],['Henkel','henkel.svg','https://www.henkel-gcc.com/'],['alfanar','alfanar.svg','https://www.alfanar.com/']];
var logos=Array.prototype.slice.call(document.querySelectorAll('img')).filter(function(im){return /(shutter-gate|stc|sumou|henkel|alfanar)\.svg/i.test(im.getAttribute('src')||'')});
if(logos.length&&!document.querySelector('.pcd-emp-row')){
 var box=logos[0].closest('a,article,section,div.card,div');
 while(box&&!/who stands behind|experience|خبرة|خلف/i.test(box.textContent||'')&&box.parentElement&&box.parentElement.tagName!=='BODY')box=box.parentElement;
 if(box){
  if(box.tagName==='A'){var div=document.createElement('div');Array.prototype.slice.call(box.attributes).forEach(function(a){if(a.name!=='href')div.setAttribute(a.name,a.value)});div.innerHTML=box.innerHTML;box.replaceWith(div);box=div}
  box.classList.add('pcd-creamy');
  var old=box.querySelectorAll('img');old.forEach(function(im){if(/(shutter-gate|stc|sumou|henkel|alfanar)\.svg/i.test(im.getAttribute('src')||'')){var p=im.parentElement;im.remove();if(p&&p!==box&&!p.textContent.trim()&&!p.querySelector('img'))p.remove()}});
  var base=/\/ar\//.test(location.pathname)?'../../assets/logos/':'../assets/logos/';
  var row=document.createElement('div');row.className='pcd-emp-row';
  EMP.forEach(function(e){var a=document.createElement('a');a.className='pcd-emp-pill';a.href=e[2];a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',e[0]);a.innerHTML='<img src="'+base+e[1]+'" alt="'+e[0]+' logo" loading="lazy" decoding="async"><span>'+e[0]+'</span>';row.appendChild(a)});
  box.appendChild(row);
 }
}
})();

/* Re-assert title-mirroring photos after earlier interval scripts; clean duplicate employer logos. */
(function(){var Q='?auto=format&fit=crop&w=640&q=68';var S=[[/contracting|مقاولات|هندسة/i,'1541888946425-d81bb19240f5'],[/industry|manufacturing|صناعة|تصنيع/i,'1581091226825-a6a2a5aee158'],[/trading|distribution|تجارة|توزيع/i,'1578575437130-527eed3abbec'],[/executive|تنفيذي/i,'1517502884422-41eaead166d4'],[/legal|قانون/i,'1564596823821-79b97151055e'],[/logistics|لوجست/i,'1601584115197-04ecc0da31d7']];var B=[[/arabic|english|عربي|إنجليزي|انجليزي/i,'1456513080510-7bf3a84b82f8'],[/prove|before the first meeting|يثبت|اجتماع/i,'1517502884422-41eaead166d4'],[/cost|price|تكلفة|سعر/i,'1554224155-6726b3ff858f']];function run(){var isHome=/\/(pcd\/(ar\/)?)?(index\.html)?$/.test(location.pathname);var rules=isHome?S:(/blog/.test(location.pathname)?B:[]);document.querySelectorAll('article,a,div').forEach(function(el){var h=el.querySelector('h2,h3,h4');var t=((h&&h.textContent)||'').trim();if(!t||t.length>90)return;var img=el.querySelector('img');if(!img||img.closest('.pcd-emp-row'))return;for(var i=0;i<rules.length;i++)if(rules[i][0].test(t)){var src='https://images.unsplash.com/photo-'+rules[i][1]+Q;if(img.getAttribute('src')!==src)img.src=src;img.loading='lazy';break}});document.querySelectorAll('img').forEach(function(im){if(/(shutter-gate|stc|sumou|henkel|alfanar)\.svg/i.test(im.getAttribute('src')||'')&&!im.closest('.pcd-emp-row'))im.remove()})}var n=0;var iv=setInterval(function(){run();if(++n>30)clearInterval(iv)},700);run()})();

/* Fix pass: ribbon nav selector, exact sector photos, creamy large boxes, employer pills. */
(function(){
var st=document.createElement('style');st.textContent='nav a{background:#050505!important;background-image:none!important;color:#e6c25a!important;border:1px solid rgba(230,194,90,.75)!important;text-shadow:none!important}nav a.active,nav a[aria-current="page"],nav a:active,nav a.pcd-nav-clicked{background:#ffffff!important;background-image:none!important;color:#171006!important;border-color:#ffffff!important}'+'.stat{background:linear-gradient(145deg,#fffdf4,#fff3d6)!important;color:#171006!important}.stat b,.stat span,.stat strong{color:#171006!important}'+'.pcd-emp-row{position:relative!important;z-index:3!important;display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:10px!important;width:100%!important;margin-top:16px!important}'+'@media(max-width:900px){.pcd-emp-row{grid-template-columns:repeat(2,1fr)!important}}'+'.pcd-emp-pill{position:relative!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;min-height:64px!important;padding:10px 12px!important;border-radius:999px!important;background:#fff8e7!important;color:#171006!important;border:1px solid rgba(184,134,11,.55)!important;text-decoration:none!important;font-weight:800!important;overflow:hidden!important}'+'.pcd-emp-pill img{position:static!important;width:44px!important;height:34px!important;max-width:44px!important;max-height:34px!important;object-fit:contain!important;transform:none!important;opacity:1!important;filter:none!important}'+'.pcd-emp-pill span,.pcd-creamy .pcd-emp-pill span{color:#171006!important;font-size:15px!important}'+'.pcd-creamy,.pcd-creamy h2,.pcd-creamy h3,.pcd-creamy p,.pcd-creamy span,.pcd-creamy li{color:#171006!important}';document.head.appendChild(st);
function norm(p){p=p.replace(/\/+$/,'');if(!p||/\/pcd(\/ar)?$/.test(p))p+='/index.html';return p}
var here=norm(location.pathname);
document.querySelectorAll('nav a[href]').forEach(function(a){try{var u=new URL(a.getAttribute('href'),location.href);if(u.origin===location.origin&&norm(u.pathname)===here){a.classList.add('active');a.setAttribute('aria-current','page')}}catch(e){}a.addEventListener('click',function(){a.classList.add('pcd-nav-clicked')})});
var Q='?auto=format&fit=crop&w=640&q=68';
var S=[[/contracting|مقاولات|هندسة/i,'1541888946425-d81bb19240f5'],[/industry|manufacturing|صناعة|تصنيع/i,'1581091226825-a6a2a5aee158'],[/trading|distribution|تجارة|توزيع/i,'1586528116311-ad8dd3c8310d'],[/executive|تنفيذي/i,'1517502884422-41eaead166d4'],[/legal|قانون/i,'1589829545856-d10d557cf95f'],[/logistics|لوجست/i,'1591419478162-a4dd21b7ec0a']];
function run(){
 if(/\/(pcd\/(ar\/)?)?(index\.html)?$/.test(location.pathname)){document.querySelectorAll('article,a,div').forEach(function(el){var h=el.querySelector('h2,h3,h4');var t=((h&&h.textContent)||'').trim();if(!t||t.length>90)return;var img=el.querySelector('img');if(!img||img.closest('.pcd-emp-row'))return;for(var i=0;i<S.length;i++)if(S[i][0].test(t)){var src='https://images.unsplash.com/photo-'+S[i][1]+Q;if(img.getAttribute('src')!==src)img.src=src;img.loading='lazy';break}})}
 document.querySelectorAll('main a,main article,main div,main section').forEach(function(el){if(el.closest('header,footer,nav,.hero,.page-hero,.subhero,.pcd-emp-row'))return;var r=el.getBoundingClientRect();if(r.width<280||r.height<130||r.width>1500)return;if(!el.querySelector('h2,h3'))return;var cs=getComputedStyle(el);var bg=cs.backgroundImage+' '+cs.backgroundColor;var cols=bg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/g)||[];var darkOrGold=cols.some(function(c){var p=c.match(/\d+/g).map(Number);return (p[0]<90&&p[1]<75&&p[2]<60)||(p[0]>175&&p[1]>120&&p[2]<125)});var hasPhoto=Array.prototype.some.call(el.querySelectorAll('img'),function(im){var ir=im.getBoundingClientRect();return ir.width>r.width*.7&&ir.height>r.height*.45});if(darkOrGold&&!hasPhoto){el.classList.add('pcd-creamy');el.style.setProperty('background','linear-gradient(145deg,#fffdf4,#fff3d6)','important');el.style.setProperty('color','#171006','important');el.querySelectorAll('h2,h3,h4,p,span,li').forEach(function(x){if(!x.closest('.pcd-emp-pill'))x.style.setProperty('color','#171006','important')})}});
}
var n=0,iv=setInterval(function(){run();if(++n>30)clearInterval(iv)},700);run();
})();
