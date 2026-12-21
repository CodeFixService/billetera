/* Copia reducida: se edita en centromando/nucleo/equipos.js */
(function(){"use strict";const IC=(e,n,c)=>window.CodeFixIconos?window.CodeFixIconos.ic(n,c):e;if(window.CFX_EQUIPOS||!window.fetch)return;const orig=window.fetch.bind(window),vistos={};let ultimo=null,
cuando=0,abierta=null;const leerJwt=t=>{try{return JSON.parse(decodeURIComponent(escape(atob(String(t).split(".")[1].replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}};function dispositivo(){
try{let v=localStorage.getItem("cfx-equipo");return/^[A-Za-z0-9-]{8,64}$/.test(v||"")||(v=window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+"-"+Math.random().toString(36).slice(
2,14),localStorage.setItem("cfx-equipo",v)),v}catch{return"sin-guardar-"+(navigator.userAgent.length*7919).toString(36)+"00"}}function nombre(){const u=navigator.userAgent||"",nav=/SamsungBrowser/.test(
u)?"Samsung Internet":/Edg\//.test(u)?"Edge":/OPR\//.test(u)?"Opera":/Firefox\//.test(u)?"Firefox":/CriOS|Chrome\//.test(u)?"Chrome":/Safari\//.test(u)?"Safari":"Navegador",so=/iPad/.test(u)?"iPad":/iPhone|iPod/.
test(u)?"iPhone":/Android/.test(u)?/Mobile/.test(u)?"Android":"Tablet Android":/Windows/.test(u)?"Windows":/Macintosh|Mac OS X/.test(u)?"Mac":/CrOS/.test(u)?"Chromebook":/Linux/.test(u)?"Linux":"Equip\
o";return nav+" · "+so}const leerCab=(h,k)=>{if(!h)return"";if(typeof h.get=="function")return h.get(k)||"";if(Array.isArray(h)){const p=h.find(x=>String(x[0]).toLowerCase()===k);return p?p[1]:""}for(const n in h)
if(n.toLowerCase()===k)return h[n];return""};function mirar(entrada,op){const url=typeof entrada=="string"?entrada:entrada&&entrada.url||String(entrada||""),m=/^(https?:\/\/[^/]+)\/(rest|functions|storage)\/v1\//.
exec(url);if(!m)return;const cab=op&&op.headers||entrada&&entrada.headers,tok=String(leerCab(cab,"authorization")||"").replace(/^Bearer\s+/i,""),apikey=leerCab(cab,"apikey")||"";if(!tok||tok===apikey)
return;const j=leerJwt(tok);if(!j||j.role!=="authenticated"||!j.session_id)return;ultimo={origen:m[1],apikey,tok,sid:String(j.session_id)};const k=m[1]+"|"+j.session_id;vistos[k]||(vistos[k]=1,setTimeout(
revisar,0))}window.fetch=function(entrada,op){try{mirar(entrada,op)}catch{}return orig(entrada,op)};async function rpc(c,fn,args){const r=await orig(c.origen+"/rest/v1/rpc/"+fn,{method:"POST",body:JSON.
stringify(args||{}),headers:{apikey:c.apikey,Authorization:"Bearer "+c.tok,"Content-Type":"application/json"}});if(!r.ok)return null;try{return await r.json()}catch{return null}}async function revisar(){
const c=ultimo;if(!c||abierta)return;cuando=Date.now();let j=null;try{j=await rpc(c,"cfx_equipo_registrar",{p_dispositivo:dispositivo(),p_nombre:nombre()})}catch{return}if(j){if(j.cerrada)return salir(
"📱 Esta sesión se cerró desde otro equipo. Vuelve a entrar con tu correo y contraseña.");j.exceso&&elegir(c,j)}}document.addEventListener("visibilitychange",()=>{document.visibilityState==="visi\
ble"&&ultimo&&Date.now()-cuando>3e5&&revisar()});const borrarSesion=()=>{try{for(const k of Object.keys(localStorage)){const v=localStorage.getItem(k)||"";/access_token|refresh_token/.test(v)&&/auth/i.
test(k)&&localStorage.removeItem(k)}}catch{}};function salir(msg){try{msg&&sessionStorage.setItem("cfx-equipo-msg",msg),sessionStorage.setItem("cfx-equipo-salir","1")}catch{borrarSesion()}try{document.
documentElement.style.visibility="hidden"}catch{}location.reload()}try{sessionStorage.getItem("cfx-equipo-salir")&&(sessionStorage.removeItem("cfx-equipo-salir"),borrarSesion())}catch{}function msgPendiente(){
let m="";try{m=sessionStorage.getItem("cfx-equipo-msg")||"",sessionStorage.removeItem("cfx-equipo-msg")}catch{}if(!m)return;const ver=()=>window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(m):null;document.
readyState==="complete"?setTimeout(ver,300):addEventListener("load",()=>setTimeout(ver,300))}msgPendiente();const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&q\
uot;","'":"&#39;"})[x]);function hace(f){const s=Math.max(0,(Date.now()-new Date(f).getTime())/1e3);return s<120?"recién":s<3600?"hace "+Math.round(s/60)+" min":s<86400?"hace "+Math.round(s/3600)+" h":
"hace "+Math.round(s/86400)+" d"}function estilo(){if(document.getElementById("cfx-eq-css"))return;const s=document.createElement("style");s.id="cfx-eq-css",s.textContent="dialog.cfx-eq{position:fixed\
;inset:0;z-index:2147483100;border:0;margin:0;padding:0;width:100%;height:100%;max-width:none;max-height:none;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,12,24,.6);color\
:inherit;font-family:var(--cfx-letra,system-ui,sans-serif)}dialog.cfx-eq::backdrop{background:transparent}.cfx-eq-c{box-sizing:border-box;width:100%;max-width:520px;max-height:90vh;overflow:auto;paddi\
ng:18px 16px 16px;border-radius:20px 20px 0 0;background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#111827);border:1px solid var(--cfx-borde,#dce3ea)}.cfx-eq-c h2{margin:0 0 6px;font-size:18px}.cf\
x-eq-c p{margin:0 0 12px;font-size:14px;line-height:1.45;opacity:.85}.cfx-eq-l{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:8px}.cfx-eq-l li{display:flex;align-item\
s:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--cfx-campo,#f1f4f7);border:1px solid var(--cfx-borde,#dce3ea)}.cfx-eq-l li div{flex:1;min-width:0}.cfx-eq-l b{display:block;font-\
size:15px;overflow-wrap:anywhere}.cfx-eq-l small{font-size:12.5px;opacity:.75}.cfx-eq button{min-height:44px;border-radius:12px;border:0;font:inherit;font-weight:700;cursor:pointer}.cfx-eq-l button{fl\
ex:none;padding:0 14px;background:var(--cfx-rojo,#dc2626);color:#fff}.cfx-eq-no{width:100%;background:var(--cfx-campo,#f1f4f7);color:var(--cfx-texto,#111827);border:1px solid var(--cfx-borde,#dce3ea)!\
important}.cfx-eq-e{color:var(--cfx-rojo,#dc2626);font-size:13px;min-height:1em;margin:0 0 8px}@media (min-width:700px){dialog.cfx-eq{align-items:center}.cfx-eq-c{border-radius:20px}}",(document.head||
document.documentElement).appendChild(s)}function elegir(c,j){const montar=()=>{estilo(),abierta&&abierta.remove();const v=document.createElement("dialog");v.className="cfx-eq",abierta=v,v.addEventListener(
"cancel",e=>e.preventDefault());const otros=(j.equipos||[]).filter(x=>!x.este);v.innerHTML='<div class="cfx-eq-c" role="alertdialog" aria-modal="true" aria-labelledby="cfxEqT"><h2 id="cfxEqT">'+IC("📱\
 ","celular")+"Tienes "+otros.length+" equipos abiertos</h2><p>Tu cuenta se puede usar en "+esc(j.tope)+" equipos a la vez. Elige cuál cerrar para entrar en este ("+esc(nombre())+').</p><ul class="cf\
x-eq-l">'+otros.map(x=>"<li><div><b>"+esc(x.nombre)+"</b><small>Último uso: "+esc(hace(x.visto))+'</small></div><button type="button" data-eq="'+esc(x.sesion)+'">Cerrar</button></li>').join("")+"</ul\
>"+(j.venta?"<p>"+IC("💡 ","ampolleta")+"¿Necesitas más? El dueño del negocio suma equipos en ⚙️ Ajustes → 🧩 Módulos → 📱 Más equipos.</p>":"")+'<p class="cfx-eq-e" role="status"><\
/p><button type="button" class="cfx-eq-no" data-eq-no>No entrar en este equipo</button></div>',v.onclick=async ev=>{const b=ev.target.closest("[data-eq], [data-eq-no]");if(!b)return;v.querySelectorAll(
"button").forEach(x=>{x.disabled=!0});const err=t=>{v.querySelector(".cfx-eq-e").textContent=t,v.querySelectorAll("button").forEach(x=>{x.disabled=!1})};try{if(b.dataset.eqNo!==void 0)return await rpc(
c,"cfx_equipo_cerrar",{p_sesion:c.sid}).catch(()=>{}),salir("");const r=await rpc(c,"cfx_equipo_cerrar",{p_sesion:b.dataset.eq});if(!r||r.error)return err("⚠️ "+(r&&r.error||"No se pudo cerrar. Re\
visa tu conexión."));const n=await rpc(c,"cfx_equipo_registrar",{p_dispositivo:dispositivo(),p_nombre:nombre()});if(n&&n.exceso)return j=n,montar();if(v.remove(),abierta=null,n&&n.cerrada)return salir(
"📱 Esta sesión se cerró. Vuelve a entrar.");window.CFX_DIALOGO&&window.CFX_DIALOGO.avisar("✅ Listo: cerramos ese equipo y ya entraste en este.")}catch{err("⚠️ No se pudo cerrar. Revisa tu conex\
ión.")}},document.body.appendChild(v);try{v.showModal()}catch{v.setAttribute("open","")}};document.body?montar():addEventListener("DOMContentLoaded",montar)}const pesos=n=>"$"+Math.round(Number(n)||0).
toLocaleString("es-CL"),fechaC=d=>new Date(d).toLocaleDateString("es-CL",{day:"numeric",month:"short",year:"numeric"});function estiloT(){if(document.getElementById("cfx-eqt-css"))return;const s=document.
createElement("style");s.id="cfx-eqt-css",s.textContent=".cfx-eqt{box-sizing:border-box;border:2px solid var(--brand,var(--cfx-acento,#2563eb));border-radius:16px;padding:14px;background:var(--cfx-tar\
jeta,#fff);color:var(--cfx-texto,inherit);display:grid;gap:10px;min-width:0}.cfx-eqt *{box-sizing:border-box}.cfx-eqt h3{margin:0;font-size:17px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}\
.cfx-eqt p{margin:0;font-size:14px;line-height:1.45}.cfx-eqt-tag{font-size:11px;font-weight:800;padding:2px 8px;border-radius:99px;background:var(--brand,var(--cfx-acento,#2563eb));color:#fff}.cfx-eqt\
-sub{opacity:.78;font-size:13px!important}.cfx-eqt-chips{display:flex;gap:6px;flex-wrap:wrap}.cfx-eqt-chips button{flex:1 1 0;min-width:64px;min-height:44px;border-radius:12px;border:1px solid var(--c\
fx-borde,rgba(100,116,139,.35));background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:700;cursor:pointer;position:relative}.cfx-eqt-chips button.on{border:2px solid var(--bran\
d,var(--cfx-acento,#2563eb));background:var(--cfx-fondo-2,rgba(37,99,235,.08))}.cfx-eqt-chips small{display:block;font-size:10.5px;font-weight:800;opacity:.85}.cfx-eqt-chips button{display:flex!import\
ant;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px;padding:6px 4px!important;line-height:1.15;text-align:center;white-space:normal}.cfx-eqt-chips\
 small{white-space:normal;word-break:normal;overflow-wrap:normal;hyphens:none;line-height:1.2;max-width:100%}.cfx-eqt-paso{display:flex;align-items:center;gap:8px}.cfx-eqt-paso button{width:44px;heigh\
t:44px;border-radius:50%;border:1px solid var(--cfx-borde,rgba(100,116,139,.35));background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-size:22px;font-weight:700;cursor:pointer;flex:n\
one}.cfx-eqt-paso b{flex:1;text-align:center;font-size:18px}.cfx-eqt-per{display:flex;gap:6px;background:var(--cfx-fondo-2,rgba(100,116,139,.12));border-radius:12px;padding:4px}.cfx-eqt-per button{fle\
x:1;min-height:40px;border:0;border-radius:9px;background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer}.cfx-eqt-per button.on{background:var(--cfx-tarjeta,#fff);box-shadow:0 1\
px 4px rgba(0,0,0,.12)}.cfx-eqt-total{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}.cfx-eqt-total b{font-size:24px}.cfx-eqt-antes{text-decoration:line-through\
;opacity:.6;font-size:13px;margin-left:6px}.cfx-eqt-ok{border-radius:12px;padding:8px 10px;background:rgba(22,163,74,.14);font-weight:600;font-size:13.5px}.cfx-eqt-pro{border-radius:12px;padding:8px 1\
0px;background:rgba(217,162,27,.16);font-size:13px}.cfx-eqt-comprar{min-height:48px;border-radius:12px;border:0;background:var(--brand,var(--cfx-acento,#2563eb));color:#fff;font:inherit;font-weight:80\
0;font-size:16px;cursor:pointer;width:100%}.cfx-eqt-comprar:disabled{opacity:.55;cursor:default}",(document.head||document.documentElement).appendChild(s)}function tienda(el,o){o=o||{};let D=null,n=0,
anual=!1;const lista=k=>[1,3,5].filter(x=>x<=D.max);function pintar(){if(!el)return;if(!D||!D.venta){el.innerHTML="",el.hidden=!0;return}el.hidden=!1,estiloT(),n||(n=D.extra?D.extra:Math.min(3,D.max));
const meses=anual?D.anual_meses:1,total=D.precio*n*meses,totalLista=D.lista*n*meses,quedan=D.base+n,sub=D.extra?"Quedas con "+quedan+" equipos por cuenta (hoy "+D.tope+").":"Cada cuenta de tu negocio \
podrá usar "+quedan+" equipos a la vez (hoy "+D.tope+").";el.innerHTML='<div class="cfx-eqt"><h3>'+IC("📱 ","celular")+'Más equipos conectados <span class="cfx-eqt-tag">Nuevo</span></h3><p>Hoy cada\
 cuenta usa hasta <b>'+esc(D.tope)+"</b> equipos a la vez (tienes "+esc(D.abiertos)+" abiertos). Suma el celular de la caja, la tablet del mostrador o el computador de la oficina: sin compartir claves\
 ni cerrar sesión.</p>"+(D.extra?'<p class="cfx-eqt-ok">'+IC("✅ ","ok","verde")+"Tienes +"+esc(D.extra)+" equipos "+(D.origen==="regalo"?"de regalo":"activos")+" hasta el "+esc(fechaC(D.hasta))+". \
Renueva o cambia la cantidad: los días que te quedan se respetan.</p>":"")+'<div class="cfx-eqt-chips" role="group" aria-label="Cuántos equipos más">'+lista().map(x=>'<button type="button" data-eqn\
="'+x+'" class="'+(x===n?"on":"")+'">+'+x+(x===3?"<small>"+IC("⭐ ","estrella","oro")+"Más elegido</small>":x===1?"<small>Para partir</small>":"<small>Equipo grande</small>")+"</button>").join("")+'\
</div><div class="cfx-eqt-paso"><button type="button" data-eqm="-1" aria-label="Uno menos">−</button><b>+'+n+(n===1?" equipo":" equipos")+'</b><button type="button" data-eqm="1" aria-label="Uno más"\
>+</button></div><p class="cfx-eqt-sub">'+esc(sub)+'</p><div class="cfx-eqt-per" role="group" aria-label="Forma de pago"><button type="button" data-eqp="m" class="'+(anual?"":"on")+'">Mensual</button>\
<button type="button" data-eqp="a" class="'+(anual?"on":"")+'">Anual · '+(12-D.anual_meses)+' meses gratis</button></div><div class="cfx-eqt-total"><span><b>'+pesos(total)+"</b>"+(anual?"/año":"/mes")+
(D.descuento?'<span class="cfx-eqt-antes">'+pesos(totalLista)+"</span>":"")+'</span><span class="cfx-eqt-sub">'+pesos(D.precio)+" por equipo al mes</span></div>"+(D.descuento?'<p class="cfx-eqt-pro">'+
IC("⭐ ","estrella","oro")+"Eres Premium: pagas "+esc(D.descuento)+"% menos.</p>":D.descuento_pro?'<p class="cfx-eqt-pro">'+IC("⭐ ","estrella","oro")+"Con Premium pagas "+esc(D.descuento_pro)+"% me\
nos en equipos y módulos.</p>":"")+(D.dueno?'<button type="button" class="cfx-eqt-comprar" data-eqc>'+(D.extra===n?IC("🔁 ","repetir")+"Renovar +"+n:"Sumar "+n+(n===1?" equipo":" equipos"))+" · "+
pesos(total)+"</button>":'<p class="cfx-eqt-sub">Solo el dueño del negocio puede sumar equipos.</p>')+'<p class="cfx-eqt-sub">Se activan apenas se confirma tu pago. Sirven para todas las cuentas de t\
u negocio. Si no renuevas, vuelves a '+esc(D.base)+" equipos y nada se borra.</p></div>"}async function cargar(){try{D=await o.rpc("cfx_equipos_venta"),D&&D.error&&(D=null)}catch{D=null}return pintar(),
D}return el&&el.addEventListener("click",ev=>{const b=ev.target.closest("[data-eqn],[data-eqm],[data-eqp],[data-eqc]");if(!(!b||!D)){if(b.dataset.eqn)return n=+b.dataset.eqn,pintar();if(b.dataset.eqm)
return n=Math.max(1,Math.min(D.max,n+ +b.dataset.eqm)),pintar();if(b.dataset.eqp)return anual=b.dataset.eqp==="a",pintar();if(!window.CFX_PAGOS)return window.CFX_DIALOGO&&window.CFX_DIALOGO.avisar("No\
 se pudo abrir el pago. Recarga la app.");window.CFX_PAGOS.abrir({rpc:o.rpc,producto:{clave:"equipos_"+n,nombre:"📱 "+n+(n===1?" equipo más":" equipos más"),mensual:D.precio*n,anual:D.precio*n*D.anual_meses,
links:null},alPagar:async()=>{await cargar(),o.alCambiar&&o.alCambiar(D)}})}}),{cargar,datos:()=>D}}window.CFX_EQUIPOS={dispositivo,nombre,revisar,hace,tienda}})();
