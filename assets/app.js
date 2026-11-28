(function(){
document.documentElement.classList.add("js");
/* Cookie notice: Google Analytics only runs after Accept */
var ID="G-KV5QGPKG51",k="stride-cookies",bar=document.getElementById("ck");
function ga(){if(window.gaOn)return;window.gaOn=1;var s=document.createElement("script");s.async=1;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",ID)}
var v;try{v=localStorage.getItem(k)}catch(e){}
if(v==="yes")ga();else if(!v&&bar)bar.style.display="flex";
function set(x){try{localStorage.setItem(k,x)}catch(e){}bar.style.display="none";if(x==="yes")ga()}
if(bar){document.getElementById("ck-y").onclick=function(){set("yes")};document.getElementById("ck-n").onclick=function(){set("no")}}
/* Mobile menu */
var nav=document.querySelector(".nav"),mb=document.querySelector(".menu-btn");
if(mb){mb.onclick=function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu"};
nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open");mb.textContent="Menu"})})}
/* Reveal on scroll */
var rv=document.querySelectorAll(".rv");
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});
/* Stat counters */
var cs=document.querySelectorAll("[data-count]");
function count(el){var n=+el.dataset.count,t=0,d=900;var st=performance.now();(function f(now){t=Math.min(1,(now-st)/d);el.textContent=Math.round(n*(1-Math.pow(1-t,3)));if(t<1)requestAnimationFrame(f)})(st)}
if("IntersectionObserver" in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}})},{threshold:.6});cs.forEach(function(el){io2.observe(el)})}else cs.forEach(function(el){el.textContent=el.dataset.count});
/* Photo order: the galleries are built from assets/gallery-order.js, so editing that one file re-orders the photos */
(function(){var G=window.STRIDE_GALLERIES;if(!G)return;
document.querySelectorAll("[data-gallery]").forEach(function(box){
var list=G[box.dataset.gallery];if(!list)return;
var alt=box.dataset.alt||"Stride photo",masonry=box.classList.contains("masonry"),host=masonry?box:box.querySelector(".gal-track");
var cur=[].map.call(host.querySelectorAll("img"),function(i){return i.getAttribute("src")}).join("|");
var next=list.map(function(n){return "assets/img/t/"+n+".jpg"}).join("|");
if(cur===next)return;
host.innerHTML=list.map(function(n){return '<button '+(masonry?'':'class="gi" ')+'data-zoom aria-label="Enlarge photo"><img loading="lazy" decoding="async" src="assets/img/t/'+n+'.jpg" alt="'+alt+'"></button>'}).join("")})})();
/* Lightbox */
var lb=document.getElementById("lb");
if(lb){document.addEventListener("click",function(e){var b=e.target.closest("[data-zoom]");if(!b)return;var im=b.querySelector("img");lb.querySelector("img").src=im.src.replace("/img/t/","/img/");lb.querySelector("img").alt=im.alt;lb.classList.add("on")});
lb.onclick=function(){lb.classList.remove("on")};document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.classList.remove("on")})}
/* Gallery arrows */
document.querySelectorAll(".gal").forEach(function(g){var t=g.querySelector(".gal-track");
function go(d){t.scrollBy({left:d*Math.max(260,t.clientWidth*.8),behavior:"smooth"})}
g.querySelector(".gal-prev").onclick=function(){go(-1)};g.querySelector(".gal-next").onclick=function(){go(1)};
t.addEventListener("keydown",function(e){if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1)})});
})();
