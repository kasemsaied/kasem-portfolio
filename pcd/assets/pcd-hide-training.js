/* PCD: hide training demos from public sales pages (approved by Kasem).
   Demo folders/files are NOT deleted; direct URLs still open.
   Portfolio / case-studies pages only get noindex,nofollow. */
(function () {
  var path = location.pathname;
  if (/\/(portfolio|case-studies)\.html$/.test(path)) {
    if (!document.querySelector('meta[name="robots"]')) {
      var m = document.createElement('meta');
      m.name = 'robots'; m.content = 'noindex,nofollow';
      document.head.appendChild(m);
    }
    return;
  }
  var ar = (document.documentElement.lang || '').indexOf('ar') === 0;
  var honest = ar
    ? 'محفظة التدريب متاحة عند الطلب — 349 مشروعًا مخططًا نحو 500، مرتبة حسب المستوى؛ أول 3 منفذة: موقع قاسم السيد الشخصي، Shutter Gate، Exquisite.'
    : 'Training portfolio available on request — 349 planned projects toward 500, sorted by tier; first 3 executed: Kasem Saied personal site, Shutter Gate, Exquisite.';
  function demoHref(h) {
    if (!h) return false;
    if (/(^|\/)(portfolio|case-studies)\.html([#?]|$)/.test(h)) return true;
    if (/^(\.\.\/)+(?!pcd\/)[a-z0-9-]+\/?([#?]|$)/.test(h)) return true;
    if (/\/kasem-portfolio\/(rawda-|damascus|halboun|istabraq|maktabat-rawda|nama-capital|qistas-mobeen|sabeel-)/.test(h)) return true;
    return false;
  }
  function clean() {
    document.querySelectorAll('.pcd-filter').forEach(function (el) { el.remove(); });
    document.querySelectorAll('.card, .boxwrap').forEach(function (card) {
      var overlay = card.querySelector('a.box-overlay');
      if (overlay && demoHref(overlay.getAttribute('href'))) { card.remove(); return; }
      if (card.tagName === 'A' && demoHref(card.getAttribute('href'))) card.remove();
    });
    document.querySelectorAll('a').forEach(function (a) {
      if (demoHref(a.getAttribute('href'))) a.remove();
    });
    document.querySelectorAll('h2, h3').forEach(function (h) {
      if (/live case studies|case studies|portfolio|دراسات حالة|دراسة حالة|أعمالنا|معرض الأعمال/i.test(h.textContent)) {
        var sec = h.closest('section');
        if (sec && sec.querySelector('.card, .boxwrap')) {
          h.textContent = ar ? 'المشاريع المنفذة' : 'Executed projects';
          var lead = sec.querySelector('p.lead, p');
          if (lead) lead.textContent = honest;
        } else if (sec) { sec.remove(); }
      }
    });
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var t = n.nodeValue, o = t;
      t = t.replace(/search 349 live websites and open any one of them\.?/gi, honest);
      t = t.replace(/three hundred and forty-nine live bilingual websites/gi, '349 planned training projects');
      t = t.replace(/three hundred and forty-nine/gi, '349 planned');
      t = t.replace(/349 live (bilingual )?(websites|projects|sites)/gi, '349 planned training projects');
      t = t.replace(/349 (websites|projects|sites)/gi, '349 planned projects');
      t = t.replace(/live case studies/gi, 'executed projects');
      t = t.replace(/349 (موقعًا حيًا|موقع حي|مشروعًا حيًا|موقعًا|مشروعًا)/g, '349 مشروعًا مخططًا للتدريب');
      if (t !== o) n.nodeValue = t;
    });
    document.querySelectorAll('meta[content]').forEach(function (meta) {
      var c = meta.getAttribute('content');
      if (c && /349/.test(c)) meta.setAttribute('content', c.replace(/349 live (bilingual )?(websites|projects|sites)/gi, '349 planned training projects').replace(/349 (websites|projects|sites)/gi, '349 planned projects'));
    });
    if (document.body && document.body.textContent.indexOf(ar ? 'محفظة التدريب متاحة عند الطلب' : 'Training portfolio available on request') === -1) {
      var s = document.createElement('section');
      s.className = 'wrap';
      s.innerHTML = '<div class="card"><p class="lead"></p></div>';
      s.querySelector('p').textContent = honest;
      var footer = document.querySelector('footer');
      if (footer) footer.parentNode.insertBefore(s, footer); else document.body.appendChild(s);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', clean);
  else clean();
})();
