(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var b=$('.burger'),n=$('nav.mn');
var hd=$('header.hd');function setTop(){if(hd)document.documentElement.style.setProperty('--navtop',Math.max(0,hd.getBoundingClientRect().bottom)+'px')}
if(b)b.addEventListener('click',function(){setTop();var o=n.classList.toggle('o');b.classList.toggle('x',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
window.addEventListener('resize',function(){if(n&&n.classList.contains('o'))setTop()});
$$('nav.mn button.dd').forEach(function(x){x.addEventListener('click',function(e){e.stopPropagation();var li=x.parentNode;var was=li.classList.contains('open');$$('nav.mn li.open').forEach(function(l){l.classList.remove('open')});if(!was)li.classList.add('open');x.setAttribute('aria-expanded',!was)})});
document.addEventListener('click',function(e){if(!e.target.closest('nav.mn'))$$('nav.mn li.open').forEach(function(l){l.classList.remove('open')})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(el){io.observe(el)})}else{$$('.rv').forEach(function(el){el.classList.add('in')})}
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
var f=$('#cf');
if(f){
var WA=f.getAttribute('data-wa'),EP=f.getAttribute('data-endpoint')||'';
var v={nombre:function(x){return x.trim().length>=3},tel:function(x){return /^\d{10}$/.test(x.replace(/\D/g,''))},prod:function(x){return !!x},msg:function(x){return x.trim().length>=5},ok:function(x,el){return el.checked}};
f.addEventListener('submit',function(e){
e.preventDefault();var ok=true;
['nombre','tel','prod','msg','ok'].forEach(function(k){var el=f.elements[k],wrap=el.closest('label,.chk');var good=v[k](el.value||'',el);wrap.classList.toggle('bad',!good);if(!good)ok=false});
if(!ok)return;
var d={nombre:f.elements.nombre.value.trim(),persona:f.elements.persona.value,tel:f.elements.tel.value.replace(/\D/g,''),prod:f.elements.prod.value,msg:f.elements.msg.value.trim()};
var txt='Hola, soy '+d.nombre+' ('+d.persona+'). Me interesa: '+d.prod+'. '+d.msg+' Mi teléfono: '+d.tel+'.';
var done=function(){var o=$('.ok',f);o.style.display='block';window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank','noopener')};
if(EP){fetch(EP,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(done).catch(done)}else done();
});
}
})();
