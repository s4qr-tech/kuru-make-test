// PAPERS：論文カード（中身はそのまま一覧）を、年度・論文ごとに横へスライドして読む（JavaScriptが無いときは縦に並びます）
(function(){
  var root=document.getElementById('papers'); if(!root)return;
  var cards=[].slice.call(root.querySelectorAll('.pcard')), idx=root.querySelector('.pidx');
  if(cards.length<2||!idx)return;
  var links=[].slice.call(idx.querySelectorAll('a'));
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var view=document.createElement('div'); view.className='ps-view';
  var track=document.createElement('div'); track.className='ps-track'; track.tabIndex=0;
  track.setAttribute('role','region'); track.setAttribute('aria-label','論文（横にスライドできます）');
  cards[0].parentNode.insertBefore(view,cards[0]); view.appendChild(track);
  cards.forEach(function(c){track.appendChild(c)});
  var nav=document.createElement('div'); nav.className='ps-nav';
  nav.innerHTML='<button type="button" class="ps-prev" aria-label="前の論文">←</button><span class="ps-count" aria-live="polite"></span><button type="button" class="ps-next" aria-label="次の論文">→</button>';
  view.parentNode.insertBefore(nav,view);
  var prev=nav.querySelector('.ps-prev'), next=nav.querySelector('.ps-next'), count=nav.querySelector('.ps-count'), cur=0;
  function left(i){return cards[i].offsetLeft-cards[0].offsetLeft}
  function fit(){track.style.height=cards[cur].offsetHeight+'px'}   // 表示中のカードの高さに合わせる
  function mark(i){
    cur=i; links.forEach(function(a,j){a.classList.toggle('is-on',j===i);if(j===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    cards.forEach(function(c,j){c.inert=j!==i;c.classList.toggle('is-side',j!==i)});
    count.textContent=(i+1)+' / '+cards.length; prev.disabled=i===0; next.disabled=i===cards.length-1; fit();
  }
  function go(i){i=Math.max(0,Math.min(cards.length-1,i));mark(i);track.scrollTo({left:left(i),behavior:calm?'auto':'smooth'})}
  prev.addEventListener('click',function(){go(cur-1)}); next.addEventListener('click',function(){go(cur+1)});
  links.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();go(i)})});
  var timer;
  track.addEventListener('scroll',function(){clearTimeout(timer);timer=setTimeout(function(){
    var best=0;cards.forEach(function(c,j){if(Math.abs(left(j)-track.scrollLeft)<Math.abs(left(best)-track.scrollLeft))best=j});
    // 端まで送ったときは、最後の論文を選ぶ
    if(track.scrollLeft>=track.scrollWidth-track.clientWidth-2)best=cards.length-1;
    if(best!==cur)mark(best)},100)},{passive:true});
  track.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
  // となりに見えているカードを押すと、その論文へ
  track.addEventListener('click',function(e){var x=e.clientX;cards.forEach(function(c,j){var r=c.getBoundingClientRect();if(j!==cur&&x>=r.left&&x<=r.right)go(j)})});
  addEventListener('resize',function(){track.scrollLeft=left(cur);fit()});
  if(window.ResizeObserver)new ResizeObserver(fit).observe(cards[0]);
  mark(0);
  var h=cards.map(function(c){return '#'+c.id}).indexOf(location.hash); if(h>0)go(h);
})();
