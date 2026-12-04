// NEWSページの施設データ（ここだけ書き換えれば、追加・差し替えができます）※いまは全件が仮
// list  : 'venue'（イベント開催施設） / 'partner'（協力施設）
// type  : 区分 ／ name : 施設名または仮称 ／ yomi : 施設名の読み（50音順の並びに使う） ／ pref : 都道府県 ／ year : 協力年度
// event : イベント名 ／ photo : 当日の風景か特定の写真（assets/ に入れる。空なら「写真準備中」） ／ alt : 写真の説明
window.KM_FACILITIES = [
  {list:'venue', type:'デイサービス', name:'大阪のデイサービス施設（仮称）', yomi:'おおさかのでいさーびすしせつ', pref:'大阪府', year:'2026年度', event:'ハロウィンのコラージュ', photo:'assets/flow/scene.jpg', alt:'テーブルを囲んで制作する様子'},
  {list:'venue', type:'特別養護老人ホーム', name:'A施設（仮称）', yomi:'えーしせつ', pref:'東京都', year:'2026年度', event:'敬老の日 作品展', photo:'assets/flow/ex3.jpg', alt:'作品展の風景'},
  {list:'venue', type:'グループホーム', name:'B施設（仮称）', yomi:'びーしせつ', pref:'東京都', year:'2026年度', event:'七夕飾りづくり', photo:'assets/flow/hands.jpg', alt:'和紙をちぎる手元'},
  {list:'venue', type:'特別養護老人ホーム', name:'A施設（仮称）', yomi:'えーしせつ', pref:'東京都', year:'2026年度', event:'こいのぼりの貼り絵', photo:'assets/flow/collage.jpg', alt:'和紙のちぎり絵'},
  {list:'partner', type:'特別養護老人ホーム', name:'A施設（仮称）', yomi:'えーしせつ', pref:'東京都', year:'2025年度〜', event:'作品展・こいのぼりの貼り絵', photo:'assets/flow/ex4.jpg', alt:'並んだ作品'},
  {list:'partner', type:'グループホーム', name:'B施設（仮称）', yomi:'びーしせつ', pref:'東京都', year:'2026年度〜', event:'七夕飾りづくり', photo:'assets/flow/talk.jpg', alt:'作品を前に語りあう様子'},
  {list:'partner', type:'デイサービス', name:'大阪のデイサービス施設（仮称）', yomi:'おおさかのでいさーびすしせつ', pref:'大阪府', year:'2026年度〜', event:'ハロウィンイベント', photo:'assets/flow/gallery.jpg', alt:'世代をこえて作品を囲む様子'}
];
