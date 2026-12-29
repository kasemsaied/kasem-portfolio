/* PCD photos: Unsplash photo at the top of each main box on Services,
   Industries, Packages and Blog (EN + AR), chosen by heading keywords.
   Reuses/moves any existing card photo so boxes never get two photos. */
(function () {
  'use strict';
  var page = (location.pathname.split('/').pop() || '').toLowerCase();
  if (!/^blog(-ar)?\.html$/.test(page)) return; /* Services/Industries/Packages use pcd-card-photos.js unique lists; do not overwrite with heading fallback. */
  var U = 'https://images.unsplash.com/photo-';
  var Q = '?auto=format&fit=crop&w=640&q=68';
  var RULES = [
    [/corporate website|مواقع الشركات|موقع.*شرك/, '1486406146926-c627a92ad1ab'],
    [/executive|linkedin|التنفيذي|لينكد/, '1560250097-0b93528c311a'],
    [/arabic|english|bilingual|العربية|الإنجليزية|ثنائي/, '1521791136064-7986c2920216'],
    [/profile|brochure|ملف تعريفي|بروشور/, '1454165804606-c3d57bc86b40'],
    [/landing|هبوط/, '1460925895917-afdab827c52f'],
    [/care|maintenance|support|عناية|صيانة|دعم/, '1551434678-e076c223a692'],
    [/law|legal|محام|قانون/, '1505664194779-8beaceb93744'],
    [/financ|bank|invest|مالي|بنوك|استثمار/, '1486406146926-c627a92ad1ab'],
    [/consult|استشار/, '1552664730-d307ca884978'],
    [/health|medical|clinic|صحي|طبي|عياد/, '1576091160399-112ba8d25d1d'],
    [/real estate|property|عقار/, '1560518883-ce09059eeffa'],
    [/technolog|software|تقني|برمج/, '1518770660439-4636190af475'],
    [/logistic|supply|لوجست|إمداد/, '1494412574643-ff11b0a5c1c3'],
    [/education|school|تعليم|مدارس/, '1523050854058-8df90110c9f1'],
    [/hospitality|hotel|ضيافة|فنادق/, '1566073771259-6a8506099945'],
    [/launch|starter|انطلاق|أساسي/, '1517502884422-41eaead166d4'],
    [/authority|growth|هيبة|نمو/, '1486406146926-c627a92ad1ab'],
    [/premium|بريميوم|متميز/, '1497366811353-6870744d04b2'],
    [/meeting|اجتماع/, '1552664730-d307ca884978'],
    [/cost|price|تكلفة|سعر/, '1554224155-6726b3ff858f']
  ];
  var FALLBACK = '1517502884422-41eaead166d4';
  function photoFor(heading) {
    var h = (heading || '').toLowerCase();
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(h)) return U + RULES[i][1] + Q;
    }
    return U + FALLBACK + Q;
  }
  function style() {
    if (document.getElementById('pcd-photos-style')) return;
    var s = document.createElement('style');
    s.id = 'pcd-photos-style';
    s.textContent = '.pcd-main-photo{display:block;width:100%;height:132px;object-fit:cover;' +
      'border-radius:14px;margin:0 0 18px;background:#101820}';
    document.head.appendChild(s);
  }
  function run() {
    style();
    document.querySelectorAll('.card,.tile,article').forEach(function (box) {
      if (box.closest('header,footer,nav')) return;
      var heading = box.querySelector('h2,h3,h4');
      if (!heading) return;
      var img = box.querySelector('img.pcd-card-photo,img.pcd-main-photo');
      if (!img) {
        if (box.querySelector('img')) return;
        img = document.createElement('img');
      }
      img.className = 'pcd-card-photo pcd-main-photo';
      img.alt = heading.textContent.trim();
      img.loading = 'lazy';
      img.onerror = function () { img.onerror = null; img.src = U + FALLBACK + Q; };
      var src = photoFor(heading.textContent);
      if (img.getAttribute('src') !== src) img.src = src;
      if (box.firstChild !== img) box.insertBefore(img, box.firstChild);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(run, 700);
  setTimeout(run, 1800);
})();
