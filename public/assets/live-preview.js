(function(){
var W=1280;
function fit(f){var w=f.clientWidth,h=f.clientHeight;var i=f.querySelector('iframe');if(!w||!h||!i)return;var s=Math.max(w/W,0.2);i.style.width=W+'px';i.style.height=Math.ceil(h/s)+'px';i.style.transform='scale('+s+')'}
function load(f){var i=f.querySelector('iframe');if(i&&!i.getAttribute('src')){i.src=f.getAttribute('data-src')}}
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fit(e.target);load(e.target);io.unobserve(e.target)}})},{rootMargin:'400px'}):null;
var ro='ResizeObserver' in window?new ResizeObserver(function(es){es.forEach(function(e){fit(e.target)})}):null;
function bind(f){if(f.__lp)return;f.__lp=1;fit(f);if(io)io.observe(f);else load(f);if(ro)ro.observe(f)}
function scan(r){(r.querySelectorAll?r.querySelectorAll('.lp-frame[data-src]'):[]).forEach(bind)}
scan(document);
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.matches&&n.matches('.lp-frame[data-src]'))bind(n);scan(n)}})})}).observe(document.documentElement,{childList:true,subtree:true});
addEventListener('resize',function(){document.querySelectorAll('.lp-frame').forEach(fit)});
})();
