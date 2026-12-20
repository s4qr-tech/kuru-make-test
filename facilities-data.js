// 施設のデータ（FACILITIESの協力施設カードと、HISTORYの開催施設は、ここ1か所から表示します）※いまは全件が仮
// name : 施設名または仮称 ／ yomi : 読み（同じ年度内の並びに使う） ／ type : 区分 ／ pref : 都道府県
// year : 協力を始めた年度 ／ event : これまでのイベント名 ／ photo : 写真（assets/ に入れる。空なら「写真準備中」） ／ alt : 写真の説明
window.KM_PLACES = {
  A:   {name:'A施設（仮称）', yomi:'えーしせつ', type:'特別養護老人ホーム', pref:'東京都', year:'2025年度〜', event:'作品の試行・こいのぼりの貼り絵・敬老の日 作品展', photo:'assets/flow/ex4.jpg', alt:'並んだ作品'},
  B:   {name:'B施設（仮称）', yomi:'びーしせつ', type:'特別養護老人ホーム', pref:'東京都', year:'2026年度〜', event:'七夕飾りづくり', photo:'assets/flow/talk.jpg', alt:'作品を前に語りあう様子'},
  C:   {name:'C施設（仮称）', yomi:'しーしせつ', type:'特別養護老人ホーム', pref:'【仮】', year:'【仮】', event:'【仮】', photo:'', alt:''},
  D:   {name:'D施設（仮称）', yomi:'でぃーしせつ', type:'介護老人保健施設', pref:'【仮】', year:'【仮】', event:'【仮】', photo:'', alt:''},
  OSK: {name:'大阪のデイサービス施設（仮称）', yomi:'おおさかのでいさーびすしせつ', type:'デイサービス', pref:'大阪府', year:'2026年度〜', event:'ハロウィンのコラージュ', photo:'assets/flow/gallery.jpg', alt:'世代をこえて作品を囲む様子'}
};
