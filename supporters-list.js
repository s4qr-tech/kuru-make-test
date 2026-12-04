// 会員一覧の描画（データは supporters-data.js）
(function(){
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function day(s){var a=String(s).split('-');return new Date(+a[0],+a[1]-1,+a[2])}
  function end(s){var d=day(s);d.setFullYear(d.getFullYear()+1);return d}
  var now=new Date();
  function valid(s){return day(s)<=now&&now<end(s)}   // 援助日から1年間
  var persons=(window.KM_PERSONS||[]).filter(valid).length;
  var orgs=(window.KM_ORGS||[]).filter(function(x){return valid(x.date)});
  var R=window.KM_REGULAR||{person:0,org:0};
  function put(id,v){var e=document.getElementById(id);if(e)e.textContent=v}
  put('sup-all',R.person+R.org+persons+orgs.length);   // 会員総数（正会員・賛助会員の区別は表示しない）
  put('sup-org',R.org+orgs.length);                    // うち企業・団体
  var kana=new Intl.Collator('ja');
  var pub=orgs.filter(function(x){return x.publish}).sort(function(a,b){return day(b.date)-day(a.date)||kana.compare(a.name,b.name)});
  var ul=document.getElementById('sup-orgs');
  if(ul)ul.innerHTML=pub.map(function(x){
    var e=end(x.date);
    var logo=x.logo?'<img src="'+esc(x.logo)+'" alt="'+esc(x.name)+'のロゴ" width="240" height="120">':'<span class="sup-nologo">ロゴ準備中</span>';
    var link=/^https?:\/\//.test(x.url||'')?'<a href="'+esc(x.url)+'" target="_blank" rel="noopener sponsored">ウェブサイトを見る ↗</a>':'';
    return '<li><div class="sup-logo">'+logo+'</div><h3>'+esc(x.name)+'</h3><p>'+esc(x.type)+'｜'+esc(x.pref)+'</p><p>掲載：'+e.getFullYear()+'年'+(e.getMonth()+1)+'月まで</p>'+link+'</li>';
  }).join('')||'<li>掲載中の企業・団体はありません。</li>';
})();
