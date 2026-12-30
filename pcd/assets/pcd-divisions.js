/* PCD home: three divisions section (navy-gold-ivory test, this section only). */
(function () {
  if (document.querySelector('.pcd-divisions')) return;
  var target = document.querySelector('.homecards');
  if (!target || !target.parentNode) return;
  var ar = (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0;
  var photos = [
    'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=900&q=80',
    'https://commons.wikimedia.org/wiki/Special:FilePath/KAFD_3.jpg?width=900',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80'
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
    '.pcd-divisions{max-width:1280px;margin-inline:auto;padding:56px 5% 8px;background:transparent!important}' +
    '.pcd-div-panel{background:#F4F1E9;border:1px solid #B89656;box-shadow:inset 0 0 0 6px #F4F1E9,inset 0 0 0 7px rgba(184,150,86,.55),0 18px 40px rgba(16,28,46,.14);padding:38px 34px 34px}' +
    '.pcd-div-panel h2{color:#B89656;margin:0 0 10px}' +
    '.pcd-div-small{color:#263C55;max-width:860px;margin:0 0 28px}' +
    '.pcd-div-grid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:22px}' +
    '.pcd-div-card{display:flex;flex-direction:column;height:100%;background:#101C2E;border:1px solid #B89656;box-shadow:inset 0 0 0 1px rgba(184,150,86,.35),0 16px 34px rgba(16,28,46,.28);color:#F4F1E9;overflow:hidden}' +
    '.pcd-div-card img{display:block;width:100%;height:210px;object-fit:cover;object-position:center;border-bottom:3px solid #263C55;background:#263C55}' +
    '.pcd-div-card:nth-child(2) img{object-position:center 28%}' +
    '.pcd-div-body{display:flex;flex-direction:column;flex:1;padding:24px 24px 26px}' +
    '.pcd-div-body h3{color:#B89656!important;font-size:23px;line-height:1.3;margin:0 0 10px}' +
    '.pcd-div-body p{color:#F4F1E9;opacity:.92;margin:0 0 20px}' +
    '.pcd-div-price{color:#B89656;font-weight:800;font-size:19px;line-height:1.4;border-top:1px solid #263C55;padding-top:16px;margin:0 0 20px}' +
    '.pcd-div-wa{margin-top:auto!important;margin-inline:0!important;text-align:center}' +
    '@media(max-width:900px){.pcd-div-grid{grid-template-columns:1fr;grid-auto-rows:auto}.pcd-div-panel{padding:30px 20px 24px}}';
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
})();
