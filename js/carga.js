/* Copia reducida: se edita en centromando/nucleo/carga.js */
(function(){try{const u=new URL(location.href);if(u.searchParams.has("cfx-limpio")){u.searchParams.delete("cfx-limpio"),document.documentElement.style.visibility="hidden",Promise.all([window.caches?caches.
keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))):0,navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(r=>Promise.all(r.map(x=>x.unregister()))):0]).catch(()=>{}).then(()=>location.
replace(u.toString()));return}if(u.searchParams.has("cfx-cero")){u.searchParams.delete("cfx-cero"),document.documentElement.style.visibility="hidden";try{localStorage.clear()}catch{}try{sessionStorage.
clear()}catch{}try{document.cookie.split(";").forEach(c=>{const n=c.split("=")[0].trim();n&&(document.cookie=n+"=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/")})}catch{}Promise.all([window.caches?caches.
keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))):0,navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(r=>Promise.all(r.map(x=>x.unregister()))):0,window.indexedDB&&indexedDB.
databases?indexedDB.databases().then(l=>Promise.all(l.map(d2=>d2.name&&d2.name!=="cfx-offline"&&new Promise(ok=>{const q=indexedDB.deleteDatabase(d2.name);q.onsuccess=q.onerror=q.onblocked=ok})))):0]).
catch(()=>{}).then(()=>location.replace(u.toString()));return}}catch{}if(window.CFX_CARGA)return;const d=document;try{const r=d.documentElement,c=localStorage.getItem("cfx-brand");/^#[0-9a-f]{6}$/i.test(
c||"")&&!r.style.getPropertyValue("--brand")&&(r.style.setProperty("--brand",c),r.style.setProperty("--marca",c)),localStorage.getItem("cfx-premium")==="1"&&r.classList.add("cfx-premium");const CP=["-\
-cfx-fondo","--cfx-tarjeta","--cfx-campo","--cfx-borde","--cfx-texto","--cfx-texto-2","--cfx-icono","--cfx-mas-ink","--cfx-barra","--cfx-barra-ink","--cfx-barra-on","--cfx-marca2","--brand-ink"],CK=["\
cfx-col-fondo","cfx-col-ico","cfx-col-barra","cfx-col-deg"],tema=()=>r.dataset.theme||"",foto=JSON.parse(localStorage.getItem("cfx-pinta")||"null");if(foto&&foto.v){const m=localStorage.getItem("cfx-p\
f:modo");(tema()||(m==="claro"?"light":m==="oscuro"?"dark":"")||foto.t)===foto.t&&(Object.keys(foto.v).forEach(k=>{CP.includes(k)&&/^#[0-9a-f]{6}$/i.test(foto.v[k])&&!r.style.getPropertyValue(k)&&r.style.
setProperty(k,foto.v[k])}),(foto.c||[]).forEach(k=>{CK.includes(k)&&r.classList.add(k)}))}let fotoAnt="";const guardarFoto=()=>{const v={};CP.forEach(k=>{const x=r.style.getPropertyValue(k).trim();x&&
(v[k]=x)});const t=tema()||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),j=JSON.stringify({t,v,c:CK.filter(k=>r.classList.contains(k))});if(j!==fotoAnt){fotoAnt=j;try{localStorage.
setItem("cfx-pinta",j)}catch{}}};let fotoT=0;new MutationObserver(()=>{clearTimeout(fotoT),fotoT=setTimeout(guardarFoto,300)}).observe(r,{attributes:!0,attributeFilter:["style","class","data-theme"]}),
new MutationObserver(()=>{const v=(r.style.getPropertyValue("--brand")||r.style.getPropertyValue("--marca")).trim();try{/^#[0-9a-f]{6}$/i.test(v)?localStorage.setItem("cfx-brand",v):v||localStorage.removeItem(
"cfx-brand")}catch{}}).observe(r,{attributes:!0,attributeFilter:["style"]})}catch{}const css=d.createElement("style");css.textContent='.cfx-carga-b{position:fixed;left:0;right:0;top:0;height:3px;z-ind\
ex:2147483600;pointer-events:none;opacity:0;transition:opacity .25s;background:linear-gradient(90deg,transparent,var(--brand,var(--primary,#7c4dff)),#22d3ee,var(--brand,var(--primary,#7c4dff)),transpa\
rent);background-size:50% 100%;background-repeat:no-repeat;box-shadow:0 0 10px var(--brand,var(--primary,#7c4dff));animation:cfxCbar 1.1s cubic-bezier(.4,0,.2,1) infinite}.cfx-carga-b.on{opacity:1}@ke\
yframes cfxCbar{0%{background-position:-60% 0}100%{background-position:160% 0}}.cfx-ocupado{position:relative!important;color:transparent!important;pointer-events:none!important}.cfx-ocupado>*{visibil\
ity:hidden}.cfx-ocupado::after,.cfx-listo::after{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);visibility:visible}.cfx-ocupado::after{content:"";width:30px;height:8px;background:ra\
dial-gradient(circle,var(--cfx-c) 3px,transparent 3.6px) 0 50%/10px 8px repeat-x;animation:cfxCpt .9s ease-in-out infinite}@keyframes cfxCpt{0%,100%{opacity:.35;transform:translate(-50%,-50%) scale(.9\
)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.05)}}.cfx-listo{position:relative!important;color:transparent!important}.cfx-listo>*{visibility:hidden}.cfx-listo::after{content:"✓";color:var(--\
cfx-c);font-weight:800;font-size:1.15em;animation:cfxCok .5s cubic-bezier(.2,1.6,.4,1)}@keyframes cfxCok{from{transform:translate(-50%,-50%) scale(.3);opacity:0}to{transform:translate(-50%,-50%) scale\
(1);opacity:1}}.cfx-esq{display:grid;gap:10px;padding:6px 0;width:100%}.cfx-esq i{display:block;height:14px;border-radius:8px;background:linear-gradient(90deg,rgba(127,127,127,.13) 25%,rgba(127,127,12\
7,.26) 45%,rgba(127,127,127,.13) 65%);background-size:300% 100%;animation:cfxCesq 1.3s linear infinite}.cfx-esq i:nth-child(1){height:44px;border-radius:14px}.cfx-esq i:nth-child(2){width:82%}.cfx-esq\
 i:nth-child(3){width:58%}@keyframes cfxCesq{0%{background-position:100% 0}100%{background-position:-100% 0}}.cfx-ojo{background:transparent!important;box-shadow:none!important;border:0!important;outl\
ine-offset:0;width:34px!important;height:34px!important;min-width:0!important;min-height:0!important;padding:0!important;border-radius:50%!important;opacity:.55;transition:opacity .15s}.cfx-ojo:hover,\
.cfx-ojo:active{opacity:.9;background:transparent!important}@media (prefers-reduced-motion:reduce){.cfx-carga-b,.cfx-ocupado::after,.cfx-listo::after,.cfx-esq i{animation:none!important}.cfx-carga-b{b\
ackground-position:50% 0}}',d.head.appendChild(css);const barra=d.createElement("div");barra.className="cfx-carga-b",barra.setAttribute("aria-hidden","true");let pend=0,tBarra=0;const pintarBarra=on=>{
!barra.isConnected&&d.body&&d.body.appendChild(barra),barra.classList.toggle("on",!!on)},sube=()=>{pend++,pend===1&&(clearTimeout(tBarra),tBarra=setTimeout(()=>pend&&pintarBarra(!0),250))},baja=()=>{pend=
Math.max(0,pend-1),pend||(clearTimeout(tBarra),pintarBarra(!1))};let toque=null;d.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button,.btn");if(!b||b.disabled||b.closest("n\
av,header,.tabs,.cfx-cab,.cfx-hm-cab,.cfx-hm-pie,.cfx-aj,dialog .cfx-hm-x")||(b.textContent||"").trim().length<2||b.offsetWidth<60){toque=null;return}toque={b,t:Date.now(),n:0,ok:!0,timer:0,fin:0}},!0);
const ocupar=q=>{q.b.isConnected&&(q.b.style.setProperty("--cfx-c",getComputedStyle(q.b).color),q.b.classList.add("cfx-ocupado"),q.b.setAttribute("aria-busy","true"),q.fin=setTimeout(()=>soltar(q,!1),
15e3))},soltar=(q,ok)=>{clearTimeout(q.timer),clearTimeout(q.fin);const b=q.b,estaba=b.classList.contains("cfx-ocupado");b.classList.remove("cfx-ocupado"),b.removeAttribute("aria-busy"),estaba&&ok&&b.
isConnected&&(b.classList.add("cfx-listo"),setTimeout(()=>b.classList.remove("cfx-listo"),700))},f0=window.fetch;f0&&(window.fetch=function(){const q=toque&&Date.now()-toque.t<400?toque:null;sube(),q&&
(q.n++,q.n===1&&(q.timer=setTimeout(()=>q.n&&ocupar(q),300)));const fin=ok=>{baja(),q&&(ok||(q.ok=!1),--q.n<=0&&(toque===q&&(toque=null),soltar(q,q.ok)))};let p;try{p=f0.apply(this,arguments)}catch(e){
throw fin(!1),e}return p.then(r=>fin(!!(r&&r.ok)),()=>fin(!1)),p});const filas=n=>'<span class="cfx-esq" aria-hidden="true">'+"<i></i>".repeat(Math.max(1,Math.min(6,n||3)))+"</span>";function esqueleto(el,n){
el&&(el.setAttribute("aria-label","Cargando"),el.setAttribute("aria-busy","true"),el.innerHTML=filas(n))}const SALTA=/^(SELECT|OPTION|BUTTON|INPUT|TEXTAREA|SCRIPT|STYLE|TITLE|LABEL|A|B|STRONG|SPAN|TD|TH|LI)$/,
revisar=el=>{!el||el.nodeType!==1||SALTA.test(el.tagName)||el.children.length||el.closest(".cfx-esq")||/^cargando\s*(…|\.\.\.)?$/i.test((el.textContent||"").trim())&&esqueleto(el,3)},OJO='<svg viewB\
ox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><cir\
cle cx="12" cy="12" r="3"/></svg>',OJO_NO='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3\
 3l18 18M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.3 2 12 2 12s3.5 7 10 7a10 10 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',ojo=i=>{if(i.dataset.cfxOjo||
i.closest(".cfx-pin"))return;if(i.dataset.cfxOjo="1",!d.getElementById("cfx-ojo-css")){const st=d.createElement("style");st.id="cfx-ojo-css",st.textContent="button.cfx-ojo{position:absolute!important;\
right:6px!important;top:50%!important;transform:translateY(-50%)!important;width:34px!important;height:34px!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!importan\
t;border:0!important;border-radius:50%!important;background:none!important;box-shadow:none!important;outline-offset:2px;color:var(--cfx-texto-2,#64748b)!important;display:grid!important;place-items:ce\
nter!important;cursor:pointer;z-index:2;opacity:.85}button.cfx-ojo:hover,button.cfx-ojo:active{background:none!important;opacity:1;color:var(--cfx-texto,#111827)!important}button.cfx-ojo svg{width:20p\
x!important;height:20px!important;display:block}",d.head.appendChild(st)}const w=d.createElement("span");w.style.cssText="position:relative;display:block;width:100%",i.parentNode.insertBefore(w,i),w.appendChild(
i),i.style.paddingRight="44px";const b=d.createElement("button");b.type="button",b.className="cfx-ojo",b.setAttribute("aria-label","Ver contraseña"),b.innerHTML=OJO,b.onclick=()=>{const v=i.type==="p\
assword";i.type=v?"text":"password",b.innerHTML=v?OJO_NO:OJO,b.setAttribute("aria-label",v?"Ocultar contraseña":"Ver contraseña")},w.appendChild(b)},barrer=raiz=>{raiz&&raiz.querySelectorAll&&(revisar(
raiz),raiz.querySelectorAll("p,div,section").forEach(revisar),(raiz.matches&&raiz.matches("input[type=password]")?[raiz]:raiz.querySelectorAll("input[type=password]")).forEach(ojo))};let cola=[],rafo=0;
const vaciar=()=>{rafo=0;const l=cola;cola=[],l.forEach(barrer)},empezar=()=>{barrer(d.body),new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData"){cola.push(m.target.parentElement);
continue}m.addedNodes.forEach(n=>cola.push(n.nodeType===3?n.parentElement:n))}cola.length&&!rafo&&(rafo=requestAnimationFrame(vaciar))}).observe(d.body,{childList:!0,subtree:!0,characterData:!0})};window.
CFX_LISTO?CFX_LISTO(empezar):d.body?empezar():d.addEventListener("DOMContentLoaded",empezar);const RUIDO=/ResizeObserver loop|^Script error\.?$|Failed to fetch|NetworkError|Load failed|AbortError|aborted|cancelad|extension:\/\/|Non-Error promise rejection|Sin internet|offline/i,
vistos=new Set,conf=()=>{for(const k of Object.keys(window))if(/_CONFIG$/.test(k)&&window[k]&&window[k].SUPABASE_URL&&window[k].SUPABASE_ANON_KEY)return window[k];return null};function ultimos(){try{return JSON.
parse(sessionStorage.getItem("cfx-errs")||"[]")||[]}catch{return[]}}function anotarError(msg,donde,solo){try{msg=String(msg||"").trim(),donde=String(donde||"");const cfg=conf(),k=msg+"|"+donde.split(`\

`)[0];if(msg&&!RUIDO.test(msg)&&!RUIDO.test(donde))try{const u=ultimos().filter(x=>x.m!==msg);u.unshift({m:msg.slice(0,200),d:donde.split(`
`)[0].slice(0,120),p:(location.pathname+location.hash.split("?")[0]).slice(0,80),c:new Date().toISOString()}),sessionStorage.setItem("cfx-errs",JSON.stringify(u.slice(0,8)))}catch{}if(window.CFX_ERRORES&&
window.CFX_ERRORES.activo()){solo||window.CFX_ERRORES.anotar("js",msg,donde);return}if(!cfg||!f0||!msg||RUIDO.test(msg)||RUIDO.test(donde)||vistos.has(k)||vistos.size>=5||/^(localhost|127\.)/.test(location.
hostname)&&!window.CFX_ERRORES_LOCAL)return;vistos.add(k),f0.call(window,cfg.SUPABASE_URL.replace(/\/$/,"")+"/rest/v1/rpc/cfx_error_anotar",{method:"POST",keepalive:!0,headers:{apikey:cfg.SUPABASE_ANON_KEY,
Authorization:"Bearer "+cfg.SUPABASE_ANON_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_mensaje:msg.slice(0,300),p_donde:donde.slice(0,600),p_pagina:(location.pathname+location.hash.split(
"?")[0]).slice(0,200),p_navegador:(navigator.userAgent.match(/(Android|iPhone|iPad|Windows|Mac OS X|Linux)[^;)]*/)||[""])[0]+" · "+(navigator.userAgent.match(/(Chrome|Firefox|Safari|Edg|SamsungBrowser)\/[\d]+/)||
[""])[0],p_version:String(cfg.VERSION||window.Core&&window.Core.version||"")})}).catch(()=>{})}catch{}}let lcp=0;try{new PerformanceObserver(l=>{const e=l.getEntries();e.length&&(lcp=e[e.length-1].startTime)}).
observe({type:"largest-contentful-paint",buffered:!0})}catch{}function anotarCarga(){try{const n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0],cfg=conf();if(!n||!cfg||!f0||
!n.loadEventEnd||/^(localhost|127\.)/.test(location.hostname)&&!window.CFX_ERRORES_LOCAL||d.visibilityState==="hidden"&&!lcp)return;const pg=location.pathname.replace(/\/index\.html$/,"/").replace(/\/[0-9a-f-]{20,}/gi,
"/:id")||"/",k="cfx-carga:"+pg;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1"),f0.call(window,cfg.SUPABASE_URL.replace(/\/$/,"")+"/rest/v1/rpc/cfx_carga_anotar",{method:"POST",keepalive:!0,
headers:{apikey:cfg.SUPABASE_ANON_KEY,Authorization:"Bearer "+cfg.SUPABASE_ANON_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_pagina:pg,p_ms:Math.round(n.loadEventEnd),p_lcp:Math.round(
lcp)||null,p_cache:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)})}).catch(()=>{})}catch{}}window.addEventListener("load",()=>setTimeout(anotarCarga,3e3)),window.addEventListener("er\
ror",e=>{e&&e.message&&anotarError(e.message,(e.filename||"").replace(location.origin,"")+":"+(e.lineno||0)+":"+(e.colno||0)+(e.error&&e.error.stack?`
`+e.error.stack:""),!0)}),window.addEventListener("unhandledrejection",e=>{const r=e&&e.reason;anotarError(r&&r.message?r.message:typeof r=="string"?r:"",r&&r.stack?r.stack:"promesa",!0)}),window.CFX_CARGA=
{anotarError,anotarCarga,ultimos,esqueleto,barra:on=>on?sube():baja(),boton(b,prom){if(!b)return prom;const q={b,n:1,ok:!0,timer:0,fin:0};return ocupar(q),Promise.resolve(prom).then(v=>(soltar(q,!0),v),
e=>{throw soltar(q,!1),e})}}})();
