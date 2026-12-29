(function(){
  var btn=document.querySelector('[data-menu-toggle]');
  var menu=document.querySelector('[data-mobile-menu]');
  if(btn&&menu){
    btn.addEventListener('click',function(){
      var open=menu.hasAttribute('hidden');
      if(open){menu.removeAttribute('hidden');}else{menu.setAttribute('hidden','');}
      btn.setAttribute('aria-expanded',open?'true':'false');
      btn.setAttribute('aria-label',open?'Close menu':'Open menu');
      btn.innerHTML=open?'<i class="bi bi-x-lg"></i>':'<i class="bi bi-list"></i>';
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){
        menu.setAttribute('hidden','');
        btn.setAttribute('aria-expanded','false');
        btn.innerHTML='<i class="bi bi-list"></i>';
      });
    });
  }
  // reveal on scroll
  var els=document.querySelectorAll('.tile,.trust>div,.menu-grid article,.why-grid article,.steps li,.g-item,.faq details');
  if('IntersectionObserver' in window){
    els.forEach(function(el){el.classList.add('reveal');});
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{threshold:.08});
    els.forEach(function(el){io.observe(el);});
    // active nav
    var links=document.querySelectorAll('.main-nav a');
    var map={};
    links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
    var so=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting&&map[e.target.id]){
          links.forEach(function(a){a.classList.remove('active');});
          map[e.target.id].classList.add('active');
        }
      });
    },{rootMargin:'-40% 0px -55% 0px'});
    ['karahi','grill','hall','photos','directions'].forEach(function(id){
      var s=document.getElementById(id); if(s)so.observe(s);
    });
  }
  // lightbox
  var lb=document.querySelector('.lightbox');
  if(lb){
    var lbImg=lb.querySelector('img');
    document.querySelectorAll('.g-item').forEach(function(item){
      item.addEventListener('click',function(){
        lbImg.src=item.getAttribute('data-full');
        lbImg.alt=item.getAttribute('aria-label')||'Enlarged photo';
        lb.removeAttribute('hidden');
      });
    });
    function close(){lb.setAttribute('hidden','');lbImg.removeAttribute('src');}
    lb.querySelector('.lb-close').addEventListener('click',close);
    lb.addEventListener('click',function(e){if(e.target===lb)close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hasAttribute('hidden'))close();});
  }
  // back to top
  var top=document.querySelector('.to-top');
  if(top){
    window.addEventListener('scroll',function(){
      top.classList.toggle('show',window.scrollY>700);
    },{passive:true});
    top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  }
})();
