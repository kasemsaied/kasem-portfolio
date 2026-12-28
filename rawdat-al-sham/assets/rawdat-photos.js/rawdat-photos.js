/* Replace repeated photos with varied free Unsplash photos (w=1200,q=70). */
(function(){
'use strict';
var ar=(document.documentElement.lang||'').indexOf('ar')===0||document.documentElement.dir==='rtl';
var page=location.pathname.split('/').pop()||'index.html';
var PHOTOS=[
['1555939594-58d7cb561ad1','Charcoal grill skewers','مشاوي على الفحم'],
['1414235077428-338989a2e8c0','Restaurant interior with warm light','داخلية مطعم بإضاءة دافئة'],
['1551024506-0bccd828d307','Levantine sweets and dessert','حلويات شامية'],
['1517248135467-4c7edcad34c4','Family seating in a calm dining room','جلسات عائلية هادئة'],
['1466978913421-501180b1ec31','Courtyard table at evening','طاولة في فناء مساءً'],
['1544025162-d76694265947','Grilled meats sharing platter','صينية مشاوي للمشاركة'],
['1552566626-52f8b828add9','Dining room interior','داخلية قاعة طعام'],
['1488477181946-6428a0291777','Sweet dessert with cream','حلوى بالقشطة']];
var seen={},idx=0,familySeen=0;
document.querySelectorAll('img').forEach(function(img){
 var src=img.getAttribute('src')||'';
 if(!src||/logo|svg/.test(src))return;
 var key=src.length+':'+src.slice(0,120);
 var isFamily=/family|amanah|عائلة|أمانة/i.test(img.alt||'');
 var dup=seen[key]; seen[key]=1;
 if(isFamily)familySeen++;
 if(dup||(isFamily&&(familySeen>1||page!=='index.html'))){
  var p=PHOTOS[idx++%PHOTOS.length];
  img.src='https://images.unsplash.com/photo-'+p[0]+'?auto=format&fit=crop&w=1200&q=70';
  img.alt=ar?p[2]:p[1]; img.loading='lazy'; img.decoding='async';
 }
});
document.querySelectorAll('.stats,.stat-grid,.numbers').forEach(function(g){
 if(!/Equal languages|لغتان|Dishes on the menu|أطباق/.test(g.textContent))return;
 var L=ar?[['12 ظهراً – 12 منتصف الليل','ساعات العمل (توضيحي)'],['حي الملقا (توضيحي)','الحي'],['جلسات عائلية','للعائلات'],['حتى 40 ضيفاً','غرفة خاصة (توضيحي)']]:[['12pm - 12am','Opening hours (illustrative)'],['Al Malqa (illustrative)','District'],['Family seating','For families'],['Up to 40 guests','Private room (illustrative)']];
 g.innerHTML=L.map(function(x){return '<div class="rd-stat"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('');
});
document.querySelectorAll('meta[content]').forEach(function(m){var c=m.getAttribute('content');if(c&&/equal arabic|equal english/i.test(c))m.setAttribute('content',ar?'مطعم شامي في الرياض: مزة ومشاوي وحلويات دمشقية.':'Levantine restaurant in Riyadh: mezze, charcoal grills and Damascene sweets.');});
})();
