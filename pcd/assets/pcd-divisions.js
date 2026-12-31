/* PCD home: three divisions section (navy-gold-ivory test, this section only). */
(function () {
  if (document.querySelector('.pcd-divisions')) return;
  var target = document.querySelector('.homecards');
  if (!target || !target.parentNode) return;
  var ar = (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0;
  var photos = [
    (ar ? '../assets/' : 'assets/') + 'PCD-Division-Executive-Branding.svg',
    (ar ? '../assets/' : 'assets/') + 'PCD-Division-Corporate-Digital.svg',
    (ar ? '../assets/' : 'assets/') + 'PCD-Division-Digital-Care.svg'
  ];
  var data = ar ? {
    heading: 'ثلاثة أقسام. معيار واحد للهيبة.',
    small: 'نطاقات مشاريع نموذجية — يعتمد العرض النهائي على نطاق العمل. باقاتنا الخمس هي قائمة الأسعار الرسمية.',
    wa: 'واتساب',
    cards: [
      { title: 'بناء الهوية التنفيذية', line: 'رؤساء مجالس الإدارة والرؤساء التنفيذيون وأصحاب الأعمال ومكاتب الاستثمار الخاصة.', price: 'مشروع نموذجي من 8,000 إلى 25,000 ريال', alt: 'قاعة اجتماعات تنفيذية' },
      { title: 'الحلول الرقمية للشركات', line: 'مواقع الشركات والمنصات الصناعية والحلول الرقمية بالعربية والإنجليزية.', price: 'مشروع نموذجي من 15,000 إلى 45,000 ريال', alt: 'أبراج مركز الملك عبدالله المالي في الرياض' },
      { title: 'الرعاية الرقمية', line: 'الصيانة والأمن والمحتوى والمراقبة والتحسين المستمر.', price: 'من 500 إلى أكثر من 5,000 ريال شهرياً', alt: 'خوادم وأنظمة مراقبة رقمية' }
    ]
  } : {
    heading: 'Three Divisions. One Standard of Authority.',
    small: 'Typical project ranges — final quotation depends on scope. Our five packages remain the official price list.',
    wa: 'WhatsApp',
    cards: [
      { title: 'PCD Executive Branding', line: 'Chairmen, CEOs, business owners and private investment offices.', price: 'Typical project SAR 8,000–25,000', alt: 'Executive boardroom' },
      { title: 'PCD Corporate Digital', line: 'Corporate websites, industrial platforms and bilingual business solutions.', price: 'Typical project SAR 15,000–45,000', alt: 'King Abdullah Financial District towers, Riyadh' },
      { title: 'PCD Digital Care', line: 'Maintenance, security, content, monitoring and continuous improvement.', price: 'SAR 500–5,000+ per month', alt: 'Server and digital monitoring systems' }
    ]
  };
  var style = document.createElement('style');
  style.textContent =
    '.pcd-divisions{max-width:none;margin-inline:auto;padding:56px 2% 8px;background:transparent!important}' +
    '.pcd-div-panel{background:#F4F1E9;border:1px solid #B89656;box-shadow:inset 0 0 0 6px #F4F1E9,inset 0 0 0 7px rgba(184,150,86,.55),0 18px 40px rgba(16,28,46,.14);padding:38px 34px 34px}' +
    '.pcd-div-panel h2{color:#B89656;margin:0 0 10px}' +
    '.pcd-div-small{color:#263C55;max-width:860px;margin:0 0 28px}' +
    '.pcd-div-grid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:22px}' +
    '.pcd-div-card{display:flex;flex-direction:column;height:100%;background:#101C2E;border:1px solid #B89656;box-shadow:inset 0 0 0 1px rgba(184,150,86,.35),0 16px 34px rgba(16,28,46,.28);color:#F4F1E9;overflow:hidden}' +
    '.pcd-div-card img{display:block;width:100%;height:340px;object-fit:cover;object-position:center;border-bottom:3px solid #263C55;background:#263C55}' +
    '.pcd-div-card:nth-child(2) img{object-position:center 28%}' +
    '.pcd-div-card:nth-child(1) img{object-position:center 10%}' +
    '.pcd-div-body{display:flex;flex-direction:column;flex:1;padding:24px 24px 26px}' +
    '.pcd-div-body h3{color:#B89656!important;font-size:23px;line-height:1.3;margin:0 0 10px}' +
    '.pcd-div-body p{color:#F4F1E9;opacity:.92;margin:0 0 20px}' +
    '.pcd-div-price{color:#B89656;font-weight:800;font-size:19px;line-height:1.4;border-top:1px solid #263C55;padding-top:16px;margin:0 0 20px}' +
    '.pcd-div-wa{margin-top:auto!important;margin-inline:0!important;text-align:center}' +
    '.pcd-div-card img{cursor:zoom-in}' +
    '.pcd-lightbox{position:fixed;inset:0;z-index:9999;background:rgba(5,10,20,.93);display:none;align-items:center;justify-content:center;padding:24px;cursor:zoom-out}' +
    '.pcd-lightbox.open{display:flex}' +
    '.pcd-lightbox img{max-width:min(1400px,96vw);max-height:92vh;width:auto;height:auto;border:2px solid #B89656;box-shadow:0 30px 80px rgba(0,0,0,.65);background:#101C2E}' +
    '.pcd-lightbox .pcd-lb-close{position:absolute;top:14px;inset-inline-end:22px;color:#F2D98C;font-size:36px;line-height:1;background:none;border:0;cursor:pointer;font-family:inherit}' +
    '.pcd-lightbox .pcd-lb-hint{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#F4F1E9;opacity:.75;font-size:14px}' +
    '@media(max-width:900px){.pcd-div-grid{grid-template-columns:1fr;grid-auto-rows:auto}.pcd-div-panel{padding:30px 20px 24px}.pcd-div-card img{height:260px}}';
  document.head.appendChild(style);
  var section = document.createElement('section');
  section.className = 'pcd-divisions';
  section.setAttribute('aria-label', data.heading);
  var cards = data.cards.map(function (c, i) {
    var msg = encodeURIComponent((ar ? 'مرحباً PCD، أرغب في الاستفسار عن قسم ' : 'Hello PCD, I would like to ask about ') + c.title + '.');
    return '<article class="pcd-div-card">' +
      '<img src="' + photos[i] + '" alt="' + c.alt + '" loading="lazy">' +
      '<div class="pcd-div-body"><h3>' + c.title + '</h3><p>' + c.line + '</p>' +
      '<div class="pcd-div-price">' + c.price + '</div>' +
      '<a class="btn pcd-div-wa" href="https://wa.me/966553075340?text=' + msg + '" target="_blank" rel="noopener">' + data.wa + ' — ' + c.title + '</a>' +
      '</div></article>';
  }).join('');
  section.innerHTML = '<div class="pcd-div-panel"><h2>' + data.heading + '</h2>' +
    '<p class="pcd-div-small">' + data.small + '</p>' +
    '<div class="pcd-div-grid">' + cards + '</div></div>';
  target.parentNode.insertBefore(section, target);
  var lb = document.createElement('div');
  lb.className = 'pcd-lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-label', ar ? 'صورة مكبرة' : 'Enlarged photo');
  lb.innerHTML = '<button class="pcd-lb-close" aria-label="Close">&times;</button><img alt=""><div class="pcd-lb-hint">' + (ar ? 'انقر في أي مكان للإغلاق' : 'Click anywhere to close') + '</div>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img');
  function openLb(src, alt) { lbImg.src = src; lbImg.alt = alt || ''; lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.classList.remove('open'); document.body.style.overflow = ''; }
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  section.querySelectorAll('.pcd-div-card img').forEach(function (im) {
    im.title = ar ? 'انقر للتكبير' : 'Click to enlarge';
    im.addEventListener('click', function () { openLb(im.getAttribute('src'), im.getAttribute('alt')); });
  });
})();
