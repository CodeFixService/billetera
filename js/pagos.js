/* Copia reducida: se edita en centromando/nucleo/pagos.js */
(function(){"use strict";const IC=(e,n,c)=>window.CodeFixIconos?window.CodeFixIconos.ic(n,c):e;if(window.CFX_PAGOS&&!window.CFX_PAGOS.tarde)return;const AQUI=(document.currentScript&&document.currentScript.
src||"").replace(/[^/]*$/,""),css=document.createElement("style");css.textContent="dialog.cfx-pago{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;borde\
r:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:flex-end;justify-content:center;font-family:var(--cfx-letra,system-ui,sans-serif)}dialog.cfx-pago::backdrop{background:tra\
nsparent}.cfx-pago>div{background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#111827);width:100%;max-width:520px;max-height:94vh;overflow:auto;border-radius:20px 20px 0 0;padding:18px 16px calc(18p\
x + env(safe-area-inset-bottom));box-sizing:border-box}@media(min-width:600px){.cfx-pago{align-items:center}.cfx-pago>div{border-radius:20px}}.cfx-pago h2{margin:0 0 4px;font-size:20px}.cfx-pago p{mar\
gin:6px 0;color:var(--cfx-texto-2,#5b6472);font-size:14px;line-height:1.4}.cfx-pago .cp-planes{display:grid;gap:8px;margin:12px 0}.cfx-pago .cp-plan{display:flex;align-items:center;gap:10px;border:2px\
 solid var(--cfx-borde,#e2e7ec);border-radius:14px;padding:10px 12px;cursor:pointer;background:var(--cfx-campo,#f7f9fb)}.cfx-pago .cp-plan.on{border-color:var(--cp-color)}.cfx-pago .cp-plan b{flex:1}.\
cfx-pago .cp-plan small{display:block;font-weight:400;color:var(--cfx-texto-2,#5b6472)}.cfx-pago .cp-precio{font-weight:800;font-size:17px}.cfx-pago .cp-tabs{display:grid;grid-template-columns:repeat(\
auto-fit,minmax(0,1fr));gap:6px;margin:12px 0 8px}.cfx-pago .cp-tabs button{min-width:0;min-height:56px;padding:4px 2px;font-size:13px;line-height:1.15;white-space:nowrap;display:flex;flex-direction:c\
olumn;align-items:center;justify-content:center;gap:3px}.cfx-pago button{min-height:44px;border-radius:12px;border:0;font:inherit;font-weight:700;cursor:pointer;padding:0 12px;background:var(--cfx-cam\
po,#eef2f6);color:var(--cfx-texto,#111827)}.cfx-pago button.cp-si,.cfx-pago .cp-tabs button.on{background:var(--cp-color);color:#fff}.cfx-pago button:disabled{opacity:.6}.cfx-pago .cp-caja{border:1px \
solid var(--cfx-borde,#e2e7ec);border-radius:14px;padding:12px;margin:8px 0}.cfx-pago .cp-monto{font-size:28px;font-weight:800;margin:2px 0}.cfx-pago .cp-fila{display:flex;gap:8px;flex-wrap:wrap;margi\
n-top:8px}.cfx-pago .cp-fila>*{flex:1 1 140px}.cfx-pago a.cp-btn{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:10px 14px;box-sizing:border-box;border-radius:12\
px;background:var(--cp-color);color:#fff;font-weight:700;line-height:1.2;text-align:center;text-decoration:none}.cfx-pago .cp-caja .cp-fila>*{flex:1 1 100%;min-height:44px;margin:0}.cfx-pago summary{c\
ursor:pointer;font-weight:600;font-size:14px;color:var(--cfx-texto-2,#5b6472)}.cfx-pago label{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}.cfx-pago input{width:100%;box-sizing:borde\
r-box;min-height:44px;border-radius:12px;border:1px solid var(--cfx-borde,#e2e7ec);background:var(--cfx-campo,#f7f9fb);color:inherit;font:inherit;padding:8px 12px}.cfx-pago .cp-err{color:var(--cfx-mal\
,#dc2626);font-weight:600;min-height:1em}.cfx-pago .cp-ok{background:color-mix(in srgb,var(--cfx-ok,#16a34a) 14%,transparent);border-radius:12px;padding:10px 12px;margin:10px 0}.cfx-pago .cp-dato{disp\
lay:flex;align-items:center;gap:8px;font-size:14px;padding:5px 0;border-top:1px dashed var(--cfx-borde,#e2e7ec)}.cfx-pago .cp-dato:first-of-type{border-top:0}.cfx-pago .cp-dato span{color:var(--cfx-te\
xto-2,#5b6472);min-width:84px}.cfx-pago .cp-dato b{flex:1;word-break:break-all}.cfx-pago .cp-dato button{min-height:34px;padding:0 10px;font-size:13px;flex:none}.cfx-pago img.cp-vista{max-width:100%;m\
ax-height:180px;border-radius:10px;margin-top:8px}.cfx-pago .cp-pasos{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:10px 0;counter-reset:p}.cfx-pago .cp-pasos div{font-size:11.5px;li\
ne-height:1.25;text-align:center;color:var(--cfx-texto-2,#5b6472)}.cfx-pago .cp-pasos div::before{counter-increment:p;content:counter(p);display:flex;align-items:center;justify-content:center;width:26\
px;height:26px;margin:0 auto 4px;border-radius:50%;background:var(--cp-color);color:#fff;font-weight:800;font-size:13px}.cfx-pago .cp-linea{display:flex;justify-content:space-between;font-size:14px;pa\
dding:2px 0}.cfx-pago .cp-linea.total{font-weight:800;font-size:16px;border-top:1px solid var(--cfx-borde,#e2e7ec);margin-top:4px;padding-top:6px}.cfx-pago .cp-ayuda{font-size:13px;background:var(--cf\
x-campo,#f7f9fb);border-radius:10px;padding:8px 10px;margin:8px 0}.cfx-pago select{width:100%;min-height:44px;border-radius:12px;border:1px solid var(--cfx-borde,#e2e7ec);background:var(--cfx-campo,#f\
7f9fb);color:inherit;font:inherit;padding:0 10px}",css.textContent+=".cfx-pago .cp-cupon{display:flex;align-items:center;gap:8px;border:2px dashed color-mix(in srgb,var(--cp-color) 55%,transparent);ba\
ckground:color-mix(in srgb,var(--cp-color) 7%,transparent);border-radius:14px;padding:8px 10px;margin:10px 0}.cfx-pago .cp-cupon>span{font-size:22px;flex:none}.cfx-pago .cp-cupon input{flex:1 1 auto;m\
in-width:0;min-height:42px;text-transform:uppercase;letter-spacing:.06em;font-weight:700}.cfx-pago .cp-cupon button{flex:none;min-height:42px;padding:0 14px}.cfx-pago .cp-cupon.on{border-style:solid;b\
order-color:var(--cfx-ok,#16a34a);background:color-mix(in srgb,var(--cfx-ok,#16a34a) 12%,transparent)}.cfx-pago .cp-cupon.on b{flex:1;min-width:0;font-size:15px}.cfx-pago .cp-cupon.on small{display:bl\
ock;font-weight:500;color:var(--cfx-texto-2,#5b6472)}.cfx-pago .cp-plan s{display:block;font-size:12px;font-weight:500;color:var(--cfx-texto-2,#5b6472)}.cfx-pago a.cp-mp,.cfx-pago button.cp-mp{display\
:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;border:0;border-radius:14px;background:#009ee3;color:#fff;font-weight:800;font-size:16px;text-decoration:none;margin-\
top:10px;cursor:pointer}.cfx-pago .cp-pasos.tres{grid-template-columns:repeat(3,1fr)}.cfx-pago button.cp-flow{background:var(--cp-color)}.cfx-pago .cp-tabs:has(>:nth-child(4)){grid-template-columns:re\
peat(2,minmax(0,1fr))}.cfx-pago .cp-tabs:has(>:nth-child(4)) button{min-height:48px;flex-direction:row;gap:6px}",document.head.appendChild(css);const MP_KEY="cfx-mp-pago",AUTO={mp:"Mercado Pago",flow:"\
Flow"},mpMarca=v=>{try{v?localStorage.setItem(MP_KEY,String(Date.now())):localStorage.removeItem(MP_KEY)}catch{}},mpMarcado=()=>{try{const t=+localStorage.getItem(MP_KEY)||0;return t&&Date.now()-t<2*864e5}catch{
return!1}},esc=s=>window.CFX_ESC(s),NOMPROD=(p,pre)=>/^equipos_\d+$/.test(p)?"📱 "+p.slice(8)+" equipos más":pre+p,TX=s=>window.CodeFixIconos&&window.CodeFixIconos.txt?window.CodeFixIconos.txt(s):esc(
s),pesos=n=>"$"+Math.round(Number(n)||0).toLocaleString("es-CL"),color=()=>getComputedStyle(document.documentElement).getPropertyValue("--brand").trim()||getComputedStyle(document.documentElement).getPropertyValue(
"--marca").trim()||"#2563eb";async function copiar(t){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement("textarea");a.value=t,document.body.appendChild(a),a.select(),document.
execCommand("copy"),a.remove()}}function achicar(file){if(window.CFX_ACHICAR)return window.CFX_ACHICAR(file,"comprobante");const q=window.CFX_FOTO_DE&&window.CFX_FOTO_DE("comprobante")||{lado:1e3,calidad:.6};
return new Promise((ok,mal)=>{const img=new Image,u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,q.lado/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.
round(img.width*k),c.height=Math.round(img.height*k);const g=c.getContext("2d");g.fillStyle="#fff",g.fillRect(0,0,c.width,c.height),g.drawImage(img,0,0,c.width,c.height),URL.revokeObjectURL(u);let cal=q.
calidad,d=c.toDataURL("image/jpeg",cal);for(;d.length>38e4&&cal>.3;)cal-=.1,d=c.toDataURL("image/jpeg",cal);for(;d.length>38e4&&c.width>400;){const c2=document.createElement("canvas");c2.width=Math.round(
c.width*.8),c2.height=Math.round(c.height*.8);const g2=c2.getContext("2d");g2.fillStyle="#fff",g2.fillRect(0,0,c2.width,c2.height),g2.drawImage(c,0,0,c2.width,c2.height),c.width=c2.width,c.height=c2.height,
g.drawImage(c2,0,0),d=c.toDataURL("image/jpeg",.5)}ok(d)},img.onerror=()=>{URL.revokeObjectURL(u),mal(new Error("No se pudo leer la foto. Sube un pantallazo (JPG o PNG) del comprobante."))},img.src=u})}
function planes(e,pr){if(pr)return[{k:"mensual",t:"1 mes",d:"30 días de "+pr.nombre,p:pr.mensual},pr.anual&&{k:"anual",t:"1 año",d:"365 días"+(pr.mensual&&pr.anual<pr.mensual*12?" · ahorras "+Math.
round(100-pr.anual*100/(pr.mensual*12))+"%":""),p:pr.anual}].filter(Boolean);const c=e.config||{},n=c.negocio||{},cl=c.cliente||{},rol=e.yo&&e.yo.rol,ahorro=(m,a)=>m&&a&&a<m*12?" · ahorras "+Math.round(
100-a*100/(m*12))+"%":"",base=rol==="cliente"?cl:n,l=[];return rol==="negocio"&&e.debe_inicio?l.push({k:"inicio",t:"1 mes",d:(n.inicio_dias||30)+" días de Premium",p:n.inicio||n.mensual}):base.mensual&&
l.push({k:"mensual",t:"1 mes",d:"30 días de Premium",p:base.mensual}),base.mensual&&l.push({k:"meses",t:"3 meses",d:"90 días de Premium",p:base.mensual,m:3}),base.anual&&l.push({k:"anual",t:"1 año",
d:"365 días de Premium"+ahorro(base.mensual,base.anual),p:base.anual}),l}let abierta=null,vigia=null;function cerrar(){if(clearInterval(vigia),abierta){try{abierta.close()}catch{}abierta.remove(),abierta=
null}}function alFrente(capa){vigia=setInterval(()=>{if(!capa.isConnected)return clearInterval(vigia);const otras=[...document.querySelectorAll("dialog[open]")].filter(d=>d!==capa&&!d.classList.contains(
"cfx-ayuda"));if(otras.length||!capa.open){otras.forEach(d=>{try{d.close()}catch{}});try{capa.close(),capa.showModal()}catch{}}},400)}async function abrir(o){if(o=o||{},!o.rpc)throw new Error("CFX_PAG\
OS necesita rpc");cerrar();const capa=document.createElement("dialog");capa.className="cfx-pago",capa.style.setProperty("--cp-color",color()),capa.innerHTML='<div><p>Cargando…</p><button type="button"\
 data-x style="width:100%;margin-top:10px">Cerrar</button></div>',document.body.appendChild(capa),abierta=capa,capa.showModal();const caja=capa.firstChild;caja.querySelector("[data-x]").onclick=cerrar;
let e,cargando=!0;const alCancelar=ev=>{ev.preventDefault(),cargando&&cerrar()};capa.addEventListener("cancel",alCancelar);try{if(e=await Promise.race([o.rpc("cfx_pago_estado"),new Promise((_,no)=>setTimeout(
()=>no(new Error("No pudimos cargar los planes (sin respuesta). Revisa tu conexión e inténtalo de nuevo.")),15e3))]),!e||typeof e!="object")throw new Error("No pudimos cargar los planes. Inténtalo d\
e nuevo en un rato.")}catch(x){if(window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),abierta!==capa)return;caja.innerHTML='<p class="cp-err">'+esc(x.message||x)+'</p><div class="cp-fila"><button type="b\
utton" class="cp-si" data-re>Reintentar</button><button type="button" data-x>Cerrar</button></div>',caja.querySelector("[data-x]").onclick=cerrar,caja.querySelector("[data-re]").onclick=()=>abrir(o);return}
if(abierta!==capa)return;cargando=!1,capa.removeEventListener("cancel",alCancelar),o.comoNegocio&&e.yo&&e.yo.rol==="cliente"&&(e.yo.rol="negocio");let pr=o.producto||null,cot=null;if(pr&&!/^equipos_/.
test(pr.clave||"")){try{cot=await o.rpc("cfx_modulo_cotizar",{p_item:pr.clave})}catch{cot=null}if(abierta!==capa)return;cot&&cot.sin?pr=Object.assign({},pr,{mensual:cot.sin.mensual,anual:cot.sin.anual}):
cot=null}let obligatorio=!pr&&!!(o.obligatorio||e.bloqueado||o.comoNegocio&&e.debe_inicio);const c=e.config||{},t=c.transferencia||{},PCT={mp:Number(c.comision_pct)||0,flow:Number(c.comision_pct)||0,link:Number(
c.comision_pct)||0,transferencia:0},L=planes(e,pr),medios=[e.mp?"mp":null,e.flow?"flow":null,c.link?"link":null,t.numero?"transferencia":null].filter(Boolean),NOMBRE_MEDIO={mp:IC("⚡ ","rayo")+"Merca\
do Pago",flow:IC("💳 ","tarjeta")+"Webpay",link:IC("🔗 ","enlace")+"Link de pago",transferencia:IC("🏦 ","banco")+"Transferencia"};let plan=L[0],medio=medios[0],foto=null;const comps=e.comprobantes||
[],misComp=comps.length?'<details class="cp-comps" style="margin-top:10px"><summary>'+IC("🧾 ","recibo")+"Mis comprobantes ("+comps.length+")</summary>"+comps.map((p,i)=>'<button type="button" data-\
compi="'+i+'" style="width:100%;margin-top:6px;text-align:left">'+esc(fechaL(p.resuelto))+" · "+esc(queEs(p))+" · "+pesos(p.monto)+(p.boleta?" · Boleta N° "+esc(p.boleta):" · boleta en proceso")+
"</button>").join("")+"</details>":"",ayudaChat=window.CFX_AYUDA?'<p style="text-align:center"><a href="#" data-chat>'+IC("💬 ","chat")+"¿Dudas? Escríbenos por el chat</a></p>":"",pie=(obligatorio?
o.salir?'<button type="button" data-salir style="width:100%;margin-top:10px">'+esc(o.salirTexto||"Cerrar sesión")+"</button>":"":'<button type="button" data-x style="width:100%;margin-top:10px">Ahora\
 no</button>')+misComp+ayudaChat+(c.whatsapp?'<p style="text-align:center"><a href="https://wa.me/'+esc(String(c.whatsapp).replace(/\D/g,""))+'" target="_blank" rel="noopener">¿Prefieres WhatsApp? Esc\
ríbenos</a></p>':"")+(window.CFX_AYUDA?'<p style="text-align:center;font-size:12px">Al pagar aceptas los <a href="#" data-terminos>Términos y condiciones</a>.</p>':""),u=e.ultimo,miSub=(e.subs||[]).
find(s=>(s.producto||null)===(pr?pr.clave:null))||null,cada=k=>k==="anual"?"cada año":"cada mes",subHtml=()=>miSub?miSub.estado==="pendiente"?'<div class="cp-ok cp-sub"><b>'+IC("⏳ ","arena")+"Falta\
 autorizar tu tarjeta</b><br><small>Renovación automática "+cada(miSub.periodo)+" · "+pesos(miSub.monto)+'. Si ya la autorizaste en Mercado Pago, toca Revisar.</small><div class="cp-fila"><button t\
ype="button" class="cp-si" data-subrev>'+IC("🔄 ","refrescar")+'Ya autoricé, revisar</button><button type="button" data-subq>Quitar</button></div><p class="cp-err" id="cpSubErr" style="margin:4px 0 \
0;min-height:0"></p></div>':'<div class="cp-ok cp-sub"><b>'+IC("🔁 ","repetir")+"Se renueva solo "+cada(miSub.periodo)+"</b> · "+pesos(miSub.monto)+"<br><small>"+(miSub.estado==="pausada"?IC("⏸️ ",
"pausa")+(cot&&!obligatorio&&e.mp?"Pausada en Mercado Pago: marca <b>Renovar solo</b> aquí abajo para activarla de nuevo. ":"Pausada en Mercado Pago. "):"")+(miSub.cobros?miSub.cobros+(miSub.cobros===
1?" cobro":" cobros")+" · último el "+fechaL(miSub.ultimo):"1.er cobro el "+fechaL(miSub.inicio))+'. Si la quitas, lo pagado sigue activo hasta que venza.</small><div class="cp-fila"><button type="b\
utton" data-subq>Quitar renovación automática</button></div><p class="cp-err" id="cpSubErr" style="margin:4px 0 0;min-height:0"></p></div>':"",keyHtml=((e.keys||[]).length?'<details style="margin-to\
p:8px"><summary>'+IC("🎁 ","regalo")+"Mis keys compradas ("+e.keys.length+")</summary>"+e.keys.map(k=>'<div class="cp-dato"><span>'+TX(k.producto?NOMPROD(k.producto,"🧩 "):"⭐ Premium")+" · "+(+k.
dias||0)+" d"+(k.usada?" · "+IC("✓","check","en")+" usada":"")+"</span><b>"+esc(k.key)+'</b><button type="button" data-copkey="'+esc(k.key)+'">Copiar</button></div>').join("")+"</details>":"")+'<de\
tails style="margin-top:8px"><summary>'+IC("🔑 ","llave")+'Tengo una key</summary><div class="cp-fila"><input id="cpKey" placeholder="CFX-XXXX-XXXX-XXXX" autocapitalize="characters"><button type="bu\
tton" data-key>Activar</button></div><p class="cp-err" id="cpKeyErr"></p></details>';let recargar=!1;const prueba=()=>!pr&&!obligatorio&&e.prueba_pro&&e.prueba_pro.puede?'<div class="cp-ok" style="tex\
t-align:center"><b>'+IC("🎁 ","regalo")+"Prueba Premium "+e.prueba_pro.dias+' días gratis</b><br><small>Una sola vez. Sin tarjeta. Al terminar vuelves a gratis sin perder nada.</small><button type="\
button" class="cp-si" data-propro style="width:100%;margin-top:8px">'+IC("🎁 ","regalo")+"Probar "+e.prueba_pro.dias+' días gratis</button><p class="cp-err" id="cpProErr" style="margin:4px 0 0;min-h\
eight:0"></p></div>':"",lib=e.liberado_hasta?'<div class="cp-ok">'+IC("🎁 ","regalo")+"Registro liberado hasta el <b>"+new Date(e.liberado_hasta).toLocaleDateString("es-CL")+"</b>: puedes usar la ap\
p sin pagar.</div>":"";if(u&&u.estado==="pendiente"&&AUTO[u.medio])caja.innerHTML="<h2>"+IC("⏳ ","arena")+'Esperando tu pago</h2><div class="cp-ok">Abriste '+AUTO[u.medio]+" por <b>"+pesos(u.monto)+
"</b>. Apenas "+AUTO[u.medio]+' lo apruebe, tu plan se activa solo y te llega un aviso.</div><button type="button" class="cp-si" data-mpver style="width:100%;margin-top:10px">'+IC("🔄 ","refrescar")+
'Ya pagué, revisar</button><p class="cp-err" id="cpErr"></p><button type="button" data-mpotra style="width:100%;margin-top:8px">Pagar de otra forma</button>'+pie,caja.addEventListener("click",async ev=>{
const b=ev.target.closest("[data-mpver],[data-mpotra]");if(b){b.disabled=!0;try{if("mpotra"in b.dataset)return await o.rpc("cfx_mp_cancelar"),mpMarca(!1),abrir(o);const r=await o.rpc("cfx_mp_revisar");
if(r&&r.aprobado){mpMarca(!1),armarListo(caja,r.pago),obligatorio=!1,clearInterval(vigia),o.alPagar&&o.alPagar();return}caja.querySelector("#cpErr").textContent=AUTO[u.medio]+" aún no lo aprueba. Si y\
a pagaste, espera 1 minuto: se activa solo.",b.disabled=!1}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),caja.querySelector("#cpErr").textContent=x&&x.message||String(x),b.disabled=!1}}});else if(u&&
u.estado==="pendiente")caja.innerHTML="<h2>"+IC("⏳ ","arena")+'Pago en revisión</h2><div class="cp-ok">Recibimos tu comprobante de <b>'+pesos(u.monto)+"</b>. Normalmente lo revisamos en 5 a 10 minu\
tos y te llega un aviso apenas se active.</div>"+pie;else if(!pr&&!obligatorio&&!L.length&&e.yo&&e.yo.rol==="cliente")caja.innerHTML="<h2>"+IC("⭐ ","estrella","oro")+"Hazte Premium</h2>"+lib+'<div c\
lass="cp-ok" style="text-align:center"><b>'+IC("🎁 ","regalo")+'Premium gratis por promoción</b><br><small>Hoy cuesta $0: no pagas nada ni subes comprobante. Te da 30 días de Premium.</small><button\
 type="button" class="cp-si" data-gratis style="width:100%;margin-top:8px">'+IC("⭐ ","estrella","oro")+'Activar Premium gratis</button><p class="cp-err" id="cpGratisErr" style="margin:4px 0 0;min-he\
ight:0"></p></div>'+keyHtml+pie;else if(!L.length)caja.innerHTML="<h2>"+(pr?esc(pr.nombre):IC("⭐ ","estrella","oro")+"Hazte Premium")+"</h2>"+lib+prueba()+"<p>Este plan aún no tiene precio. Escríben\
os y te ayudamos.</p>"+keyHtml+pie;else if(!medios.length)caja.innerHTML="<h2>"+(obligatorio?"Activa tu cuenta":pr?esc(pr.nombre):IC("⭐ ","estrella","oro")+"Hazte Premium")+"</h2>"+lib+prueba()+"<p>\
Los pagos aún no están configurados. Escríbenos y te ayudamos.</p>"+keyHtml+pie;else{let desglose=function(){const pc=PCT[medio];return(pc?linea("Precio"+(plan.k==="meses"?" ("+plan.m+" meses)":""),
pesos(base()))+linea("Cargo por pago online ("+String(pc).replace(".",",")+" %)",pesos(cargo())):"")+linea("Total a pagar",'<span class="cp-monto" id="cpMonto" style="font-size:24px">'+pesos(monto())+
"</span>","total")+'<div class="cp-iva" style="font-size:12px;opacity:.75;text-align:right;margin-top:-2px">Precios en pesos chilenos, IVA incluido</div>'},refrescar=function(){caja.querySelector("#cp\
Desglose").innerHTML=desglose();const pg=caja.querySelector("#cpPagado");pg&&!o._pagado&&(pg.value=monto()||"")},cupon=null;const conCupon=p=>cupon&&!o._renovar?Math.round(p*(100-cupon.pct)/100):p,esRegalo=()=>!!o.
_regalo&&!o._renovar&&!!AUTO[medio],final=x=>cot&&cot.sin[x.k]!=null?(esRegalo()?cot.regalo:cupon&&cot.con&&!o._renovar?cot.con:cot.sin)[x.k]:conCupon(x.k==="meses"?x.p*x.m:x.p),conCargo=p=>p+Math.ceil(
p*PCT[medio]/100),tratoTemp=()=>{const T=cot&&cot.temporada,F=cot&&cot.falla;if(esRegalo()||!(T||F))return"";const caja2=(t2,d)=>'<div class="cp-ok" data-temp><b>'+t2+"</b><br><small>"+d+"</small></di\
v>";if(F&&F.periodo===plan.k)return caja2(IC("⚠️ ","alerta")+"Tu pago automático falló","Hasta el "+fechaL(F.hasta)+" conservas tu precio de "+pesos(conCargo(final(plan)))+(medio==="mp"?". Vuelv\
e a activarlo aquí para mantenerlo.":". Para mantenerlo, actívalo de nuevo con Mercado Pago."));if(!T||cupon&&!o._renovar&&!cot.cupon_no)return"";if(plan.k!=="mensual")return'<div class="cp-ayuda" d\
ata-temp>El precio de '+esc(T.nombre)+" es solo para el pago de 1 mes.</div>";const X=pesos(conCargo(T.precio)),Y=pesos(conCargo(cot.normal)),n=T.mia?T.quedan:3,auto=medio==="mp"?" Con pago automático\
 mantienes "+X+" mientras esté activo. Si lo desactivas después del tercer pago, pagas el precio normal, hoy "+Y+".":"";return caja2(IC("🎉 ","chispa")+(T.mia?"Tu precio de "+esc(T.nombre):esc(T.nombre)+
" −"+(+T.pct||0)+"% hasta el "+fechaL(T.hasta+"T12:00:00"))+(T.normal>T.precio?" <s>"+Y+"</s>":""),(n>0?"Pagas "+X+" al mes por "+(n===1?"1 pago":n+" pagos")+(T.mia?" más":"")+"."+(auto||" Después \
pagas el precio normal, hoy "+Y+"."):"Este pago es a "+X+"."+(medio==="mp"?" Activa el pago automático para mantenerlo. Sin él, el próximo es al precio normal, hoy "+Y+".":" El próximo es al precio\
 normal, hoy "+Y+"."))+(cot.cupon_no&&cupon&&!o._renovar?" Este precio ya es más bajo que con tu cupón, así que no lo gastas.":""))},mismo=async r=>!(r.monto>monto())||!window.CFX_DIALOGO||await window.
CFX_DIALOGO.confirmar("El precio cambió: ahora el total es "+pesos(r.monto)+". ¿Seguir?",{si:"Seguir"}),base=()=>plan.k==="otro"?Math.round(Number((caja.querySelector("#cpOtro")||{}).value||o._otro||
0)):final(plan),cargo=()=>Math.ceil(base()*PCT[medio]/100),monto=()=>base()+cargo(),linea=(a,b,cls)=>'<div class="cp-linea'+(cls?" "+cls:"")+'"><span>'+a+"</span><b>"+b+"</b></div>",datos=[["Titular",
t.titular],["RUT",t.rut],["Banco",t.banco],["Tipo de cuenta",t.tipo],["N° de cuenta",t.numero],["Correo",t.correo]].filter(x=>x[1]),pintar=()=>{const pc=PCT[medio],url=medio==="link"?c.link:"",mp=!!AUTO[medio],
ren=medio==="mp"&&(plan.k==="mensual"||plan.k==="anual")&&!obligatorio&&(!miSub||miSub.estado==="pausada"&&!!cot);ren||(o._renovar=!1);const precio=x=>x.k==="meses"?x.p*x.m:x.p,cajaCupon=pr&&/^equipos_/.
test(pr.clave||"")?"":cupon?'<div class="cp-cupon on"><span>'+IC("🏷️","etiqueta","solo")+"</span><b>Cupón "+esc(cupon.codigo)+" · −"+cupon.pct+"%<small>"+(cot&&cot.cupon_no&&plan.k==="mensual"?
"No se usa: tu precio ya es más bajo":"Ya está descontado del total")+'</small></b><button type="button" data-sincupon>Quitar</button></div>':'<div class="cp-cupon"><span>'+IC("🏷️","etiqueta","\
solo")+'</span><input id="cpCupon" placeholder="¿Tienes cupón?" autocapitalize="characters" autocomplete="off" aria-label="Cupón de descuento"><button type="button" data-cupon>Aplicar</button></div>',
temp=tratoTemp(),lanz=temp&&plan.k==="mensual"?temp:temp+(pr&&pr.trato&&!(cot&&(cot.temporada||cot.falla))?'<div class="cp-ok" data-trato'+(o._regalo?" hidden":"")+">"+(pr.normal?"<b>"+IC("🚀 ","coh\
ete")+"Precio de lanzamiento"+(pr.hasta?" hasta el "+esc(pr.hasta):"")+"</b> <s>"+pesos(pr.normal)+"/mes</s><br>":"")+"<small>"+IC("🔒 ","candado")+esc(pr.trato)+"</small></div>":"");if(caja.innerHTML=
"<h2>"+(obligatorio?IC("🚀 ","cohete")+"Activa tu cuenta":pr?esc(pr.nombre):IC("⭐ ","estrella","oro")+"Hazte Premium")+"</h2>"+lib+lanz+subHtml()+prueba()+(obligatorio?"<p>Para empezar a usar la a\
pp haz tu primer pago. Te da "+esc(plan.d)+"; después puedes seguir en Premium o quedar en la versión gratis.</p>":"")+(mp?'<div class="cp-pasos tres"><div>Toca Pagar</div><div>Paga en '+AUTO[medio]+
"</div><div>Se activa solo</div></div>":'<div class="cp-pasos"><div>Paga el total</div><div>Saca un pantallazo</div><div>Súbelo aquí</div><div>Espera 5–10 min</div></div>')+(u&&u.estado==="rechaza\
do"&&!AUTO[u.medio]?'<div class="cp-err">Tu último comprobante fue rechazado: '+esc(u.motivo||"")+"</div>":"")+'<div class="cp-planes">'+L.map((x,i)=>'<div class="cp-plan'+(x===plan?" on":"")+'" data\
-p="'+i+'"><b>'+esc(x.t)+"<small>"+esc(x.d)+'</small></b><span class="cp-precio">'+(x.p?(cupon&&x.k!=="otro"&&final(x)<precio(x)?"<s>"+pesos(precio(x))+"</s>":"")+pesos(final(x)):"")+"</span></div>").
join("")+"</div>"+(plan.k==="otro"?'<label for="cpOtro">Monto a pagar</label><input id="cpOtro" type="number" inputmode="numeric" min="1" placeholder="Ej: 10000">':"")+cajaCupon+(medios.length>1?'<div\
 class="cp-tabs">'+medios.map(m=>'<button type="button" data-m="'+m+'" class="'+(m===medio?"on":"")+'">'+NOMBRE_MEDIO[m]+"</button>").join("")+"</div>":"")+'<small class="cfx-regla">'+IC("⚡ ","rayo")+
"Mercado Pago o "+IC("💳","tarjeta","en")+" Webpay: se activa al tiro · "+IC("🔗","enlace","en")+" Link o "+IC("🏦","banco","en")+" transferencia: "+IC("⏳","arena","en")+" lo revisa una perso\
na y recién ahí se activa.</small>"+(mp?'<div class="cp-caja"><div id="cpDesglose">'+desglose()+"</div>"+(ren?'<label class="cp-renovar" style="display:flex;gap:8px;align-items:center;margin:8px 0;f\
ont-size:14px"><input type="checkbox" id="cpRenovar"'+(o._renovar?" checked":"")+' style="width:auto;min-height:0"> '+IC("🔁 ","repetir")+"Renovar solo "+cada(plan.k)+" (se cobra a tu tarjeta; lo qu\
itas cuando quieras)</label>"+(o._renovar?'<label for="cpMpCorreo">Correo de tu cuenta de Mercado Pago</label><input id="cpMpCorreo" type="email" inputmode="email" autocomplete="email" value="'+esc(o.
_mpCorreo||e.yo&&e.yo.email||"")+'">':""):"")+(obligatorio||plan.k==="inicio"||o._renovar?"":'<label class="cp-regalo" style="display:flex;gap:8px;align-items:center;margin:8px 0;font-size:14px"><inpu\
t type="checkbox" id="cpRegalo"'+(o._regalo?" checked":"")+' style="width:auto;min-height:0"> '+IC("🎁 ","regalo")+"Es para otra cuenta (te damos una key para regalar)</label>")+(medio==="flow"?'<bu\
tton type="button" class="cp-mp cp-flow" data-mp>'+IC("💳 ","tarjeta")+"Pagar con Webpay</button>":o._renovar?'<button type="button" class="cp-mp" data-mp>'+IC("🔁 ","repetir")+"Autorizar en Merca\
do Pago</button>":'<button type="button" class="cp-mp" data-mp>'+IC("⚡ ","rayo")+"Pagar con Mercado Pago</button>")+(o._renovar?'<div class="cp-ayuda">Autorizas tu tarjeta <b>1 vez</b> en Mercado Pa\
go (entra con la cuenta de ese correo). Se cobra sola '+cada(plan.k)+" y tu plan se extiende solo (te llega un aviso)."+(cupon?" El cupón es solo para un pago suelto.":"")+'</div><p class="cp-err" id\
="cpErr"></p></div>'+(pr?"":keyHtml)+pie:"")+(o._renovar?"":'<div class="cp-ayuda">'+(medio==="flow"?"Pagas en Flow con Webpay (débito, crédito o prepago), transferencia o MACH.":"Pagas con tarjeta,\
 débito o saldo de Mercado Pago.")+' Al terminar vuelves a la app y tu plan <b>se activa solo, al tiro</b> (te llega un aviso). Sin comprobante.</div><p class="cp-err" id="cpErr"></p></div>'+(pr?"":keyHtml)+
pie):'<div class="cp-caja"><div id="cpDesglose">'+desglose()+'</div><div class="cp-fila"><button type="button" data-copiar>'+IC("📋 ","portapapeles")+"Copiar monto</button>"+(medio==="link"&&url?'<a\
 class="cp-btn" href="'+esc(url)+'" target="_blank" rel="noopener">'+IC("🔗 ","enlace")+"Abrir link de pago</a>":"")+"</div>"+(medio==="transferencia"?'<div class="cp-ayuda">Copia cada dato, abre la\
 app de tu banco y pégalo (mantén presionado el campo → <b>Pegar</b>). La transferencia no tiene cargo extra.</div>'+datos.map((x,i)=>'<div class="cp-dato"><span>'+x[0]+"</span><b>"+esc(x[1])+"</b\
>"+(/^(Banco|Tipo de cuenta)$/.test(x[0])?"":'<button type="button" data-d="'+i+'">Copiar</button>')+"</div>").join(""):url?'<div class="cp-ayuda">Toca <b>Copiar monto</b>, abre el link y pega el tota\
l donde dice monto.'+(pc?" El cargo por pago online ("+String(pc).replace(".",",")+" %) lo cobra la plataforma de pago; por transferencia no se cobra.":"")+"</div>":'<div class="cp-err">Este plan aún \
no tiene link de pago. Elige otro plan o escríbenos por el chat.</div>')+'</div><label for="cpFoto">Pantallazo del comprobante</label><input id="cpFoto" type="file" accept="image/*">'+(foto?'<img cla\
ss="cp-vista" alt="Comprobante" src="'+foto+'">':"")+'<label for="cpPagado">Monto que pagaste</label><input id="cpPagado" type="number" inputmode="numeric" value="'+(monto()||"")+'"><p class="cp-err" \
id="cpErr"></p><button type="button" class="cp-si" data-enviar style="width:100%">Enviar comprobante</button>'+(pr?"":keyHtml)+pie),plan.k==="otro"){const i=caja.querySelector("#cpOtro");i.value=o._otro||
"",i.oninput=()=>{o._otro=i.value,refrescar()}}const pg=caja.querySelector("#cpPagado");pg&&(o._pagado&&(pg.value=o._pagado),pg.oninput=ev=>{o._pagado=ev.target.value});const rgT=caja.querySelector("#\
cpRegalo"),trT=caja.querySelector("[data-trato]");rgT&&trT&&(rgT.onchange=()=>{o._regalo=rgT.checked,trT.hidden=rgT.checked}),rgT&&cot&&(rgT.onchange=()=>{o._regalo=rgT.checked,o._pagado="",pintar()});
const mc=caja.querySelector("#cpMpCorreo");mc&&(mc.oninput=()=>{o._mpCorreo=mc.value});const ci=caja.querySelector("#cpCupon");ci&&(ci.onkeydown=ev=>{ev.key==="Enter"&&(ev.preventDefault(),caja.querySelector(
"[data-cupon]").click())})};async function avisoQuitar(){let q=null;try{pr&&miSub.estado!=="pendiente"&&(q=await o.rpc("cfx_modulo_quitar_ver",{p_item:pr.clave}))}catch{q=null}const base2="¿Quitar la \
renovación automática? Lo que pagaste sigue activo hasta "+(q&&q.desde?"el "+fechaL(q.desde):"que venza")+".";if(!q)return base2;const per=q.periodo==="anual"?" al año":" al mes";return q.quedan>0?
base2+" Te "+(q.quedan===1?"queda 1 pago":"quedan "+q.quedan+" pagos")+" a "+pesos(q.despues)+"; después pagas el precio normal, hoy "+pesos(q.normal)+".":base2+(q.despues>q.hoy?" Pierdes tu precio d\
e "+pesos(q.hoy)+per+": desde ese día pagas el precio normal, hoy "+pesos(q.despues)+".":"")}AUTO[medio]&&plan.k==="otro"&&(medio=medios.find(m=>!AUTO[m])||medio),pintar(),caja.addEventListener("chan\
ge",async ev=>{if(ev.target.id==="cpRenovar"){o._renovar=ev.target.checked,o._pagado="",pintar();return}if(!(ev.target.id!=="cpFoto"||!ev.target.files[0]))try{foto=await achicar(ev.target.files[0]),pintar()}catch(x){
window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),caja.querySelector("#cpErr").textContent=x.message}}),caja.addEventListener("click",async ev=>{const b=ev.target.closest("[data-p],[data-m],[data-copia\
r],[data-d],[data-enviar],[data-cupon],[data-sincupon],[data-key],[data-mp],[data-subq],[data-subrev],[data-motivo]");if(b){if("subq"in b.dataset&&pr&&miSub&&miSub.estado!=="pendiente"&&!b.dataset.listo){
const z=b.closest(".cp-sub");if(!z||z.querySelector("[data-motivo]"))return;b.insertAdjacentHTML("afterend",'<p style="margin:8px 0 4px;font-size:13px"><b>¿Por qué lo quitas?</b></p><div class="cp-fil\
a" style="flex-wrap:wrap">'+["Muy caro","No lo uso","Le falta algo","Solo quería probar","Otro motivo"].map(t2=>'<button type="button" data-motivo="'+esc(t2)+'">'+esc(t2)+"</button>").join("")+"</div\
>");return}if(b.dataset.motivo){const err=caja.querySelector("#cpSubErr");b.disabled=!0;try{const r=await o.rpc("cfx_modulo_baja",{p_item:pr.clave,p_motivo:b.dataset.motivo});if(r&&r.oferta_meses&&window.
CFX_DIALOGO&&await window.CFX_DIALOGO.confirmar("🎁 Quédate y te regalamos "+r.oferta_meses+(r.oferta_meses===1?" mes":" meses")+" gratis de "+pr.nombre+". Tu renovación sigue igual.",{si:"Me qued\
o"})){const q2=await o.rpc("cfx_modulo_quedarse",{p_item:pr.clave});return window.CFX_DIALOGO&&window.CFX_DIALOGO.avisar("🎉 ¡Gracias por quedarte! "+pr.nombre+" activo hasta el "+fechaL(q2.hasta)+
"."),o.alPagar&&o.alPagar(),abrir(o)}const q=caja.querySelector("[data-subq]");q&&(q.dataset.listo="1",q.click())}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),err&&(err.textContent=x&&x.message||
String(x)),b.disabled=!1}return}if(b.dataset.p)plan=L[+b.dataset.p],o._pagado="",pintar();else if("cupon"in b.dataset){const cod=caja.querySelector("#cpCupon").value.trim().toUpperCase();if(!cod){caja.
querySelector("#cpCupon").focus();return}try{if(pr){const c2=await o.rpc("cfx_modulo_cupon_ver",{p_codigo:cod,p_item:pr.clave});if(c2.tipo!=="pct")throw new Error("Este cupón regala meses: actívalo en\
 🧩 Módulos → 🏷️ Tengo un cupón.");cot&&(cot=Object.assign({},cot,await o.rpc("cfx_modulo_cotizar",{p_item:pr.clave,p_cupon:cod}))),cupon={codigo:cod,pct:c2.pct}}else cupon={codigo:cod,pct:await o.
rpc("cfx_cupon_ver",{p_codigo:cod})};o._pagado="",pintar()}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),caja.querySelector("#cpErr").textContent=x&&x.message||String(x)}}else if("sincupon"in
b.dataset)cupon=null,o._pagado="",pintar();else{if("key"in b.dataset)return;if("subq"in b.dataset||"subrev"in b.dataset){const err=caja.querySelector("#cpSubErr");if("subq"in b.dataset&&window.CFX_DIALOGO&&
!await window.CFX_DIALOGO.confirmar(await avisoQuitar()))return;b.disabled=!0;try{if("subq"in b.dataset){const r=await o.rpc("cfx_mp_sub_quitar",{p_producto:pr?pr.clave:null});if(!r||!r.ok)throw new Error(
r&&r.error||"Mercado Pago no respondió")}else{const r=await o.rpc("cfx_mp_revisar");if(r&&r.aprobado){armarListo(caja,r.pago),obligatorio=!1,clearInterval(vigia),o.alPagar&&o.alPagar();return}}return abrir(
o)}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),err&&(err.textContent=x&&x.message||String(x)),b.disabled=!1}}else if("mp"in b.dataset&&o._renovar){const err=caja.querySelector("#cpErr"),
txt=b.textContent,correo=((caja.querySelector("#cpMpCorreo")||{}).value||"").trim();if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(correo)){err.textContent="Escribe el correo de tu cuenta de Mercado Pago";return}
b.disabled=!0,b.textContent="Abriendo Mercado Pago…";try{const r=await o.rpc("cfx_mp_suscribir",{p_periodo:plan.k,p_producto:pr?pr.clave:null,p_email:correo,p_volver:location.href.split("#")[0]});if(!r||
!r.ok)throw new Error(r&&r.error||"Mercado Pago no respondió");if(!await mismo(r))return await o.rpc("cfx_mp_sub_quitar",{p_producto:pr?pr.clave:null}),abrir(o);mpMarca(!0),location.href=r.url}catch(x){
window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),err.textContent=x&&x.message||String(x),b.disabled=!1,b.textContent=txt}}else if("mp"in b.dataset){const err=caja.querySelector("#cpErr"),txt=b.textContent;
b.disabled=!0,b.textContent="Abriendo "+AUTO[medio]+"…";try{const rg=caja.querySelector("#cpRegalo");o._regalo=!!(rg&&rg.checked);const r=await o.rpc(medio==="flow"?"cfx_flow_pagar":"cfx_mp_pagar",{
p_periodo:plan.k,p_meses:plan.k==="meses"?plan.m:null,p_producto:pr?pr.clave:null,p_cupon:cupon?cupon.codigo:null,p_volver:location.href.split("#")[0],...o._regalo?{p_regalo:!0}:{}});if(r&&r.aprobado){
armarListo(caja,(await o.rpc("cfx_mp_revisar").catch(()=>({}))).pago),obligatorio=!1,clearInterval(vigia),o.alPagar&&o.alPagar();return}if(!r||!r.ok)throw new Error(r&&r.error||AUTO[medio]+" no respon\
dió");if(!await mismo(r))return await o.rpc("cfx_mp_cancelar"),abrir(o);mpMarca(!0),location.href=r.url}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),err.textContent=x&&x.message||String(
x),b.disabled=!1,b.textContent=txt}}else if(b.dataset.m)medio=b.dataset.m,o._pagado="",pintar();else if("copiar"in b.dataset)await copiar(String(monto())),b.textContent="✓ Monto copiado";else if(b.dataset.
d)await copiar(String(datos[+b.dataset.d][1])),caja.querySelectorAll("[data-d]").forEach(x=>{x.textContent="Copiar"}),b.textContent="✓ Copiado";else{const err=caja.querySelector("#cpErr"),pagado=Math.
round(Number(caja.querySelector("#cpPagado").value||0));if(!foto){err.textContent="Sube el pantallazo del comprobante";return}if(pagado<1){err.textContent="Escribe el monto que pagaste";return}if(plan.
k!=="otro"&&monto()&&pagado<monto()&&!o._menosOk){o._menosOk=!0,err.textContent="Pagaste menos que el total ("+pesos(monto())+"). Si es correcto, toca Enviar otra vez.";return}b.disabled=!0,b.textContent=
"Enviando…";const args={p_periodo:plan.k,p_monto:pagado,p_medio:medio,p_comprobante:foto,p_nota:plan.k==="otro"?"Otro monto":plan.k==="meses"?plan.m+" meses":"",p_cupon:cupon?cupon.codigo:null,p_meses:plan.
k==="meses"?plan.m:null,...pr?{p_producto:pr.clave}:{}},red=x=>/Failed to fetch|NetworkError|Load failed|Sin conexi[oó]n|network/i.test(x&&x.message||String(x)),llego=async()=>{try{const s=await o.rpc(
"cfx_pago_estado");return!!(s&&s.ultimo&&s.ultimo.estado==="pendiente")}catch{return!1}};try{for(let n=0;;n++)try{await o.rpc("cfx_pago_pedir",args);break}catch(x){if(!red(x))throw x;if(await new Promise(
r=>setTimeout(r,1500)),await llego())break;if(n>=2)throw new Error("No se pudo enviar: la señal está débil. Conéctate a Wi-Fi o acércate a mejor señal y toca Enviar otra vez.");b.textContent="Re\
intentando…"}caja.innerHTML="<h2>"+IC("✅ ","ok","verde")+'¡Recibido!</h2><div class="cp-ok">Ya nos llegó tu comprobante. Lo revisamos en 5 a 10 minutos y te llega un aviso apenas se active. Puedes\
 cerrar esta ventana.</div>'+pie,o.alPagar&&o.alPagar()}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),err.textContent=x&&x.message||String(x),b.disabled=!1,b.textContent="Enviar comprobant\
e"}}}}})}return caja.addEventListener("click",async ev=>{const ck=ev.target.closest("[data-copkey]");if(ck){await copiar(ck.dataset.copkey),ck.textContent="✓ Copiada";return}if(ev.target.closest("[d\
ata-key]")){try{const r=await o.rpc("cfx_key_canjear",{p_codigo:caja.querySelector("#cpKey").value});if(r&&r.error)throw new Error(r.error);caja.innerHTML="<h2>"+IC("🎉 ","chispa")+'¡Listo!</h2><div\
 class="cp-ok">'+esc(r.nombre||"Premium")+" activo por "+r.dias+' días.</div><button type="button" data-x style="width:100%;margin-top:10px">Continuar</button>',obligatorio=!1,clearInterval(vigia),o.
alPagar&&o.alPagar()}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),caja.querySelector("#cpKeyErr").textContent=x&&x.message||String(x)}return}const gr=ev.target.closest("[data-gratis]");if(gr){
gr.disabled=!0;try{const r=await o.rpc("cfx_premium_gratis");caja.innerHTML="<h2>"+IC("🎉 ","chispa")+'¡Listo!</h2><div class="cp-ok">'+IC("⭐ ","estrella","oro")+"Eres Premium hasta el <b>"+new Date(
r.hasta).toLocaleDateString("es-CL")+'</b>. ¡Gracias!</div><button type="button" class="cp-si" data-x style="width:100%;margin-top:10px">Continuar</button>',recargar=!0,o.alPagar&&o.alPagar()}catch(x){
window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),gr.disabled=!1;const er=caja.querySelector("#cpGratisErr");er&&(er.textContent=x&&x.message||String(x))}return}const pp=ev.target.closest("[data-propro\
]");if(pp){pp.disabled=!0;try{const r=await o.rpc("cfx_pro_probar");caja.innerHTML="<h2>"+IC("🎉 ","chispa")+'¡Listo!</h2><div class="cp-ok">'+IC("⭐ ","estrella","oro")+"Premium gratis hasta el <\
b>"+new Date(r.hasta).toLocaleDateString("es-CL")+'</b>. Al terminar vuelves a gratis y no pierdes nada.</div><button type="button" class="cp-si" data-x style="width:100%;margin-top:10px">Continuar</b\
utton>',recargar=!0,o.alPrueba&&o.alPrueba(r)}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),pp.disabled=!1;const er=caja.querySelector("#cpProErr");er&&(er.textContent=x&&x.message||String(
x))}return}const ci=ev.target.closest("[data-compi]");if(ci){const p=(e.comprobantes||[])[+ci.dataset.compi];p&&await verComprobante(p,ci);return}if(ev.target.closest("[data-chat]")){ev.preventDefault(),
window.CFX_AYUDA.chat({rpc:o.rpc});return}if(ev.target.closest("[data-terminos]")){ev.preventDefault(),window.CFX_AYUDA.terminos();return}ev.target.closest("[data-x]")&&(cerrar(),(e.bloqueado||e.debe_inicio||
recargar)&&location.reload()),ev.target.closest("[data-salir]")&&(cerrar(),o.salir())}),capa.addEventListener("click",ev=>{ev.target===capa&&!obligatorio&&cerrar()}),capa.addEventListener("cancel",ev=>{
ev.preventDefault(),obligatorio||cerrar()}),obligatorio&&alFrente(capa),e}const fechaL=f=>{try{return new Date(f).toLocaleDateString("es-CL",{day:"2-digit",month:"2-digit",year:"numeric"})}catch{return""}},
llaveDesde=m=>m.conectado&&m.desde?" Pegada el "+esc(fechaL(m.desde))+".":"",llaveRotar=(m,donde)=>m.conectado&&m.rotar?'<p class="cp-mpn-nota" data-cfx-rotar style="color:var(--cfx-aviso)">'+IC("🔄 ",
"refrescar")+"Esta llave tiene más de 1 año: crea una nueva en "+esc(donde)+" y pégala aquí.</p>":"",queEs=p=>(p.producto?NOMPROD(p.producto,"🧩 Módulo "):"⭐ Premium")+" · "+(p.periodo==="an\
ual"?"1 año":p.periodo==="meses"?(p.meses||2)+" meses":p.periodo==="inicio"?"primer pago":"1 mes"),listo=p=>{const fin='<button type="button" data-comp style="width:100%;margin-top:10px">'+IC("🧾 ",
"recibo")+'Ver comprobante</button><button type="button" data-x class="cp-si" style="width:100%;margin-top:8px">Continuar</button>';if(!p)return"<h2>"+IC("🎉 ","chispa")+'¡Pago aprobado!</h2><div cl\
ass="cp-ok">Mercado Pago confirmó tu pago: tu plan ya está activo. ¡Gracias!</div><button type="button" data-x style="width:100%;margin-top:10px">Continuar</button>';if(p.key_regalo){const m=(p.regalo?
"🎁 Te regalo ":"🔑 Key de ")+queEs(p)+" ("+(+p.dias||0)+` días).
Key: `+p.key_regalo+`
Se activa en la app → Premium → 🔑 Tengo una key (1 uso).`;return"<h2>"+(p.regalo?IC("🎁 ","regalo")+"¡Tu regalo está listo!":IC("✅ ","ok","verde")+"Pago aprobado")+'</h2><div class="cp-ok\
">'+(p.regalo?"Comparte esta key con quien quieras regalar: la activa en Premium → "+IC("🔑","llave","en")+" Tengo una key. Sirve 1 vez.":"No se pudo activar solo, pero tu pago quedó guardado en e\
sta key: actívala en Premium → "+IC("🔑","llave","en")+" Tengo una key.")+'</div><p style="margin:10px 0 2px;text-align:center">'+TX(queEs(p))+'</p><div style="font:700 19px/1.3 ui-monospace,mono\
space;text-align:center;white-space:nowrap;overflow-x:auto;padding:12px 8px;border:2px dashed var(--cp-color);border-radius:12px">'+esc(p.key_regalo)+'</div><button type="button" data-copkey="'+esc(p.
key_regalo)+'" style="width:100%;margin-top:8px">'+IC("📋 ","portapapeles")+'Copiar key</button><a class="cp-btn" style="margin-top:8px" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(
m)+'">💬 Enviar por WhatsApp</a>'+fin}return"<h2>"+IC("🎉 ","chispa")+'¡Pago aprobado!</h2><div class="cp-ok">'+TX(queEs(p))+(p.hasta?" activo hasta el <b>"+fechaL(p.hasta)+"</b>":" activo")+". ¡\
Gracias!</div>"+fin};function cargarComprobante(){return window.CFX_COMPROBANTE?Promise.resolve(window.CFX_COMPROBANTE):new Promise(ok=>{const sc=document.createElement("script");sc.src=AQUI+"comproba\
nte.js",sc.onload=()=>ok(window.CFX_COMPROBANTE||null),sc.onerror=()=>ok(null),document.head.appendChild(sc)})}function armarListo(caja,p){caja.innerHTML=listo(p),caja.addEventListener("click",async ev=>{
const k=ev.target.closest("[data-copkey]");if(k){ev.stopPropagation(),await copiar(k.dataset.copkey),k.textContent="✓ Copiada";return}!ev.target.closest("[data-comp]")||!p||await verComprobante(p,ev.
target)})}const MEDIO_COMP={mp:"mercadopago",flow:"Flow",link:"Link de pago",tarjeta:"Tarjeta",transferencia:"Transferencia"};function datosComprobante(p){const E=window.CFX_EMPRESA;return{titulo:"Com\
probante de pago",negocio:E&&E.razon||"CodeFix",firma:E&&E.lista()?{razon:E.razon,rut:E.rut,giro:E.giro,direccion:E.domicilio}:void 0,fecha:p.resuelto||Date.now(),numero:p.mp_pago||String(p.id||"").slice(
0,8),cliente:p.nombre||p.email||"",items:[{cant:1,nombre:queEs(p)+(p.regalo?" (🎁 regalo)":""),precio:+p.monto||0}],total:+p.monto||0,medio:/^flow:/.test(p.mp_pago||"")?"Flow":MEDIO_COMP[p.medio]||"\
mercadopago",cliente_ve:!0,boleta:p.boleta?{folio:String(p.boleta)}:void 0,entrega:p.key_regalo?"Key: "+p.key_regalo:p.hasta?"Activo hasta el "+fechaL(p.hasta):""}}async function verComprobante(p,boton){
const c=datosComprobante(p),C=await cargarComprobante();C?(cerrar(),C.abrir(c)):(await copiar(c.titulo+`
CodeFix · `+c.items[0].nombre+`
Total: `+pesos(c.total)+" · N° "+c.numero+(c.boleta?`
Boleta electrónica SII N° `+c.boleta.folio:"")+`
`+c.entrega),boton&&(boton.textContent="✓ Comprobante copiado"))}async function mpVolver(rpc){if(!(!rpc||!mpMarcado()))for(let n=0;n<8;n++){let r=null;try{r=await rpc("cfx_mp_revisar")}catch{return}
if(r&&r.aprobado){mpMarca(!1),cerrar();const capa=document.createElement("dialog");capa.className="cfx-pago",capa.style.setProperty("--cp-color",color()),capa.innerHTML="<div></div>",armarListo(capa.firstChild,
r.pago),document.body.appendChild(capa),abierta=capa,capa.showModal(),capa.querySelector("[data-x]").onclick=()=>{cerrar(),location.reload()};return}if(!r||!r.pendiente){mpMarca(!1);const sv=r&&(r.subs||
[]).find(s=>s.estado==="activa"&&!s.cobros);if(sv&&!abierta){const capa=document.createElement("dialog");capa.className="cfx-pago",capa.style.setProperty("--cp-color",color()),capa.innerHTML="<div><h2\
>"+IC("🔁 ","repetir")+'¡Listo!</h2><div class="cp-ok">'+TX(sv.producto?NOMPROD(sv.producto,"🧩 "):"⭐ Premium")+" se renueva solo "+(sv.periodo==="anual"?"cada año":"cada mes")+" ("+pesos(sv.monto)+
"). 1.er cobro el <b>"+fechaL(sv.inicio)+'</b>; te avisamos en cada cobro.</div><button type="button" class="cp-si" data-x style="width:100%">Entendido</button></div>',document.body.appendChild(capa),
abierta=capa,capa.showModal(),capa.querySelector("[data-x]").onclick=cerrar}return}await new Promise(ok=>setTimeout(ok,5e3))}}async function revisar(o){try{const e=await o.rpc("cfx_pago_estado");return e&&
(e.bloqueado||o.comoNegocio&&e.debe_inicio)&&await abrir(Object.assign({},o,{obligatorio:!0})),e}catch{return null}}async function mpNegocio(el,o){if(!el||!o||!o.rpc)return;const para=o.para||"tus cob\
ros",avisar=t=>window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(t):null;let m={};try{m=await o.rpc("cfx_mp_neg_estado")||{}}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),el.innerHTML='<p class\
="cp-mpn-nota">'+IC("⚠️ ","alerta","ambar")+esc(x.message||x)+"</p>";return}if(!m.dueno){el.innerHTML="",el.hidden=!0;return}flowNegocio(el,o),el.hidden=!1,el.classList.add("cfx-mpn"),el.innerHTML=
"<b>"+IC("⚡ ","rayo")+"Tu Mercado Pago"+(m.conectado?m.activo?" · "+IC("✅","ok","verde en")+" Activo":" · "+IC("⏸️","pausa","en")+" En pausa":"")+'</b><p class="cp-mpn-nota">Tu cliente paga '+
esc(para)+" con tarjeta o saldo y se aprueba <b>solo</b> (sin comprobante). La plata llega directo a tu cuenta."+(m.conectado?" Conectado como <b>"+esc(m.nick||"tu cuenta")+"</b> (…"+esc(m.fin||"")+
").":"")+llaveDesde(m)+"</p>"+llaveRotar(m,"Mercado Pago → Credenciales")+'<label for="cfxMpnTok">'+(m.conectado?"Cambiar Access Token":"Access Token")+'</label><input id="cfxMpnTok" type="password"\
 autocomplete="off" placeholder="APP_USR-…"><details class="cp-mpn-nota"><summary>¿Dónde lo saco?</summary>Mercado Pago → Tu negocio → Configuración → Credenciales → <b>Credenciales de producción</b> \
→ Access Token. Nadie más lo ve.</details>'+(m.conectado?'<label class="cp-mpn-si"><input type="checkbox" id="cfxMpnOn"'+(m.activo?" checked":"")+"> <span>Cobrar con Mercado Pago</span></label>":"")+
'<div class="cp-mpn-btns"><button type="button" class="'+esc(o.btn||"")+'" data-mpn="guardar">'+(m.conectado?"Guardar":IC("⚡ ","rayo")+"Conectar")+"</button>"+(m.conectado?'<button type="button" cla\
ss="'+esc(o.btnAlt||"alt")+'" data-mpn="quitar">Desconectar</button>':"")+"</div>",el.onclick=async e=>{const a=e.target.dataset&&e.target.dataset.mpn;if(a&&!(a==="quitar"&&window.CFX_DIALOGO&&!await window.
CFX_DIALOGO.confirmar("¿Desconectar tu Mercado Pago? Tus clientes volverán al link y comprobante."))){e.target.disabled=!0;try{const on=el.querySelector("#cfxMpnOn");await o.rpc("cfx_mp_neg_guardar",
a==="quitar"?{p_token:null,p_activo:null}:{p_token:el.querySelector("#cfxMpnTok").value,p_activo:on?on.checked:!0}),avisar(a==="quitar"?"Mercado Pago desconectado":"⚡ Mercado Pago guardado"),mpNegocio(
el,o)}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),avisar(x.message||String(x)),e.target.disabled=!1}}}}async function flowNegocio(mpEl,o,propio){let el=propio?mpEl:mpEl.nextElementSibling;
propio&&el.classList.add("cfx-mpn","cfx-fln"),(!el||!el.classList.contains("cfx-fln"))&&(el=document.createElement("div"),el.className="cfx-mpn cfx-fln",mpEl.insertAdjacentElement("afterend",el));const para=o.
para||"tus cobros",avisar=t=>window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(t):null;let m={};try{m=await o.rpc("cfx_flow_neg_estado")||{}}catch{el.hidden=!0;return}if(!m.dueno){el.innerHTML="",el.hidden=
!0;return}el.hidden=!1,el.innerHTML="<b>"+IC("💳 ","tarjeta")+"Tu Webpay con Flow"+(m.conectado?m.activo?" · "+IC("✅","ok","verde en")+" Activo":" · "+IC("⏸️","pausa","en")+" En pausa":"")+(m.
sandbox?" · "+IC("🧪","matraz","en")+" Pruebas":"")+'</b><p class="cp-mpn-nota">Tu cliente paga '+esc(para)+" con débito, crédito o transferencia y se aprueba <b>solo</b>. La plata llega a tu cuent\
a Flow."+(m.conectado?" Conectado (…"+esc(m.fin||"")+").":"")+llaveDesde(m)+"</p>"+llaveRotar(m,"Flow → Integración → API Keys")+'<label for="cfxFlnKey">API Key</label><input id="cfxFlnKey" typ\
e="password" autocomplete="off" placeholder="'+(m.conectado?"Igual que antes":"XXXX-XXXX-…")+'"><label for="cfxFlnSec">Secret Key</label><input id="cfxFlnSec" type="password" autocomplete="off"><det\
ails class="cp-mpn-nota"><summary>¿Dónde las saco?</summary>flow.cl → entra a tu cuenta → Mis datos → <b>Integración</b> → API Key y Secret Key. Nadie más las ve.</details><label class="cp-mpn-si"><in\
put type="checkbox" id="cfxFlnSb"'+(m.sandbox?" checked":"")+"> <span>"+IC("🧪 ","matraz")+"Son llaves de pruebas (sandbox)</span></label>"+(m.conectado?'<label class="cp-mpn-si"><input type="checkb\
ox" id="cfxFlnOn"'+(m.activo?" checked":"")+"> <span>Cobrar con Webpay</span></label>":"")+'<div class="cp-mpn-btns"><button type="button" class="'+esc(o.btn||"")+'" data-fln="guardar">'+(m.conectado?
"Guardar":IC("💳 ","tarjeta")+"Conectar")+"</button>"+(m.conectado?'<button type="button" class="'+esc(o.btnAlt||"alt")+'" data-fln="quitar">Desconectar</button>':"")+"</div>",el.onclick=async e=>{const a=e.
target.dataset&&e.target.dataset.fln;if(a&&!(a==="quitar"&&window.CFX_DIALOGO&&!await window.CFX_DIALOGO.confirmar("¿Desconectar tu Flow? Tus clientes dejarán de ver Webpay."))){e.target.disabled=!0;
try{const on=el.querySelector("#cfxFlnOn"),k=el.querySelector("#cfxFlnKey").value,sc=el.querySelector("#cfxFlnSec").value;await o.rpc("cfx_flow_neg_guardar",a==="quitar"?{p_apikey:null,p_secret:null,p_activo:null}:
{p_apikey:k||null,p_secret:sc||null,p_activo:on?on.checked:!0,p_sandbox:el.querySelector("#cfxFlnSb").checked}),avisar(a==="quitar"?"Flow desconectado":"💳 Webpay con Flow guardado"),flowNegocio(mpEl,
o,propio)}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"pagos"),avisar(x.message||String(x)),e.target.disabled=!1}}}}function botonesNegocio(md,clase){md=md||{mp:!0};const c=esc(clase||"");return(md.
mp?'<button class="'+c+'" data-mp="mp">'+IC("⚡ ","rayo")+"Pagar con Mercado Pago</button>":"")+(md.flow?'<button class="'+c+'" data-mp="flow">'+IC("💳 ","tarjeta")+"Pagar con Webpay</button>":"")}
if(!document.getElementById("cfx-mpn-css")){const st=document.createElement("style");st.id="cfx-mpn-css",st.textContent=".cfx-mpn{display:block;border:1px solid var(--cfx-borde,#e2e7ec);border-radius:\
14px;padding:12px;margin:10px 0;overflow-wrap:anywhere}.cfx-mpn label{display:block;font-size:13px;font-weight:600;margin:8px 0 4px}.cfx-mpn input[type=password]{width:100%;box-sizing:border-box}.cfx-\
mpn .cp-mpn-nota{margin:4px 0;font-size:13px;color:var(--cfx-texto-2,#5b6472)}.cfx-mpn .cp-mpn-si{display:flex;gap:8px;align-items:center;font-weight:500}.cfx-mpn .cp-mpn-btns{display:flex;gap:8px;fle\
x-wrap:wrap;margin-top:8px}.cfx-mpn .cp-mpn-btns button{flex:1 1 120px;min-height:44px}",document.head.appendChild(st)}window.CFX_PAGOS={abrir,revisar,cerrar,mpVolver,mpNegocio,botonesNegocio,flowNegocio:(el,o)=>flowNegocio(
el,o,!0)}})(),(function(){"use strict";const IC=(e,n,c)=>window.CodeFixIconos?window.CodeFixIconos.ic(n,c):e,TX=s=>window.CodeFixIconos&&window.CodeFixIconos.txt?window.CodeFixIconos.txt(s):esc(s);if(window.
CFX_COBRO&&!window.CFX_COBRO.tarde)return;const esc=s=>window.CFX_ESC?window.CFX_ESC(s):String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),plata=n=>"$"+Math.round(Number(n)||0).toLocaleString(
"es-CL"),avisar=t=>window.CFX_AVISO?window.CFX_AVISO(t):window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(t):null;if(!document.getElementById("cfx-cobro-css")){const st=document.createElement("style");st.id=
"cfx-cobro-css",st.textContent=".cfx-cobro{display:grid;gap:8px;margin:8px 0}.cfx-cobro button{display:flex;gap:8px;align-items:center;text-align:left;width:100%;min-height:48px;padding:10px 12px;bord\
er-radius:12px;border:2px solid var(--cfx-borde,#e2e7ec);background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#111827);font:inherit;cursor:pointer;overflow-wrap:anywhere}.cfx-cobro button.on{borde\
r-color:var(--cfx-acento,#2563eb);background:color-mix(in srgb,var(--cfx-acento,#2563eb) 10%,var(--cfx-tarjeta,#fff))}.cfx-tipo{display:grid;gap:6px;margin:4px 0 8px}.cfx-tipo button{display:block;wid\
th:100%;text-align:left;padding:10px 12px;min-height:44px;border-radius:12px;border:2px solid var(--cfx-borde,#dce3ea);background:var(--cfx-tarjeta,#fff);color:inherit}.cfx-tipo button.on{border-color\
:var(--cfx-acento,#2563eb);background:color-mix(in srgb,var(--cfx-acento,#2563eb) 10%,var(--cfx-tarjeta,#fff))}.cfx-tipo b{display:block}.cfx-tipo small,.cfx-tipo-auto{display:block;color:var(--cfx-te\
xto-2,#5b6472);font-size:13px}.cfx-tipo-chip{display:inline-block;font-size:12px;padding:2px 8px;border-radius:999px;border:1px solid var(--cfx-borde,#dce3ea);white-space:nowrap}.cfx-regla{display:blo\
ck;font-size:13px;color:var(--cfx-texto-2,#5b6472);margin:6px 0}.cfx-cobro small{display:block;color:var(--cfx-texto-2,#5b6472);font-size:13px}.cfx-cobro .cc-uno{margin:0;font-size:14px;color:var(--cf\
x-texto-2,#5b6472)}.cfx-sinmedio{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 12px;border-radius:12px;margin:0 0 10px;overflow-wrap:anywhere;background:color-mix(in srgb,#f59e0\
b 14%,var(--cfx-tarjeta,#fff));border:1px solid color-mix(in srgb,#f59e0b 45%,transparent);color:var(--cfx-texto,#111827)}.cfx-sinmedio>span{flex:1 1 180px}.cfx-sinmedio a{flex:none}.cfx-enlace{displa\
y:grid;gap:8px}.cfx-enlace code{display:block;font-size:12px;overflow-wrap:anywhere;padding:6px 8px;border-radius:8px;background:var(--cfx-fondo,#f3f5f8);color:var(--cfx-texto,#111827)}.cfx-enlace .ce\
-b{display:flex;gap:8px;flex-wrap:wrap}.cfx-enlace .ce-b>*{flex:1 1 130px;min-height:44px}.cfx-hilo .ch-l{display:flex;flex-direction:column;gap:6px;max-height:300px;overflow:auto;margin:6px 0;padding\
:2px}.cfx-hilo .ch-m{max-width:85%;padding:7px 10px;border-radius:12px;font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere;background:var(--cfx-fondo,#f3f5f8);color:var(--cfx-texto,#111827)}.cf\
x-hilo .ch-m.mio{align-self:flex-end;background:color-mix(in srgb,var(--cfx-acento,#2563eb) 16%,var(--cfx-tarjeta,#fff))}.cfx-hilo .ch-m small{display:block;font-size:11px;color:var(--cfx-texto-2,#5b6\
472);margin-top:2px}.cfx-hilo .ch-f{display:flex;gap:6px}.cfx-hilo textarea{flex:1;min-width:0;min-height:44px;resize:vertical;box-sizing:border-box}.cfx-hilo .ch-f button{flex:none;min-height:44px}.c\
fx-hilo .ch-n{margin:4px 0 0;font-size:12px;color:var(--cfx-texto-2,#5b6472)}",document.head.appendChild(st)}const E={pagando:["⏳ Esperando pago","Paga antes de que se acabe el tiempo."],en_revision:[
"🔍 Revisando comprobante","La tienda está revisando tu pago."],recibido:["📦 Recibido","La tienda recibió tu pedido."],preparando:["👩‍🍳 Preparando","Pago aprobado: lo están preparando."],
listo:["✅ Listo","Ya puedes retirarlo."],en_camino:["🚚 En camino","Va hacia tu dirección."],entregado:["🎉 Entregado","¡Gracias por tu compra!"],cancelado:["❌ Cancelado",""],rechazado:["❌ R\
echazado","El pago no se aprobó."],expirado:["❌ Expirado","Se acabó el tiempo para pagar."]};function estado(p){p=p||{};const r=E[p.estado]||[String(p.estado||"")],deb=(p.cobro==="retiro"||p.cobro===
"abono")&&!p.pagado;let e=r[0],t=r[1]||"";return p.estado==="recibido"&&deb?(e="💰 Pagar al retirar",t=p.entrega==="despacho"?"Pagas al recibir: la tienda te contacta.":"Pagas en la tienda al retira\
r."):["recibido","preparando","listo"].includes(p.estado)&&deb&&(t=(p.cobro==="abono"?"Abono pagado. ":"")+"💰 El resto lo pagas al "+(p.entrega==="despacho"?"recibir.":"retirar.")),p.estado==="list\
o"&&p.servicio&&(e="✅ Listo",t="Tu servicio está listo."),p.estado==="entregado"&&p.servicio&&(e="🛠️ Servicio realizado"),p.estado==="entregado"&&p.digital&&(t="🔑 Tu acceso está en el detalle\
."),{e,t}}function opciones(lineas,o){o=o||{};const l=(lineas||[]).filter(x=>Number(x.subtotal)>0),extra=Number(o.extra)||0,base=l.reduce((a,x)=>a+Number(x.subtotal),0),total=base+extra,al=o.entrega===
"despacho"?"recibir":"retirar";if(!o.medios)return[{k:"retiro",txt:"💰 Pagas al "+al,nota:"La tienda aún no recibe pagos en línea.",monto:0,resto:total}];const tr=o.mp===!1,ops=[{k:"ahora",txt:tr?
"🏦 Pagar todo ahora":"⚡ Pagar todo ahora",monto:total,resto:0,det:tr?plata(total)+" por transferencia · subes el comprobante":null}];if(l.some(x=>x.cobro==="abono"&&x.tipo!=="digital")){const ya=l.
reduce((a,x)=>a+(x.cobro==="abono"&&x.tipo!=="digital"?Number(x.subtotal)*(Number(x.abono)||50)/100:x.cobro==="retiro"&&x.tipo!=="digital"?0:Number(x.subtotal)),0),m=Math.max(1,Math.round(ya+extra));m<
total&&ops.push({k:"abono",txt:"💵 Abono ahora",monto:m,resto:total-m})}return l.length&&l.every(x=>x.cobro==="retiro"&&x.tipo!=="digital")&&o.entrega!=="despacho"&&ops.push({k:"retiro",txt:"💰 Paga\
r al "+al,monto:0,resto:total}),ops}function elegir(el,ops,k,cb){if(!el)return;ops.some(x=>x.k===k)||(k=ops[0]&&ops[0].k);const det=x=>x.det?x.det:x.k==="ahora"?plata(x.monto)+" en línea":x.k==="abon\
o"?plata(x.monto)+" ahora · "+plata(x.resto)+" después":x.nota||plata(x.resto)+" al entregar";return el.innerHTML=ops.length===1?'<div class="cfx-cobro"><p class="cc-uno"><b>'+TX(ops[0].txt)+"</b> ·\
 "+esc(det(ops[0]))+"</p></div>":'<div class="cfx-cobro" role="radiogroup" aria-label="Cómo pagas">'+ops.map(x=>'<button type="button" role="radio" aria-checked="'+(x.k===k)+'" class="'+(x.k===k?"on":
"")+'" data-cobro="'+x.k+'"><span><b>'+TX(x.txt)+"</b><small>"+esc(det(x))+"</small></span></button>").join("")+"</div>",ops.some(x=>x.k==="ahora"||x.k==="abono")&&el.insertAdjacentHTML("beforeend",'<\
small class="cfx-regla">'+TX(REGLA)+"</small>"),el.onclick=e=>{const b=e.target.closest("[data-cobro]");b&&elegir(el,ops,b.dataset.cobro,cb)},cb&&cb(k),k}function boton(btn,ops,k,o){o=o||{};const x=(ops||
[]).find(y=>y.k===k)||(ops||[])[0],paga=x&&x.k!=="retiro"&&x.monto>0,txt=paga?(x.k==="abono"?"💵 Pagar abono":x.det?"🏦 Pagar":"⚡ Pagar")+(o.sinMonto?" y enviar pedido":" "+plata(x.monto)):o.enviar||
"📨 Enviar pedido";return btn&&(btn.innerHTML=TX(txt)),o.nota&&(o.nota.innerHTML=TX(paga?x.det?"🧾 Te mostramos los datos para transferir y subes el comprobante: la tienda lo prepara cuando lo aprue\
ba.":"🔒 Pagas primero: la tienda recibe tu pedido cuando el pago se aprueba.":"")),{txt,paga}}function waEstado(tel,p,tienda,url){p=p||{};const hola="Hola"+(p.cliente?" "+p.cliente:"")+" 👋 ",de2=tienda?
" de "+tienda:"",m={preparando:"👩‍🍳 Recibimos tu pago: estamos preparando tu pedido"+de2+".",listo:"✅ Tu pedido"+de2+" está listo para retirar.",en_camino:"🚚 Tu pedido"+de2+" va en camin\
o.",entregado:"🎉 ¡Gracias por tu compra"+de2+"!"}[p.estado];return m?wa(tel,hola+m+(url?`
`+url:"")):""}function sinMedios(el,o){if(!el)return;o=o||{},el.innerHTML='<div class="cfx-sinmedio" role="status"><span>'+IC("⚠️ ","alerta","ambar")+"<b>"+esc(o.titulo||"Tus clientes no pueden pa\
gar en línea.")+"</b> "+esc(o.texto!=null?o.texto:"Sus pedidos quedan para pagar al retirar.")+'</span><a class="btn small" href="'+esc(o.ir||"#")+'" data-cfx-cobro-ir="">Configurar</a></div>';const a=el.
querySelector("[data-cfx-cobro-ir]");a&&o.alTocar&&(a.onclick=e=>{e.preventDefault(),o.alTocar()})}const wa=(tel,texto)=>"https://wa.me/"+String(tel||"").replace(/\D/g,"")+"?text="+encodeURIComponent(
texto||"");function enlace(el,o){!el||!o||!o.url||(el.innerHTML='<div class="cfx-enlace"><b>'+IC("🔗 ","enlace")+'Guarda el enlace de tu pedido</b><span style="font-size:13px;color:var(--cfx-texto-2\
,#5b6472)">Con él ves el estado, pagas y subes el comprobante.</span><code>'+esc(o.url)+'</code><div class="ce-b"><button type="button" class="alt" data-ce="copiar">'+IC("📋 ","portapapeles")+'Copi\
ar enlace</button><a class="btn ok" target="_blank" rel="noopener" href="'+esc(wa(o.tel,"🧾 Mi pedido"+(o.tienda?" en "+o.tienda:"")+": "+o.url))+'">'+IC("📲 ","celular")+"Mandarme por WhatsApp</a\
></div></div>",el.querySelector("[data-ce=copiar]").onclick=async()=>{try{await navigator.clipboard.writeText(o.url),avisar("📋 Enlace copiado")}catch{window.CFX_DIALOGO&&window.CFX_DIALOGO.pedir("C\
opia el enlace",o.url,{si:"Cerrar"})}})}function hilo(el,o){if(!el||!o||!o.rpc||!o.ref)return;const hora=f=>new Date(f).toLocaleString("es-CL",{day:"numeric",month:"short",hour:"2-digit",minute:"2-dig\
it"});let vivo=null;async function cargar(bajar){let r;try{r=await o.rpc("cfx_hilo_ver",{p_ref:o.ref})}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"pagos"),r={ok:!1,error:e.message}}if(!el.isConnected){
clearInterval(vivo);return}if(!r||!r.ok){el.innerHTML='<p class="ch-n">'+IC("💬 ","chat")+esc(r&&r.error||"Chat no disponible")+"</p>";return}const l=r.mensajes||[],cuerpo=l.length?l.map(m=>'<div cl\
ass="ch-m'+(m.mio?" mio":"")+'">'+esc(m.texto)+"<small>"+(m.mio?"Tú":m.tienda?"🏪 Tienda":"👤 Cliente")+" · "+hora(m.creado)+"</small></div>").join(""):'<p class="ch-n">Aún no hay mensajes. Preg\
unta lo que necesites de este pedido.</p>',ya=el.querySelector(".ch-l");if(ya){const abajo=ya.scrollTop+ya.clientHeight>=ya.scrollHeight-20;ya.innerHTML=cuerpo,(abajo||bajar)&&(ya.scrollTop=ya.scrollHeight);
return}el.innerHTML='<div class="cfx-hilo"><b>'+IC("💬 ","chat")+'Chat del pedido</b><div class="ch-l" aria-live="polite">'+cuerpo+'</div><div class="ch-f"><textarea maxlength="1000" rows="1" aria-l\
abel="Escribe tu mensaje" placeholder="Escribe aquí…"></textarea><button type="button" class="ok">Enviar</button></div><p class="ch-n">'+IC("🔒 ","candado")+"Solo tú y "+(o.tienda?"el cliente":"\
la tienda")+". Se borra 7 días después de cerrar el pedido.</p></div>";const lst=el.querySelector(".ch-l");lst.scrollTop=lst.scrollHeight;const tx=el.querySelector("textarea"),bt=el.querySelector(".\
ch-f button");bt.onclick=async()=>{const v=tx.value.trim();if(v){bt.disabled=!0;try{const x=await o.rpc("cfx_hilo_enviar",{p_ref:o.ref,p_texto:v});if(!x||!x.ok)throw new Error(x&&x.error||"No se pudo \
enviar");tx.value="",await cargar(!0)}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"pagos"),avisar(e.message||String(e))}finally{bt.disabled=!1}}}}cargar(!0),vivo=setInterval(()=>{document.hidden||
cargar(!1)},2e4)}const REGLA="⚡ Mercado Pago o 💳 Webpay: se entrega al tiro · 🔗 Link o 🏦 transferencia: ⏳ la tienda revisa tu pago y recién ahí se entrega.";function regla(el){return el&&
(el.className="cfx-regla",el.innerHTML=TX(REGLA)),REGLA}window.CFX_COBRO={estado,opciones,elegir,boton,waEstado,sinMedios,enlace,wa,hilo,plata,regla};const TIPOS={producto:{ico:"📦",txt:"Producto fí\
sico",det:"Con stock · retiro o despacho"},servicio:{ico:"🛠️",txt:"Servicio",det:"Sin stock ni envío · en el local, a domicilio o en línea"},digital:{ico:"🔑",txt:"Digital",det:"Llega al va\
lidar el pago (clave de un solo uso)"}},PERIODOS={unico:{txt:"Pago único",dias:null},mensual:{txt:"Mensual",dias:30},anual:{txt:"Anual",dias:365}},RX_DIG=/(licencia|\bkey\b|c[oó]digo de acceso|acceso digital|activaci[oó]n|suscripci|curso online|curso en l[ií]nea|e-?book|descargable|gift ?card digital)/i,
RX_SRV=/(servic|manten|diagn|asesor|clase|corte|reparac|instalaci|consult|visita|revisi[oó]n|limpieza|lavado|afinad|ajuste|taller de|sesi[oó]n|tratamiento|masaje|barba|peinado|tintura)/i;function adivinar(p){
p=p||{};const st=p.stock===""||p.stock==null?null:Number(p.stock),t=(p.nombre||"")+" "+(p.categoria||"");return st!=null&&!isNaN(st)?"producto":RX_DIG.test(t)?"digital":RX_SRV.test(t)?"servicio":"prod\
ucto"}function de(p){return p=p||{},TIPOS[p.tipo]&&(p.tipo_manual||p.tipo!=="producto")?p.tipo:adivinar(p)}function entregas(tipos){const l=(tipos||[]).map(t=>TIPOS[t]?t:"producto"),fis=l.includes("pr\
oducto"),srv=l.includes("servicio"),dig=l.includes("digital");return{envio:fis,servicio:srv,digital:dig,nota:!fis&&dig&&!srv?"🔑 Acceso digital al validar el pago: sin retiro ni despacho.":fis?srv||
dig?"El retiro/despacho es solo para lo 📦 físico.":"":"🛠️ Servicio"+(dig?" y 🔑 acceso digital":"")+": sin retiro ni despacho (se coordina por mensaje)."}}function chip(t){const x=TIPOS[t]||
TIPOS.producto;return'<span class="cfx-tipo-chip" title="'+esc(x.det)+'">'+TX(x.ico+" "+x.txt)+"</span>"}function montar(sel,o){if(!sel||sel.dataset.cfxTipo)return;o=o||{},sel.dataset.cfxTipo="1",sel.
hidden=!0;const w=document.createElement("div");w.className="cfx-tipo",w.setAttribute("role","radiogroup"),w.setAttribute("aria-label","¿Qué vendes?"),sel.insertAdjacentElement("afterend",w);const pintar=()=>{
w.innerHTML=Object.keys(TIPOS).map(k=>'<button type="button" role="radio" data-tipo="'+k+'" aria-checked="'+(sel.value===k)+'" class="'+(sel.value===k?"on":"")+'"><b>'+TX(TIPOS[k].ico+" "+TIPOS[k].txt)+
"</b><small>"+esc(TIPOS[k].det)+"</small></button>").join("")+(sel.dataset.manual==="1"?"":'<small class="cfx-tipo-auto">'+IC("✨ ","chispa")+"Elegido solo según el nombre y el stock · tócalo para ca\
mbiarlo</small>")};w.onclick=e=>{const b=e.target.closest("[data-tipo]");b&&(sel.value=b.dataset.tipo,sel.dataset.manual="1",pintar(),sel.dispatchEvent(new Event("input",{bubbles:!0})))},sel.cfxPintar=
pintar,sel.cfxAuto=()=>{if(sel.dataset.manual==="1"||!o.auto)return;const t=adivinar(o.auto());t!==sel.value&&(sel.value=t,sel.dispatchEvent(new Event("input",{bubbles:!0}))),pintar()},pintar()}function poner(sel,t,manual){
sel&&(sel.value=TIPOS[t]?t:"producto",sel.dataset.manual=manual?"1":"",sel.cfxPintar&&sel.cfxPintar())}function acceso(a,ref){return a?a.clave?'<div style="margin-top:6px"><b>'+esc(a.nombre)+"</b> · c\
lave <code>"+esc(a.clave)+"</code><br><small>Sirve para UNA sola cuenta: al verla queda amarrada a la tuya."+(a.dias?" Dura "+(a.dias>=365?"1 año":a.dias+" días")+" desde que la canjeas.":"")+'</sma\
ll><br><button type="button" class="small" data-cfx-canjear="'+esc(a.clave)+'" data-ref="'+esc(ref||"")+'">'+IC("🔓 ","abierto")+"Ver mi acceso</button><div data-cfx-acc></div></div>":'<div style="m\
argin-top:4px"><b>'+esc(a.nombre)+':</b> <span style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(a.acceso)+'</span> <button type="button" class="small alt" data-cfx-copiar="'+esc(a.acceso)+'">'+
IC("📋 ","portapapeles")+"Copiar</button></div>":""}document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-cfx-canjear]");if(!(!b||!window.CFX_TIPO.rpc)){b.disabled=
!0;try{const r=await window.CFX_TIPO.rpc("cfx_clave_canjear",{p_clave:b.dataset.cfxCanjear,p_ref:b.dataset.ref||null}),box=b.parentElement.querySelector("[data-cfx-acc]");if(!r||!r.ok){avisar(r&&r.error||
"No se pudo canjear");return}b.remove(),box.innerHTML=(r.vence?"<small>"+IC("📅 ","calendario")+"Vale hasta el "+esc(new Date(r.vence).toLocaleDateString("es-CL"))+"</small><br>":"")+'<span style="w\
hite-space:pre-wrap;overflow-wrap:anywhere">'+esc(r.acceso)+'</span> <button type="button" class="small alt" data-cfx-copiar="'+esc(r.acceso)+'">'+IC("📋 ","portapapeles")+"Copiar</button>"}catch(err){
window.CFX_ERRORES&&CFX_ERRORES.falla(err,"pagos"),avisar(err.message||String(err))}finally{b.disabled=!1}}}),window.CFX_TIPO={TIPOS,PERIODOS,adivinar,de,entregas,chip,montar,poner,acceso,rpc:null}})();
