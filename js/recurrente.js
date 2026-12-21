/* Copia reducida: se edita en centromando/nucleo/recurrente.js */
(function(){"use strict";const IC=(e,n,c)=>window.CodeFixIconos?window.CodeFixIconos.ic(n,c):e,esc=window.CFX_ESC||(s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quo\
t;","'":"&#39;"})[c])),D=()=>window.CFX_DIALOGO||{avisar:async()=>{},confirmar:async()=>!1,pedir:async()=>null},aviso=t=>window.CFX_AVISO?window.CFX_AVISO(t):D().avisar(t),plata=n=>"$"+Math.round(Number(
n)||0).toLocaleString("es-CL"),fecha=d=>d?new Date(String(d).length===10?d+"T12:00:00":d).toLocaleDateString("es-CL",{day:"numeric",month:"short"}):"",hoy=()=>{const d=new Date;return d.getFullYear()+
"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")},wa=t=>{let d=String(t||"").replace(/\D/g,"");return d.length===9&&d[0]==="9"?d="56"+d:d.length===8&&(d="569"+d),/^\d{10,15}$/.
test(d)?d:""},CADA=[7,14,15,30,60,90,180,365],cadaTxt=n=>n===7?"cada semana":n===14?"cada 2 semanas":n===30?"cada mes":n===365?"cada año":"cada "+n+" días",TIPO=t=>window.CFX_TIPO&&CFX_TIPO.TIPOS[t]?
CFX_TIPO.TIPOS[t].ico:"",CSS=".cfx-rc{display:grid;gap:10px}.cfx-rc p{margin:2px 0}.cfx-rc h3{margin:8px 0 2px}.cfx-rc-k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cfx-rc-k>di\
v{background:var(--cfx-campo);border-radius:var(--cfx-radio-chico,10px);padding:8px}.cfx-rc-k b{display:block;font-size:18px}.cfx-rc-c{border:1px solid var(--cfx-borde);border-radius:var(--cfx-radio,1\
4px);padding:10px;display:grid;gap:4px;overflow-wrap:anywhere}.cfx-rc-b{display:flex;gap:6px;flex-wrap:wrap}.cfx-rc-b button{flex:0 1 auto}.cfx-rc-row{display:flex;gap:8px;flex-wrap:wrap;align-items:e\
nd}.cfx-rc-row>*{flex:1 1 120px;min-width:0}.cfx-rc-l{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.cfx-rc-l>.n{flex:2 1 150px;min-width:0}.cfx-rc-l>.p{flex:1 1 90px;min-width:0}.cfx-rc-l>.c\
{flex:0 0 64px;width:64px}.cfx-rc-mal{color:var(--cfx-mal)}.cfx-rc-ok{color:var(--cfx-ok)}.cfx-rc-sut{color:var(--cfx-texto-2);font-size:13px}.cfx-rc-f{display:grid;gap:6px;border:1px dashed var(--cfx\
-borde);border-radius:var(--cfx-radio,14px);padding:10px}.cfx-rc-f label{font-weight:600;font-size:14px}.cfx-rc-f input,.cfx-rc-f select{width:100%;box-sizing:border-box}.cfx-rc details summary{cursor\
:pointer;font-weight:600}";function estilo(){if(!document.getElementById("cfx-rc-css")){const s=document.createElement("style");s.id="cfx-rc-css",s.textContent=CSS,document.head.appendChild(s)}}const lineas=x=>(x.
items||[]).map(l=>(l.cant>1?l.cant+" × ":"")+TIPO(l.tipo)+" "+l.nombre).join(", "),volver=id=>{try{const u=new URL(location.href);return u.searchParams.set("cfx_rec",id),u.toString()}catch{return null}},
r1=async(rpc,f,a)=>{const r=await rpc(f,a);if(r&&r.ok===!1)throw new Error(r.error||"No se pudo");return r};async function montar(z,o){o=o||{},estilo();const rpc=o.rpc;z.innerHTML='<p class="cfx-rc-su\
t">Cargando…</p>';let d,cli=[],prods=[];try{[d,cli,prods]=await Promise.all([r1(rpc,"cfx_recurrente_lista"),o.clientes?o.clientes().catch(()=>[]):[],o.productos?o.productos().catch(()=>[]):[]])}catch(e){
window.CFX_ERRORES&&CFX_ERRORES.falla(e,"recurrente"),z.innerHTML='<p class="cfx-rc-mal">'+IC("⚠️ ","alerta","ambar")+esc(e.message||e)+"</p>";return}cli=cli||[],prods=(prods||[]).filter(p=>p&&p.nombre);
try{const id=new URL(location.href).searchParams.get("cfx_rec");id&&await rpc("cfx_recurrente_revisar",{p_id:id})}catch{}const L=d.items||[],R=d.resumen||{},sinMod=!d.puede,resumen='<div class="cfx-rc\
-k"><div>'+IC("💰 ","billete")+"Al mes<b>"+plata(R.al_mes)+"</b></div><div>"+IC("🔁 ","repetir")+"Activas<b>"+(R.activas||0)+"</b></div><div>"+IC("✅ ","ok","verde")+"Cobrado este mes<b>"+plata(R.
cobrado_mes)+"</b></div><div>"+IC("⏳ ","arena")+"Por cobrar<b>"+plata(R.por_cobrar)+"</b></div></div>"+((R.proximas||[]).length?"<details open><summary>"+IC("📅 ","calendario")+"Próximas (30 días)\
</summary>"+R.proximas.map(p=>"<p>"+esc(fecha(p.fecha))+" · "+esc(p.nombre)+" · "+plata(p.total)+"</p>").join("")+"</details>":""),tarjeta=x=>{const pe=x.pendiente;return'<div class="cfx-rc-c" data-\
id="'+esc(x.id)+'"><b>'+esc(x.nombre)+" · "+plata(x.total)+'</b><span class="cfx-rc-sut">'+esc(lineas(x))+"</span><span>"+(x.activa?IC("📅 ","calendario")+esc(cadaTxt(x.cada))+" · próximo "+esc(fecha(
x.proxima))+(x.aviso?" · "+IC("🔔","campana","en")+" "+x.aviso+" d antes":""):IC("⏸️ ","pausa")+"Pausada · "+esc(cadaTxt(x.cada)))+(x.auto?' · <b class="cfx-rc-ok">'+IC("⚡ ","rayo")+"Automá\
tico</b>":"")+(x.entrega==="despacho"?" · "+IC("🚚","camion","en"):"")+"</span>"+(pe?"<span>"+IC("⏳ ","arena")+"Por cobrar "+plata(pe.monto)+" ("+esc(fecha(pe.fecha))+")"+(pe.ref?" · en su pedido":
"")+"</span>":"")+(x.error?'<span class="cfx-rc-mal">'+IC("⚠️ ","alerta","ambar")+esc(x.error)+"</span>":"")+'<div class="cfx-rc-b">'+(pe&&!pe.ref?'<button type="button" class="small" data-a="cobr\
ar">'+IC("📲 ","celular")+'Cobrar</button><button type="button" class="small alt" data-a="pagado">'+IC("✅ ","ok","verde")+"Pagado</button>":"")+(sinMod?"":'<button type="button" class="small alt" \
data-a="estado">'+(x.activa?IC("⏸️ ","pausa")+"Pausar":IC("▶️ ","play")+"Seguir")+'</button><button type="button" class="small alt" data-a="editar">'+IC("✏️ ","lapiz")+"Editar</button>")+(!sinMod&&
d.mp&&x.activa&&!x.auto?'<button type="button" class="small alt" data-a="auto">'+IC("⚡ ","rayo")+"Cobro automático</button>":"")+'<button type="button" class="small alt" data-a="borrar" aria-label=\
"Borrar">🗑️</button></div>'+((x.historial||[]).length?"<details><summary>"+IC("🧾 ","recibo")+"Historial ("+x.veces+")</summary>"+x.historial.map(h=>'<p class="cfx-rc-sut">'+esc(fecha(h.fecha))+
" · "+plata(h.monto)+" · "+(h.estado==="pagado"?IC("✅","ok","verde en")+" "+(h.medio==="auto"?IC("⚡","rayo","en")+" automático":h.medio==="manual"?"a mano":h.medio==="flow"?IC("💳","tarjeta",
"en")+" Webpay":IC("⚡","rayo","en")+" Mercado Pago"):h.estado==="fallo"?IC("⚠️","alerta","ambar en")+" no se pudo":IC("⏳","arena","en")+" pendiente")+"</p>").join("")+"</details>":"")+"</div>"};
z.innerHTML='<div class="cfx-rc"><p class="cfx-rc-sut">Lo que tu cliente compra fijo (productos, servicios o accesos): le avisamos antes, el día que toca se crea solo y se cobra.</p>'+(sinMod?"<p>"+IC(
"🧩 ","apps")+"Es un módulo: pruébalo gratis o actívalo."+(L.length?" Tus compras recurrentes siguen aquí, en pausa hasta activarlo.":"")+'</p><button type="button" class="ok" data-a="probar">'+
IC("▶️ ","play")+"Probar módulo</button>":"")+(L.length?resumen:"")+(sinMod?"":'<button type="button" class="ok" data-a="nueva" style="width:100%">'+IC("➕ ","mas")+"Nueva compra recurrente</but\
ton><div data-form hidden></div>")+"<h3>Tus compras recurrentes</h3>"+(L.length?L.map(tarjeta).join(""):'<p class="cfx-rc-sut">Aún no tienes. Ej.: 1 kg de café cada 15 días, un corte cada mes, la mant\
ención cada 6 meses.</p>')+"</div>";const caja=z.firstChild,form=caja.querySelector("[data-form]"),recargar=()=>montar(z,o);function abrirForm(x){x=x||{},form.hidden=!1;const optC=cli.length?'<label \
for="rcCli">Cliente</label><select id="rcCli" name="cliente"><option value="">Escribir nombre…</option>'+cli.map((c,i)=>'<option value="'+i+'"'+(x.cuenta&&c.cuenta===x.cuenta?" selected":"")+">"+esc(
c.nombre)+"</option>").join("")+"</select>":"",optP='<option value="">'+(o.conClave?"Elige…":"Escribir…")+"</option>"+prods.map((p,i)=>'<option value="'+i+'">'+esc(p.nombre)+" · "+plata(p.precio)+
"</option>").join(""),linea=l=>{l=l||{};const i=l.clave!=null?prods.findIndex(p=>String(p.clave)===String(l.clave)):-1;return'<div class="cfx-rc-l" data-l>'+(prods.length?'<select class="n" name="prod\
ucto" aria-label="Producto">'+optP.replace('value="'+i+'"','value="'+i+'" selected')+"</select>":"")+(o.conClave?"":'<input class="n" data-nom maxlength="80" placeholder="Qué (ej. Corte de pelo)" aria\
-label="Qué" value="'+esc(i>=0?"":l.nombre||"")+'"'+(i>=0?" hidden":"")+'><input class="p" data-pre type="number" min="0" inputmode="numeric" placeholder="Precio" aria-label="Precio" value="'+(i>=0||
l.precio==null?"":l.precio)+'"'+(i>=0?" hidden":"")+">")+'<input class="c" data-cant type="number" min="1" max="99" value="'+(l.cant||1)+'" aria-label="Cantidad"></div>'},cada=x.cada||30,otro=!CADA.includes(
cada);form.innerHTML='<div class="cfx-rc-f"><b>'+(x.id?IC("✏️ ","lapiz")+"Editar":IC("➕ ","mas")+"Nueva")+" compra recurrente</b>"+optC+'<div class="cfx-rc-row"><div data-libre><label for="rcNom\
">Nombre del cliente</label><input id="rcNom" maxlength="80" value="'+esc(x.nombre||"")+'"></div><div><label for="rcWa">WhatsApp</label><input id="rcWa" inputmode="tel" maxlength="16" placeholder="+56\
 9…" value="'+esc(x.whatsapp||"")+'"></div></div><label>¿Qué compra?</label><div data-ls>'+((x.items||[]).length?x.items.map(linea).join(""):linea())+'</div><button type="button" class="small alt"\
 data-a="linea">Agregar otro</button><div class="cfx-rc-row"><div><label for="rcCada">Cada</label><select id="rcCada" name="cada">'+CADA.map(n=>'<option value="'+n+'"'+(n===cada?" selected":"")+">"+esc(
cadaTxt(n))+"</option>").join("")+'<option value="otro"'+(otro?" selected":"")+'>Otro…</option></select><input id="rcDias" type="number" min="7" max="365" placeholder="Días (7 a 365)" aria-label="Días\
" value="'+(otro?cada:"")+'"'+(otro?"":" hidden")+'></div><div><label for="rcDesde">Primera vez</label><input id="rcDesde" type="date" min="'+hoy()+'" value="'+esc(x.proxima&&x.proxima>=hoy()?x.proxima:
hoy())+'"></div><div><label for="rcAv">'+IC("🔔 ","campana")+'Avisar</label><select id="rcAv" name="aviso">'+[[0,"Sin aviso"],[1,"1 día antes"],[2,"2 días antes"],[3,"3 días antes"],[7,"1 semana \
antes"]].map(([v,t])=>'<option value="'+v+'"'+(v===(x.aviso==null?1:x.aviso)?" selected":"")+">"+t+"</option>").join("")+"</select></div></div>"+(o.despacho?'<div data-env><label for="rcEnt">Entrega</\
label><select id="rcEnt" name="entrega"><option value="retiro">Retiro en tienda</option><option value="despacho"'+(x.entrega==="despacho"?" selected":"")+'>Despacho</option></select><input id="rcDir" \
maxlength="200" placeholder="Dirección y comuna" aria-label="Dirección de despacho" value="'+esc(x.direccion||"")+'"'+(x.entrega==="despacho"?"":" hidden")+"></div>":"")+'<p class="cfx-rc-sut" data-\
nota></p><p data-tot></p><div class="cfx-rc-b"><button type="button" class="ok" data-a="guardar" data-id="'+esc(x.id||"")+'">'+IC("🔁 ","repetir")+'Guardar</button><button type="button" class="alt" \
data-a="cerrar">Cancelar</button></div></div>',form.cfxLinea=linea,pintarForm(),form.scrollIntoView({block:"nearest"})}const leerItems=()=>[...form.querySelectorAll("[data-l]")].map(l=>{const s=l.querySelector(
"select[name=producto]"),p=s&&s.value!==""?prods[+s.value]:null,cant=+l.querySelector("[data-cant]").value||1;if(p)return{clave:p.clave,nombre:p.nombre,precio:p.precio,tipo:p.tipo||(window.CFX_TIPO?CFX_TIPO.
de(p):null),cant};const n=l.querySelector("[data-nom]");if(!n||!n.value.trim())return null;const t=window.CFX_TIPO?CFX_TIPO.adivinar({nombre:n.value}):null;return{nombre:n.value.trim(),precio:+l.querySelector(
"[data-pre]").value||0,tipo:t,cant}}).filter(Boolean);function pintarForm(){const sc=form.querySelector("#rcCli"),libre=form.querySelector("[data-libre]");sc&&libre&&(libre.hidden=sc.value!==""),form.
querySelectorAll("[data-l]").forEach(l=>{const s=l.querySelector("select[name=producto]"),elegido=s&&s.value!=="";l.querySelectorAll("[data-nom],[data-pre]").forEach(i=>{i.hidden=elegido})});const its=leerItems(),
tot=its.reduce((a,i)=>a+(Number(i.precio)||0)*i.cant,0),e=window.CFX_TIPO?CFX_TIPO.entregas(its.map(i=>i.tipo||"producto")):{envio:!0,nota:""},env=form.querySelector("[data-env]");env&&(env.hidden=its.
length>0&&!e.envio);const ent=form.querySelector("#rcEnt"),dir=form.querySelector("#rcDir");ent&&dir&&(dir.hidden=ent.value!=="despacho"||env&&env.hidden),form.querySelector("[data-nota]").textContent=
its.length?e.nota:"",form.querySelector("[data-tot]").innerHTML=its.length?"Total <b>"+plata(tot)+"</b>"+(o.conClave?' <span class="cfx-rc-sut">(con los precios del día que toca)</span>':""):"";const c=form.
querySelector("#rcCada"),dd=form.querySelector("#rcDias");dd.hidden=c.value!=="otro"}form&&form.addEventListener("input",pintarForm),form&&form.addEventListener("change",e=>{if(e.target.id==="rcCli"){
const c=cli[+e.target.value],w=form.querySelector("#rcWa");c&&w&&(w.value=c.whatsapp||"")}pintarForm()}),caja.onclick=async ev=>{const b=ev.target.closest("button[data-a]");if(!b)return;const a=b.dataset.
a,card=b.closest("[data-id]"),x=card&&L.find(y=>y.id===card.dataset.id);if(a==="probar")return o.probar&&o.probar("suscripciones");if(a==="nueva")return abrirForm();if(a==="cerrar"){form.hidden=!0,form.
innerHTML="";return}if(a==="linea"){form.querySelector("[data-ls]").insertAdjacentHTML("beforeend",form.cfxLinea()),pintarForm();return}if(a==="editar"&&x)return abrirForm(x);b.disabled=!0;try{if(a===
"guardar"){const sc=form.querySelector("#rcCli"),c=sc&&sc.value!==""?cli[+sc.value]:null,cs=form.querySelector("#rcCada"),ent=form.querySelector("#rcEnt"),env=form.querySelector("[data-env]");return await r1(
rpc,"cfx_recurrente_guardar",{p:{id:b.dataset.id||null,cuenta:c&&c.cuenta||null,nombre:c?c.nombre:form.querySelector("#rcNom").value,whatsapp:form.querySelector("#rcWa").value||c&&c.whatsapp||"",correo:c&&
c.correo||x&&x.correo||"",items:leerItems(),cada:cs.value==="otro"?+form.querySelector("#rcDias").value:+cs.value,aviso:+form.querySelector("#rcAv").value,entrega:ent&&!(env&&env.hidden)?ent.value:"re\
tiro",direccion:(form.querySelector("#rcDir")||{}).value||"",proxima:form.querySelector("#rcDesde").value}}),aviso("🔁 Compra recurrente guardada"),recargar()}if(!x)return;if(a==="estado")return await r1(
rpc,"cfx_recurrente_estado",{p_id:x.id,p_activa:!x.activa}),recargar();if(a==="borrar")return await D().confirmar("¿Borrar la compra recurrente de "+x.nombre+"? Lo ya cobrado queda en tus números.",
{si:"Borrar"})?(await r1(rpc,"cfx_recurrente_borrar",{p_id:x.id}),recargar()):void 0;if(a==="pagado")return await D().confirmar("¿"+x.nombre+" ya te pagó "+plata(x.pendiente.monto)+"? (transferencia\
, efectivo…)",{si:"✅ Sí, pagó"})?(await r1(rpc,"cfx_recurrente_pagado",{p_cobro:x.pendiente.id}),aviso("✅ Marcado como pagado"),recargar()):void 0;if(a==="cobrar"){let url=x.pendiente.url||"";
if(!url&&d.cobro){const r=await rpc("cfx_recurrente_pagar",{p_cobro:x.pendiente.id});if(r&&r.pagado)return aviso("✅ Ya estaba pagado"),recargar();url=r&&r.ok&&r.url||""}const t="Hola "+x.nombre+" 👋\
 Hoy toca tu compra de "+(x.tienda||"")+": "+lineas(x)+" · "+plata(x.pendiente.monto)+"."+(url?" Págala aquí: "+url:" Puedes pagarme por transferencia.");window.open("https://wa.me/"+wa(x.whatsapp)+
"?text="+encodeURIComponent(t),"_blank","noopener");return}if(a==="auto"){const m=await D().pedir("⚡ Cobro automático: "+x.nombre+" autoriza su tarjeta 1 vez en Mercado Pago y se cobra solo "+cadaTxt(
x.cada)+". Correo de Mercado Pago de "+x.nombre+":",x.correo||"",{si:"Crear link"});if(!m)return;const r=await r1(rpc,"cfx_recurrente_auto",{p_id:x.id,p_correo:m,p_volver:volver(x.id)});window.open("h\
ttps://wa.me/"+wa(x.whatsapp)+"?text="+encodeURIComponent("Hola "+x.nombre+" 👋 Para que tu compra de "+(x.tienda||"")+" ("+plata(x.total)+", "+cadaTxt(x.cada)+") se pague sola, autoriza tu tarjeta \
aquí: "+r.url),"_blank","noopener"),aviso("📲 Link enviado: queda ⚡ cuando lo autorice");return}}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"recurrente"),D().avisar("⚠️ "+(e.message||e))}finally{
b.disabled=!1}}}async function mias(z,o){o=o||{},estilo();const rpc=o.rpc;let L;try{const id=new URL(location.href).searchParams.get("cfx_rec");id&&await rpc("cfx_recurrente_revisar",{p_id:id})}catch{}
try{L=await rpc("cfx_recurrente_mias")}catch{L=[]}if(L=Array.isArray(L)?L:[],!L.length){z.innerHTML="",z.hidden=!0;return}z.hidden=!1,z.innerHTML='<div class="cfx-rc"><h2>'+IC("🔁 ","repetir")+"Tus \
compras recurrentes</h2>"+L.map(x=>'<div class="cfx-rc-c" data-id="'+esc(x.id)+'"><b>'+esc(x.tienda)+" · "+plata(x.total)+'</b><span class="cfx-rc-sut">'+esc(lineas(x))+"</span><span>"+(x.activa?IC("\
📅 ","calendario")+esc(cadaTxt(x.cada))+" · próximo "+esc(fecha(x.proxima)):IC("⏸️ ","pausa")+"Pausada · "+esc(cadaTxt(x.cada)))+(x.auto?' · <b class="cfx-rc-ok">'+IC("⚡ ","rayo")+"se paga\
 solo</b>":"")+"</span>"+(x.pendiente&&!x.pendiente.ref?"<span>"+IC("⏳ ","arena")+"Por pagar "+plata(x.pendiente.monto)+"</span>":"")+'<div class="cfx-rc-b">'+(x.pendiente&&!x.pendiente.ref?'<button\
 type="button" class="small" data-a="pagar">'+IC("💳 ","tarjeta")+"Pagar</button>":"")+'<button type="button" class="small alt" data-a="estado">'+(x.activa?IC("⏸️ ","pausa")+"Pausar":IC("▶️ ",
"play")+"Seguir")+"</button>"+(x.mp&&x.activa&&!x.auto?'<button type="button" class="small alt" data-a="auto">'+IC("⚡ ","rayo")+"Pago automático</button>":"")+"</div></div>").join("")+"</div>",z.firstChild.
onclick=async ev=>{const b=ev.target.closest("button[data-a]");if(!b)return;const x=L.find(y=>y.id===b.closest("[data-id]").dataset.id);if(x){b.disabled=!0;try{if(b.dataset.a==="estado")return await r1(
rpc,"cfx_recurrente_estado",{p_id:x.id,p_activa:!x.activa}),aviso(x.activa?"⏸️ Pausada":"▶️ Retomada"),mias(z,o);if(b.dataset.a==="pagar"){const r=await r1(rpc,"cfx_recurrente_pagar",{p_cobro:x.
pendiente.id,p_volver:volver(x.id)});if(r.pagado)return aviso("✅ Ya está pagado"),mias(z,o);location.href=r.url;return}if(b.dataset.a==="auto"){const m=await D().pedir("⚡ Pago automático: autorizas\
 tu tarjeta 1 vez en Mercado Pago y se cobra sola "+cadaTxt(x.cada)+" ("+plata(x.total)+"). Lo puedes pausar aquí cuando quieras. Tu correo de Mercado Pago:",x.correo||"",{si:"Ir a Mercado Pago"});if(!m)
return;const r=await r1(rpc,"cfx_recurrente_auto",{p_id:x.id,p_correo:m,p_volver:volver(x.id)});location.href=r.url;return}}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"recurrente"),D().avisar("⚠\
️ "+(e.message||e))}finally{b.disabled=!1}}}}window.CFX_RECURRENTE={montar,mias}})();
