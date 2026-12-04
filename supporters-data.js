// 会員のデータ（※いまは全件が仮）
// このファイルは公開されます。掲載を希望していない方の名前や、個人の名前は、ここに書かないでください。
//
// KM_REGULAR   : 正会員の総数（手で書き換える）
// KM_PERSONS   : 賛助会員（個人）の援助日。名前は書かず、日付だけを1人1件
// KM_ORGS      : 賛助会員（企業・団体・施設）。date は援助日。
//                掲載を希望したところだけ publish:true にして name / type / pref / logo / url を書く
// 賛助会員は、援助日から1年間だけ人数・社数・掲載に含まれます（期限が過ぎると自動で外れます）
window.KM_REGULAR = {person:24, org:5};
window.KM_PERSONS = ['2026-01-20','2026-02-11','2026-03-05','2026-04-01','2026-04-18','2026-05-09','2026-06-02','2026-07-15','2026-08-30','2026-09-12','2026-10-03','2026-11-21','2025-10-01'];
window.KM_ORGS = [
  {date:'2026-10-10', publish:true, name:'協賛企業 A（仮称）', type:'文具・画材', pref:'東京都', logo:'assets/supporters/demo-a.svg', url:'https://example.com/'},
  {date:'2026-09-01', publish:true, name:'会員施設 A（仮称）', type:'特別養護老人ホーム', pref:'東京都', logo:'assets/supporters/demo-b.svg', url:'https://example.com/'},
  {date:'2026-06-15', publish:true, name:'協賛企業 B（仮称）', type:'和紙', pref:'埼玉県', logo:'assets/supporters/demo-c.svg', url:'https://example.com/'},
  {date:'2026-04-01', publish:true, name:'会員施設 B（仮称）', type:'デイサービス', pref:'大阪府', logo:'assets/supporters/demo-d.svg', url:'https://example.com/'},
  {date:'2026-05-20', publish:false},
  {date:'2026-08-08', publish:false}
];
