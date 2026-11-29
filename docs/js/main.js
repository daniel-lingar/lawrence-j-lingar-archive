(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('nav.main');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
  var links=[].slice.call(document.querySelectorAll('a.lb'));if(!links.length)return;
  var box=document.createElement('div');box.id='lb';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
  box.innerHTML='<button class="x" aria-label="Close">&times;</button><button class="prev" aria-label="Previous">&#8249;</button><img alt=""><div class="cap"></div><button class="next" aria-label="Next">&#8250;</button>';
  document.body.appendChild(box);var img=box.querySelector('img'),cap=box.querySelector('.cap'),i=0;
  function show(k){i=(k+links.length)%links.length;var a=links[i];img.src=a.getAttribute('href');img.alt=a.dataset.caption||'';
    cap.innerHTML=(a.dataset.caption||'')+(a.dataset.full?' &middot; <a href="'+a.dataset.full+'" target="_blank" rel="noopener">Open original</a>':'')+' &middot; '+(i+1)+' / '+links.length;box.classList.add('open')}
  links.forEach(function(a,k){a.addEventListener('click',function(e){e.preventDefault();show(k)})});
  box.querySelector('.x').onclick=function(){box.classList.remove('open')};
  box.querySelector('.prev').onclick=function(){show(i-1)};box.querySelector('.next').onclick=function(){show(i+1)};
  box.addEventListener('click',function(e){if(e.target===box)box.classList.remove('open')});
  document.addEventListener('keydown',function(e){if(!box.classList.contains('open'))return;if(e.key==='Escape')box.classList.remove('open');if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
})();
