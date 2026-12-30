/* PCD: keep training demos hidden WITHOUT breaking card grids.
   Legitimate text cards whose overlay pointed at portfolio/case-studies are
   kept and retargeted. Portfolio/Case Studies boxes become honest boxes:
   Executed Projects (3 live) and Signature Demos (6, WhatsApp request).
   Training-demo cards/links (EN+AR) removed; no 349 claim; orphan rows balanced. */
(function () {
  'use strict';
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
  if (/(portfolio|case-studies)\.html$/.test(location.pathname)) return; /* direct URL only: unlinked + noindex */  var PORTFOLIO_HEAD = /portfolio|case stud|training|معرض|دراسات الحالة|نماذج تدريبية|أعمالنا/i;
  var PORTFOLIO_HEAD = /portfolio|case stud|training|معرض|دراسات الحالة|نماذج تدريبية|أعمالنا/i; var replaced = 0; document.querySelectorAll('a.card,a.stat,a.boxlink').forEach(function (a) { if (!isDemo(a)) return; var head = a.querySelector('h2,h3,h4'); var ht = head ? head.textContent : ''; if (a.classList.contains('card') && PORTFOLIO_HEAD.test(ht)) { var kind = replaced++ % 2 === 0 ? 'executed' : 'signature'; a.classList.add('pcd-replacement'); a.setAttribute('href', T[kind][3]); a.setAttribute('aria-label', T[kind][0]); a.innerHTML = '<h3>' + T[kind][0] + '</h3><p>' + T[kind][1] + '</p><span class="more">' + T[kind][2] + '</span>'; } else { a.setAttribute('href', a.classList.contains('stat') ? 'index.html' : 'contact.html'); } });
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
    if (/live case studies|case studies|portfolio|دراسات حالة|دراسة حالة|أعمالنا|معرض الأعمال/i.test(h.textContent) &&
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

(function(){var nav=document.querySelector('header nav');if(!nav||nav.querySelector('a[href="design.html"]'))return;var ar=document.documentElement.dir==='rtl';var a=document.createElement('a');a.href='design.html';a.textContent=ar?'التصميم':'Design';if(/design\.html$/.test(location.pathname))a.className='active';var s=nav.querySelector('a[href="services.html"]');if(s&&s.nextSibling)nav.insertBefore(a,s.nextSibling);else nav.appendChild(a);})();

(function(){document.querySelectorAll('img[alt^="Exquisite"]').forEach(function(i){i.src='/kasem-portfolio/pcd/assets/exquisite-shutter.jpg';});})();

(function(){var g=document.querySelector('.homecards');if(!g||g.querySelector('a[href="design.html"]'))return;var ar=document.documentElement.dir==='rtl';var a=document.createElement('a');a.className='card';a.href='design.html';a.innerHTML=ar?'<h3>التصميم</h3><p>عروض وشعار وبروفايل وتأهيل ومناقصات وسنوي وسوشيال وحقيبة السلطة.</p><span>افتح الصفحة ←</span>':'<h3>Design</h3><p>Presentation, logo, profile, prequal, tender, annual, social and Authority Kit.</p><span>Open page →</span>';g.appendChild(a);})();

(function(){if(!/design\.html$/.test(location.pathname))return;var ar=document.documentElement.dir==='rtl';var brand=document.querySelector('header .brand');if(brand&&!brand.querySelector('img')){var im=document.createElement('img');im.src='/kasem-portfolio/assets/pcd-logo.png';im.alt='PCD — Premium Corporate Digital';im.style.cssText='height:54px;width:auto;vertical-align:middle;margin-inline-end:12px';brand.prepend(im);}var photos=['photo-1758691736483-5f600b509962','photo-1626785774573-4b799315345d','photo-1541462608143-67571c6738dd','photo-1583521214690-73421a1829a9','photo-1450101499163-c8848c66ca85','photo-1762427354251-f008b64dbc32','photo-1611926653458-09294b3142bf','photo-1558655146-9f40138edfeb','photo-1586717791821-3f44a563fa4c'];var grid=document.querySelector('main .grid');if(grid&&grid.children.length===8){var q=document.createElement('div');q.className='card';q.innerHTML=ar?'<h3>تصميم سريع Quick Design</h3><p>تصميم سريع خلال 48 ساعة للعروض والسوشيال والمستندات العاجلة.</p><p><strong>من 750 ريال</strong></p>':'<h3>Quick Design</h3><p>Fast 48-hour design for urgent presentations, social and documents.</p><p><strong>From SAR 750</strong></p>';grid.appendChild(q);var b=document.createElement('div');b.className='card';b.innerHTML=ar?'<h3>بطاقات الأعمال والقرطاسية</h3><p>بطاقة أعمال وترويسة وظرف وتوقيع بريد إلكتروني بهوية واحدة.</p><p><strong>ابتداءً من 750 ريال</strong></p>':'<h3>Business Cards & Stationery</h3><p>Business card, letterhead, envelope and email signature in one identity.</p><p><strong>From SAR 750</strong></p>';grid.appendChild(b);}document.querySelectorAll('main .grid .card').forEach(function(c,i){var t=c.querySelector('h3')?c.querySelector('h3').textContent:'Design';var a=document.createElement('a');a.href='https://wa.me/966553075340?text='+encodeURIComponent((ar?'مرحباً، أرغب في خدمة التصميم: ':'Hello, I would like the design service: ')+t);a.target='_blank';a.rel='noopener';a.className=c.className+' design-box';a.innerHTML='<img class="design-photo" loading="lazy" alt="" src="https://images.unsplash.com/'+photos[i%photos.length]+'?w=640&q=60&auto=format&fit=crop">'+c.innerHTML;c.replaceWith(a);});var bx=document.querySelectorAll('main .grid .design-box');if(bx.length){var bi=bx[bx.length-1].querySelector('img');if(bi)bi.src='https://images.unsplash.com/photo-1718670013988-c6e3edb92345?auto=format&fit=crop&w=640&q=60';}var sg=document.querySelector('#students .students-grid');if(sg&&!sg.querySelector('[data-grad-invite]')){var s=document.createElement('a');s.className='student-box';s.setAttribute('data-grad-invite','1');s.target='_blank';s.rel='noopener';s.href='https://wa.me/966553075340?text='+encodeURIComponent(ar?'مرحباً، أريد خدمة دعوة التخرج وبطاقة الشكر':'Hello, I would like the student service: Graduation Invitation & Thank-You Card');s.innerHTML=ar?'<img loading="lazy" alt="دعوة التخرج وبطاقة الشكر" src="https://images.unsplash.com/photo-1758825178518-ca48833a6c57?auto=format&fit=crop&w=640&q=60"><h3>دعوة التخرج وبطاقة الشكر</h3><p>دعوة تخرج للعائلة وبطاقة شكر للمشرفين، متناسقة مع حقيبة التخرج.</p><strong>ابتداءً من 100 ريال</strong>':'<img loading="lazy" alt="Graduation Invitation & Thank-You Card" src="https://images.unsplash.com/photo-1758825178518-ca48833a6c57?auto=format&fit=crop&w=640&q=60"><h3>Graduation Invitation & Thank-You Card</h3><p>A graduation invitation for family and a thank-you card for supervisors, matching your Graduation Kit.</p><strong>From SAR 100</strong>';sg.appendChild(s);}})();

(function(){document.querySelectorAll('.design-box').forEach(function(a){a.style.setProperty('background','linear-gradient(160deg,#2a1c0d,#0d0a06)','important');a.style.setProperty('padding','0','important');a.querySelectorAll('h3').forEach(function(h){h.style.setProperty('color','#e8c766','important')});a.querySelectorAll('p').forEach(function(p){p.style.setProperty('color','#fff6dc','important')});});var nav=document.querySelector('header nav');if(nav&&/design\.html$/.test(location.pathname)){nav.querySelectorAll('a').forEach(function(x){x.classList.toggle('active',x.getAttribute('href')==='design.html')});}})();

document.querySelectorAll(".homecards a[href*=design]").forEach(c=>{if(!c.querySelector("img")){let i=document.createElement("img");i.className="card-photo";i.loading="lazy";i.alt="";i.src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=640&q=60&auto=format&fit=crop";c.prepend(i)}});document.querySelectorAll(".homecards>a.card").forEach(c=>c.style.setProperty("grid-column","auto","important"));document.querySelectorAll("img[alt=\"Kasem Saied\"]").forEach(im=>{let p=im.parentElement;p.style.setProperty("display","flex","important");p.style.setProperty("flex-direction","column","important");p.style.setProperty("align-items","center","important");p.style.setProperty("text-align","center","important");im.style.order="5";[...p.children].forEach(c=>{if(c.tagName==="H2")c.style.order="1";if(c.tagName==="P")c.style.order="2";if(c.querySelector&&c.querySelector("img")&&c!==im){c.style.order="4";c.style.setProperty("background","#171106","important");c.style.width="220px";c.style.height="100px";c.style.display="inline-flex";c.style.alignItems="center";c.style.justifyContent="center";let li=c.querySelector("img");li.style.maxWidth="190px";li.style.maxHeight="76px";li.style.background="#fff";li.style.padding="8px";li.style.borderRadius="12px"}if(c.tagName==="A"&&!c.querySelector("img"))c.style.order="6"})});document.querySelectorAll(".homecards a.card").forEach(c=>c.style.setProperty("grid-column","auto","important"));document.querySelectorAll(".homecards a[href*=design] img").forEach(i=>{i.src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=640&q=60&auto=format&fit=crop";i.style.setProperty("content","normal","important")});let dc=document.querySelector(".homecards a[href*=design]");let fc=document.querySelector(".homecards a[href*=assessment]");if(dc&&fc)fc.before(dc);

/* Why PCD founder box final layout: photo left, writing under it, logos row below, big badges (2026-12-30) */
(function(){document.querySelectorAll('.founder-card').forEach(function(p){if(!p.querySelector('.logos'))return;var s=function(el,prop,val){el.style.setProperty(prop,val,'important')};s(p,'display','grid');s(p,'grid-template-columns','280px 1fr');s(p,'column-gap','28px');s(p,'row-gap','18px');s(p,'align-items','start');s(p,'text-align','start');s(p,'padding','28px 30px 32px');var im=p.querySelector('img[src*="kasem"]');if(im){s(im,'grid-column','1');s(im,'grid-row','2');s(im,'order','0');s(im,'width','100%');s(im,'height','300px');s(im,'object-fit','cover')}var copy=p.querySelector(':scope>div:not(.logos)');if(copy)s(copy,'display','contents');var h=p.querySelector('h2');if(h){s(h,'grid-column','1/-1');s(h,'grid-row','1');s(h,'order','0')}p.querySelectorAll(':scope>div:not(.logos)>p').forEach(function(el){if(el.querySelector('.tag')){s(el,'grid-column','2');s(el,'grid-row','2/4');s(el,'display','grid');s(el,'gap','16px');s(el,'order','0')}else if(el.textContent.trim()){s(el,'grid-column','1');s(el,'grid-row','3/5');s(el,'order','0')}});var lg=p.querySelector('.logos');if(lg){s(lg,'grid-column','1/-1');s(lg,'grid-row','5');s(lg,'display','grid');s(lg,'grid-template-columns','repeat(5,1fr)');s(lg,'gap','14px');s(lg,'order','0');lg.querySelectorAll('a').forEach(function(a){s(a,'display','flex');s(a,'align-items','center');s(a,'justify-content','center');s(a,'height','88px');s(a,'background','#fff8e6');s(a,'border','2px solid #c9a227');s(a,'border-radius','999px');s(a,'padding','12px 16px')});lg.querySelectorAll('img').forEach(function(i){s(i,'max-width','100%');s(i,'max-height','54px');s(i,'width','auto');s(i,'height','auto');s(i,'object-fit','contain')})}var b=p.querySelector('a.btn');if(b){s(b,'grid-column','2');s(b,'grid-row','4');s(b,'justify-self','start');s(b,'order','0')}})})();

/* PCD corporate document footer links (Item B) */
(function(){function corp(){try{var f=document.querySelector('footer');if(!f||f.querySelector('.pcd-corp-links')||(f.querySelector('a[href$="confidentiality.html"]')&&f.querySelector('a[href$="service-scope.html"]')))return;var ar=(document.documentElement.lang||'').indexOf('ar')===0||document.documentElement.dir==='rtl'||/\/ar\//.test(location.pathname);var d=document.createElement('div');d.className='pcd-corp-links';d.style.cssText='display:flex;flex-wrap:wrap;gap:14px;justify-content:center;padding:14px 10px;border-top:1px solid #B89656';var links=ar?[['privacy.html','سياسة الخصوصية'],['terms.html','الشروط والأحكام'],['confidentiality.html','سرية العميل'],['service-scope.html','نطاق الخدمة والدعم']]:[['privacy.html','Privacy Policy'],['terms.html','Terms & Conditions'],['confidentiality.html','Client Confidentiality'],['service-scope.html','Service Scope & Support']];links.forEach(function(x){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];a.style.cssText='color:#E3C98F;font-size:14px';d.appendChild(a);});f.appendChild(d);}catch(e){}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',corp);else corp();})();

/* Tidy batch: keep new sections above footer and standardise email */
(function(){function tidy(){try{var f=document.querySelector('footer');if(f){var n=f.nextElementSibling;while(n){var nx=n.nextElementSibling;if(n.tagName==='SECTION'||n.tagName==='ARTICLE'){f.parentNode.insertBefore(n,f);}n=nx;}}document.querySelectorAll('a[href^="mailto:kasemali82@gmail.com"]').forEach(function(a){a.href=a.href.replace('kasemali82@gmail.com','kasem.saied@gmail.com');});var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var t;while(t=w.nextNode()){if(t.nodeValue.indexOf('kasemali82@gmail.com')>-1)t.nodeValue=t.nodeValue.replace(/kasemali82@gmail\.com/g,'kasem.saied@gmail.com');}}catch(e){}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tidy);else tidy();})();

/* Company Vault: nav link sitewide + strong home section (EN/AR). */
(function(){
'use strict';
if(document.documentElement.dataset.pcdVault)return;
document.documentElement.dataset.pcdVault='1';
var ar=(document.documentElement.lang||'').indexOf('ar')===0||document.documentElement.dir==='rtl'||/\/ar\//.test(location.pathname);
var nav=document.querySelector('.vnav')||document.querySelector('header .nav')||document.querySelector('header nav')||document.querySelector('.nav');
if(nav&&!nav.querySelector('a[href$="vault.html"]')){var a=document.createElement('a');a.href='vault.html';a.textContent=ar?'الخزنة':'Vault';nav.appendChild(a);}
var home=/\/pcd\/(ar\/)?(index\.html)?$/.test(location.pathname);
if(!home||document.getElementById('company-vault'))return;
var wa='https://wa.me/966553075340?text='+encodeURIComponent(ar?'مرحباً PCD، أرغب في تقييم خزنة الشركة لشركتي.':'Hello PCD, I would like a Company Vault assessment for my company.');
var s=document.createElement('section');s.id='company-vault';
s.setAttribute('style','background:linear-gradient(135deg,#0a1a33,#162f57);color:#f7f1e3;border-top:3px solid #c9a35c;border-bottom:3px solid #c9a35c;padding:56px 22px;font-family:Georgia,serif');
s.innerHTML=ar?
'<div style="max-width:1080px;margin:0 auto"><div style="color:#e8c987;letter-spacing:2px">أنظمة التحكم من PCD</div><h2 style="font-size:clamp(28px,4vw,44px);margin:10px 0;color:#f7f1e3">خزنة الشركة — نظام التحكم</h2><p style="font-size:18px;line-height:1.8;max-width:820px;color:#efe6d2">الموظفون وتنبيهات الإقامة والجواز والعقد قبل 90 / 60 / 30 يوماً، الفروع والإيجارات، الموردون والعملاء والشركاء الدوليون ومستندات الشركة — في نظام واحد مع لوحة تنبيهات وصلاحيات وقفل ونسخ احتياطية. مصمم من خبرة 25 عاماً في المكاتب التنفيذية. العرض التوضيحي يستخدم بيانات تجريبية.</p><p><a href="vault.html" style="display:inline-block;background:linear-gradient(135deg,#c9a35c,#e8c987);color:#081426;font-weight:bold;padding:13px 24px;border-radius:999px;text-decoration:none;margin:6px 0 0 10px">اكتشف خزنة الشركة</a><a href="'+wa+'" style="display:inline-block;border:1px solid #c9a35c;color:#e8c987;padding:13px 24px;border-radius:999px;text-decoration:none">اطلب تقييماً عبر واتساب</a></p></div>':
'<div style="max-width:1080px;margin:0 auto"><div style="color:#e8c987;letter-spacing:3px;text-transform:uppercase;font-size:13px">PCD Control Systems</div><h2 style="font-size:clamp(28px,4vw,44px);margin:10px 0;color:#f7f1e3">Company Vault — Control System</h2><p style="font-size:18px;line-height:1.7;max-width:820px;color:#efe6d2">Employees with Iqama, passport and contract alerts at 90 / 60 / 30 days, branches and rents, suppliers, clients, international partners and company documents — one controlled system with an alerts dashboard, roles, lock and backups. Designed from 25 years of executive-office experience. Demonstration uses sample data.</p><p><a href="vault.html" style="display:inline-block;background:linear-gradient(135deg,#c9a35c,#e8c987);color:#081426;font-weight:bold;padding:13px 24px;border-radius:999px;text-decoration:none;margin:6px 10px 0 0">Discover Company Vault</a><a href="'+wa+'" style="display:inline-block;border:1px solid #c9a35c;color:#e8c987;padding:13px 24px;border-radius:999px;text-decoration:none">Request an assessment on WhatsApp</a></p></div>';
var f=document.querySelector('footer');
if(f&&f.parentNode)f.parentNode.insertBefore(s,f);else document.body.appendChild(s);
})();

/* Vault dynamo tagline + local strip photos (EN/AR). */
(function(){'use strict';if(!/vault\.html$/.test(location.pathname))return;var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';var imgs=document.querySelectorAll('.strip img');var srcs=[base+'executive-office-hero.jpg',base+'boardroom-meeting.jpg',base+'corporate-website-laptop.jpg'];imgs.forEach(function(im,i){if(srcs[i])im.src=srcs[i];});var h=document.querySelector('.vhero h1');if(h&&!document.getElementById('vault-dynamo')){var p=document.createElement('p');p.id='vault-dynamo';p.setAttribute('style','font-size:clamp(24px,3vw,36px);color:#e8c987;font-weight:bold;margin:6px 0 14px;text-shadow:0 3px 16px rgba(0,0,0,.6)');p.textContent=ar?'الدينامو للتحكم في الشركة.':'The dynamo of company control.';h.parentNode.insertBefore(p,h.nextSibling);}var f=document.querySelector('footer');if(f&&!document.getElementById('vault-dynamo-full')){var s=document.createElement('section');s.id='vault-dynamo-full';s.setAttribute('style','background:linear-gradient(160deg,#10294e,#081a36);color:#f3ead6;border-top:3px solid #c9a35c;border-bottom:3px solid #c9a35c;padding:44px 24px;text-align:center;font-family:Georgia,serif;box-shadow:0 16px 36px rgba(13,33,66,.28)');s.innerHTML='<div style="max-width:980px;margin:0 auto;font-size:clamp(22px,3vw,34px);line-height:1.5"><span style="color:#e8c987;font-weight:bold">'+(ar?'الخزنة هي دينامو التحكم في الشركة:':'The Vault is the dynamo of company control:')+'</span> '+(ar?'كل شيء تحت الضوء، كل شيء تحت السيطرة.':'everything under the light, everything under control.')+'</div>';f.parentNode.insertBefore(s,f);}})();

/* Readable header tagline on every PCD page (EN/AR). */
(function(){'use strict';if(document.getElementById('pcd-tagline'))return;var ar=/\/ar\//.test(location.pathname)||document.documentElement.dir==='rtl';var brand=document.querySelector('header .vbrand')||document.querySelector('header a.logo')||document.querySelector('header .logo');if(!brand)return;var t=document.createElement('div');t.id='pcd-tagline';t.textContent=ar?'مواقع الشركات • الهوية التنفيذية':'CORPORATE WEBSITES \u2022 EXECUTIVE BRANDING';t.setAttribute('style','flex-basis:100%;order:99;font-family:Georgia,serif;font-size:15px;font-weight:bold;letter-spacing:2.5px;color:#f3ead6;text-shadow:0 1px 6px rgba(0,0,0,.55);margin-top:2px;white-space:nowrap');var wrap=brand.parentNode;if(wrap){wrap.style.flexWrap='wrap';wrap.appendChild(t);}var logo=brand.querySelector('img.logo,svg');if(logo){logo.style.height='78px';logo.style.width='auto';}})();

/* Exact phrase: The Dynamo Of Company Control */
(function(){'use strict';var ar=/\/ar\//.test(location.pathname);var d=document.getElementById('vault-dynamo');if(d&&!ar)d.textContent='The Dynamo Of Company Control';var f=document.getElementById('vault-dynamo-full');if(f&&!ar)f.innerHTML='<div style="max-width:980px;margin:0 auto;font-size:clamp(22px,3vw,34px);line-height:1.5"><span style="color:#e8c987;font-weight:bold">The Vault Is The Dynamo Of Company Control:</span> Everything Under The Light, Everything Under Control.</div>';var home=document.getElementById('company-vault');if(home&&!ar&&!document.getElementById('home-dynamo')){var p=document.createElement('p');p.id='home-dynamo';p.setAttribute('style','font-size:clamp(22px,3vw,32px);color:#e8c987;font-weight:bold;margin:8px 0');p.textContent='The Dynamo Of Company Control';var h=home.querySelector('h2');if(h)h.parentNode.insertBefore(p,h.nextSibling);}})();

/* Executive Branding high-resolution atmosphere photos + Vault strip fix. */
(function(){'use strict';var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';var photos=[base+'PCD-Executive-Office-Daylight.png',base+'PCD-Boardroom-Black-Gold.png',base+'PCD-Executive-Office-Sunset.png'];function frame(im){im.style.objectFit='cover';im.style.border='3px solid #c9a35c';im.style.borderRadius='16px';im.style.boxShadow='0 16px 36px rgba(13,33,66,.3)';}var strip=document.querySelectorAll('.strip img');strip.forEach(function(im,i){if(photos[i]){im.src=photos[i];im.alt=ar?'أجواء تنفيذية':'Executive atmosphere';frame(im);}});var exec=[];document.querySelectorAll('img').forEach(function(im){var s=(im.getAttribute('src')||'')+' '+(im.alt||'');if(/executive-office|boardroom|executive branding|الهوية التنفيذية/i.test(s)&&!/logo|diamond/i.test(s))exec.push(im);});exec.slice(0,3).forEach(function(im,i){im.src=photos[i%3];frame(im);});})();

/* Corporate Digital photos + PCD Digital Care division title. */
(function(){'use strict';var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';var photos=[base+'PCD-Control-Room-Dashboards.png',base+'PCD-Server-Corridor.png',base+'PCD-Digital-Operations-Centre.png'];function frame(im){im.style.objectFit='cover';im.style.border='3px solid #c9a35c';im.style.borderRadius='16px';im.style.boxShadow='0 16px 36px rgba(13,33,66,.3)';}if(/vault\.html$/.test(location.pathname)){var dash=document.querySelector('.dash');if(dash&&!document.getElementById('vault-control-photo')){var im=document.createElement('img');im.id='vault-control-photo';im.src=photos[0];im.alt=ar?'أجواء مركز تحكم رقمي':'Digital control centre atmosphere';im.setAttribute('style','width:100%;height:320px;margin-top:20px');frame(im);dash.appendChild(im);}}var corp=[];document.querySelectorAll('img').forEach(function(im){var s=(im.getAttribute('src')||'')+' '+(im.alt||'');if(/corporate-website|digital|dashboard|server|operations/i.test(s)&&!/logo|diamond|executive|boardroom/i.test(s))corp.push(im);});corp.slice(0,3).forEach(function(im,i){im.src=photos[i%3];frame(im);});document.querySelectorAll('h2,h3').forEach(function(h){var t=(h.textContent||'').trim();if(/^(PCD )?Digital Care$/i.test(t))h.textContent='PCD Digital Care';if(/العناية الرقمية/.test(t)&&t.length<40)h.textContent='PCD العناية الرقمية';});})();

/* KAFD Riyadh dusk hero/strip + towers gallery. */
(function(){'use strict';var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';var photos=[base+'PCD-KAFD-Riyadh-Dusk.png',base+'PCD-Glass-Towers-Reflection.png',base+'PCD-Corporate-Towers-Night.png'];var hero=document.querySelector('.vhero');if(hero)hero.style.backgroundImage="linear-gradient(100deg,rgba(6,17,36,.92) 28%,rgba(10,28,56,.62) 60%,rgba(10,28,56,.28)),url('"+photos[0]+"')";if(hero){hero.style.backgroundSize='cover';hero.style.backgroundPosition='center';}document.querySelectorAll('.strip img').forEach(function(im,i){if(photos[i]){im.src=photos[i];im.alt=ar?'أبراج الرياض':'Riyadh corporate towers';im.style.objectFit='cover';im.style.border='3px solid #c9a35c';im.style.boxShadow='0 16px 36px rgba(13,33,66,.3)';}});})();

/* Final identity colours: Midnight Navy #122338, Antique Gold #C2A05F, Ivory #F2EEE5. */
(function(){'use strict';var st=document.createElement('style');st.textContent=':root{--navy:#122338!important;--midnight-navy:#122338!important;--gold:#C2A05F!important;--antique-gold:#C2A05F!important;--ivory:#F2EEE5!important}body{background-color:#F2EEE5!important}header,.vhead,footer,.vfoot{background-color:#122338!important;border-color:#C2A05F!important}.card,.vcard,.dash,.alert,.note,.vstat,.stat{background-color:#122338!important;border-color:#C2A05F!important;color:#F2EEE5!important}.card h3,.vcard h3,.price,.care{color:#C2A05F!important}.card p,.vcard p{color:#F2EEE5!important}';document.head.appendChild(st);})();

/* Division photo galleries directly under titles. */
(function(){'use strict';if(!/\/pcd\/(ar\/)?(index\.html)?$/.test(location.pathname))return;var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';var exec=[base+'PCD-Executive-Office-Daylight.png',base+'PCD-Boardroom-Black-Gold.png',base+'PCD-Executive-Office-Sunset.png'];var corp=[base+'PCD-Control-Room-Dashboards.png',base+'PCD-Server-Corridor.png',base+'PCD-Digital-Operations-Centre.png',base+'PCD-KAFD-Riyadh-Dusk.png',base+'PCD-Glass-Towers-Reflection.png',base+'PCD-Corporate-Towers-Night.png'];function gallery(id,photos,alt){var d=document.createElement('div');d.id=id;d.setAttribute('style','display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:22px 0');photos.forEach(function(src){var im=document.createElement('img');im.src=src;im.alt=alt;im.loading='lazy';im.setAttribute('style','width:100%;height:230px;object-fit:cover;border:3px solid #C2A05F;border-radius:16px;box-shadow:0 16px 36px rgba(18,35,56,.3)');d.appendChild(im);});return d;}document.querySelectorAll('h2,h3').forEach(function(h){var t=(h.textContent||'').trim();if(/Executive Branding|الهوية التنفيذية/.test(t)&&!document.getElementById('exec-gallery'))h.parentNode.insertBefore(gallery('exec-gallery',exec,ar?'أجواء تنفيذية':'Executive atmosphere'),h.nextSibling);if(/Corporate Digital|الرقمية للشركات|كوربوريت ديجيتال/.test(t)&&!document.getElementById('corp-gallery'))h.parentNode.insertBefore(gallery('corp-gallery',corp,ar?'أجواء رقمية للشركات':'Corporate digital atmosphere'),h.nextSibling);});})();

/* Services / Industries / Executed Projects galleries under titles. Executed uses only 2 approved photos. */
(function(){'use strict';var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';function gallery(id,files,alt){var d=document.createElement('div');d.id=id;d.setAttribute('style','display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:22px 0');files.forEach(function(f){var im=document.createElement('img');im.src=base+f;im.alt=alt;im.loading='lazy';im.setAttribute('style','width:100%;height:230px;object-fit:cover;border:3px solid #C2A05F;border-radius:16px;box-shadow:0 16px 36px rgba(18,35,56,.3)');d.appendChild(im);});return d;}var sets=[['services-gallery',['PCD-Glass-Headquarters-Lake.png','PCD-Glass-Campus-Entrance.png','PCD-Towers-Looking-Up.jpg'],/^(Services|الخدمات)$/],['industries-gallery',['PCD-Factory-Automation-Orange.png','PCD-Robotics-Production-Line.png','PCD-Heavy-Industry-Plant.png'],/^(Industries|القطاعات)$/],['executed-gallery',['PCD-Website-Design-Studio.png','PCD-Design-Studio-Skyline.png'],/Executed Projects|المشاريع المنفذة/]];document.querySelectorAll('h1,h2,h3').forEach(function(h){var t=(h.textContent||'').trim();sets.forEach(function(s){if(s[2].test(t)&&!document.getElementById(s[0]))h.parentNode.insertBefore(gallery(s[0],s[1],ar?'أجواء مؤسسية':'Corporate atmosphere'),h.nextSibling);});});})();

/* Why PCD boardroom/executive-office atmosphere gallery EN+AR (illustrative, not PCD premises). Gold #C2A05F frames, navy #122338 shadows, lazy-loaded. */
(function(){'use strict';var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';var why=/why-pcd\.html$/.test(location.pathname);var home=/\/pcd\/(ar\/)?(index\.html)?$/.test(location.pathname);if(!why&&!home)return;var all=[['04-Navy-Gold-Executive-Office.png','Navy and gold executive office atmosphere','أجواء مكتب تنفيذي بالكحلي والذهبي'],['01-Marble-Boardroom-Skyline.png','Marble boardroom with skyline atmosphere','أجواء قاعة اجتماعات رخامية تطل على المدينة'],['11-Chandelier-Boardroom-Skyline.png','Chandelier boardroom atmosphere','أجواء قاعة اجتماعات بثريا وإطلالة على المدينة'],['05-Boardroom-City-Dusk.png','Boardroom at city dusk atmosphere','أجواء قاعة اجتماعات عند غسق المدينة'],['13-Navy-Wall-Executive-Desk.png','Executive desk against a navy wall atmosphere','أجواء مكتب تنفيذي بجدار كحلي'],['12-Wood-Boardroom-Towers.png','Wood boardroom with towers atmosphere','أجواء قاعة اجتماعات خشبية تطل على الأبراج'],['16-Boardroom-Night-Blue.png','Boardroom at night in blue tones atmosphere','أجواء قاعة اجتماعات ليلية بدرجات زرقاء'],['08-Navy-Library-Executive-Office.jpg','Navy library executive office atmosphere','أجواء مكتب تنفيذي بمكتبة كحلية']];var files=why?all:all.slice(0,4);document.querySelectorAll('h1,h3').forEach(function(h){var t=(h.textContent||'').trim();if(!/^(Why PCD|لماذا PCD)$/.test(t)||document.getElementById('why-pcd-gallery'))return;var d=document.createElement('div');d.id='why-pcd-gallery';d.setAttribute('style',why?'display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:24px 0 10px':'display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:14px 0');files.forEach(function(f){var im=document.createElement('img');im.src=base+f[0];im.alt=ar?f[2]:f[1];im.loading='lazy';im.decoding='async';im.width=1200;im.height=800;im.setAttribute('style','width:100%;height:'+(why?'230px':'120px')+';object-fit:cover;display:block;background:#122338;border:3px solid #C2A05F;border-radius:16px;box-shadow:0 16px 36px rgba(18,35,56,.35)');d.appendChild(im);});h.parentNode.insertBefore(d,h.nextSibling);if(why){var c=document.createElement('p');c.textContent=ar?'أجواء قاعات اجتماعات ومكاتب تنفيذية — صور توضيحية.':'Boardroom and executive-office atmosphere — illustrative imagery.';c.setAttribute('style','margin:0 0 22px;font-size:14px;color:#122338;opacity:.75');d.parentNode.insertBefore(c,d.nextSibling);}});})();

/* Our Process executive-meeting atmosphere gallery EN+AR (people are atmosphere only, not PCD team/clients). Gold #C2A05F frames, lazy-loaded. */
(function(){'use strict';var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';var proc=/process\.html$/.test(location.pathname);var home=/\/pcd\/(ar\/)?(index\.html)?$/.test(location.pathname);if(!proc&&!home)return;var files=[['01-Executive-Meeting-Night.png','Executive meeting at night atmosphere','أجواء اجتماع تنفيذي ليلي'],['03-Strategic-Plan-Presentation.png','Strategic plan presentation atmosphere','أجواء عرض خطة استراتيجية'],['04-Sunset-Strategy-Meeting.png','Sunset strategy meeting atmosphere','أجواء اجتماع استراتيجي عند الغروب'],['08-World-Map-Boardroom.jpg','World map boardroom atmosphere','أجواء قاعة اجتماعات بخريطة العالم']];document.querySelectorAll('h1,h3').forEach(function(h){var t=(h.textContent||'').trim();var match=proc?h.tagName==='H1':/^(Our Process|طريقة العمل)$/.test(t);if(!match||document.getElementById('our-process-gallery'))return;var d=document.createElement('div');d.id='our-process-gallery';d.setAttribute('style',proc?'display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:24px 0 10px':'display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:14px 0');files.forEach(function(f){var im=document.createElement('img');im.src=base+f[0];im.alt=ar?f[2]:f[1];im.loading='lazy';im.decoding='async';im.width=1200;im.height=800;im.setAttribute('style','width:100%;height:'+(proc?'230px':'120px')+';object-fit:cover;display:block;background:#122338;border:3px solid #C2A05F;border-radius:16px;box-shadow:0 16px 36px rgba(18,35,56,.35)');d.appendChild(im);});h.parentNode.insertBefore(d,h.nextSibling);if(proc){var c=document.createElement('p');c.textContent=ar?'أجواء اجتماعات تنفيذية — صور توضيحية.':'Executive-meeting atmosphere — illustrative imagery.';c.setAttribute('style','margin:0 0 22px;font-size:14px;color:#F2EEE5;opacity:.85');d.parentNode.insertBefore(c,d.nextSibling);}});})();

/* Our Process extra atmosphere photos EN+AR (not PCD team/clients), process page only. */
(function(){'use strict';if(!/process\.html$/.test(location.pathname))return;var ar=/\/ar\//.test(location.pathname);var base=ar?'../assets/':'assets/';var g=document.getElementById('our-process-gallery');if(!g||document.getElementById('our-process-extra'))return;g.id='our-process-extra';var files=[['11-Systems-Diagram-Meeting.png','Systems diagram meeting atmosphere','أجواء اجتماع مخطط الأنظمة'],['13-Round-Table-Dashboards.png','Round table dashboards meeting atmosphere','أجواء اجتماع طاولة مستديرة ولوحات مؤشرات'],['14-World-Map-Wall-Meeting.png','World map wall meeting atmosphere','أجواء اجتماع أمام جدار خريطة العالم'],['17-Marble-Boardroom-Chandelier.jpg','Marble boardroom chandelier atmosphere','أجواء قاعة اجتماعات رخامية بثريا']];files.forEach(function(f){var im=document.createElement('img');im.src=base+f[0];im.alt=ar?f[2]:f[1];im.loading='lazy';im.decoding='async';im.width=1200;im.height=800;im.setAttribute('style','width:100%;height:230px;object-fit:cover;display:block;background:#122338;border:3px solid #C2A05F;border-radius:16px;box-shadow:0 16px 36px rgba(18,35,56,.35)');g.appendChild(im);});})();
