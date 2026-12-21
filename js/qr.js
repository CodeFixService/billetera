/* Copia reducida: se edita en centromando/nucleo/qr.js */
(function(){"use strict";const IC=(e,n,c)=>window.CodeFixIconos?window.CodeFixIconos.ic(n,c):e;let O=null,vuelta=0;const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",
'"':"&quot;","'":"&#39;"})[c]),rpc=async(f,a)=>{const{data,error}=await O.sb.rpc(f,a||{});if(error)throw new Error(error.message);return data},esPC=()=>matchMedia("(pointer:fine) and (min-width:700px)").
matches,formato=c=>String(c||"").replace(/^(...)(...)$/,"$1-$2");function css(){if(document.getElementById("cfx-qr-css"))return;const s=document.createElement("style");s.id="cfx-qr-css",s.textContent=
".cfx-qr{text-align:center;border:1px solid var(--cfx-borde,#e2e7ec);border-radius:14px;padding:14px;margin:0 0 14px;background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#0f172a)}.cfx-qr h3{margin\
:0 0 4px;font-size:16px}.cfx-qr p{margin:4px 0;font-size:14px;color:var(--cfx-texto-2,#5b6472)}.cfx-qr canvas{width:180px;height:180px;max-width:100%;border-radius:10px;background:#fff;margin:8px auto\
 4px;display:block}.cfx-qr .cq-cod{font:700 20px/1.2 ui-monospace,monospace;letter-spacing:3px;color:var(--cfx-texto,#0f172a)}.cfx-qr .cq-ok{color:#16a34a;font-weight:700}.cfx-qr button{margin-top:8px\
}dialog.cfx-qrd{border:0;border-radius:16px;padding:0;max-width:min(380px,calc(100vw - 32px));width:100%;background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#0f172a);box-shadow:0 20px 50px rgba(0\
,0,0,.3)}dialog.cfx-qrd::backdrop{background:rgba(15,23,42,.55)}dialog.cfx-qrd>div{padding:18px}dialog.cfx-qrd h2{margin:0 0 8px;font-size:19px}dialog.cfx-qrd p{margin:6px 0;font-size:14.5px;color:var\
(--cfx-texto-2,#5b6472)}dialog.cfx-qrd .cq-eq{font-weight:700;color:var(--cfx-texto,#0f172a)}dialog.cfx-qrd input{width:100%;box-sizing:border-box;font:700 22px ui-monospace,monospace;letter-spacing:4\
px;text-transform:uppercase;text-align:center;padding:10px;border:1px solid var(--cfx-borde,#cbd5e1);border-radius:10px;background:var(--cfx-campo,#fff);color:inherit}dialog.cfx-qrd video{width:100%;b\
order-radius:10px;background:#000;margin-top:8px}dialog.cfx-qrd .cq-err{color:var(--cfx-mal,#dc2626);min-height:1em}dialog.cfx-qrd .cq-pie{display:flex;gap:8px;margin-top:14px}dialog.cfx-qrd .cq-pie b\
utton{flex:1}dialog.cfx-qrd input.cq-clave{font:16px system-ui,sans-serif;letter-spacing:0;text-transform:none;text-align:left}dialog.cfx-qrd .cq-ok{color:#16a34a;font-weight:700}",document.head.appendChild(
s)}function dialogo(html){css();const d=document.createElement("dialog");d.className="cfx-qrd",d.innerHTML="<div>"+html+"</div>",document.body.appendChild(d);try{d.showModal()}catch{d.setAttribute("op\
en","")}return d.addEventListener("click",ev=>{(ev.target===d&&!d.dataset.fijo||ev.target.closest("[data-cerrar]"))&&d.close()}),d.addEventListener("close",()=>d.remove()),d}function equipo(){const u=navigator.
userAgent,nav=/Edg\//.test(u)?"Edge":/OPR\//.test(u)?"Opera":/Firefox\//.test(u)?"Firefox":/Chrome\//.test(u)?"Chrome":/Safari\//.test(u)?"Safari":"Navegador",so=/Windows/.test(u)?"Windows":/Mac OS X/.
test(u)?"Mac":/CrOS/.test(u)?"Chromebook":/Linux/.test(u)?"Linux":"computador";return nav+" en "+so}async function libreria(){window.qrcode||await new Promise((ok,mal)=>{const s=document.createElement(
"script");s.src=O.qrLib,s.onload=ok,s.onerror=()=>mal(new Error("No se pudo cargar el QR")),document.head.appendChild(s)})}function lienzo(texto){const q=window.qrcode(0,"M");q.addData(texto),q.make();
const n=q.getModuleCount(),m=3,k=6,c=document.createElement("canvas");c.width=c.height=k*(n+2*m);const g=c.getContext("2d");g.fillStyle="#fff",g.fillRect(0,0,c.width,c.height),g.fillStyle="#000";for(let r=0;r<
n;r++)for(let j=0;j<n;j++)q.isDark(r,j)&&g.fillRect((j+m)*k,(r+m)*k,k,k);return c}const enlace=token=>{const u=new URL(location.href);return u.search="",u.hash="",u.searchParams.set("qr",token),u.toString()};
async function pc(el){if(!el||!O)return;if(!esPC()){const q=new URLSearchParams(location.search).get("qr");el.hidden=!q,q&&(css(),el.className="cfx-qr",el.innerHTML="<p>"+IC("💻 ","servidor")+"Inici\
a sesión aquí para dejar entrar al computador.</p>");return}css(),el.hidden=!1,el.className="cfx-qr";const yo=++vuelta,fin=(html,boton)=>{el.innerHTML=html+(boton?'<button type="button" class="alt s\
mall" data-cq-otro>'+IC("🔄 ","refrescar")+"Otro código</button>":"");const b=el.querySelector("[data-cq-otro]");b&&(b.onclick=()=>pc(el))};el.innerHTML="<p>Preparando el código…</p>";let r;try{
await libreria(),r=await rpc("cfx_qr_crear",{p_equipo:equipo()})}catch{return fin("<p>No se pudo crear el código QR. Entra con tu correo y contraseña.</p>",!0)}if(!r||!r.ok)return fin("<p>"+esc(r&&r.
error||"No se pudo crear el código QR.")+"</p>",!0);el.innerHTML="<h3>"+IC("📱 ","celular")+'Entra con tu celular</h3><p>Abre la cámara del celular (con tu sesión iniciada) y apunta aquí.</p><div d\
ata-cq-lienzo></div><p>o en el celular: menú → <b>Entrar en un computador</b> y escribe</p><div class="cq-cod">'+esc(formato(r.codigo))+"</div><p data-cq-t>Vence en 2:00</p>",el.querySelector("[dat\
a-cq-lienzo]").appendChild(lienzo(enlace(r.token)));const hasta=Date.now()+(r.vence||120)*1e3;for(;yo===vuelta&&el.isConnected;){if(await new Promise(ok=>setTimeout(ok,2e3)),yo!==vuelta||!el.isConnected)
return;const s=Math.max(0,Math.round((hasta-Date.now())/1e3)),t=el.querySelector("[data-cq-t]");if(t&&(t.textContent="Vence en "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0")),document.hidden&&s>0)
continue;let e;try{e=await rpc("cfx_qr_estado",{p_token:r.token,p_secreto:r.secreto})}catch{continue}if(e==="aprobado"){el.innerHTML='<p class="cq-ok">'+IC("✅ ","ok","verde")+"Aprobado en el celular\
. Entrando…</p>";try{const{data,error}=await O.sb.functions.invoke(O.funcion,{body:{accion:"qr_entrar",token:r.token,secreto:r.secreto}});if(error||!data||!data.ok)throw new Error(data&&data.error||
"No se pudo entrar");const v=await O.sb.auth.verifyOtp({token_hash:data.token_hash,type:"magiclink"});if(v.error)throw new Error(v.error.message);vuelta++,O.alEntrar&&O.alEntrar()}catch(x){window.CFX_ERRORES&&
CFX_ERRORES.falla(x,"qr"),fin("<p>"+esc(x.message)+". Entra con tu correo y contraseña o pide otro código.</p>",!0)}return}if(e==="vencido"||s===0)return fin("<p>"+IC("⌛ ","arena")+"El código venc\
ió.</p>",!0)}}async function confirmar(codigo){let v;try{v=await rpc("cfx_qr_ver",{p:codigo})}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"qr"),v={ok:!1,error:e.message}}return!v||!v.ok?(dialogo(
"<h2>"+IC("💻 ","servidor")+'Entrar en un computador</h2><p class="cq-err">'+esc(v&&v.error||"No se pudo revisar el código.")+'</p><div class="cq-pie"><button type="button" data-cerrar>Entendido</b\
utton></div>'),!1):new Promise(listo=>{const d=dialogo('<h2>¿Entrar en el computador?</h2><p>Se abrirá tu cuenta en <span class="cq-eq">'+esc(v.equipo)+"</span>.</p><p>"+IC("⚠️ ","alerta","ambar")+
'Solo si ese computador está frente a ti. Si alguien te mandó este código, toca <b>No</b>.</p><p class="cq-err"></p><div class="cq-pie"><button type="button" class="alt" data-cerrar>No</button><button\
 type="button" data-si>Sí, entrar</button></div>');let ok=!1;d.addEventListener("close",()=>listo(ok)),d.querySelector("[data-si]").onclick=async ev=>{ev.target.disabled=!0;let r;try{r=await rpc("cfx\
_qr_aprobar",{p:codigo})}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"qr"),r={ok:!1,error:e.message}}if(!r||!r.ok){d.querySelector(".cq-err").textContent=r&&r.error||"No se pudo aprobar.",ev.target.
disabled=!1;return}ok=!0,d.firstChild.innerHTML="<h2>"+IC("✅ ","ok","verde")+'Listo</h2><p>El computador está entrando a tu cuenta. Para salir de ahí, usa Cerrar sesión en el computador.</p><div cla\
ss="cq-pie"><button type="button" data-cerrar>Entendido</button></div>'}})}async function revisar(){const u=new URL(location.href),t=u.searchParams.get("qr");return!t||!O?!1:(u.searchParams.delete("qr"),
history.replaceState(null,"",u.pathname+u.search+u.hash),confirmar(t))}function celular(){const cam="BarcodeDetector"in window&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia,d=dialogo("<\
h2>"+IC("💻 ","servidor")+'Entrar en un computador</h2><p>1. En el computador abre esta app: verás un QR y un código.</p><p>2. Escanea el QR con la cámara del celular, o escribe aquí el código:</p><\
input data-cod maxlength="7" autocomplete="off" autocapitalize="characters" placeholder="ABC-123" aria-label="Código del computador">'+(cam?'<button type="button" class="alt" data-cam style="width:10\
0%;margin-top:8px">'+IC("📷 ","camara")+"Escanear el QR</button><video data-vid playsinline muted hidden></video>":"")+'<p class="cq-err"></p><div class="cq-pie"><button type="button" class="alt" da\
ta-cerrar>Cancelar</button><button type="button" data-seguir>Continuar</button></div>');let flujo=null;const parar=()=>{flujo&&flujo.getTracks().forEach(x=>x.stop()),flujo=null};d.addEventListener("cl\
ose",parar);const seguir=c=>{parar(),d.close(),confirmar(c)};d.querySelector("[data-seguir]").onclick=()=>{const c=d.querySelector("[data-cod]").value.replace(/[^A-Za-z0-9]/g,"");if(c.length!==6){d.querySelector(
".cq-err").textContent="El código tiene 6 letras o números.";return}seguir(c)},d.querySelector("[data-cod]").onkeydown=e=>{e.key==="Enter"&&d.querySelector("[data-seguir]").click()};const b=d.querySelector(
"[data-cam]");b&&(b.onclick=async()=>{const vid=d.querySelector("[data-vid]");try{flujo=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}})}catch{d.querySelector(".cq-err").textContent=
"Sin permiso para la cámara. Escribe el código.";return}vid.hidden=!1,vid.srcObject=flujo,await vid.play().catch(()=>{});const det=new window.BarcodeDetector({formats:["qr_code"]});for(;flujo&&d.open;){
try{const[x]=await det.detect(vid),t=x&&/[?&]qr=([a-f0-9]{20,60})/.exec(x.rawValue||"");if(t)return seguir(t[1])}catch{}await new Promise(ok=>setTimeout(ok,300))}})}const SALIDA=()=>location.origin+location.
pathname,malClave=e=>!!e&&(e.code==="invalid_credentials"||/invalid login credentials/i.test(e.message||""));function bloqueo(email){const d=dialogo("<h2>"+IC("🔒 ","candado")+'Por seguridad pausamo\
s la clave</h2><p>Hubo 3 intentos con clave incorrecta. <b>Tu cuenta está bien</b>: entra con un enlace que te mandamos al correo.</p><p class="cq-eq">'+esc(email)+'</p><p class="cq-err"></p><div cla\
ss="cq-pie"><button type="button" class="alt" data-cerrar>Cerrar</button><button type="button" data-enlace>'+IC("📧 ","correo")+"Enviarme el enlace</button></div>");return d.querySelector("[data-enl\
ace]").onclick=async ev=>{ev.target.disabled=!0;const{error}=await O.sb.auth.signInWithOtp({email,options:{shouldCreateUser:!1,emailRedirectTo:SALIDA()}});if(error&&/rate|seconds|segundos|429/i.test(error.
message||"")){d.querySelector(".cq-err").textContent="Espera un minuto y vuelve a tocar.",ev.target.disabled=!1;return}d.firstChild.innerHTML="<h2>"+IC("📧 ","correo")+"Revisa tu correo</h2><p>Si <b\
>"+esc(window.CFX_TAPAR&&CFX_TAPAR.correo(email)||email)+'</b> tiene cuenta, te llegó un enlace para entrar (mira también en spam). Ábrelo en este equipo.</p><div class="cq-pie"><button type="button" \
data-cerrar>Entendido</button></div>'},d}async function clave(email,intentar){if(email=String(email||"").trim().toLowerCase(),!O)return intentar();let b=!1;try{b=await rpc("cfx_login_bloqueado",{p_email:email})}catch{}
const pausa=()=>(bloqueo(email),{data:null,error:Object.assign(new Error("🔒 Por seguridad, entra con el enlace de tu correo."),{code:"cfx_bloqueado"})});if(b)return pausa();const r=await intentar();
if(r&&r.error){if(malClave(r.error)){let f=null;try{f=await rpc("cfx_login_fallo",{p_email:email})}catch{}if(f&&f.bloqueado)return pausa()}return r}return rpc("cfx_login_desbloquear").catch(()=>{}),r}
function amr(s){try{return JSON.parse(atob(s.access_token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")))}catch{return{}}}const enCurso={};function trasEnlace(s){const j=amr(s),m=(j.amr||[]).map(a=>a.
method),t=Math.max(0,...(j.amr||[]).map(a=>+a.timestamp||0));if(!m.some(x=>x==="otp"||x==="magiclink")||Date.now()/1e3-t>900)return Promise.resolve(!1);const k="cfx:enlace:"+t;if(enCurso[k])return enCurso[k];
try{if(sessionStorage.getItem(k))return Promise.resolve(!1)}catch{}return enCurso[k]=(async()=>{let r;try{r=await rpc("cfx_login_desbloquear")}catch{return!1}try{sessionStorage.setItem(k,"1")}catch{}if(!r||
!r.estaba)return!1;const d=dialogo("<h2>"+IC("✅ ","ok","verde")+'Entraste con el enlace</h2><p>Tu clave quedó activa otra vez. Si no la recuerdas, crea una nueva ahora.</p><input type="password" cla\
ss="cq-clave" data-nueva autocomplete="new-password" placeholder="Nueva clave (mínimo 6)" aria-label="Nueva clave"><p class="cq-err"></p><div class="cq-pie"><button type="button" class="alt" data-cerr\
ar>Ahora no</button><button type="button" data-guardar>Guardar clave</button></div>');return d.querySelector("[data-guardar]").onclick=async ev=>{const v=d.querySelector("[data-nueva]").value;if(v.length<
6){d.querySelector(".cq-err").textContent="Mínimo 6 caracteres.";return}ev.target.disabled=!0;const{error}=await O.sb.auth.updateUser({password:v});if(error){d.querySelector(".cq-err").textContent=/same|different/i.
test(error.message)?"Usa una clave distinta a la anterior.":"No se pudo guardar. Intenta de nuevo.",ev.target.disabled=!1;return}d.firstChild.innerHTML="<h2>"+IC("✅ ","ok","verde")+'Clave nueva guar\
dada</h2><p class="cq-ok">La próxima vez entra con tu correo y esta clave.</p><div class="cq-pie"><button type="button" data-cerrar>Listo</button></div>'},await new Promise(ok=>d.addEventListener("cl\
ose",ok)),!0})()}async function despues(){if(!O)return!1;let s=null;try{s=(await O.sb.auth.getSession()).data.session}catch{return!1}return s?trasEnlace(s):!1}let enTemporal=!1;async function temporal(){
if(enTemporal)return;let debo=!1;try{debo=await rpc("cfx_clave_debo")}catch{return}if(debo!==!0)return;enTemporal=!0;const d=dialogo("<h2>"+IC("🔑 ","llave")+'Crea tu clave</h2><p>Entraste con una c\
lave temporal. Por seguridad, crea la tuya para seguir.</p><input type="password" class="cq-clave" data-nueva autocomplete="new-password" placeholder="Nueva clave (mínimo 6)" aria-label="Nueva clave">\
<p class="cq-err"></p><div class="cq-pie"><button type="button" data-guardar>Guardar mi clave</button></div>');d.dataset.fijo="1",d.addEventListener("cancel",ev=>ev.preventDefault()),d.querySelector("\
[data-guardar]").onclick=async ev=>{const v=d.querySelector("[data-nueva]").value;if(v.length<6){d.querySelector(".cq-err").textContent="Mínimo 6 caracteres.";return}ev.target.disabled=!0;const{error}=await O.
sb.auth.updateUser({password:v});if(error){d.querySelector(".cq-err").textContent=/same|different/i.test(error.message)?"Usa una clave distinta a la temporal.":"No se pudo guardar. Intenta de nuevo.",
ev.target.disabled=!1;return}try{await rpc("cfx_clave_cambiada")}catch{}enTemporal=!1,d.firstChild.innerHTML="<h2>"+IC("✅ ","ok","verde")+'Clave guardada</h2><p class="cq-ok">La próxima vez entra co\
n tu correo y esta clave.</p><div class="cq-pie"><button type="button" data-cerrar>Listo</button></div>'}}window.CFX_QR={iniciar(o){const ya=!!O;if(O=Object.assign(O||{funcion:"enviar",qrLib:"shared/v\
endor/qrcode.js"},o),!ya)try{O.sb.auth.onAuthStateChange((ev,s)=>{s&&(ev==="SIGNED_IN"||ev==="INITIAL_SESSION")&&setTimeout(()=>Promise.resolve(trasEnlace(s)).catch(()=>{}).then(temporal),0)})}catch{}},
listo:()=>!!O,pc,revisar,celular,confirmar,clave,despues}})();
