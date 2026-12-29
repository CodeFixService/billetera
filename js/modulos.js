/* Copia reducida: se edita en centromando/nucleo/modulos.js */
(function(){"use strict";const IC=(e,n,c)=>window.CodeFixIconos?window.CodeFixIconos.ic(n,c):e;if(window.CFX_MODULOS_TIENDA&&!window.CFX_MODULOS_TIENDA.tarde)return;const esc=s=>window.CFX_ESC(s),pesos=n=>"\
$"+Math.round(Number(n)||0).toLocaleString("es-CL"),fecha=d=>/^infinity$/i.test(String(d))?"siempre":new Date(/^\d{4}-\d{2}-\d{2}$/.test(d)?d+"T12:00":d).toLocaleDateString("es-CL",{day:"numeric",month:"\
short"}),aviso=t=>{window.CFX_AVISO?window.CFX_AVISO(t,{tipo:"ok"}):window.Core&&Core.toast&&Core.toast(t)};async function activarRegalo(rpc,clave,b){b&&(b.disabled=!0);try{const r=await rpc("cfx_modu\
lo_campana",{p_modulo:clave});return aviso("🎁 ¡Listo! Lo tienes gratis hasta el "+fecha(r.hasta)),!0}catch(x){return window.CFX_ERRORES&&CFX_ERRORES.falla(x,"modulos"),b&&(b.disabled=!1),window.CFX_DIALOGO&&
window.CFX_DIALOGO.avisar(x&&x.message||String(x)),!1}}async function activarPrueba(rpc,clave,b){b&&(b.disabled=!0);try{const r=await rpc("cfx_modulo_probar",{p_item:clave});return aviso("🎁 ¡Listo! G\
ratis hasta el "+fecha(r.hasta)),!0}catch(x){return window.CFX_ERRORES&&CFX_ERRORES.falla(x,"modulos"),b&&(b.disabled=!1),window.CFX_DIALOGO&&window.CFX_DIALOGO.avisar(x&&x.message||String(x)),!1}}const temporada=x=>{
const t=x.temporada,plazo=x.falla?"Tu pago automático falló: hasta el "+fecha(x.falla.hasta)+" conservas tu precio de "+pesos(x.falla.total)+(x.falla.periodo==="anual"?"/año":"/mes")+". Toca Renova\
r.":"";if(!t)return plazo;const fin=" Después pagas el precio normal, hoy "+pesos(t.normal_total)+".";return t.mia&&t.auto?"Mantienes "+pesos(t.total)+" al mes mientras el pago automático esté activo\
.":"Pagas "+pesos(t.total)+" al mes por "+(t.mia?t.quedan===1?"1 pago más":t.quedan+" pagos más":"3 pagos")+" (total con el cargo por pago online)."+(t.puede_auto?" Con pago automático lo mantienes \
mientras esté activo.":"")+fin+(t.mia?" Renueva antes del "+fecha(t.limite)+" para no perderlo.":"")},trato=x=>{if(!x||x.plan||x.siempre||x.apagado||x.nota)return"";if(x.temporada||x.falla)return temporada(
x);const no=" Si se te pasa la fecha, pagas el normal: ";return x.conserva?x.renovacion?"Conservas tu precio de lanzamiento: con el pago automático se mantiene solo.":"Conservas tu precio de lanzamie\
nto. Renueva antes del "+fecha(new Date(x.conserva.hasta)>new Date?x.conserva.hasta:x.conserva.limite)+" para no perderlo."+no+pesos(x.conserva.normal)+"/mes.":!x.lanzamiento||x.regalo?"":"Conservas e\
ste precio mientras pagues a tiempo. Con pago automático se mantiene solo."+no+pesos(x.lista)+"/mes."},TRATO=x=>{const t=trato(x);return t?'<p class="cfxm-trato">'+IC("🔒 ","candado")+esc(t)+"</p>":
""},esNuevo=x=>"nuevo_hasta"in x?!!x.nuevo_hasta&&new Date(x.nuevo_hasta)>new Date:!!x.nuevo,producto=(D,x)=>({clave:x.clave,nombre:x.nombre,mensual:x.precio,anual:(x.precio_anual||x.precio)*D.anual_meses,
links:D.descuento?null:x.links,trato:trato(x),normal:trato(x)&&x.lista>x.precio?x.lista:0,hasta:!x.conserva&&x.lanzamiento&&x.lanzamiento.hasta?fecha(x.lanzamiento.hasta):""}),diasDe=(D,x)=>x&&x.prueba_dias!=
null?x.prueba_dias:D.prueba_dias,puedePrueba=(D,x,pack)=>!!(D&&D.dueno&&diasDe(D,pack?null:x)>0&&!(x&&x.nota)&&(pack?!D.prueba_pack:!x.prueba_usada&&!x.plan&&!x.regalo)),PRONTO=x=>'<p class="cfxm-pron\
to">'+IC("🔜 ","reloj")+"Todavía no disponible: "+esc(x.nota)+"</p>",USADA=IC("⌛ ","arena")+"Ya usaste tu prueba gratis de este módulo con este correo (es 1 vez por correo). Tus datos quedan guar\
dados: cómpralo y sigues.";async function prueba(el,clave,o){o=o||{};let D=null;try{D=await o.rpc("cfx_modulos_tienda")}catch{return!1}const m=D&&D.activo&&(D.modulos||[]).find(x=>x.clave===clave&&x.
vende);if(!el||!m||m.activo||!D.dueno||m.nota)return!1;if(!puedePrueba(D,m))return m.prueba_usada?(el.innerHTML='<p class="cfxd-usada">'+USADA+"</p>",!0):!1;el.innerHTML='<button type="button" class="\
si" data-gratis style="width:100%">'+IC("🎁 ","regalo")+"Probar "+esc(m.nombre)+" "+diasDe(D,m)+" días gratis</button>";const g=el.querySelector("[data-gratis]");return g.onclick=async()=>{await activarPrueba(
o.rpc,clave,g)&&(o.alCambiar?o.alCambiar():location.reload())},!0}const falta=x=>(x.dias<1?"Sale hoy":x.dias===1?"Falta 1 día":"Faltan "+x.dias+" días")+" · "+fecha(x.dia),btnAvisame=x=>'<button ty\
pe="button" class="'+(x.avisame?"":"si")+'" data-avisame="'+esc(x.clave)+'">'+IC("🔔 ","campana")+(x.avisame?"Te avisaremos · quitar":"Avísame cuando salga")+"</button>",PXPRE=x=>x.precio?pesos(x.
precio.precio)+"/mes"+(x.precio.lista>x.precio.precio?'<span class="cfxm-antes">'+pesos(x.precio.lista)+"</span>":""):"";async function avisame(rpc,x,b){b.disabled=!0;try{return x.avisame=await rpc("c\
fx_modulo_avisame",{p_clave:x.clave,p_si:!x.avisame}),aviso(x.avisame?"🔔 Listo: te avisamos cuando salga":"🔕 Ya no te avisaremos"),b.outerHTML=btnAvisame(x),!0}catch(e){return window.CFX_ERRORES&&
CFX_ERRORES.falla(e,"modulos"),b.disabled=!1,aviso("⚠️ "+(e&&e.message||e)),!1}}const btnPrueba=(D,clave,x)=>'<button type="button" class="si" data-gratis="'+esc(clave)+'">'+IC("🎁 ","regalo")+"\
Probar "+diasDe(D,x)+" días</button>",css=document.createElement("style");css.textContent=".cfxm{display:grid;gap:12px;min-width:0}.cfxm *{box-sizing:border-box}.cfxm.cfxm *{overflow-wrap:break-word;\
word-break:normal}.cfxm p{margin:4px 0}.cfxm .cfxm-sub{color:var(--cfx-texto-2,#5b6472);font-size:13px}.cfxm .cfxm-cat{margin:6px 0 -4px;font-size:13px;font-weight:700;color:var(--cfx-texto-2,#5b6472)\
;display:flex;gap:6px;align-items:center}.cfxm-per{display:flex;gap:6px;background:var(--cfx-fondo-2,rgba(100,116,139,.12));border-radius:12px;padding:4px}.cfxm-per button{flex:1;min-height:40px;borde\
r:0;border-radius:9px;background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer}.cfxm-per button.on{background:var(--cfx-tarjeta,#fff);box-shadow:0 1px 4px rgba(0,0,0,.12)}.cfxm\
-packs{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));align-items:stretch}.cfxm-packs .cfxm-pack{display:flex;flex-direction:column;gap:2px;padding:14px}.cfxm\
-packs .cfxm-btns{margin-top:auto;padding-top:8px}.cfxm-packs .cfxm-btns button{flex:1 1 auto}.cfxm-pack.cfxm-top{background:color-mix(in srgb,var(--brand,#2563eb) 7%,var(--cfx-tarjeta,#fff));box-shad\
ow:0 6px 18px color-mix(in srgb,var(--brand,#2563eb) 18%,transparent)}.cfxm-pack .cfxm-precio{overflow-wrap:normal}.cfxm-pack .cfxm-precio small,.cfxm-pack .cfxm-precio .cfxm-antes{white-space:nowrap;\
display:inline-block}.cfxm-pack .cfxm-tag{align-self:flex-start}.cfxm-chips span{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.cfxm-mas>summary{cursor:pointer;font-size:12px;font-\
weight:700;color:color-mix(in srgb,var(--brand,#2563eb) 60%,var(--cfx-texto,currentColor));list-style:none;padding:2px 8px}.cfxm-mas>summary::-webkit-details-marker{display:none}.cfxm-mas{flex-basis:1\
00%}.cfxm-mas>summary{display:inline-block;border-radius:99px;background:var(--cfx-fondo-2,rgba(100,116,139,.12))}.cfxm-mas[open]>summary{display:none}.cfxm-mas span{margin:0 4px 4px 0}.cfxm-pack,.cfx\
m-mod{border:1px solid var(--cfx-borde,rgba(100,116,139,.3));border-radius:14px;padding:12px;background:var(--cfx-tarjeta,#fff);min-width:0}.cfxm-pack.cfxm-top{border:2px solid var(--brand,#2563eb)}.c\
fxm-pack h3,.cfxm-mod h3{margin:0;font-size:16px}.cfxm-tag{display:inline-block;font-size:11px;font-weight:800;padding:2px 8px;border-radius:99px;background:var(--brand,#2563eb);color:#fff;margin-bott\
om:4px}.cfxm-precio{font-size:22px;font-weight:800;margin:6px 0 0}.cfxm-precio small{font-size:13px;font-weight:600;color:var(--cfx-texto-2,#5b6472)}.cfxm-antes{text-decoration:line-through;color:var(\
--cfx-texto-2,#5b6472);font-size:13px;margin-left:6px}.cfxm-chips{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0}.cfxm-chips span{font-size:12px;padding:2px 8px;border-radius:99px;background:var(--c\
fx-fondo-2,rgba(100,116,139,.12))}.cfxm-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.cfxm-btns button{flex:1 1 0;min-width:110px;white-space:nowrap;padding:0 10px;min-height:42px;border-ra\
dius:10px;font:inherit;font-weight:700;cursor:pointer;border:1px solid var(--brand,#2563eb);background:transparent;color:var(--brand,#2563eb)}.cfxm-btns button.si{background:var(--brand,#2563eb);color\
:#fff}.cfxm-btns button[data-gratis]{order:-1;flex-basis:100%;background:var(--cfx-ok,#15803d);border-color:var(--cfx-ok,#15803d);color:#fff}.cfxm-btns button[data-avisame]{flex-basis:100%;white-space\
:normal}.cfxm-btns button:disabled{opacity:.6}.cfxm-ok{color:#15803d;font-weight:700;font-size:13px}.cfxm-prueba{color:#b45309;font-weight:700;font-size:13px}.cfxm-mods{display:grid;gap:8px}@media(min\
-width:760px){.cfxm-mods{grid-template-columns:repeat(2,minmax(0,1fr))}}.cfxm-fila{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}.cfxm-fila b{white-space:nowrap;text-align:\
right}.cfxm-fila b .cfxm-antes{display:block;margin-left:0}.cfxm-key{margin:12px 0 0}.cfxm-key summary{cursor:pointer;font-weight:600}.cfxm-key .cfxm-fila{margin-top:8px;align-items:center}.cfxm-key i\
nput{flex:1;min-width:0}.cfxm-aviso{border-radius:12px;padding:10px 12px;background:rgba(217,162,27,.14);font-size:14px}.cfxm-camp{background:rgba(22,163,74,.14);font-weight:600}.cfxm-pronto{border-ra\
dius:10px;padding:8px 10px;margin:8px 0 0;background:var(--cfx-fondo-2,rgba(100,116,139,.12));color:var(--cfx-texto-2,#5b6472);font-size:13px;font-weight:600}.cfxm-chips span.cfxm-chip-pronto{opacity:\
.65}.cfxm-trato{margin:8px 0 0;padding:8px 10px;border-radius:10px;font-size:13px;line-height:1.4;color:var(--cfx-texto,inherit);background:rgba(22,163,74,.12)}.cfxm-tags .cfxm-t-nv{background:var(--b\
rand,#2563eb);color:var(--brand-ink,#fff)}.cfxm-sec{margin:6px 0 0;font-size:17px}.cfxm-tags{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}.cfxm-tags span{font-size:11px;font-weight:800;padding:2px\
 8px;border-radius:99px;background:var(--cfx-fondo-2,rgba(100,116,139,.14))}.cfxm-tags .cfxm-t-top{background:rgba(217,162,27,.22)}.cfxm-tags .cfxm-t-rec{background:rgba(37,99,235,.16)}.cfxm-tags .cfx\
m-t-of{background:rgba(22,163,74,.18)}.cfxm-chipb{font:inherit;font-size:13px;padding:6px 12px;border-radius:99px;border:0;background:rgba(22,163,74,.12);color:inherit;cursor:pointer;text-align:left;l\
ine-height:1.3}.cfxm-prem{font-weight:700;font-size:14px;border-radius:10px;padding:6px 10px;background:linear-gradient(135deg,rgba(247,215,116,.35),rgba(217,162,27,.25))}.cfxm-inc{display:flex;flex-w\
rap:wrap;gap:6px}.cfxm-inc span{font-size:13px;padding:4px 10px;border-radius:99px;background:rgba(22,163,74,.12)}.cfxm-por{font-size:12px;color:var(--cfx-texto-2,#5b6472)}.cfxm-warn{color:#b45309;fon\
t-weight:700;font-size:13px}.cfxm-cup select{width:100%;margin-top:8px}.cfxm-gratis{display:inline-block;font-size:12px;font-weight:800;padding:2px 8px;border-radius:99px;background:#15803d;color:#fff\
;margin:4px 0}.cfxm-err{color:#b91c1c;font-size:13px;min-height:1em}",document.head.appendChild(css);function montar(el,o){o=o||{};let D=null,anual=!1;const precio=x=>anual?(x.precio_anual||x.precio)*
D.anual_meses:x.precio,per=()=>anual?"/año":"/mes",ORIGEN={pago:["✅","ok","Pagado"],prueba:["🎁","regalo","Prueba gratis"],regalo:["🎁","regalo","Regalo"],campana:["📢","megafono","Oferta gra\
tis"],cupon:["🏷️","etiqueta","Cupón"],transicion:["🎁","regalo","Gratis por ahora"],referido:["🤝","mano","Por invitar"]},estado=m=>{if(m.plan)return'<span class="cfxm-ok">'+IC("✅ ","ok","\
verde")+"Incluido en tu Premium</span>";if(!m.vende)return'<span class="cfxm-ok">'+IC("✓ ","check")+"Incluido gratis</span>";if(!m.activo)return m.prueba_usada?'<span class="cfxm-sub">'+IC("⌛ ","a\
rena")+"Tu prueba gratis terminó. Tus datos siguen guardados: cómpralo y sigues.</span>":"";const o2=ORIGEN[m.origen]||ORIGEN.pago;return(m.gracia?'<p class="cfxm-warn">'+IC("⚠️ ","alerta")+(m.renovacion?
"No pudimos cobrar tu renovación: revisa tu tarjeta en Mercado Pago (unos días de gracia).":"No pudimos cobrar tu renovación. Toca Renovar y no pierdes nada.")+"</p>":"")+'<span class="'+(m.origen===
"prueba"?"cfxm-prueba":"cfxm-ok")+'">'+IC(o2[0]+" ",o2[1])+o2[2]+(m.siempre?" · para siempre":" hasta el "+fecha(m.hasta))+"</span>"+(m.renovacion?'<br><span class="cfxm-por">'+IC("🔁 ","repetir")+
"Se renueva solo"+(m.congelado?" · conservas tu precio de "+pesos(m.congelado)+"/mes":"")+"</span>":"")+(m.por_que&&m.origen!=="pago"?'<br><span class="cfxm-por">'+esc(m.por_que)+"</span>":"")},nombreDe=k=>(D.
modulos.find(m=>m.clave===k)||{}).nombre||k,proximos=()=>{const L=D.proximos||[];return L.length?'<h3 class="cfxm-sec">'+IC("🔜 ","reloj")+'Próximamente</h3><div class="cfxm-mods">'+L.map(x=>'<div \
class="cfxm-mod" data-prox="'+esc(x.clave)+'"><div class="cfxm-fila"><h3>'+esc(x.nombre)+"</h3>"+(x.precio?"<b>"+PXPRE(x)+"</b>":"")+'</div><div class="cfxm-tags"><span class="cfxm-t-rec">'+esc(falta(
x))+'</span></div><p class="cfxm-sub">'+esc(x.detalle)+'</p><div class="cfxm-btns"><button type="button" data-probar="'+esc(x.clave)+'">'+IC("▶️ ","play")+"Ver demo</button>"+btnAvisame(x)+"</div>\
</div>").join("")+"</div>":""};function pintar(){if(!D.activo){const L=D.modulos||[],pk=(D.packs||[]).some(p=>p.premium);zona.innerHTML='<div class="cfxm"><div class="cfxm-aviso cfxm-camp">'+IC("🎁 ",
"regalo")+"<b>Por ahora todos los módulos son gratis</b> y ya vienen prendidos en tu app. Más adelante se pagarán al mes, cada uno o en pack; te avisamos antes."+(pk?" El pack con todos los módulos\
 traerá "+IC("⭐ ","estrella","oro")+"Premium gratis.":"")+"</div>"+(L.length?'<h3 class="cfxm-sec">'+IC("✅ ","ok","verde")+"En tu app ("+L.length+')</h3><p class="cfxm-sub">Toca uno para ver cómo\
 funciona.</p><div class="cfxm-inc">'+L.map(m=>'<button type="button" class="cfxm-chipb" data-probar="'+esc(m.clave)+'">'+esc(m.nombre)+(m.nota?" · "+IC("🔜","reloj","en"):"")+"</button>").join("")+
"</div>":"")+proximos()+"</div>";return}const mods=D.modulos.filter(m=>m.vende&&!m.plan&&!m.apagado),pro=D.packs.find(p=>p.premium&&!p.nota),enPlan=k=>(D.modulos.find(m=>m.clave===k)||{}).plan,packs=D.
packs.filter(p=>!(p.modulos.length&&p.modulos.every(enPlan))).map(p=>{const activo=p.modulos.length&&p.modulos.every(k=>(D.modulos.find(m=>m.clave===k)||{}).activo),ahorro=p.suelto>p.lista?Math.round(
100-p.lista*100/p.suelto):0;return'<div class="cfxm-pack'+(p.destacado?" cfxm-top":"")+'">'+(p.destacado?'<span class="cfxm-tag">'+IC("⭐ ","estrella","oro")+"Más elegido</span>":"")+"<h3>"+esc(p.nombre)+
'</h3><p class="cfxm-sub">'+esc(p.detalle)+"</p>"+(p.premium&&!D.premium?'<p class="cfxm-prem">'+IC("⭐ ","estrella","oro")+"Incluye Premium gratis mientras lo tengas pagado</p>":"")+'<p class="cfxm-\
precio">'+pesos(precio(p))+"<small>"+per()+"</small>"+(p.precio<p.lista?'<span class="cfxm-antes">'+pesos(anual?p.lista*D.anual_meses:p.lista)+"</span>":"")+"</p>"+(ahorro?'<p class="cfxm-sub">Sueltos\
 costarían '+pesos(anual?p.suelto*D.anual_meses:p.suelto)+": ahorras "+ahorro+"%</p>":"")+(()=>{const ch=p.modulos.map(k=>(p.pronto||[]).includes(k)?'<span class="cfxm-chip-pronto">'+IC("🔜 ","relo\
j")+esc(nombreDe(k))+"</span>":"<span>"+esc(nombreDe(k))+"</span>");return'<div class="cfxm-chips">'+(ch.length>7?ch.slice(0,6).join("")+'<details class="cfxm-mas"><summary>+'+(ch.length-6)+" más</sum\
mary>"+ch.slice(6).join("")+"</details>":ch.join(""))+"</div>"})()+((p.pronto||[]).length&&!p.nota?'<p class="cfxm-sub">'+IC("🔜 ","reloj")+"= todavía no disponible; se activa solo cuando esté listo\
.</p>":"")+(p.nota&&!activo?PRONTO(p):"")+(activo?'<span class="cfxm-ok">'+IC("✅ ","ok","verde")+"Lo tienes activo</span>":"")+(D.dueno?'<div class="cfxm-btns">'+(activo?"":'<button type="button" da\
ta-probar="'+esc(p.clave)+'">'+IC("▶️ ","play")+"Ver demo</button>"+(puedePrueba(D,p,!0)?btnPrueba(D,p.clave):""))+(p.nota?'<button type="button" class="si" disabled>'+IC("🔜 ","reloj")+"Pronto<\
/button>":'<button type="button" class="si" data-comprar="'+esc(p.clave)+'">'+(activo?IC("🔁 ","repetir")+"Renovar":"Comprar")+"</button>")+"</div>":"")+"</div>"}).join(""),tags=m=>{const t=[];return m.
regalo&&m.regalo_meses&&!m.nota&&t.push('<span class="cfxm-t-of">'+IC("🎁 ","regalo")+"GRATIS "+m.regalo_meses+(m.regalo_meses===1?" mes":" meses")+"</span>"),m.temporada&&!anual?t.push('<span class\
="cfxm-t-of">'+IC("🎉 ","chispa")+(m.temporada.mia?"Tu precio de "+esc(m.temporada.nombre):esc(m.temporada.nombre)+" −"+m.temporada.pct+"% hasta el "+fecha(m.temporada.hasta))+"</span>"):m.oferta&&
m.oferta.pct?t.push('<span class="cfxm-t-of">'+IC("📢 ","megafono")+"−"+m.oferta.pct+"% · "+esc(m.oferta.nombre||"oferta")+" hasta el "+fecha(m.oferta.hasta)+"</span>"):m.cantidad_pct&&t.push('<s\
pan class="cfxm-t-of">'+IC("🧺 ","bolsa")+"−"+m.cantidad_pct+"% por llevar varios</span>"),m.lanzamiento&&!(m.temporada&&!anual)&&t.push('<span class="cfxm-t-of">'+IC("🚀 ","cohete")+"Precio de \
lanzamiento"+(m.lanzamiento.hasta?" hasta el "+fecha(m.lanzamiento.hasta):"")+"</span>"),m.top&&t.push('<span class="cfxm-t-top">'+IC("⭐ ","estrella","oro")+"Más vendido</span>"),m.recomendado&&t.push(
'<span class="cfxm-t-rec">'+IC("💡 ","ampolleta")+"Recomendado para ti</span>"),esNuevo(m)&&t.unshift('<span class="cfxm-t-nv">🆕 Nuevo</span>'),t.length?'<div class="cfxm-tags">'+t.join("")+"</di\
v>":""},tarjeta=m=>'<div class="cfxm-mod" data-mod="'+esc(m.clave)+'"><div class="cfxm-fila"><h3>'+esc(m.nombre)+"</h3><b>"+pesos(precio(m))+per()+(precio(m)<(anual?m.lista*D.anual_meses:m.lista)?'<sp\
an class="cfxm-antes">'+pesos(anual?m.lista*D.anual_meses:m.lista)+"</span>":"")+"</b></div>"+tags(m)+'<p class="cfxm-sub">'+esc(m.detalle)+"</p>"+estado(m)+(anual&&m.temporada?"":TRATO(m))+(m.nota?PRONTO(
m):"")+(D.dueno&&!m.plan?'<div class="cfxm-btns">'+(m.activo?"":'<button type="button" data-probar="'+esc(m.clave)+'">'+IC("▶️ ","play")+"Ver demo</button>"+(puedePrueba(D,m)?btnPrueba(D,m.clave,m):
""))+(m.apagado?"":m.nota?'<button type="button" class="si" disabled>'+IC("🔜 ","reloj")+"Pronto</button>":m.regalo&&!m.activo?'<button type="button" class="si" data-regalo="'+esc(m.clave)+'">'+IC("\
🎁 ","regalo")+"Activar gratis</button>":m.siempre||m.renovacion?"":'<button type="button" class="si" data-comprar="'+esc(m.clave)+'">'+(m.activo&&m.origen==="pago"?IC("🔁 ","repetir")+"Renovar":"\
Comprar")+"</button>")+"</div>":"")+"</div>",peso=m=>(m.regalo?8:0)+(m.recomendado?4:0)+(m.top?2:0)+(m.oferta?1:0),tuyos=D.modulos.filter(m=>m.grupo==="tuyo"),dispo=mods.filter(m=>m.grupo!=="tuyo").sort(
(a,b)=>peso(b)-peso(a)),porCat=L=>{const C=(D.categorias||[]).filter(c=>L.some(m=>m.categoria===c.k));return C.length<2||L.some(m=>!C.some(c=>c.k===m.categoria))?'<div class="cfxm-mods">'+L.map(tarjeta).
join("")+"</div>":C.map(c=>'<h4 class="cfxm-cat">'+IC((c.emoji||"")+" ",c.ico||"apps")+esc(c.nombre)+'</h4><div class="cfxm-mods">'+L.filter(m=>m.categoria===c.k).map(tarjeta).join("")+"</div>").join(
"")},sueltos=(dispo.length?'<h3 class="cfxm-sec">'+IC("🛒 ","carro")+"Módulos sueltos</h3>"+porCat(dispo):"")+(tuyos.length?'<h3 class="cfxm-sec">'+IC("🧩 ","apps")+"Los que ya tienes</h3>"+porCat(
tuyos):""),incluidos=D.modulos.filter(m=>m.grupo==="incluido"||!m.vende),nReg=mods.filter(m=>m.regalo&&!m.nota&&!m.activo).length;zona.innerHTML='<div class="cfxm">'+(nReg?'<div class="cfxm-aviso cfxm\
-camp">'+IC("🎁 ","regalo")+(nReg===1?"1 módulo GRATIS":nReg+" módulos GRATIS")+" para ti. Toca "+IC("🎁","regalo","en")+" Activar gratis y lo tienes al tiro"+(D.campana?". Solo hasta el "+fecha(
D.campana.hasta):"")+".</div>":"")+(D.ofertas||[]).filter(x=>x.tipo==="pct").map(x=>'<div class="cfxm-aviso cfxm-camp">'+IC("📢 ","megafono")+esc(x.nombre)+": −"+x.valor+"% hasta el "+fecha(x.hasta)+
" (ya descontado abajo).</div>").join("")+((D.cantidad||[]).length?'<div class="cfxm-aviso">'+IC("🧺 ","bolsa")+D.cantidad.map(c=>c.n+" módulos: −"+c.pct+"%").join(" · ")+"</div>":"")+(D.premium&&
D.descuento?'<div class="cfxm-aviso">'+IC("⭐ ","estrella","oro")+"Eres Premium: pagas "+D.descuento+"% menos en los módulos"+(D.modulos.some(m=>m.plan)?" y algunos ya vienen incluidos":"")+".</div>":
D.descuento_pro&&!pro?'<div class="cfxm-aviso">'+IC("⭐ ","estrella","oro")+"Con Premium pagas "+D.descuento_pro+"% menos en todos los módulos.</div>":"")+(D.dueno?"":'<p class="cfxm-sub">Solo el du\
eño del negocio puede comprar módulos.</p>')+(!dispo.length&&!packs&&!tuyos.length?"":'<div class="cfxm-per" role="group" aria-label="Forma de pago"><button type="button" data-per="m" class="'+(anual?
"":"on")+'">Mensual</button><button type="button" data-per="a" class="'+(anual?"on":"")+'">Anual · '+(12-D.anual_meses)+" meses gratis</button></div>")+(packs?'<h3 style="margin:4px 0 0">Combos</h3><\
div class="cfxm-packs">'+packs+"</div>":"")+(dispo.length||packs||nReg||(D.proximos||[]).length?"":'<div class="cfxm-aviso" data-cfxm-vacia>'+IC("🚀 ","cohete")+"<b>Pronto habrá módulos nuevos.</b> \
Te avisamos apenas salga el primero. Lo que tu app trae sigue funcionando igual.</div>")+proximos()+sueltos+(incluidos.length?'<h3 class="cfxm-sec">'+IC("✅ ","ok","verde")+'Incluidos</h3><div class=\
"cfxm-inc">'+incluidos.map(m=>'<span title="'+(m.plan?"Incluido en tu Premium":"Gratis para todos")+'">'+esc(m.nombre)+(m.plan?" · ⭐":"")+"</span>").join("")+"</div>":"")+(!D.premium&&!pro&&D.modulos.
some(m=>m.con_premium&&m.vende)?(incluidos.length?"":'<h3 class="cfxm-sec">'+IC("✅ ","ok","verde")+"Incluidos</h3>")+'<p class="cfxm-sub">'+IC("⭐ ","estrella","oro")+"Con Premium vienen incluidos:\
 "+D.modulos.filter(m=>m.con_premium&&m.vende).map(m=>esc(m.nombre)).join(", ")+".</p>":"")+(!dispo.length&&!packs&&!tuyos.length?"":'<p class="cfxm-sub">Se activan apenas revisamos tu pago. Si no ren\
uevas, el módulo se apaga y tus datos quedan guardados: al volver a activarlo está todo.</p>')+(D.dueno&&D.cupones?'<details class="cfxm-key cfxm-cup"><summary>'+IC("🏷️ ","etiqueta")+'Tengo un \
cupón</summary><div class="cfxm-fila"><input id="cfxmCup" placeholder="CÓDIGO" autocapitalize="characters" autocomplete="off" maxlength="20"><button type="button" class="si" data-cup>Usar</button></di\
v><div id="cfxmCupX"></div></details>':"")+(D.dueno?'<details class="cfxm-key"><summary>'+IC("🔑 ","llave")+'Tengo una key</summary><div class="cfxm-fila"><input id="cfxmKey" placeholder="CFX-XXXX-X\
XXX-XXXX" autocapitalize="characters" autocomplete="off" maxlength="20"><button type="button" class="si" data-key>Activar</button></div></details>':"")+'<p class="cfxm-err" id="cfxmErr"></p></div>'}async function cargar(){
eq&&eq.cargar();try{D=await o.rpc("cfx_modulos_tienda"),pintar()}catch(x){window.CFX_ERRORES&&CFX_ERRORES.falla(x,"modulos"),zona.innerHTML='<p class="cfxm-err">'+esc(x&&x.message||x)+"</p>"}return D}
el.onclick=async ev=>{const b=ev.target.closest("[data-avisame],[data-per],[data-probar],[data-comprar],[data-regalo],[data-key],[data-gratis],[data-cup],[data-cupok]");if(!b||!D)return;if(b.dataset.avisame){
const x2=(D.proximos||[]).find(y=>y.clave===b.dataset.avisame);x2&&avisame(o.rpc,x2,b);return}if(b.dataset.cup!==void 0||b.dataset.cupok!==void 0){const err=el.querySelector("#cfxmErr"),cod=(el.querySelector(
"#cfxmCup").value||"").trim().toUpperCase(),X=el.querySelector("#cfxmCupX");if(err.textContent="",!cod)return;try{if(b.dataset.cup!==void 0){const c=await o.rpc("cfx_modulo_cupon_ver",{p_codigo:cod,p_item:null});
if(c.tipo==="pct"){X.innerHTML='<p class="cfxm-sub">'+IC("🏷️ ","etiqueta")+"−"+c.valor+"%: toca Comprar en el módulo y pega el código en 🏷️ Cupón al pagar.</p>";return}const ops=D.modulos.
filter(m=>m.vende&&!m.activo&&!m.nota&&!m.plan);X.innerHTML='<p class="cfxm-sub">'+IC("🎁 ","regalo")+c.valor+(c.valor===1?" mes":" meses")+' gratis. Elige el módulo:</p><select id="cfxmCupM">'+ops.
map(m=>'<option value="'+esc(m.clave)+'">'+esc(m.nombre)+"</option>").join("")+'</select><div class="cfxm-btns"><button type="button" class="si" data-cupok>Activar gratis</button></div>';return}b.disabled=
!0;const r=await o.rpc("cfx_modulo_cupon_usar",{p_codigo:cod,p_item:el.querySelector("#cfxmCupM").value});if(!r.ok)throw new Error("Este cupón es de descuento: úsalo al pagar.");aviso("🏷️ ¡Listo! G\
ratis hasta el "+fecha(r.hasta)),await cargar(),o.alCambiar&&o.alCambiar(D)}catch(x2){window.CFX_ERRORES&&CFX_ERRORES.falla(x2,"modulos"),err.textContent=x2&&x2.message||String(x2),b.disabled=!1}return}
if(b.dataset.gratis){await activarPrueba(o.rpc,b.dataset.gratis,b)&&(await cargar(),o.alCambiar&&o.alCambiar(D));return}if(b.dataset.key!==void 0){const err=el.querySelector("#cfxmErr");err.textContent=
"",b.disabled=!0;try{const r=await o.rpc("cfx_key_canjear",{p_codigo:el.querySelector("#cfxmKey").value});if(r&&r.error)throw new Error(r.error);await cargar(),o.alCambiar&&o.alCambiar(D),window.CFX_DIALOGO&&
window.CFX_DIALOGO.avisar("🎉 "+(r.nombre||"Listo")+" activo por "+r.dias+" días.")}catch(x2){window.CFX_ERRORES&&CFX_ERRORES.falla(x2,"modulos"),err.textContent=x2&&x2.message||String(x2),b.disabled=
!1}return}if(b.dataset.per){anual=b.dataset.per==="a",pintar();return}if(b.dataset.regalo){await activarRegalo(o.rpc,b.dataset.regalo,b)&&(await cargar(),o.alCambiar&&o.alCambiar(D));return}if(b.dataset.
probar){probar(b.dataset.probar,{rpc:o.rpc,datos:D,alCambiar:async()=>{await cargar(),o.alCambiar&&o.alCambiar(D)}});return}const x=D.packs.find(p=>p.clave===b.dataset.comprar)||D.modulos.find(m=>m.clave===
b.dataset.comprar);x&&window.CFX_PAGOS&&window.CFX_PAGOS.abrir({rpc:o.rpc,producto:producto(D,x),alPagar:()=>cargar()})};const eqZ=document.createElement("div"),zona=document.createElement("div");eqZ.
className="cfxm-eqz",eqZ.hidden=!0,eqZ.style.marginTop="14px",el.innerHTML="",el.append(zona,eqZ);const eq=window.CFX_EQUIPOS&&window.CFX_EQUIPOS.tienda?window.CFX_EQUIPOS.tienda(eqZ,{rpc:o.rpc,alCambiar:o.
alCambiar}):null;return zona.innerHTML='<p class="cfxm-sub">Cargando…</p>',{cargar,datos:()=>D}}const css2=document.createElement("style");css2.textContent="dialog.cfxd{border:0;padding:0;margin:aut\
o auto 0;width:100%;max-width:480px;max-height:94vh;background:transparent;color:inherit}dialog.cfxd::backdrop{background:rgba(15,23,42,.6)}@media(min-width:600px){dialog.cfxd{margin:auto}}.cfxd *{box\
-sizing:border-box}.cfxd>div{position:relative;background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#111827);border-radius:20px 20px 0 0;padding:16px 16px calc(14px + env(safe-area-inset-bottom));\
font-family:var(--cfx-letra,system-ui,sans-serif);max-height:94vh;overflow:auto}@media(min-width:600px){.cfxd>div{border-radius:20px}}.cfxd h2{margin:0 44px 2px 0;font-size:19px;overflow-wrap:anywhere\
}.cfxd p{margin:4px 0}.cfxd .cfxd-sub{color:var(--cfx-texto-2,#5b6472);font-size:14px}.cfxd .cfxd-x{position:absolute;top:10px;right:10px;width:40px;height:40px;min-width:0;min-height:0;padding:0;marg\
in:0;display:grid;place-items:center;border-radius:50%;border:1px solid var(--cfx-borde,rgba(100,116,139,.35));background:transparent;box-shadow:none;color:inherit;font-size:18px;line-height:1;cursor:\
pointer}.cfxd>div:focus{outline:none}.cfxd .cfxd-x:focus-visible{outline:2px solid var(--brand,#2563eb);outline-offset:2px}.cfxd h2+.cfxd-sub{margin-right:48px}.cfxd-esta{margin:10px 0 0;text-align:ce\
nter;font-weight:700;font-size:14px}.cfxd-chips{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0 0}.cfxd-chips button{font:inherit;font-size:12px;padding:3px 9px;border-radius:99px;border:1px solid tr\
ansparent;background:var(--cfx-fondo-2,rgba(100,116,139,.14));color:inherit;cursor:pointer}.cfxd-chips button.on{border-color:var(--brand,#2563eb);color:var(--brand,#2563eb);font-weight:700}.cfxd-top{\
margin:10px 0 0}.cfxd-usada{margin:8px 0 0;padding:8px 10px;border-radius:12px;font-size:13px;background:var(--cfx-fondo-2,rgba(100,116,139,.14));color:var(--cfx-texto-2,#5b6472)}.cfxd-esc{margin:10px\
 0 0;border-radius:16px;padding:12px;min-height:230px;background:var(--cfx-fondo-2,rgba(100,116,139,.12));display:flex;flex-direction:column;gap:8px;overflow:hidden}.cfxd-tit{font-size:12px;font-weigh\
t:800;letter-spacing:.04em;text-transform:uppercase;color:var(--cfx-texto-2,#5b6472);display:flex;justify-content:space-between;gap:6px}.cfxd-p{opacity:0;transform:scale(.6) translateY(10px);animation\
:cfxdPum .45s cubic-bezier(.2,1.6,.4,1) forwards;max-width:88%;padding:8px 11px;border-radius:14px;font-size:14px;line-height:1.3;overflow-wrap:anywhere}@keyframes cfxdPum{to{opacity:1;transform:none}\
}@media(prefers-reduced-motion:reduce){.cfxd-p,.cfxd-bar i,.cfxd-sello{animation-duration:.01s!important}}.cfxd-izq{align-self:flex-start;background:var(--cfx-tarjeta,#fff);border:1px solid var(--cfx-\
borde,rgba(100,116,139,.3))}.cfxd-der{align-self:flex-end;background:var(--brand,#2563eb);color:var(--brand-ink,#fff)}.cfxd-aviso{align-self:center;max-width:100%;background:#15803d;color:#fff;font-we\
ight:700;text-align:center}.cfxd-fila{align-self:stretch;max-width:100%;background:var(--cfx-tarjeta,#fff);border:1px solid var(--cfx-borde,rgba(100,116,139,.3))}.cfxd-gran{align-self:center;max-width\
:100%;font-size:30px;letter-spacing:4px;text-align:center;background:none;padding:2px}.cfxd-barras{display:flex;align-items:flex-end;gap:6px;height:120px;max-width:100%;align-self:stretch;background:n\
one;padding:0}.cfxd-bar{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:3px;height:100%;font-size:11px;color:var(--cfx-texto-2,#5b6472)}.cfxd-bar i{display:bl\
ock;width:100%;border-radius:6px 6px 2px 2px;background:var(--brand,#2563eb);transform-origin:bottom;transform:scaleY(0);animation:cfxdBar .7s ease-out forwards}@keyframes cfxdBar{to{transform:scaleY(\
1)}}.cfxd-sello{display:inline-block;animation:cfxdPum .4s cubic-bezier(.2,1.6,.4,1) forwards;opacity:0;transform:scale(.3)}.cfxd-ej{font-size:12px;color:var(--cfx-texto-2,#5b6472);text-align:center;m\
argin:6px 0 0}.cfxd-precio{font-weight:800;font-size:18px;margin:10px 0 0;text-align:center}.cfxd-precio small{font-weight:600;font-size:13px;color:var(--cfx-texto-2,#5b6472)}.cfxd-btns{display:grid;g\
ap:8px;margin-top:10px}.cfxd-btns button{width:100%;min-height:46px;border-radius:12px;font:inherit;font-weight:800;cursor:pointer;border:1px solid var(--brand,#2563eb);background:transparent;color:va\
r(--brand,#2563eb);white-space:normal}.cfxd-btns .si{background:var(--brand,#2563eb);color:var(--brand-ink,#fff)}.cfxd-btns .cerrar{border-color:var(--cfx-borde,rgba(100,116,139,.35));color:inherit;fo\
nt-weight:700}.cfxd-btns button:disabled{opacity:.6}.cfxd-err{color:#b91c1c;font-size:13px;min-height:1em;margin:6px 0 0}.cfxk{border:1px dashed var(--brand,#2563eb);border-radius:16px;padding:16px;ma\
rgin:14px auto;max-width:480px;text-align:center;background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,inherit)}.cfxk .ico{font-size:42px;line-height:1}.cfxk h2{margin:6px 0 2px;font-size:19px}.cfx\
k p{margin:4px 0;color:var(--cfx-texto-2,#5b6472)}.cfxk button{width:100%;min-height:46px;border-radius:12px;font:inherit;font-weight:800;margin-top:10px;cursor:pointer;border:0;background:var(--brand\
,#2563eb);color:#fff}.cfxk button+button{background:transparent;color:var(--cfx-marca-tx,var(--brand,#2563eb));border:1px solid var(--brand,#2563eb)}",document.head.appendChild(css2);const DEMO=()=>({
chat:{tit:"Chat con tu cliente",pasos:[["izq",IC("👩 ","usuario")+"Lucía: Hola, ¿tienen la polera en talla M?"],["der","Tú: ¡Sí! Me queda 1 "+IC("😉","cara","en")],["izq",IC("👩 ","usuario")+
"Lucía: Perfecto, la pido ahora"],["aviso",IC("🛒 ","carro")+"Nuevo pedido de Lucía · $12.990"]]},cupones:{tit:"Cupón en el carrito",pasos:[["fila",IC("🏷️ ","etiqueta")+"Creas el cupón VERA\
NO10 (−10%)"],["izq",IC("👩 ","usuario")+"Lucía escribe VERANO10 en su carrito"],["fila","Total: <s>$12.990</s> → <b>$11.691</b>"],["aviso",IC("✅ ","ok","verde")+"Pedido con cupón"]]},sellos:{
tit:"Tarjeta de sellos",pasos:[["fila",IC("🎟️ ","etiqueta")+"Pedro compra y suma un sello"],["gran",'<span class="cfxd-sello">'+IC("☕","taza","solo")+'</span><span class="cfxd-sello" style="ani\
mation-delay:.3s">'+IC("☕","taza","solo")+'</span><span class="cfxd-sello" style="animation-delay:.6s">'+IC("☕","taza","solo")+'</span><span class="cfxd-sello" style="animation-delay:.9s">'+IC("☕",
"taza","solo")+'</span><span class="cfxd-sello" style="animation-delay:1.2s">'+IC("🎁","regalo","solo")+"</span>"],["aviso",IC("🎁 ","regalo")+"¡Completó 5! Su premio lo espera"]]},calificaciones:{
tit:"Calificaciones",pasos:[["fila",IC("📦 ","caja")+"Lucía recibió su pedido"],["gran",'<span class="cfxd-sello">'+IC("⭐","estrella","oro solo")+'</span><span class="cfxd-sello" style="animatio\
n-delay:.25s">'+IC("⭐","estrella","oro solo")+'</span><span class="cfxd-sello" style="animation-delay:.5s">'+IC("⭐","estrella","oro solo")+'</span><span class="cfxd-sello" style="animation-delay:.\
75s">'+IC("⭐","estrella","oro solo")+'</span><span class="cfxd-sello" style="animation-delay:1s">'+IC("⭐","estrella","oro solo")+"</span>"],["izq","“Llegó rápido y bien envuelto. ¡Recomendado!”"],
["aviso",IC("⭐ ","estrella","oro")+"4,9 en tu tienda: más gente se anima a comprar"]]},carrito:{tit:"Recordar carrito",pasos:[["fila",IC("🛒 ","carro")+"Diego dejó 2 productos en el carrito"],["\
fila",IC("🌙 ","luna")+"Pasa la noche…"],["izq",IC("🔔 ","campana")+"“Diego, ¿te olvidaste algo? Tu carrito te espera”"],["aviso",IC("✅ ","ok","verde")+"Diego volvió y compró $25.980"]]},
estadisticas:{tit:"Tus ventas de la semana",pasos:[["barras",[["L",35],["M",55],["M",40],["J",70],["V",95],["S",80],["D",50]]],["fila",IC("🏆 ","trofeo","oro")+"Más vendido: Polera estampada · 18"],
["fila",IC("💰 ","billete")+"Esta semana: $412.000 (+18%)"]]},analisis:{tit:"Para vender más",pasos:[["fila",IC("⚠️ ","alerta","ambar")+"Pedro compraba cada semana y no viene hace 45 días"],["\
der",IC("💬 ","chat")+"“Pedro, te guardamos 10% de descuento”"],["fila",IC("📦 ","caja")+"Taza blanca: 30 días sin ventas → ponla en oferta"],["aviso",IC("✅ ","ok","verde")+"Pedro volvió \
a comprar"]]},equipo:{tit:"Mi equipo",pasos:[["fila",IC("➕ ","mas")+"Camila · vendedora (ve Caja y Pedidos)"],["fila",IC("➕ ","mas")+"Diego · bodega (ve productos y stock)"],["izq",IC("🔒 ","c\
andado")+"Cada uno entra con su cuenta y sus permisos"],["aviso",IC("✅ ","ok","verde")+"Tú ves todo lo que hacen"]]},campanas:{tit:"Campaña automática",pasos:[["fila",IC("📣 ","megafono")+"Ofer\
ta 2x1 programada · viernes 19:00"],["aviso",IC("🔔 ","campana")+"120 clientes recibieron el aviso"],["izq",IC("👩 ","usuario")+"“¡Justo lo que buscaba!”"],["aviso",IC("🛒 ","carro")+"8 pe\
didos esa noche"]]},redes:{tit:"Vender en redes",pasos:[["der",IC("📲 ","celular")+"Tu tienda con foto y ofertas lista para WhatsApp"],["izq",IC("👩 ","usuario")+"Lucía: ¡Quiero el 2x1!"],["fila",
IC("🛍️ ","carro")+"Catálogo para Instagram y Google"],["aviso",IC("🛒 ","carro")+"Pedido directo desde WhatsApp"]]},webhooks:{tit:"Avisos a tu sistema",pasos:[["fila",IC("📦 ","caja")+"Pedid\
o #128 · $25.980"],["fila",IC("🔗 ","enlace")+"Llega firmado a tu planilla o sistema"],["aviso",IC("✅ ","ok","verde")+"Sin copiar nada a mano"]]},medicion:{tit:"Medir anuncios",pasos:[["fila",IC(
"📣 ","megafono")+"Anuncio en Instagram"],["barras",[["Vistas",90],["Visitas",55],["Carrito",30],["Ventas",18]]],["aviso",IC("📊 ","grafico")+"Este anuncio te trajo 5 ventas"]]},dominio:{tit:"Domi\
nio propio",pasos:[["fila",IC("🌐 ","mundo")+"Escriben <b>mitienda.cl</b>"],["der",IC("🏪 ","tienda")+"Llegan directo a tu tienda"],["aviso",IC("✅ ","ok","verde")+"Más confianza, tu propia marca"]]},
reservas:{tit:"Reservas",pasos:[["fila",IC("📅 ","calendario")+"Viernes 18:00 libre"],["izq",IC("👩 ","usuario")+"Lucía reserva a las 18:00"],["aviso",IC("✅ ","ok","verde")+"Queda en tu agenda"]]},
antifalta:{tit:"Anti-falta",pasos:[["fila",IC("📅 ","calendario")+"Pedro reservó y no llegó (2ª vez)"],["fila",IC("🔒 ","candado")+"Ahora debe pagar el abono para reservar"],["izq",IC("💳 ","\
tarjeta")+"Pedro paga $3.000 de abono"],["aviso",IC("✅ ","ok","verde")+"Llega a la hora: tu agenda no pierde plata"]]},espera:{tit:"Lista de espera",pasos:[["fila",IC("📅 ","calendario")+"Sábado: \
todo lleno"],["izq",IC("🔔 ","campana")+"Lucía: “Avísame si se libera una hora”"],["fila",IC("❌ ","no","rojo")+"Diego anula su hora de las 12:00"],["aviso",IC("🔔 ","campana")+"Lucía recib\
e el aviso y la toma"]]},resenas:{tit:"Reseñas en Google",pasos:[["fila",IC("⭐","estrella","oro")+IC("⭐","estrella","oro en")+IC("⭐","estrella","oro en")+IC("⭐","estrella","oro en")+IC("⭐",
"estrella","oro en")+" Lucía calificó su atención"],["izq","“¿Nos ayudas con tu reseña en Google?”"],["der",IC("👍 ","pulgar")+"Lucía la deja en 1 toque"],["aviso",IC("📍 ","pin")+"Más g\
ente te encuentra en Google Maps"]]},portafolio:{tit:"Portafolio",pasos:[["fila",IC("📸 ","camara")+"Subes la foto de tu mejor degradado"],["izq",IC("👀 ","ojo")+"Lucía la ve en tu página de reser\
vas"],["aviso",IC("📅 ","calendario")+"“Quiero ese corte” → reserva"]]},giftcards:{tit:"Gift cards",pasos:[["fila",IC("🎁 ","regalo")+"Ana compra una gift card de $15.000"],["der",IC("📲 ",
"celular")+"Se la regala a su papá con código"],["fila",IC("✂️ ","tijeras")+"Él la canjea en caja"],["aviso",IC("💰 ","billete")+"Venta extra + cliente nuevo"]]},encargos:{tit:"Encargos con a\
bono",pasos:[["izq",IC("👩 ","usuario")+"Lucía: “¿Tienes el casco talla M en rojo?”"],["fila",IC("📦 ","caja")+"No hay: lo anotas como encargo · abona $10.000"],["fila",IC("🚚 ","camion")+
"Encargado al proveedor"],["der",IC("🔔 ","campana")+"“Lucía, llegó tu casco. Saldo $15.000”"],["aviso",IC("💰 ","billete")+"Venta segura: el abono ya está en tu caja"]]},ficha:{tit:"Ficha \
técnica",pasos:[["fila",IC("📋 ","portapapeles")+"Eliges tu plantilla: E-bike"],["fila",IC("⚡ ","rayo")+"Motor Bafang · batería 500 Wh · 120 ciclos · 3.400 km"],["der",IC("🔧 ","herramienta")+
"Lo ves en cada orden de esa bici"],["aviso",IC("🔎 ","lupa")+"La encuentras por serie o patente"]]},tallas:{tit:"Guía de tallas",pasos:[["izq",IC("👩 ","usuario")+"Lucía: “¿Qué talla de bici me \
sirve?”"],["fila",IC("📏 ","regla")+"Pone 165 cm de altura y 76 de entrepierna"],["der",IC("🚲 ","bici")+"Tu talla: S · cuadro ≈ 17″"],["aviso",IC("💰 ","billete")+"Compra segura, sin cam\
bios"]]},ofertas:{tit:"Ofertas con plazo",pasos:[["izq",IC("👨 ","usuario")+"Diego: “Ofrezco $380.000 por la bici usada”"],["fila",IC("⏳ ","arena")+"Tienes 3 días: ✅ aceptar · ❌ rechazar · 🔁 \
contraofertar"],["der",IC("🔁 ","repetir")+"Te la dejo en $420.000"],["izq",IC("✅ ","check")+"Diego acepta desde su link"],["aviso",IC("⌛ ","arena")+"Si nadie responde, vence sola"]]},arriendos:{
tit:"Arriendos",pasos:[["izq",IC("👩 ","usuario")+"Lucía: “¿Tienen bici de ruta para el sábado?”"],["fila",IC("📅 ","calendario")+"Calendario: libre del sáb 10:00 al dom 18:00 · $25.000 + d\
epósito $50.000"],["der",IC("✍️ ","lapiz")+"Firma el contrato con el dedo"],["fila",IC("📸 ","camara")+"Fotos al entregar y al devolver"],["aviso",IC("⏰ ","reloj")+"Si se atrasa: recargo y av\
iso solo"]]},membresia:{tit:"Membresía",pasos:[["fila",IC("🔁 ","repetir")+"Plan 4 cortes al mes · $25.000"],["izq",IC("👨 ","usuario")+"Diego se suscribe"],["fila",IC("✂️ ","tijeras")+"Cort\
e 1 de 4 usado"],["aviso",IC("💰 ","billete")+"Plata segura todos los meses"]]},productos:{tit:"Productos y stock",pasos:[["fila",IC("🧴 ","belleza")+"Pomada mate · stock 8"],["der",IC("💵 ","b\
illete")+"Vendes 1 en la caja con el corte"],["fila",IC("📦 ","caja")+"Stock 7 · te avisamos cuando queden 2"],["aviso",IC("💰 ","billete")+"+$8.990 en la venta"]]},presupuesto:{tit:"Presupuesto \
por link",pasos:[["fila",IC("🔧 ","herramienta")+"Revisaste la bici: cadena $18.000 · pastillas $9.000"],["der",IC("📲 ","celular")+"Le llega el link a Pedro"],["izq",IC("✅ ","ok","verde")+"Cad\
ena: Sí · "+IC("❌","no","rojo en")+" Pastillas: No"],["aviso",IC("✅ ","ok","verde")+"Trabajas solo lo aprobado: total $18.000"]]},aviso_lista:{tit:"Aviso “bici lista”",pasos:[["fila",IC("🚦 ",
"semaforo")+"Mueves la bici de Pedro a “Lista”"],["der",IC("📲 ","celular")+"“Pedro, tu bici está lista "+IC("✅","ok","verde en")+" Total $27.000 · ver detalle "+IC("👉","derecha","en")+
" link”"],["fila",IC("⏳ ","arena")+"Pasan 2 días y no la retira…"],["aviso",IC("🔔 ","campana")+"Le recordamos solo: menos bicis ocupando espacio"]]},mantencion:{tit:"Recordatorio de mantenci\
ón",pasos:[["fila",IC("🔧 ","herramienta")+"Pedro hizo mantención en marzo"],["fila",IC("📅 ","calendario")+"Pasan 4 meses…"],["izq",IC("🔔 ","campana")+"“Pedro, a tu bici le toca mantención\
. Reserva aquí "+IC("👉","derecha","en")+"”"],["aviso",IC("✅ ","ok","verde")+"Pedro vuelve solo: $25.000 más"]]},certificadas:{tit:"Bicis usadas certificadas",pasos:[["fila",IC("🔍 ","lupa")+
"Revisas la Trek usada: 50 de 50 puntos "+IC("✅","ok","verde en")],["fila",IC("📸 ","camara")+"3 fotos · "+IC("🛡️","escudo","en")+" garantía 3 meses · $380.000"],["der",IC("🏷️ ","etiq\
ueta")+"Queda publicada en tu página con su informe"],["izq",IC("📲 ","celular")+"“Hola, me interesa la Trek. ¿Aceptas $350.000?”"],["aviso",IC("💰 ","billete")+"Vendes la bici con confianza\
: trae su “papel”"]]},tradein:{tit:"Parte de pago",pasos:[["fila",IC("🚲 ","bici")+"Pedro trae su Oxford 2021 · buena"],["der",IC("🔄 ","refrescar")+"Calculadora: se vende en $220.000 · arreg\
los $30.000"],["fila",IC("💵 ","billete")+"Ofrécele $135.000 en parte de pago"],["izq",IC("👍 ","pulgar")+"Pedro acepta y se lleva una nueva"],["aviso",IC("✅ ","ok","verde")+"Vendes más y ganas\
 al revenderla"]]},pasaporte:{tit:"Pasaporte de la bici",pasos:[["fila",IC("🪪 ","carnet")+"Le pegas el sticker QR al cuadro de la bici de Pedro"],["fila",IC("🔧 ","herramienta")+"Cada mantención \
queda en su historial"],["izq",IC("🚨 ","alerta","rojo")+"A Pedro le roban la bici: la reporta en 1 toque"],["der",IC("📱 ","celular")+"Alguien escanea el QR: “REPORTADA COMO ROBADA”"],["aviso",
IC("✅ ","ok","verde")+"Bici más segura y Pedro vuelve siempre a tu taller"]]},domicilio:{tit:"Mecánico a domicilio",pasos:[["izq",IC("🏠 ","casa")+"Pedro reserva: “Vengan a mi casa” · Av. Grecia\
 1234"],["fila",IC("🚐 ","camion")+"Visita a domicilio +$5.000"],["fila",IC("🗺️ ","mapa")+"Tu ruta del día: 3 visitas en orden"],["der",IC("📲 ","celular")+"“Pedro, vamos en camino "+IC("🚐",
"camion","en")+"”"],["aviso",IC("✅ ","ok","verde")+"Cobras más y llegas a quien no puede venir"]]},garantias:{tit:"Garantías",pasos:[["fila",IC("🎉 ","chispa")+"Entregas la bici de Pedro: "+IC(
"🛡️","escudo","en")+" Garantía 3 meses del trabajo"],["der",IC("📲 ","celular")+"“Pedro, tu garantía vale hasta el 16/02”"],["izq",IC("😟 ","triste")+"Al mes suena el cambio: Pedro toca\
 "+IC("🛡️","escudo","en")+" Usar mi garantía"],["fila",IC("🔔 ","campana")+"Te llega el aviso y lo resuelves"],["aviso",IC("✅ ","ok","verde")+"El cliente confía y vuelve a tu taller"]]},acuerdo:{
tit:"Acuerdo de pago firmado",pasos:[["fila",IC("📝 ","lapiz")+"Juan te debe $90.000: arma 3 cuotas de $30.000, una al mes"],["der",IC("📲 ","celular")+"“Juan, revisa y acepta tu acuerdo de pago”"],
["izq",IC("✍️ ","lapiz")+"Juan escribe su nombre y toca Acepto"],["fila",IC("✅ ","ok","verde")+"Acuerdo firmado el 17/11 con su calendario"],["aviso",IC("🤝 ","conexion")+"Sin “yo no acordé es\
o”: queda todo por escrito"]]},contador:{tit:"Link para el contador",pasos:[["fila",IC("🧮 ","calculadora")+"Activas el link del contador"],["der",IC("📲 ","celular")+"Se lo mandas una vez por W\
hatsApp"],["izq",IC("📊 ","grafico")+"Tu contador ve ventas, gastos y cobros de cada mes"],["fila",IC("⬇️ ","bajar")+"Baja la planilla para Excel"],["aviso",IC("✅ ","ok","verde")+"Nada de pant\
allazos ni fotos de cuadernos"]]},escalonado:{tit:"Cobranza escalonada",pasos:[["fila",IC("📅 ","calendario")+"María lleva 3 días atrasada → mensaje "+IC("😊","cara","en")+" amable"],["fila",IC(
"📅 ","calendario")+"A los 10 días → "+IC("😐","triste","en")+" neutral"],["fila",IC("📅 ","calendario")+"A los 25 días → "+IC("😠","triste","en")+" firme (con respeto y en horario)"],["\
der",IC("💬 ","chat")+"Tú solo tocas Enviar: el tono lo elige la app"],["aviso",IC("💰 ","billete")+"Cobras más sin pelear"]]},gastos_fijos:{tit:"Gastos fijos automáticos",pasos:[["fila",IC("🔁\
 ","repetir")+"Arriendo $250.000 · día 5 de cada mes"],["fila",IC("🔁 ","repetir")+"Luz $35.000 · día 20"],["izq",IC("📅 ","calendario")+"Llega el 5: el arriendo ya está anotado en tu caja"],
["aviso",IC("✅ ","ok","verde")+"Tu balance del mes siempre cuadra"]]},destacar:{tit:"Destacado en el mapa",pasos:[["fila",IC("⭐ ","estrella","oro")+"Tu estacionamiento sale con borde dorado"],["iz\
q",IC("🔎 ","lupa")+"Quien busca cerca lo ve primero en la lista"],["der",IC("📲 ","celular")+"“Reservé tu lugar para mañana”"],["aviso",IC("💰 ","billete")+"Más reservas con el mismo luga\
r"]]},acceso:{tit:"Control de acceso con QR",pasos:[["izq",IC("🚗 ","auto")+"Llega Pedro con su reserva"],["fila",IC("📷 ","camara")+"Escaneas su pase QR"],["fila",IC("✅ ","ok","verde")+"VIGENTE\
 · patente ABCD12 · hasta las 18:00"],["fila",IC("🕐 ","reloj")+"Entrada 09:02 · Salida 17:45 anotadas"],["aviso",IC("🔒 ","candado")+"Nadie entra sin reserva"]]},descuentos:{tit:"Descuento por\
 estadía larga",pasos:[["fila",IC("🏷️ ","etiqueta")+"Desde 5 días: 10 % menos"],["izq",IC("🔎 ","lupa")+"Ana ve “-10 % reservando 5 días o más”"],["der",IC("✅ ","ok","verde")+"Reserva\
 7 días en vez de 3"],["aviso",IC("💰 ","billete")+"Lugar ocupado más tiempo"]]},suscripciones:{tit:"Compras recurrentes",pasos:[["fila",IC("🔁 ","repetir")+"Ana · 1 kg de café cada 15 días · $1\
2.000"],["izq",IC("🔔 ","campana")+"“Mañana toca tu compra: $12.000”"],["fila",IC("📅 ","calendario")+"Llega el día: se crea solo y "+IC("⚡","rayo","en")+" se cobra con su tarjeta"],["avis\
o",IC("💰 ","billete")+"$24.000 al mes seguros, sin pedirlos"]]},courier:{tit:"Courier Chilexpress",pasos:[["fila",IC("📦 ","caja")+"Pedido de Ana · despacho a Temuco"],["der",IC("💲 ","pesos")+
"Cotizas: Express $5.990 · Día hábil $4.990"],["aviso",IC("🏷️ ","etiqueta")+"Etiqueta lista para imprimir"],["izq",IC("🚚 ","camion")+"A Ana le llega su código de seguimiento"]]},mercadolibre:{
tit:"Mercado Libre",pasos:[["fila",IC("🛒 ","carro")+"Vendiste 2 × Polera en Mercado Libre"],["aviso",IC("📦 ","caja")+"Tu stock baja solo: 10 → 8"],["der",IC("✏️ ","lapiz")+"Cambias el sto\
ck en la Caja"],["aviso",IC("✅ ","ok","verde")+"Mercado Libre se actualiza solo"]]},proveedores:{tit:"Stock mínimo y proveedores",pasos:[["fila",IC("📦 ","caja")+"Harina: mínimo 10 · quedan 4"],
["aviso",IC("⚠️ ","alerta","ambar")+"Bajó de su mínimo"],["der",IC("💬 ","chat")+"“Hola Don Juan, necesito: 16 × Harina, 12 × Azúcar”"],["aviso",IC("✅ ","ok","verde")+"Pedido al prove\
edor en 1 toque"]]},sucursales:{tit:"Sucursales y bodegas",pasos:[["fila",IC("🏬 ","tienda")+"Centro: 12 · Mall: 5 · Bodega: 30"],["izq",IC("🛒 ","carro")+"Venta en la Caja del Mall → baja solo \
ahí"],["fila","⇄ Mover 10 de Bodega a Mall"],["aviso",IC("✅ ","ok","verde")+"Sabes qué hay en cada local"]]},otro_negocio:{tit:"Barbería + Spa",pasos:[["fila",IC("💈 ","tijera")+"Barbería El \
Filo · tu Premium y tus módulos"],["izq",IC("🌿 ","hoja")+"Abres Spa Armonía con el mismo correo"],["fila",IC("🔀 ","repetir")+"Cambias entre los dos con un toque"],["aviso",IC("🧩 ","apps")+
"Los módulos sirven para los dos: pagas una sola vez"]]},estudio:{tit:"Estudio de contenido",pasos:[["fila",IC("🎯 ","diana")+"Objetivo: "+IC("💰","billete","en")+" Vender · Instagram"],["der",IC(
"🎣 ","anzuelo")+"“Estás perdiendo plata por esto: el freno chilla”"],["fila",IC("🎬 ","video")+"Guión por segundos · copy · #hashtags · "+IC("📋","portapapeles","en")+" Copiar"],["avis\
o",IC("📊 ","grafico")+"Tus reels de los viernes 19:00 rinden ▲ 140 %"]]},promos:{tit:"Promo destacada",pasos:[["fila",IC("📣 ","megafono")+"“2x1 en cortes este jueves” + foto"],["izq",IC("📱\
 ","celular")+"Tus clientes la ven al abrir la app"],["barras",[["Vieron",80],["Tocaron",35]]],["aviso",IC("✅ ","ok","verde")+"28 la vieron · 12 la tocaron"]]},ganancias:{tit:"Ganancias y ocupación",
pasos:[["fila",IC("📊 ","grafico")+"Noviembre: $186.000 · 42 reservas"],["fila",IC("📈 ","tendencia")+"Ocupación: Lugar centro 78 % · Lugar casa 35 %"],["fila",IC("📅 ","calendario")+"Tu mejo\
r día: viernes"],["aviso",IC("⬇️ ","bajar")+"Planilla para Excel con un toque"]]},plan_mant:{tit:"Plan de mantención",pasos:[["fila",IC("🔁 ","repetir")+"Plan Rodador · $15.000 al mes · 1 mant\
ención + 10% en repuestos"],["izq",IC("🚲 ","bici")+"Pedro se suscribe y paga 3 meses"],["fila",IC("🔧 ","herramienta")+"Trae la bici: "+IC("✅","ok","verde en")+" Usar el plan · total -10%"],[
"der",IC("📲 ","celular")+"“Pedro, tu plan vence el 16/02: ¿lo renovamos?”"],["aviso",IC("💰 ","billete")+"Plata segura cada mes y Pedro vuelve siempre"]]},stock:{tit:"Repuestos y stock",pasos:[
["fila",IC("⛓️ ","enlace")+"Cadena 11v · stock 3"],["der",IC("🔧 ","herramienta")+"La usas en la orden de Pedro"],["fila",IC("📦 ","caja")+"Stock 2 · quedan pocas"],["izq",IC("📲 ","celula\
r")+"Pedido listo a tu proveedor: 5 cadenas 11v"],["aviso",IC("✅ ","ok","verde")+"Nunca te quedas sin repuestos"]]},agenda_redes:{tit:"Reservas desde tus redes",pasos:[["izq",IC("📲 ","celular")+"\
Instagram: “¿Tienes hora hoy?”"],["der",IC("🤖 ","bot")+"Respuesta lista: “Reserva aquí "+IC("👉","derecha","en")+" tu link”"],["fila",IC("📅 ","calendario")+"Reserva hecha en 30 segun\
dos"],["aviso",IC("✅ ","ok","verde")+"Sin contestar uno por uno"]]},cuentas_pagar:{tit:"Cuentas por pagar",pasos:[["fila",IC("📤 ","subir")+"Distribuidora Sur · $120.000 · vence el 30"],["aviso",
IC("🔔 ","campana")+"“Vence en 3 días”"],["fila",IC("✅ ","ok","verde")+"Pagar → "+IC("🏦","banco","en")+" Transferencia"],["aviso",IC("💰 ","billete")+"Queda como gasto en tu caja"]]},fechas:{
tit:"Campañas de temporada",pasos:[["fila",IC("📅 ","calendario")+"Eliges: Día de la Madre · tu 15% de descuento"],["izq",IC("👥 ","usuarios")+"A quién: 34 clientes que hace tiempo no vienen"],
["der",IC("📲 ","celular")+"Les llega al teléfono y al abrir la app"],["aviso",IC("💰 ","billete")+"6 compraron · $84.000 vendidos (ejemplo)"]]},cierre_caja:{tit:"Caja: abrir y cerrar",pasos:[["\
fila",IC("🔓 ","candado")+"Abriste la caja con $20.000"],["fila",IC("➕ ","mas")+"Ventas $85.000 · "+IC("➕","mas","en")+" Abonos $30.000 · "+IC("➖","menos","en")+" Gastos $15.000"],["fila",IC(
"🧮 ","calculadora")+"Debería haber $120.000 · contaste $118.000"],["aviso",IC("⬇️ ","bajar")+"Faltan $2.000 · queda anotado"]]},aviso_vence:{tit:"Aviso de vencimiento",pasos:[["fila",IC("📅 ",
"calendario")+"La cuota de María vence mañana"],["der",IC("🔔 ","campana")+"“Tu pago vence mañana: $25.000 · paga desde tu link”"],["izq",IC("💳 ","tarjeta")+"María sube su comprobante"],
["aviso",IC("✅ ","ok","verde")+"Cobraste sin escribir nada"]]},tarifas:{tit:"Tarifa fin de semana y noche",pasos:[["fila",IC("🌙 ","luna")+"Sábado y domingo +20 % · noche −10 %"],["izq",IC("🚗\
 ","auto")+"Ana reserva el sábado 4 horas"],["fila",IC("💲 ","pesos")+"$2.000 → $2.400 la hora"],["aviso",IC("💰 ","billete")+"Ganas más cuando más te buscan"]]},frecuentes:{tit:"Clientes fre\
cuentes",pasos:[["fila",IC("🥇 ","trofeo","oro")+"Pedro · 12 reservas · $186.000"],["fila",IC("🎁 ","regalo")+"Premio: 10 % menos desde la 3.ª reserva"],["izq",IC("🔁 ","repetir")+"“¡Me sale \
más barato aquí!”"],["aviso",IC("✅ ","ok","verde")+"Pedro vuelve siempre contigo"]]},calendario:{tit:"Cerrar fechas",pasos:[["fila",IC("⛔ ","prohibido","rojo")+"Cerrado del 20/12 al 05/01 · va\
caciones"],["izq",IC("🔎 ","lupa")+"Ana ve las fechas cerradas en la ficha"],["aviso",IC("✅ ","ok","verde")+"Nadie reserva cuando no estás"]]},avisame:{tit:"Lista de espera",pasos:[["fila",IC("🚗\
 ","auto")+"Tu lugar mensual está ocupado"],["izq",IC("🔔 ","campana")+"3 personas: “Avísame cuando se libere”"],["fila",IC("✅ ","ok","verde")+"Lo marcas Disponible"],["aviso",IC("📲 ","ce\
lular")+"Les llega el aviso y lo arriendan al tiro"]]},recordatorios:{tit:"Recordatorios",pasos:[["fila",IC("📅 ","calendario")+"Mañana 18:00 · Lucía"],["izq",IC("🔔 ","campana")+"“Lucía, te es\
peramos mañana a las 18:00”"],["aviso",IC("✅ ","ok","verde")+"Menos clientes que olvidan venir"]]}});function escena(clave,nombre,detalle){const g=DEMO()[clave]||{tit:nombre,pasos:[["fila",esc(detalle||
nombre)],["aviso",IC("✅ ","ok","verde")+"Listo para usar en tu negocio"]]};let ms=250;const html=g.pasos.map(([k,v])=>{const d="animation-delay:"+ms+"ms";if(ms+=750,k==="barras"){const max=Math.max(
...v.map(b=>b[1]));return'<div class="cfxd-p cfxd-barras" style="'+d+'">'+v.map((b,i)=>'<div class="cfxd-bar"><i style="height:'+Math.round(b[1]*100/max)+"%;animation-delay:"+(ms-600+i*120)+'ms"></i>'+
b[0]+"</div>").join("")+"</div>"}return'<div class="cfxd-p cfxd-'+k+'" style="'+d+'">'+v+"</div>"}).join("");return{html:'<div class="cfxd-tit"><span>'+esc(g.tit)+"</span><span>Ejemplo</span></div>"+html,
ms:ms+1400}}function noPrendido(){const t="Esta opción no está disponible.";return window.CFX_AVISO?window.CFX_AVISO(t,{tipo:"info"}):aviso(t),!0}const DE={pago:"pagado",prueba:"prueba gratis",regalo:"\
regalo",campana:"oferta gratis",cupon:"cupón",transicion:"regalo de bienvenida",referido:"por invitar"},porQue=(D,m)=>IC("✅ ","ok","verde")+(D.activo?m.plan?"Incluido en tu Premium":m.vende?"Lo tie\
nes activo · "+(DE[m.origen]||DE.pago)+(m.siempre?" para siempre":m.hasta?" hasta el "+fecha(m.hasta):""):"Incluido gratis para todos":"Activo en tu app");async function probar(clave,o){o=o||{};let D=o.
datos;if(!D)try{D=await o.rpc("cfx_modulos_tienda")}catch{D=null}if(!D)return noPrendido();const pack=(D.packs||[]).find(p=>p.clave===clave),prox=!pack&&!(D.modulos||[]).some(m=>m.clave===clave)&&(D.proximos||
[]).find(m=>m.clave===clave),mod=prox?{clave,nombre:prox.nombre,detalle:prox.detalle}:(D.modulos||[]).find(m=>m.clave===clave),x=pack||mod;if(!x)return noPrendido();const lista=pack?pack.modulos.map(k=>D.
modulos.find(m=>m.clave===k)||{clave:k,nombre:k,detalle:""}):[mod],activo=pack?lista.every(m=>m.activo):mod.activo,sinPlan=!D.activo&&!pack&&!!window.CFX_MODULOS_TIENDA.puede&&!window.CFX_MODULOS_TIENDA.
puede(clave),puedeProbar=!activo&&!prox&&puedePrueba(D,pack||mod,!!pack),usada=!activo&&!prox&&D.dueno&&(pack?D.prueba_pack:mod.prueba_usada&&!mod.plan),d=document.createElement("dialog");d.className=
"cfxd",d.innerHTML='<div tabindex="-1" autofocus><button type="button" class="cfxd-x" data-x aria-label="Cerrar">'+IC("✕","cerrar","solo")+"</button>"+(prox?'<span class="cfxm-tag">'+IC("🔜 ","rel\
oj")+esc(falta(prox))+"</span>":"")+(!pack&&!activo&&esNuevo(mod)?'<span class="cfxm-tag">🆕 Nuevo</span>':"")+"<h2>"+esc(x.nombre)+'</h2><p class="cfxd-sub">'+esc(x.detalle)+"</p>"+(pack?'<div clas\
s="cfxd-chips">'+lista.map((m,i2)=>'<button type="button" data-i="'+i2+'">'+esc(m.nombre)+"</button>").join("")+"</div>":"")+(puedeProbar?'<div class="cfxd-btns cfxd-top"><button type="button" class="\
si" data-gratis>'+IC("🎁 ","regalo")+"Probar "+diasDe(D,pack?null:mod)+" días gratis</button></div>":"")+(usada?'<p class="cfxd-usada">'+USADA+"</p>":"")+'<div class="cfxd-esc" aria-live="polite"><\
/div><p class="cfxd-ej">'+IC("▶️ ","play")+'Ejemplo con datos inventados: no usa ni cambia nada de tu negocio. <a href="#" data-otra>Ver otra vez</a></p>'+(activo&&!pack?'<p class="cfxd-esta">'+(sinPlan?
IC("🔒 ","candado")+"Viene con la versión Pro":porQue(D,mod))+"</p>":x.precio?'<p class="cfxd-precio">'+pesos(x.precio)+"<small>/mes</small>"+(x.lista>x.precio?'<span class="cfxm-antes">'+pesos(x.lista)+
"</span>":"")+"</p>"+(!pack&&mod.lanzamiento&&mod.lanzamiento.hasta&&!mod.temporada?'<p class="cfxd-sub" style="text-align:center">'+IC("🚀 ","cohete")+"Precio de lanzamiento hasta el "+fecha(mod.lanzamiento.
hasta)+"</p>":""):"")+(pack||!D.activo?"":TRATO(mod))+(prox&&prox.precio?'<p class="cfxd-precio">'+PXPRE(prox)+"</p>":"")+'<div class="cfxd-btns">'+(prox?btnAvisame(prox):x.nota&&!activo?PRONTO(x)+'<b\
utton type="button" class="si" disabled>'+IC("🔜 ","reloj")+"Pronto</button>":activo?"":D.dueno&&!pack&&mod.regalo&&mod.regalo_meses?'<button type="button" class="si" data-regalo>'+IC("🎁 ","regal\
o")+"Activar gratis "+mod.regalo_meses+(mod.regalo_meses===1?" mes":" meses")+"</button>":D.dueno?'<button type="button" class="'+(puedeProbar?"":"si")+'" data-comprar>Comprar</button>':'<p class="cfx\
d-sub" style="text-align:center">Pídele al dueño del negocio que lo active en '+IC("🧩","apps","en")+" Módulos.</p>")+'<button type="button" class="cerrar" data-x>Cerrar</button></div><p class="c\
fxd-err"></p></div>',document.body.appendChild(d);const esc_=d.querySelector(".cfxd-esc");let i=0,t=null;const ver=n=>{i=n,clearTimeout(t);const m=lista[i],e=escena(m.clave,m.nombre,m.detalle);esc_.innerHTML=
e.html,d.querySelectorAll(".cfxd-chips button").forEach(b=>b.classList.toggle("on",+b.dataset.i===i)),lista.length>1&&(t=setTimeout(()=>ver((i+1)%lista.length),e.ms))},cerrar=()=>{clearTimeout(t);try{
d.close()}catch{}d.remove()};d.addEventListener("cancel",ev=>{ev.preventDefault(),cerrar()}),d.addEventListener("click",async ev=>{if(ev.target===d||ev.target.closest("[data-x]"))return cerrar();if(ev.
target.closest("[data-otra]"))return ev.preventDefault(),ver(i);const c=ev.target.closest("[data-i]");if(c)return ver(+c.dataset.i);const av=ev.target.closest("[data-avisame]");if(av){await avisame(o.
rpc,prox,av)&&o.datos&&o.alCambiar&&o.alCambiar();return}const rg=ev.target.closest("[data-regalo]");if(rg){await activarRegalo(o.rpc,x.clave,rg)&&(cerrar(),o.alCambiar&&o.alCambiar());return}if(ev.target.
closest("[data-comprar]")){cerrar(),window.CFX_PAGOS&&window.CFX_PAGOS.abrir({rpc:o.rpc,producto:producto(D,x),alPagar:()=>o.alCambiar&&o.alCambiar()});return}const g=ev.target.closest("[data-gratis]");
if(g){g.disabled=!0;try{const r=await o.rpc("cfx_modulo_probar",{p_item:x.clave});aviso("🎁 ¡Listo! Gratis hasta el "+fecha(r.hasta)),cerrar(),o.alCambiar&&o.alCambiar()}catch(e){window.CFX_ERRORES&&
CFX_ERRORES.falla(e,"modulos"),g.disabled=!1,d.querySelector(".cfxd-err").textContent=e&&e.message||String(e)}}});try{d.showModal()}catch{d.setAttribute("open","")}return ver(0),d}async function candado(el,clave,o){
o=o||{};let D=null;try{D=await o.rpc("cfx_modulos_tienda")}catch{return!1}const m=D&&D.activo&&(D.modulos||[]).find(x=>x.clave===clave&&x.vende);if(!m||m.activo)return!1;el.innerHTML='<div class="cfxk\
"><div class="ico">'+IC("🧩","apps","solo")+"</div><h2>"+esc(m.nombre)+"</h2><p>"+esc(m.detalle)+"</p><p><b>Este módulo no está activo en tu negocio.</b></p>"+(m.nota?PRONTO(m):"")+(m.prueba_usada&&
D.dueno?'<p class="cfxd-usada">'+USADA+"</p>":"")+(puedePrueba(D,m)?'<button type="button" data-gratis>'+IC("🎁 ","regalo")+"Probar "+diasDe(D,m)+" días gratis</button> ":"")+'<button type="button"\
 data-demo>'+IC("▶️ ","play")+(m.prueba_usada&&!m.nota?"Ver y comprar":"Ver demo")+"</button></div>",el.querySelector("[data-demo]").onclick=()=>probar(clave,Object.assign({},o,{datos:D}));const g=el.
querySelector("[data-gratis]");return g&&(g.onclick=async()=>{await activarPrueba(o.rpc,clave,g)&&(o.alCambiar?o.alCambiar():location.reload())}),!0}const puede=(window.CFX_MODULOS_TIENDA||{}).puede;window.
CFX_MODULOS_TIENDA=Object.assign({montar,probar,candado,prueba,demo:escena},puede?{puede}:{})})();
