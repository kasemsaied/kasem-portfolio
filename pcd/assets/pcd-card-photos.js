/* PCD card photos: one relevant professional photo at the top of each main box.
   Runs ONLY on Services / Industries / Packages / Blog (EN + AR).
   Home is excluded, and no home sections are added or duplicated. */
(function () {
  var m = location.pathname.match(/(services|industries|packages|blog)\.html$/);
  if (!m) return;
  var page = m[1];
  var U = function (id) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=640&q=68'; };
  var PHOTOS = {
    services: [
      '1486406146926-c627a92ad1ab', /* Corporate Websites: office towers */
      '1560250097-0b93528c311a', /* Executive Identity: suited executive */
      '1521737604893-d14cc237f11d', /* Arabic / English Equal: bilingual team */
      '1499750310107-5fef28a66643', /* Content That Sells Trust: writing */
      '1460925895917-afdab827c52f', /* Google Visibility: analytics */
      '1486312338219-ce68d2c6f44d', /* After-Launch Care: support laptop */
      '1550751827-4bd374c3f58b', /* HTTPS & Domain Safety: cyber lock */
      '1558494949-ef010cbdcc31', /* Backup & Restore: servers */
      '1544197150-b99a580bb7a8', /* WAF & Anti-Spam: network */
      '1555066931-4365d14bab8c', /* Malware & Updates: code scan */
      '1512941937669-90a1b58e7e9c', /* Accounts & 2FA: phone */
      '1551288049-bebda4e38f71'  /* Monitoring & Incidents: dashboard */
    ],
    industries: [
      '1541888946425-d81bb19240f5', /* Construction */
      '1504328345606-18bbc8c9d7d1', /* Manufacturing */
      '1578575437130-527eed3abbec', /* Trading: warehouse */
      '1507003211169-0a1dd7228f2d', /* Executives & Branding: portrait */
      '1611974789855-9c2a0a7236a3', /* Investment: market chart */
      '1512917774080-9991f1c4c750', /* Real Estate: premium property */
      '1552664730-d307ca884978', /* Consulting: strategy meeting */
      '1589829545856-d10d557cf95f', /* Law Firms */
      '1586528116311-ad8dd3c8310d', /* Logistics */
      '1521791136064-7986c2920216', /* Professional Services: handshake */
      '1576091160399-112ba8d25d1d', /* Healthcare */
      '1467232004584-a241de8bcf5d'  /* Executed Projects: web work */
    ],
    packages: [
      '1499951360447-b19be8fe80f5', /* Starter */
      '1519085360753-af0119f7cbe7', /* Executive */
      '1517502884422-41eaead166d4', /* Corporate */
      '1497366811353-6870744d04b2', /* Premium */
      '1480714378408-67cf0d13bc1b', /* Enterprise: towers */
      '1522071820081-009f0129c71c', /* Care Plan: team */
      '1432888622747-4eb9a8efeb07', /* SEO & Content */
      '1467232004584-a241de8bcf5d', /* Executed Projects */
      '1558655146-9f40138edfeb', /* Signature Demos: design */
      '1454165804606-c3d57bc86b40', /* After-Service: planning */
      '1519389950473-47ba0277781c', /* After-Service: team laptops */
      '1460925895917-afdab827c52f', /* After-Service: reports */
      '1550751827-4bd374c3f58b', /* Security */
      '1558494949-ef010cbdcc31', /* Security: servers */
      '1544197150-b99a580bb7a8', /* Security: network */
      '1551288049-bebda4e38f71'  /* Security: monitoring */
    ],
    blog: [
      '1454165804606-c3d57bc86b40', /* Arabic Equal: business documents */
      '1556761175-b413da4baf72', /* Prove Before the Meeting */
      '1554224155-6726b3ff858f'  /* Website Cost: calculator */
    ]
  };
  var FALLBACK = ['1486406146926-c627a92ad1ab', '1560179707-f14e90ef3623', '1519389950473-47ba0277781c', '1521791136064-7986c2920216'];

/* Industries main boxes are .tile: same relevant sector photos, top of each tile. */
(function () {
  if (!/industries\.html$/.test(location.pathname)) return;
  var ids = ['1541888946425-d81bb19240f5','1504328345606-18bbc8c9d7d1','1578575437130-527eed3abbec','1507003211169-0a1dd7228f2d','1611974789855-9c2a0a7236a3','1512917774080-9991f1c4c750','1552664730-d307ca884978','1589829545856-d10d557cf95f','1586528116311-ad8dd3c8310d','1521791136064-7986c2920216','1576091160399-112ba8d25d1d','1467232004584-a241de8bcf5d'];
  function run() {
    document.querySelectorAll('.tile').forEach(function (c, i) {
      if (c.querySelector('img.pcd-card-photo')) return;
      var img = document.createElement('img');
      img.className = 'pcd-card-photo';
      img.loading = 'lazy'; img.fetchPriority = 'low'; img.decoding = 'async'; img.width = 640; img.height = 360;
      var h = c.querySelector('h3');
      img.alt = h ? h.textContent.trim() : '';
      img.onerror = function () { img.onerror = null; img.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=640&q=68'; };
      img.src = 'https://images.unsplash.com/photo-' + ids[i % ids.length] + '?auto=format&fit=crop&w=640&q=68';
      c.insertBefore(img, c.firstChild);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  [600, 1600, 3200].forEach(function (t) { setTimeout(run, t); });
})();
  var list = PHOTOS[page] || [];
  function style() {
    if (document.getElementById('pcd-card-photo-style')) return;
    var s = document.createElement('style');
    s.id = 'pcd-card-photo-style';
    s.textContent = '.pcd-card-photo{display:block;width:100%;height:132px;object-fit:cover;object-position:center;border-radius:14px;margin:0 0 18px;border:1px solid rgba(201,162,39,.55);box-shadow:0 10px 28px rgba(0,0,0,.35)}';
    document.head.appendChild(s);
  }
  function run() {
    style();
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card')).filter(function (c) {
      return c.querySelector('h3') && !c.closest('header,footer,nav');
    });
    cards.forEach(function (card, i) {
      if (card.querySelector('img.pcd-card-photo')) return;
      var firstImg = card.querySelector('img');
      if (firstImg && card.firstElementChild === firstImg) return; /* already has a top photo: no duplicate */
      var id = list[i] || FALLBACK[i % FALLBACK.length];
      var img = document.createElement('img');
      img.className = 'pcd-card-photo';
      img.loading = 'lazy'; img.fetchPriority = 'low'; img.decoding = 'async'; img.width = 640; img.height = 360;
      img.alt = (card.querySelector('h3').textContent || '').trim();
      img.onerror = function () { img.onerror = null; img.src = U('1486406146926-c627a92ad1ab'); };
      img.src = U(id);
      card.insertBefore(img, card.firstChild);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  [600, 1600, 3200].forEach(function (t) { setTimeout(run, t); });
})();
