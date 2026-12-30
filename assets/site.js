(function(){
var h=document.getElementById('sh'),b=h.querySelector('.sh-burger'),n=h.querySelector('.sh-nav'),last=0,tick=false;
function on(){var y=window.pageYOffset;h.classList.toggle('scrolled',y>140);h.classList.toggle('hide',y>last&&y>170);last=Math.max(y,0);tick=false}
addEventListener('scroll',function(){if(!tick){requestAnimationFrame(on);tick=true}},{passive:true});
function set(o){n.classList.toggle('open',o);h.classList.toggle('lock',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){set(!n.classList.contains('open'))});
h.querySelectorAll('.mm-tog').forEach(function(t){t.addEventListener('click',function(){t.setAttribute('aria-expanded',t.closest('.mm-item').classList.toggle('open'))})});
h.querySelectorAll('.sh-nav a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);if(document.activeElement&&h.contains(document.activeElement))document.activeElement.blur()}});
addEventListener('resize',function(){if(innerWidth>1040)set(false)});
window.aadiReveal=function(){var els=document.querySelectorAll('.rv');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.06});els.forEach(function(e){io.observe(e)})};
aadiReveal();
})();
