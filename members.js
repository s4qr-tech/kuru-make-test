// メンバー：入口／区分ごとの一覧／個人ページの描画（データは members-data.js）
(function(){
  var M=window.KM_MEMBERS||[], Q=window.KM_QUESTIONS||[];
  var view=document.body.getAttribute('data-view'), qs=new URLSearchParams(location.search);
  var G={
    current:{name:'現役メンバー',en:'CURRENT MEMBER',lead:'手を動かし、耳をかたむける仲間たち',text:'訪問の担当、道具の準備、記録や広報。得意なことは一人ひとりちがいます。丸い画像を押すと、その人の想いと自己紹介が読めます。'},
    graduate:{name:'卒業メンバー',en:'GRADUATE MEMBER',lead:'卒業しても、つながる先輩たち',text:'学生のころに机を囲んだ経験を持って、それぞれの場所で活躍しています。いまも行事の手伝いや相談で関わってくれています。'},
    advisor:{name:'顧問',en:'ADVISOR',lead:'活動を見守る、心強い味方',text:'研究の進め方、安全への配慮、運営の確認。専門の立場から助言をいただいています。'}
  };
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function nm(n){return String(n).split(/(?<=・)/).map(function(p){return '<span class="nb">'+esc(p)+'</span>'}).join('')}
  function of(g){return M.filter(function(x){return x.group===g})}
  function url(x){return 'member.html?id='+encodeURIComponent(x.id)}
  function put(id,v){var e=document.getElementById(id);if(e)e.innerHTML=v}
  function tab(g){[].forEach.call(document.querySelectorAll('.mtabs a'),function(a){var on=a.getAttribute('data-g')===g;a.classList.toggle('is-on',on);if(on)a.setAttribute('aria-current','true')})}

  if(view==='index'){
    [].forEach.call(document.querySelectorAll('[data-peek]'),function(el){
      el.innerHTML=of(el.getAttribute('data-peek')).slice(0,3).map(function(x){return '<img src="'+esc(x.icon)+'" alt="">'}).join('');
    });
    var F=[['特別養護老人ホーム','A施設【仮・施設名】','【仮】◯◯市　／　協力：2025年度〜','ロビーで作品展を開催してくださっています。【仮】'],
           ['グループホーム','B施設【仮・施設名】','【仮】◯◯市　／　協力：2026年〜','七夕飾りを、利用者さんと一緒につくりました。【仮】'],
           ['デイサービス','大阪のデイサービス施設【仮・施設名】','大阪府　／　協力：2026年〜','ハロウィンイベントを一緒に開催しました。【仮】']];
    put('m-facilities',F.map(function(f){return '<li class="fac"><p class="fac-k">'+f[0]+'</p><h3>'+f[1]+'</h3><p class="fac-m">'+f[2]+'</p><p class="fac-n">'+f[3]+'</p></li>'}).join(''));
  }

  if(view==='list'){
    var g=G[qs.get('g')]?qs.get('g'):'current', info=G[g];
    tab(g);
    put('g-name',info.name);put('g-en',info.en);put('g-lead',info.lead);put('g-text',info.text+'<br>※ 掲載内容はすべてデモ（仮）です。【仮】');
    document.title=info.name+'｜kuru.make';
    put('m-grid',of(g).map(function(x){
      return '<li><a href="'+url(x)+'"><span class="mav"><img src="'+esc(x.icon)+'" alt="" width="160" height="160" loading="lazy"></span>'+
        '<span class="mcatch">'+esc(x.catch)+'</span><span class="mname">'+nm(x.name)+'</span></a></li>';
    }).join(''));
  }

  if(view==='detail'){
    var x=M.filter(function(m){return m.id===qs.get('id')})[0]||M[0];
    if(!x)return;
    var gi=G[x.group];
    tab(x.group);
    document.title=x.name+'｜kuru.make';
    put('m-detail',
      '<div class="md-ph"><img src="'+esc(x.photo||x.icon)+'" alt="'+esc(x.name)+'が選んだ画像"></div>'+
      '<div class="md-tx">'+
        '<h2 class="md-name">'+nm(x.name)+'<span class="kari">【仮】</span></h2>'+
        '<p class="md-catch">'+esc(x.catch)+'<small>'+esc(x.role)+'</small></p>'+
        '<h3 class="md-title">'+esc(x.title)+'</h3>'+
        '<div class="md-story">'+
          '<p><b>きっかけ</b>'+esc(x.why)+'</p>'+
          '<p><b>いま取り組んでいること</b>'+esc(x.now)+'</p>'+
          '<p><b>これから</b>'+esc(x.next)+'</p>'+
        '</div>'+
        '<h3 class="md-fq">FREE<br>QUESTION</h3>'+
        '<dl class="md-qa">'+Q.map(function(q,i){return '<dt>'+esc(q)+'</dt><dd>'+esc(x['a'+(i+1)])+'</dd>'}).join('')+'</dl>'+
      '</div>');
    var back='member-list.html?g='+x.group;
    document.getElementById('m-back').href=back;
    put('m-crumb','<a href="index.html">TOP</a><span>›</span><a href="members.html">メンバー</a><span>›</span><a href="'+back+'">'+gi.name+'</a><span>›</span><span aria-current="page">'+esc(x.name)+'</span>');
  }
})();
