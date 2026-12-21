/* Copia reducida: se edita en centromando/nucleo/cola.js */
(function(){"use strict";if(window.CFX_COLA)return;const d=document,w=window,BD="cfx-offline",V=1,CADA=3e4;let cliente=null,appDef="",uidDef="",enviando=null,sinCfxOp=!1,idb=null,memoria={ops:{},lecturas:{}};
const oyentes=[],revisores={};function abrirBD(){return idb||(idb=new Promise(ok=>{try{const r=indexedDB.open(BD,V);r.onupgradeneeded=()=>{const b=r.result;b.objectStoreNames.contains("ops")||b.createObjectStore(
"ops",{keyPath:"op_id"}),b.objectStoreNames.contains("lecturas")||b.createObjectStore("lecturas",{keyPath:"k"})},r.onsuccess=()=>ok(r.result),r.onerror=()=>ok(null),r.onblocked=()=>ok(null)}catch{ok(null)}}),
idb)}const LS=t=>"cfx-cola-"+t;function lsLeer(t){try{return JSON.parse(localStorage.getItem(LS(t))||"{}")}catch{return memoria[t]}}function lsGuardar(t,o){try{localStorage.setItem(LS(t),JSON.stringify(
o))}catch{memoria[t]=o}}async function todos(t){const b=await abrirBD();return b?new Promise(ok=>{try{const q=b.transaction(t).objectStore(t).getAll();q.onsuccess=()=>ok(q.result||[]),q.onerror=()=>ok(
[])}catch{ok([])}}):Object.values(lsLeer(t))}async function uno(t,k){const b=await abrirBD();return b?new Promise(ok=>{try{const q=b.transaction(t).objectStore(t).get(k);q.onsuccess=()=>ok(q.result||null),
q.onerror=()=>ok(null)}catch{ok(null)}}):lsLeer(t)[k]||null}async function poner_(t,o){const b=await abrirBD();if(!b){const m=lsLeer(t);m[o.op_id||o.k]=o,lsGuardar(t,m);return}return new Promise(ok=>{
try{const x=b.transaction(t,"readwrite");x.objectStore(t).put(o),x.oncomplete=()=>ok(),x.onerror=()=>ok(),x.onabort=()=>ok()}catch{ok()}})}async function quitar(t,k){const b=await abrirBD();if(!b){const m=lsLeer(
t);delete m[k],lsGuardar(t,m);return}return new Promise(ok=>{try{const x=b.transaction(t,"readwrite");x.objectStore(t).delete(k),x.oncomplete=()=>ok(),x.onerror=()=>ok()}catch{ok()}})}const uuid=()=>w.
crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==="x"?r:r&3|8).toString(16)}),enLinea=()=>navigator.onLine!==
!1;function hace(ts){const s=Math.max(0,(Date.now()-(ts||0))/1e3);return s<60?"recién":s<3600?"hace "+Math.round(s/60)+" min":s<86400?"hace "+Math.round(s/3600)+" h":"hace "+Math.round(s/86400)+" d"}
const esc=s=>w.CFX_ESC?w.CFX_ESC(s):String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);function deRed(error,status){if(!enLinea()||status===0||status===
408||status===429||status>=500)return!0;const m=String(error&&(error.message||error)||"");return/fetch|network|load failed|timeout|abort|conexi/i.test(m)&&!(error&&error.code&&/^[0-9A-Z]{5}$/.test(error.
code)&&!/^PGRST/.test(error.code))}const deSesion=(error,status)=>status===401||/jwt|token.*(expired|venc)|PGRST30[13]/i.test(String(error&&(error.message||error.code)||""));async function renovar(){if(!(!cliente||
!cliente.auth))try{const{data}=await cliente.auth.getSession(),s=data&&data.session;s&&s.expires_at&&s.expires_at*1e3-Date.now()<12e4&&await cliente.auth.refreshSession()}catch{}}let ultimo={pendientes:0,
errores:0,enLinea:!0,ops:[]};async function avisar(){const ops=(await todos("ops")).sort((a,b)=>a.creado-b.creado);ultimo={pendientes:ops.filter(o=>o.estado==="pendiente").length,errores:ops.filter(o=>o.
estado==="error").length,enLinea:enLinea(),ops},oyentes.forEach(f=>{try{f(ultimo)}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"cola · avisar")}});try{w.dispatchEvent(new CustomEvent("cfx-cola",{
detail:ultimo}))}catch{}return pintar(),revisarRed(),ultimo}async function poner(rpc,args,o){o=o||{};const op={op_id:o.op_id||uuid(),app:o.app||appDef,uid:o.uid||uidDef,rpc:String(rpc),args:Object.assign(
{},args||{}),conOpId:o.opId!==!1,etiqueta:o.etiqueta||"",creado:Date.now(),intentos:0,estado:"pendiente",motivo:""};if(await poner_("ops",op),await avisar(),!cliente||!enLinea())return{op_id:op.op_id,
estado:"pendiente"};const r=await enviarUna(op);return r.estado!=="pendiente"&&await avisar(),r}async function enviarUna(op){if(!cliente)return{op_id:op.op_id,estado:"pendiente"};const args=Object.assign(
{},op.args);let res;op.intentos=(op.intentos||0)+1,op.ultimo=Date.now();const directo=async()=>{try{return await cliente.rpc(op.rpc,args)}catch(e){return{error:e,status:0}}};if(op.conOpId&&!sinCfxOp){
try{res=await cliente.rpc("cfx_op",{p_op_id:op.op_id,p_rpc:op.rpc,p_args:args})}catch(e){res={error:e,status:0}}const e0=res&&res.error;e0&&e0.code==="PGRST202"&&/cfx_op/.test(String(e0.message||""))&&
(sinCfxOp=!0,res=await directo())}else res=await directo();const error=res&&res.error,status=res&&res.status,data=res&&res.data;if(!error&&!(data&&typeof data=="object"&&!Array.isArray(data)&&data.error)){
let malo=null;try{malo=revisores[op.rpc]?revisores[op.rpc](data,op):null}catch{malo=null}return malo?(op.estado="error",op.motivo=String(malo).slice(0,300),op.resultado=data,await poner_("ops",op),{op_id:op.
op_id,estado:"error",motivo:op.motivo,resultado:data}):(await quitar("ops",op.op_id),{op_id:op.op_id,estado:"hecho",resultado:data})}return error&&deSesion(error,status)?(await renovar(),op.estado="pe\
ndiente",op.motivo="Renovando la sesión…",await poner_("ops",op),{op_id:op.op_id,estado:"pendiente"}):error&&deRed(error,status)?(op.estado="pendiente",op.motivo="",await poner_("ops",op),{op_id:op.
op_id,estado:"pendiente"}):(op.estado="error",op.motivo=String(error&&(error.message||error)||data&&data.error||"El servidor no lo aceptó").slice(0,300),await poner_("ops",op),{op_id:op.op_id,estado:"\
error",motivo:op.motivo,error})}function enviar(){if(enviando)return enviando;const correr=async()=>{if(!cliente||!enLinea())return avisar();await renovar();const ops=(await todos("ops")).filter(o=>o.
estado==="pendiente").sort((a,b)=>a.creado-b.creado);for(const op of ops){if(!enLinea())break;if(op.app&&appDef&&op.app!==appDef||op.uid&&uidDef&&op.uid!==uidDef)continue;if((await enviarUna(op)).estado===
"pendiente")break}return avisar()},lock=navigator.locks&&navigator.locks.request?()=>navigator.locks.request("cfx-cola",correr):correr;return enviando=Promise.resolve().then(lock).catch(()=>avisar()).
finally(()=>{enviando=null}),enviando}async function reintentar(id){const op=await uno("ops",id);if(!op)return null;if(op.estado="pendiente",op.motivo="",await poner_("ops",op),await avisar(),!enLinea()||
!cliente)return{op_id:id,estado:"pendiente"};const r=await enviarUna(op);return await avisar(),r}async function descartar(id,sinPreguntar){const op=await uno("ops",id);if(!op)return!1;if(!sinPreguntar){
const t='¿Descartar "'+(op.etiqueta||op.rpc)+'"? No se subirá y se pierde lo anotado.';if(!(w.CFX_DIALOGO?await w.CFX_DIALOGO.confirmar(t,{si:"Descartar",no:"No",peligro:!0}):!1))return!1}return await quitar(
"ops",id),await avisar(),!0}async function pendientes(app){return(await todos("ops")).filter(o=>!app||o.app===app).sort((a,b)=>a.creado-b.creado)}async function guardar(k,datos){await poner_("lecturas",
{k:String(k),datos,ts:Date.now()})}async function recuperar(k){const r=await uno("lecturas",String(k));return r?{datos:r.datos,ts:r.ts,hace:hace(r.ts)}:null}async function leer(k,fn){if(enLinea())try{
let r=await fn();const conError=r&&typeof r=="object"&&"error"in r&&("data"in r||"status"in r);if(conError&&r.error){if(!deRed(r.error,r.status))throw r.error}else{const datos=conError?r.data:r;return await guardar(
k,datos),{datos,viejo:!1}}}catch(e){if(enLinea()&&!deRed(e,e&&e.status))throw e}const g=await recuperar(k);return g?{datos:g.datos,viejo:!0,ts:g.ts,hace:g.hace}:{datos:null,viejo:!0}}const conRed=new Set;
function necesitaRed(el,nota){el&&(el.dataset.cfxNota=nota||"Necesita internet",conRed.add(el),revisarRed())}function revisarRed(){const sin=!enLinea();conRed.forEach(el=>{if(!el.isConnected){conRed.delete(
el);return}sin?el.dataset.cfxSinRed||(el.dataset.cfxSinRed=el.disabled?"ya":"1",el.disabled=!0,el.setAttribute("aria-disabled","true"),el.title="📴 "+el.dataset.cfxNota):el.dataset.cfxSinRed&&(el.dataset.
cfxSinRed==="1"&&(el.disabled=!1,el.removeAttribute("aria-disabled")),delete el.dataset.cfxSinRed,el.title="")})}let pil=null,css=null;function estilo(){css||(css=d.createElement("style"),css.id="cfx-\
cola-css",css.textContent=".cfx-cola-pil{position:fixed;left:50%;transform:translateX(-50%);z-index:2147482000;display:flex;align-items:center;gap:6px;max-width:calc(100vw - 24px);box-sizing:border-bo\
x;padding:6px 12px;border-radius:999px;border:1px solid var(--cfx-borde,#dce3ea);background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#111827);font:600 13px/1.2 var(--cfx-letra,system-ui,sans-seri\
f);box-shadow:0 6px 20px -8px rgba(0,0,0,.45);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cfx-cola-pil[hidden]{display:none}.cfx-cola-pil.err{border-color:var(--cfx-rojo,\
#dc2626)}.cfx-cola-b{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,12,24,.55);border:0;margin:0;padding:0;width:auto;height:auto;\
max-width:none;max-height:none}.cfx-cola-b::backdrop{background:transparent}.cfx-cola-c{box-sizing:border-box;width:100%;max-width:520px;max-height:80vh;overflow:auto;padding:16px;border-radius:20px 2\
0px 0 0;background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#111827);border:1px solid var(--cfx-borde,#dce3ea);font-family:var(--cfx-letra,system-ui,sans-serif)}.cfx-cola-c h3{margin:0 0 4px;font\
-size:17px}.cfx-cola-c>p{margin:0 0 12px;font-size:13px;opacity:.8}.cfx-cola-l{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:6px}.cfx-cola-l li{padding:10px 12px;bor\
der-radius:14px;background:var(--cfx-campo,#f1f4f7);border:1px solid var(--cfx-borde,#dce3ea);font-size:14px;overflow-wrap:anywhere}.cfx-cola-l li small{display:block;opacity:.75;margin-top:2px}.cfx-c\
ola-l li.err small{color:var(--cfx-rojo,#dc2626);opacity:1}.cfx-cola-l .cfx-cola-a{display:flex;gap:6px;margin-top:8px}.cfx-cola-c button{min-height:40px;border-radius:12px;border:1px solid var(--cfx-\
borde,#dce3ea);background:var(--cfx-campo,#f1f4f7);color:inherit;font:inherit;font-weight:700;padding:0 12px;cursor:pointer;flex:1}.cfx-cola-c button.si{background:var(--brand,#2563eb);color:var(--bra\
nd-ink,#fff);border:0}.cfx-cola-c button.no{color:var(--cfx-rojo,#dc2626)}@media (min-width:700px){.cfx-cola-b{align-items:center}.cfx-cola-c{border-radius:20px}}",(d.head||d.documentElement).appendChild(
css))}function pintar(){if(!d.body)return;estilo(),pil||(pil=d.createElement("button"),pil.type="button",pil.className="cfx-cola-pil",pil.id="cfxCola",pil.hidden=!0,pil.setAttribute("aria-live","polit\
e"),pil.onclick=()=>bandeja(),d.body.appendChild(pil));const{pendientes:n,errores:e}=ultimo,sin=!enLinea();if(!sin&&!n&&!e){pil.hidden=!0;return}const partes=[];sin&&partes.push("📴 Sin conexión"),
n&&partes.push("⏳ "+n+(n===1?" pendiente":" pendientes")),e&&partes.push("⚠️ "+e+(e===1?" rechazado":" rechazados")),!sin&&n&&!e&&partes.unshift("🔄 Subiendo"),pil.textContent=partes.join(" · "),
pil.classList.toggle("err",!!e),pil.style.top=Math.max(0,w.CFX_FIJO&&w.CFX_FIJO.arriba&&w.CFX_FIJO.arriba()||0)+6+"px",pil.hidden=!1}let abierta=null;async function bandeja(){estilo(),abierta&&abierta.
remove();const v=abierta=d.createElement("dialog");v.className="cfx-cola-b";const c=d.createElement("div");c.className="cfx-cola-c",v.appendChild(c);const cerrar=()=>{try{v.close()}catch{}v.remove(),abierta===
v&&(abierta=null)};v.addEventListener("click",ev=>{ev.target===v&&cerrar()}),v.addEventListener("cancel",ev=>{ev.preventDefault(),cerrar()});const llenar=async()=>{const ops=await pendientes(),sin=!enLinea();
c.innerHTML="<h3>📤 Bandeja de salida</h3><p>"+(sin?"📴 Sin conexión. Lo anotado queda guardado en este teléfono y se sube solo cuando vuelva la señal.":ops.some(o=>o.estado==="pendiente")?"Hay\
 conexión: lo pendiente se está subiendo.":"Hay conexión.")+"</p>"+(ops.length?'<ul class="cfx-cola-l">'+ops.map(o=>'<li class="'+(o.estado==="error"?"err":"")+'"><b>'+(o.estado==="error"?"⚠️ ":
"⏳ ")+esc(o.etiqueta||o.rpc)+"</b><small>"+esc(hace(o.creado))+(o.estado==="error"||o.motivo?" · "+esc(o.motivo):"")+"</small>"+(o.estado==="error"?'<div class="cfx-cola-a"><button type="button" da\
ta-r="'+esc(o.op_id)+'">Reintentar</button><button type="button" class="no" data-x="'+esc(o.op_id)+'">Descartar</button></div>':"")+"</li>").join("")+"</ul>":"<p>✅ Todo está subido.</p>")+'<div cla\
ss="cfx-cola-a" style="display:flex;gap:8px">'+(ops.some(o=>o.estado==="pendiente")&&!sin?'<button type="button" class="si" data-e>Subir ahora</button>':"")+'<button type="button" data-c>Cerrar</butto\
n></div>',c.querySelectorAll("[data-r]").forEach(b=>{b.onclick=async()=>{await reintentar(b.dataset.r),llenar()}}),c.querySelectorAll("[data-x]").forEach(b=>{b.onclick=async()=>{await descartar(b.dataset.
x)&&llenar()}});const e=c.querySelector("[data-e]");e&&(e.onclick=async()=>{await enviar(),llenar()}),c.querySelector("[data-c]").onclick=cerrar};await llenar(),d.body.appendChild(v);try{v.showModal()}catch{
v.setAttribute("open","")}return v}const FRESCO=6e5,VIEJO=864e5,trayendo={};function fresco(k,traer,o){o=o||{};let datos=null,t=[];try{datos=JSON.parse(localStorage.getItem(k)),t=JSON.parse(localStorage.
getItem(k+":t"))||[]}catch{}const edad=datos&&t[1]===String(o.version||"")?Date.now()-t[0]:NaN,pedir=()=>{if(trayendo[k]&&!o.forzar)return trayendo[k];const p=Promise.resolve().then(traer).then(x=>{if(x&&
trayendo[k]===p){try{localStorage.setItem(k,JSON.stringify(x)),localStorage.setItem(k+":t",JSON.stringify([Date.now(),String(o.version||"")]))}catch{}o.al&&o.al(x)}return x||datos||{}}).catch(()=>datos||
{}).finally(()=>{trayendo[k]===p&&delete trayendo[k]});return trayendo[k]=p};return o.forzar||!(edad>=0&&edad<VIEJO)?pedir():(edad>=FRESCO&&pedir(),Promise.resolve(datos))}function usar(sb,o){cliente=
sb||null,appDef=o&&o.app||appDef,uidDef=o&&o.uid||uidDef,enviar()}w.addEventListener("online",()=>{enviar()}),w.addEventListener("offline",()=>{avisar()}),d.addEventListener("visibilitychange",()=>{d.
visibilityState==="visible"&&enviar()}),setInterval(()=>{ultimo.pendientes&&enLinea()&&enviar()},CADA),window.CFX_LISTO?CFX_LISTO(()=>avisar()):d.readyState==="loading"?d.addEventListener("DOMContentL\
oaded",()=>avisar()):avisar();function revisar(rpc,fn){typeof fn=="function"?revisores[String(rpc)]=fn:delete revisores[String(rpc)]}w.CFX_COLA={usar,poner,revisar,enviar,reintentar,descartar,pendientes,
leer,fresco,guardar,recuperar,bandeja,necesitaRed,enLinea,hace,al(fn){if(typeof fn=="function"){oyentes.push(fn);try{fn(ultimo)}catch{}}return()=>{const i=oyentes.indexOf(fn);i>=0&&oyentes.splice(i,1)}},
estado:()=>ultimo,cliente:()=>cliente}})();
