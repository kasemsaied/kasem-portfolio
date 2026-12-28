/* Rawdat Al Sham concept demo improvements: diner-first nav, honest
   illustrative details, order flow. EN + AR. */
(function(){
'use strict';
if(document.documentElement.dataset.rawdat) return;
document.documentElement.dataset.rawdat='1';
var ar=(document.documentElement.lang||'').indexOf('ar')===0||document.documentElement.dir==='rtl'||/\/ar\//.test(location.pathname);
var page=(location.pathname.split('/').pop()||'index.html');
var WA='966553075340';
var T=ar?{home:'الرئيسية',menu:'القائمة',gather:'المناسبات',gallery:'المعرض',contact:'تواصل',reserve:'احجز',insights:'مقالات',guide:'دليل دمشق',hours:'١٢ ظهراً – ١٢ منتصف الليل',hoursL:'ساعات العمل (توضيحي)',district:'حي الملقا (توضيحي)',districtL:'الحي',family:'جلسات عائلية',familyL:'للعائلات',room:'حتى ٤٠ ضيفاً',roomL:'غرفة خاصة (توضيحي)',veg:'نباتي',nuts:'مكسرات',sesame:'سمسم',gluten:'غلوتين',dairy:'ألبان',order:'اطلب عبر واتساب',pickup:'استلام',delivery:'توصيل',notes:'ملاحظات (حساسية، درجة الاستواء…)',total:'المجموع',qty:'الكمية'}:{home:'Home',menu:'Menu',gather:'Gatherings',gallery:'Gallery',contact:'Contact',reserve:'Reserve',insights:'Insights',guide:'Damascus Guide',hours:'12pm - 12am',hoursL:'Opening hours (illustrative)',district:'Al Malqa (illustrative)',districtL:'District',family:'Family seating',familyL:'For families',room:'Up to 40 guests',roomL:'Private room (illustrative)',veg:'Vegetarian',nuts:'Nuts',sesame:'Sesame',gluten:'Gluten',dairy:'Dairy',order:'Order on WhatsApp',pickup:'Pickup',delivery:'Delivery',notes:'Notes (allergies, spice, doneness...)',total:'Total',qty:'Qty'};
var st=document.createElement('style');
st.textContent='.rd-bar{display:none}@media(max-width:760px){.rd-bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:999;background:#1d130c;border-top:2px solid #c9a227}.rd-bar a{flex:1;text-align:center;padding:14px 6px;color:#f7ead0;text-decoration:none;font-weight:700}body{padding-bottom:56px}}'
+'.rd-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;margin:24px 0}.rd-stat{border:1px solid #c9a22755;border-radius:14px;padding:18px;text-align:center}.rd-stat b{display:block;font-size:22px;color:#e8c877}.rd-badge{display:inline-block;border:1px solid #7a9a5b;color:#a9c98a;border-radius:999px;padding:1px 8px;font-size:12px;margin:2px}.rd-badge.al{border-color:#b07a3a;color:#e0b27a}.rd-qty{display:inline-flex;gap:8px;align-items:center;margin-top:8px}.rd-qty button{width:32px;height:32px;border-radius:50%;border:1px solid #c9a227;background:transparent;color:inherit;font-size:18px;cursor:pointer}.rd-cart{border:2px solid #c9a227;border-radius:16px;padding:20px;margin:28px 0}.rd-cart textarea{width:100%;min-height:64px;margin:10px 0}.rd-sec{max-width:1100px;margin:40px auto;padding:0 20px}';
document.head.appendChild(st);
/* simplify header nav */
document.querySelectorAll('header nav a, .nav a, nav a').forEach(function(a){
 var h=a.getAttribute('href')||'';
 if(/about|insights|damascus-guide/.test(h)) a.remove();
});
/* footer: Insights + Guide + illustrative email */
var foot=document.querySelector('footer');
if(foot && !foot.querySelector('.rd-foot')){
 var d=document.createElement('div');d.className='rd-foot';
 d.innerHTML='<p><a href="insights.html">'+T.insights+'</a> · <a href="damascus-guide.html">'+T.guide+'</a></p>'
 +'<p>'+(ar?'البريد (توضيحي):':'Email (illustrative placeholder):')+' reservations@rawdatalsham.example</p>';
 foot.appendChild(d);
}
/* replace vanity stats */
document.querySelectorAll('.stats,.stat-grid,.numbers').forEach(function(g){
 if(!/4\.9|15,000|120|reviews|تقييم|ضيف/.test(g.textContent))return;
 g.className='rd-stats';
 g.innerHTML=[[T.hours,T.hoursL],[T.district,T.districtL],[T.family,T.familyL],[T.room,T.roomL]].map(function(x){return '<div class="rd-stat"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('');
});
/* diner copy: strip design-brief phrases */
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];
while(w.nextNode())nodes.push(w.nextNode);
nodes.forEach(function(n){
 if(/equal (arabic|english)|bilingual website|design brief|website (concept|demo|experience)|عربي وإنجليزي متساو|موقع ثنائي اللغة/i.test(n.nodeValue))
  n.nodeValue=ar?'أطباق شامية تُقدَّم بحفاوة، من المزة إلى الحلو.':'Levantine dishes served with warmth, from mezze to dessert.';
 if(/hello@rawdat|info@rawdat/.test(n.nodeValue)) n.nodeValue=n.nodeValue.replace(/[\w.]+@rawdat[\w.]*/g,'reservations@rawdatalsham.example');
});
/* one slogan only */
var slogans=document.querySelectorAll('.slogan,.tagline');
slogans.forEach(function(s,i){if(i>0)s.remove();});
/* vegetarian / allergen marks + quantity on menu cards */
var cart={};
function priceOf(card){var m=card.textContent.match(/(\d+)\s*(SAR|ر\.س|ريال)/);return m?parseInt(m[1],10):0;}
document.querySelectorAll('.card,.dish,.menu-item,article').forEach(function(card){
 var head=card.querySelector('h2,h3,h4'); if(!head)return;
 var name=head.textContent.trim(), low=name.toLowerCase();
 var badges='';
 if(/hummus|tabbouleh|fattoush|falafel|muhammara|حمص|تبولة|فتوش|فلافل|محمرة/.test(low))badges+='<span class="rd-badge">'+T.veg+'</span>';
 if(/muhammara|baklava|kunafa|nut|محمرة|بقلاوة|كنافة|مكسرات/.test(low))badges+='<span class="rd-badge al">'+T.nuts+'</span>';
 if(/hummus|tahini|حمص|طحينة/.test(low))badges+='<span class="rd-badge al">'+T.sesame+'</span>';
 if(/fattoush|bread|pie|فتوش|خبز|فطير/.test(low))badges+='<span class="rd-badge al">'+T.gluten+'</span>';
 if(/labneh|cheese|kunafa|لبنة|جبن|كنافة/.test(low))badges+='<span class="rd-badge al">'+T.dairy+'</span>';
 if(badges&&!card.querySelector('.rd-badge'))head.insertAdjacentHTML('afterend','<div>'+badges+'</div>');
 var price=priceOf(card);
 if(page==='menu.html'&&price&&!card.querySelector('.rd-qty')){
  var q=document.createElement('div');q.className='rd-qty';
  q.innerHTML='<button type="button" aria-label="minus">-</button><span>0</span><button type="button" aria-label="plus">+</button><small>'+T.qty+'</small>';
  card.appendChild(q);
  var span=q.querySelector('span');
  q.querySelectorAll('button').forEach(function(b,i){b.addEventListener('click',function(){
   var v=Math.max(0,(cart[name]?cart[name].qty:0)+(i?1:-1));
   cart[name]={qty:v,price:price}; span.textContent=v; renderCart();
  });});
 }
});
function renderCart(){
 var box=document.querySelector('.rd-cart'); if(!box)return;
 var lines=[],total=0;
 Object.keys(cart).forEach(function(k){if(cart[k].qty){lines.push(k+' x'+cart[k].qty+' = '+(cart[k].qty*cart[k].price)+' SAR');total+=cart[k].qty*cart[k].price;}});
 box.querySelector('.rd-lines').innerHTML=lines.length?lines.map(function(l){return '<div>'+l+'</div>'}).join(''):'<div>—</div>';
 box.querySelector('.rd-total').textContent=T.total+': '+total+' SAR';
 var mode=box.querySelector('input[name=rd-mode]:checked').value;
 var notes=box.querySelector('textarea').value;
 var msg=(ar?'طلب من روضة الشام':'Rawdat Al Sham order')+'\n'+lines.join('\n')+'\n'+T.total+': '+total+' SAR\n'+mode+(notes?'\n'+notes:'');
 box.querySelector('a.rd-send').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
}
if(page==='menu.html'){
 var main=document.querySelector('main')||document.body;
 var cartBox=document.createElement('section');cartBox.className='rd-cart rd-sec';
 cartBox.innerHTML='<h2>'+T.order+'</h2><div class="rd-lines"><div>—</div></div><p class="rd-total">'+T.total+': 0 SAR</p>'
 +'<label><input type="radio" name="rd-mode" value="'+T.pickup+'" checked> '+T.pickup+'</label> '
 +'<label><input type="radio" name="rd-mode" value="'+T.delivery+'"> '+T.delivery+'</label>'
 +'<textarea placeholder="'+T.notes+'"></textarea>'
 +'<p><a class="rd-send btn" href="https://wa.me/'+WA+'">'+T.order+'</a></p>';
 main.appendChild(cartBox);
 cartBox.addEventListener('input',renderCart); renderCart();
}
/* home: about folded in, district pin, groups, case study */
if(page==='index.html'||page===''){
 var main2=document.querySelector('main')||document.body;
 var sec=document.createElement('section');sec.className='rd-sec';sec.id='about';
 sec.innerHTML=ar?
 '<h2>عن روضة الشام</h2><p>مطبخ شامي في الرياض: مزة، مشاوي على الفحم، وحلويات دمشقية، في أجواء عائلية هادئة.</p>'
 +'<h2>الموقع (توضيحي)</h2><p>📍 حي الملقا، الرياض — دبوس خريطة توضيحي لعرض تجريبي، ليس موقعاً حقيقياً.</p>'
 +'<h2>المجموعات والولائم</h2><p>مجموعات فوق ٢٠ ضيفاً وولائم زفاف: قوائم مشاركة وغرفة خاصة حتى ٤٠ ضيفاً (توضيحي). راسلنا عبر واتساب للتنسيق.</p>'
 +'<h2>دراسة حالة قصيرة — عرض تجريبي</h2><p><b>المشكلة:</b> قوائم طويلة وحجز غير واضح. <b>القرارات:</b> تنقّل بسيط، طلب بواتساب مع المجموع، وعلامات نباتي/حساسية. <b>النتيجة:</b> تجربة أوضح للضيف من القائمة إلى الحجز. (Concept demo)</p>'
 :'<h2>About Rawdat Al Sham</h2><p>A Levantine kitchen in Riyadh: mezze, charcoal grills and Damascene desserts in a calm, family setting.</p>'
 +'<h2>Find us (illustrative)</h2><p>📍 Al Malqa district, Riyadh — sample map pin for this concept demo, not a real location.</p>'
 +'<h2>Groups & wedding feasts</h2><p>Groups over 20 and wedding feasts: sharing menus and a private room for up to 40 guests (illustrative). Message us on WhatsApp to plan.</p>'
 +'<h2>Short case study — concept demo</h2><p><b>Problem:</b> long menus and unclear booking. <b>Decisions:</b> simple navigation, WhatsApp ordering with totals, vegetarian/allergen marks. <b>Result:</b> a clearer guest journey from menu to reservation. (Concept demo)</p>';
 main2.appendChild(sec);
}
/* mobile sticky bar */
var bar=document.createElement('div');bar.className='rd-bar';
bar.innerHTML='<a href="menu.html">'+T.menu+'</a><a href="contact.html">'+T.reserve+'</a><a href="https://wa.me/'+WA+'">WhatsApp</a>';
document.body.appendChild(bar);
})();
