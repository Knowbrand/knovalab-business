(function(){
var R=document.body.dataset.root||'',P=document.body.dataset.page;
var nav=[['Home','index.html','home'],['About','about-us/','about'],['Contact','contact-us/','contact']].map(function(n){return '<li><a class="'+(P==n[2]?'on':'')+'" href="'+R+n[1]+'">'+n[0]+'</a></li>'}).join('');
document.body.insertAdjacentHTML('afterbegin','<div id="loader"><span class="spot">🔦</span><h1>[BUSINESS <b>NAME</b>]</h1><div class="bar"><i></i></div><small id="pc">SETTING THE STAGE · 0%</small></div><div id="torch"></div><div id="dot"></div><nav><div class="wrap"><a class="logo" href="'+R+'index.html">[BUSINESS<b>.</b>NAME]</a><ul>'+nav+'</ul><span class="eggs">🥚 <span id="ec">0</span>/<span id="et">0</span></span></div></nav>');
document.body.insertAdjacentHTML('beforeend','<footer><div class="wrap"><div><h4>[BUSINESS NAME]</h4><p>Premium event management: weddings, galas, launches & experiences. Placeholder tagline goes here.</p></div><div><h4>Explore</h4><a href="'+R+'index.html">Home</a><a href="'+R+'about-us/">About us</a><a href="'+R+'contact-us/">Contact</a></div><div><h4>Reach us</h4><a>hello@yourbusiness.com</a><a>+91 00000 00000</a><a>[City, State]</a></div></div><p class="cp">© 2026 [Business Name]. Demo website. <span class="egg spin" style="font-size:1.1rem">🪩<span class="pop"><b>FOOTER DISCO!</b>Nobody scrolls this far. Quote “AFTERPARTY” for a free dessert table.</span></span></p></footer>');
var d=document.documentElement;
var eg0=[];function mv(x,y){d.style.setProperty('--x',x+'px');d.style.setProperty('--y',y+'px');eg0.forEach(function(e){var r=e.getBoundingClientRect(),dx=r.left+r.width/2-x,dy=r.top+r.height/2-y,v=Math.max(0,1-Math.sqrt(dx*dx+dy*dy)/150);e.style.setProperty('--o',v.toFixed(2))})}
addEventListener('mousemove',function(e){mv(e.clientX,e.clientY)});
addEventListener('touchmove',function(e){mv(e.touches[0].clientX,e.touches[0].clientY)},{passive:true});
var L=document.getElementById('loader'),b=L.querySelector('i'),pc=document.getElementById('pc'),n=0;
if(sessionStorage.getItem('emd')){L.remove()}else{document.body.style.overflow='hidden';
var t=setInterval(function(){n+=Math.random()*9+3;if(n>=100){n=100;clearInterval(t);setTimeout(function(){L.classList.add('done');document.body.style.overflow='';sessionStorage.setItem('emd',1);setTimeout(function(){L.remove()},1100)},300)}b.style.width=n+'%';pc.textContent='SETTING THE STAGE · '+Math.floor(n)+'%'},110)}
var eg=document.querySelectorAll('.egg'),key='emd_found',f=[];
try{f=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){}
document.getElementById('et').textContent=eg.length;eg0=Array.prototype.slice.call(eg);
function cnt(){var c=0;eg.forEach(function(e){if(f.indexOf(e.dataset.id)>-1){c++;e.classList.add('found')}});document.getElementById('ec').textContent=c}
eg.forEach(function(e,i){e.dataset.id=P+i;e.addEventListener('mouseenter',function(){
if(f.indexOf(e.dataset.id)<0){f.push(e.dataset.id);try{localStorage.setItem(key,JSON.stringify(f))}catch(x){}cnt()}
if(e.hasAttribute('data-confetti')){var r=e.getBoundingClientRect();for(var k=0;k<28;k++){var s=document.createElement('span');s.textContent=['🎉','✨','🎊','❤️','🍀'][k%5];s.style.cssText='position:fixed;z-index:999;pointer-events:none;left:'+(r.left+r.width/2)+'px;top:'+r.top+'px';document.body.appendChild(s);(function(s){s.animate([{transform:'translate(0,0)',opacity:1},{transform:'translate('+(Math.random()*300-150)+'px,'+(Math.random()*300-150)+'px) rotate(360deg)',opacity:0}],{duration:1400}).onfinish=function(){s.remove()}})(s)}}})});
cnt();
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var el=x.target,to=+el.dataset.to,c=0,i=setInterval(function(){c+=Math.ceil(to/50);if(c>=to){c=to;clearInterval(i)}el.textContent=c+(el.dataset.s||'')},30);io.unobserve(el)}})});
document.querySelectorAll('[data-to]').forEach(function(e){io.observe(e)});
})();
