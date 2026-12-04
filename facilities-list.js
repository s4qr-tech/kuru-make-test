// FACILITIESの協力施設カードを描画（データは facilities-data.js）
// 並び順は年度の新しい順。同じ年度は50音順。大きさ・順位などで特定の施設を目立たせない。
(function(){
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var kana=new Intl.Collator('ja'), P=window.KM_PLACES||{};
  var list=Object.keys(P).map(function(k){return P[k]}).sort(function(a,b){return (parseInt(b.year,10)||0)-(parseInt(a.year,10)||0)||kana.compare(a.yomi,b.yomi)});
  [].forEach.call(document.querySelectorAll('[data-fac]'),function(ul){
    ul.innerHTML=list.map(function(f){
      var ph=f.photo?'<img src="'+esc(f.photo)+'" alt="'+esc(f.alt)+'" loading="lazy" width="320" height="213">':'<div class="fx-no">写真準備中</div>';
      var rows=[['区分',f.type],['都道府県',f.pref],['協力年度',f.year],['イベント名',f.event]];
      return '<li class="fx">'+ph+'<div class="fx-b"><h3>'+esc(f.name)+'</h3><dl>'+rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd></div>'}).join('')+'</dl></div></li>';
    }).join('');
  });
})();
