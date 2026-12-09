(function(){
  // Mobile navigation
  var t=document.querySelector('.nav-toggle'),m=document.querySelector('.menu');
  if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)});
    m.querySelectorAll('.has-sub>a').forEach(function(a){a.addEventListener('click',function(e){if(window.innerWidth<=980){e.preventDefault();a.parentNode.classList.toggle('open')}})});}
  // Hero video captions synced to the capabilities reel
  var v=document.querySelector('.hero video'),cap=document.querySelector('.now-showing');
  if(v&&cap){
    var segs=[[0,'Powder bed fusion','HP Multi Jet Fusion'],[3.2,'Powder bed fusion','Selective Laser Sintering'],[6.1,'Stratasys F450mc / F900','Large-format FDM'],[9.5,'Desktop FDM fleet','Production FDM'],[12.4,'Metal foundry · MetalWerx','Die casting']];
    var lab=cap.querySelector('small'),tit=cap.querySelector('strong'),dots=cap.querySelectorAll('.dots i'),cur=-1;
    v.addEventListener('timeupdate',function(){var i=0;for(var k=0;k<segs.length;k++){if(v.currentTime>=segs[k][0])i=k}
      if(i!==cur){cur=i;lab.textContent=segs[i][1];tit.textContent=segs[i][2];dots.forEach(function(d,j){d.classList.toggle('on',j===i)})}});
    var p=v.play&&v.play();if(p&&p.catch)p.catch(function(){});
  }
  // Reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(e){io.observe(e)})}
  else els.forEach(function(e){e.classList.add('in')});
  // Reviews carousel
  document.querySelectorAll('#reviews').forEach(function(sec){
    var c=sec.querySelector('.carousel');if(!c)return;
    function step(d){var card=c.querySelector('.review');var w=card?card.getBoundingClientRect().width+24:c.clientWidth;
      if(d>0&&c.scrollLeft+c.clientWidth>=c.scrollWidth-4){c.scrollTo({left:0,behavior:'smooth'});return}
      if(d<0&&c.scrollLeft<=4){c.scrollTo({left:c.scrollWidth,behavior:'smooth'});return}
      c.scrollBy({left:d*w,behavior:'smooth'})}
    sec.querySelectorAll('.car-btn').forEach(function(b){b.addEventListener('click',function(){step(+b.dataset.dir);pause()})});
    c.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){step(1);pause()}if(e.key==='ArrowLeft'){step(-1);pause()}});
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var t=null;function play(){if(!reduce&&!t)t=setInterval(function(){step(1)},6500)}function pause(){clearInterval(t);t=null}
    c.addEventListener('mouseenter',pause);c.addEventListener('mouseleave',play);c.addEventListener('touchstart',pause,{passive:true});c.addEventListener('focusin',pause);
    play();
  });
  // Year
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
