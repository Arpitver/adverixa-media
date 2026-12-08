(function(){var $=function(i){return document.getElementById(i)},hd=$('hd'),bg=$('bg'),lk=$('lk');
bg.onclick=function(){var o=lk.classList.toggle('o');bg.setAttribute('aria-expanded',o)};
lk.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){lk.classList.remove('o')})});
addEventListener('scroll',function(){hd.classList.toggle('sc',scrollY>10)},{passive:true});
var els=document.querySelectorAll('.card,main h2,main .eyebrow,details,.flow div');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var t=x.target;t.style.transitionDelay=(Array.prototype.indexOf.call(t.parentNode.children,t)%4*90)+'ms';t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay=''},1100)}})},{threshold:.1});els.forEach(function(e){e.classList.add('rv');io.observe(e)})}
function inr(v){return isFinite(v)?'₹'+Math.round(v).toLocaleString('en-IN'):'–'}
if($('k1')){var calc=function(){var b=+$('k1').value,c=+$('k2').value,r=+$('k3').value/100,v=+$('k4').value,l=c>0?b/c:0,u=l*r;$('r1').textContent=Math.round(l).toLocaleString('en-IN');$('r2').textContent=(Math.round(u*10)/10).toLocaleString('en-IN');$('r3').textContent=inr(u*v);$('r4').textContent=u>0?inr(b/u):'–'};['k1','k2','k3','k4'].forEach(function(i){$(i).oninput=calc});calc()}
document.querySelectorAll('form.lead').forEach(function(f){f.onsubmit=function(e){e.preventDefault();var d={},ok=true,m=f.querySelector('.msg'),bt=f.querySelector('button');
new FormData(f).forEach(function(v,k){d[k]=v});
var rules={name:function(v){return v.trim().length>1},email:function(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)},phone:function(v){return v.replace(/\D/g,'').length>=10},company:function(v){return v.trim().length>1},message:function(v){return v.trim().length>4}};
Object.keys(rules).forEach(function(k){var el=f.elements[k];if(!el||(!el.required&&!el.value.trim()))return;var g=rules[k](el.value),er=el.closest('div').querySelector('em');if(er)er.textContent=g?'':'Please enter a valid value.';if(!g)ok=false});
if(!ok){m.textContent='Please fix the highlighted fields.';m.className='msg err';return}
bt.disabled=true;m.className='msg';m.textContent='Sending…';
fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||'Error');location.href='/thank-you'})}).catch(function(er){bt.disabled=false;m.className='msg err';m.textContent=(er.message||'Something went wrong')+' Please try again or call us.'})}})})();

(function(){var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var sp=document.createElement('div');sp.id='sp';document.body.appendChild(sp);
addEventListener('scroll',function(){var h=document.documentElement;sp.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'},{passive:true});
var rw=document.querySelector('.rw');if(rw&&!rm){var ws=rw.dataset.w.split('|'),i=0;setInterval(function(){rw.classList.add('out');setTimeout(function(){i=(i+1)%ws.length;rw.textContent=ws[i];rw.classList.remove('out')},350)},2300)}
document.addEventListener('mousemove',function(e){var c=e.target.closest&&e.target.closest('.card');if(c){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}});
var t=document.getElementById('tilt');if(t&&!rm&&matchMedia('(hover:hover)').matches){t.parentNode.addEventListener('mousemove',function(e){var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(900px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg)'});t.parentNode.addEventListener('mouseleave',function(){t.style.transform=''})}
})();

(function(){var cs=document.querySelectorAll('.cnt');if(!cs.length)return;var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function run(el){var v=parseFloat(el.dataset.v)||0;if(rm){el.textContent=v.toLocaleString('en-IN');return}var t0=null;(function f(t){t0=t0||t;var p=Math.min((t-t0)/1700,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(v*e).toLocaleString('en-IN');if(p<1)requestAnimationFrame(f)})(performance.now())}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){run(x.target);io.unobserve(x.target)}})},{threshold:.5});cs.forEach(function(c){io.observe(c)})}else cs.forEach(run)})();
