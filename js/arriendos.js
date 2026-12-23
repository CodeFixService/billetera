/* Copia reducida: se edita en centromando/nucleo/arriendos.js */
(function(){"use strict";if(window.CFX_ARRIENDOS&&!window.CFX_ARRIENDOS.cargador)return;const CSS=".cfx-ar{display:grid;gap:10px;min-width:0;max-width:760px;margin:0 auto}.cfx-ar h3{margin:4px 0;font-\
size:16px}.cfx-ar p{margin:2px 0}.cfx-ar-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;display:grid;gap:8px;min-width:0;background:var(--cfx-tarjeta,tran\
sparent)}.cfx-ar-k{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.cfx-ar-k div{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:12px;padding:6px 8px;min-width:0}.cfx-ar-k b{display:b\
lock;font-size:18px;font-variant-numeric:tabular-nums}.cfx-ar-sut{color:var(--cfx-texto-2,#71717a);font-size:13px;overflow-wrap:anywhere}.cfx-ar input,.cfx-ar textarea,.cfx-ar select{width:100%;box-si\
zing:border-box;min-height:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 10px}.cfx-ar input[type=chec\
kbox]{width:22px;min-height:22px;margin:0}.cfx-ar textarea{min-height:64px;resize:vertical}.cfx-ar label{display:grid;gap:4px;font-size:13px;color:var(--cfx-texto-2,#71717a);min-width:0}.cfx-ar label.\
cfx-ar-ch{display:flex;align-items:center;gap:8px;color:inherit;font-size:14px}.cfx-ar-bt{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;min-width:44px;border-ra\
dius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px 12px;box-sizing:border-box;text-decora\
tion:none}.cfx-ar-bt.pri{border:0;background:var(--brand,var(--marca,#059669));color:#fff;font-weight:800}.cfx-ar-bt.anc{width:100%}.cfx-ar-bt:disabled{opacity:.5}.cfx-ar-bt[aria-pressed=true]{border-\
color:var(--brand,var(--marca,#059669));box-shadow:inset 0 0 0 1px var(--brand,var(--marca,#059669))}.cfx-ar-dos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cfx-ar-l{display:grid;gap:8px}.cfx-\
ar-acc{display:flex;flex-wrap:wrap;gap:6px}.cfx-ar-cab{display:flex;align-items:flex-start;gap:8px;min-width:0}.cfx-ar-cab>div{flex:1;min-width:0}.cfx-ar-cab b{overflow-wrap:anywhere}.cfx-ar-est{flex:\
none;font-size:12px;font-weight:700;border-radius:999px;padding:3px 9px;border:1px solid currentColor;white-space:nowrap}.cfx-ar-est.pedido{color:#d97706}.cfx-ar-est.reservado{color:#2563eb}.cfx-ar-es\
t.entregado{color:#16a34a}.cfx-ar-est.atrasado{color:#dc2626}.cfx-ar-est.devuelto,.cfx-ar-est.anulado{color:var(--cfx-texto-2,#71717a)}.cfx-ar-off{opacity:.6}.cfx-ar-dias{display:flex;gap:6px;overflow\
-x:auto;padding-bottom:4px;min-width:0}.cfx-ar-dias button{flex:none;min-width:52px;display:grid;line-height:1.15}.cfx-ar-dias small{font-size:11px;font-weight:500}.cfx-ar-fila{display:flex;align-item\
s:center;gap:8px;min-width:0;border-top:1px solid var(--cfx-borde,#d4d4d8);padding-top:8px}.cfx-ar-fila>div{flex:1;min-width:0}.cfx-ar-fila b{overflow-wrap:anywhere}.cfx-ar-tabs{display:flex;gap:6px;f\
lex-wrap:wrap}.cfx-ar-tabs .cfx-ar-bt{flex:1 1 auto;padding:6px 8px;font-size:14px;white-space:nowrap}.cfx-ar-fotos{display:flex;gap:6px;flex-wrap:wrap}.cfx-ar-fotos img{width:64px;height:64px;object-\
fit:cover;border-radius:10px;border:1px solid var(--cfx-borde,#d4d4d8)}.cfx-ar-firma{width:100%;height:160px;touch-action:none;border:1.5px dashed var(--cfx-borde,#a1a1aa);border-radius:12px;backgroun\
d:#fff;display:block}.cfx-ar-ctr{white-space:pre-wrap;font-size:13px;max-height:180px;overflow:auto;border:1px solid var(--cfx-borde,#d4d4d8);border-radius:10px;padding:8px}.cfx-ar-it img{width:100%;m\
ax-height:180px;object-fit:cover;border-radius:10px}@media (max-width:420px){.cfx-ar-dos{grid-template-columns:1fr}.cfx-ar-k{grid-template-columns:repeat(2,1fr)}.cfx-ar-k b{font-size:16px}}";function estilo(){
if(!document.getElementById("cfx-ar-css")){const s=document.createElement("style");s.id="cfx-ar-css",s.textContent=CSS,document.head.appendChild(s)}}function h(tag,at,...hijos){const e=document.createElement(
tag);return Object.entries(at||{}).forEach(([k,v])=>{v==null||v===!1||(k.startsWith("on")?e.addEventListener(k.slice(2),v):k==="class"?e.className=v:e.setAttribute(k,v===!0?"":v))}),hijos.flat(1/0).forEach(
x=>{x!=null&&x!==!1&&e.append(x.nodeType?x:String(x))}),e}const plata=n=>"$"+Math.round(+n||0).toLocaleString("es-CL"),num=v=>Math.round(+String(v??"").replace(/\D/g,"")||0),aviso=t=>window.CFX_AVISO?
window.CFX_AVISO(t):window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(t):console.log(t),confirmar=t=>window.CFX_DIALOGO&&window.CFX_DIALOGO.confirmar?window.CFX_DIALOGO.confirmar(t):Promise.resolve(!1),wa=t=>{
let d=String(t||"").replace(/\D/g,"");return d.length===9&&d[0]==="9"?d="56"+d:d.length===8&&(d="569"+d),d.length>=10?d:""},UNI={hora:["hora","horas"],dia:["día","días"],mes:["mes","meses"]},uni=(u,n)=>(UNI[u]||
UNI.dia)[n===1?0:1],ESTADO={pedido:"Por confirmar",reservado:"Reservado",entregado:"Entregado",atrasado:"Atrasado",devuelto:"Devuelto",anulado:"Anulado"},est=a=>a.atrasado?"atrasado":a.estado,pad=n=>String(
n).padStart(2,"0"),fecha=(s,conHora)=>{const m=/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(s||"");if(!m)return"";const hr=m[4]&&(conHora||m[4]+m[5]!=="0000")?" "+m[4]+":"+m[5]:"";return m[3]+
"/"+m[2]+hr},dia=s=>String(s||"").slice(0,10),sumar=(d,dias,meses)=>{const p=dia(d).split("-").map(Number),x=new Date(Date.UTC(p[0],p[1]-1+(meses||0),p[2]+(dias||0)));return x.getUTCFullYear()+"-"+pad(
x.getUTCMonth()+1)+"-"+pad(x.getUTCDate())},hoyLocal=()=>{const x=new Date;return x.getFullYear()+"-"+pad(x.getMonth()+1)+"-"+pad(x.getDate())+"T"+pad(x.getHours())+":"+pad(x.getMinutes())},finEf=(a,hoy)=>a.
estado==="entregado"&&a.hasta<hoy?hoy:a.hasta,linkDe=(o,token)=>typeof o.link=="function"?o.link(token):location.origin+location.pathname+"#arriendo="+token,tramosTxt=it=>(it.tramos||[]).map(t=>"desde\
 "+t.desde+" "+uni(it.unidad,t.desde)+": "+plata(t.precio)).join(" · ");function firmaPad(){const cv=h("canvas",{class:"cfx-ar-firma",width:"600",height:"240","aria-label":"Firma aquí con el dedo"}),
g=cv.getContext&&cv.getContext("2d");let trazos=0,abajo=!1;g&&(g.lineWidth=3.2,g.lineCap="round",g.lineJoin="round",g.strokeStyle="#111");const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-
r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};cv.addEventListener("pointerdown",e=>{if(!g)return;abajo=!0,trazos++;const[x,y]=pos(e);g.beginPath(),g.moveTo(x,y);try{cv.setPointerCapture(
e.pointerId)}catch{}e.preventDefault()}),cv.addEventListener("pointermove",e=>{if(!abajo)return;const[x,y]=pos(e);g.lineTo(x,y),g.stroke(),e.preventDefault()}),["pointerup","pointercancel","pointerlea\
ve"].forEach(k=>cv.addEventListener(k,()=>{abajo=!1}));const borrar=h("button",{type:"button",class:"cfx-ar-bt",onclick:()=>{g&&g.clearRect(0,0,cv.width,cv.height),trazos=0}},"Borrar firma");return{el:h(
"div",{class:"cfx-ar-l"},cv,borrar),vacia:()=>trazos===0,dato:()=>cv.toDataURL("image/png")}}function fotosIn(titulo){const L=[],muestra=h("div",{class:"cfx-ar-fotos"}),inp=h("input",{type:"file",accept:"\
image/*",capture:"environment",multiple:!0,"aria-label":titulo}),leer2=f=>window.CFX_ACHICAR?window.CFX_ACHICAR(f,"comprobante"):new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result),
r.onerror=no,r.readAsDataURL(f)});return inp.addEventListener("change",async()=>{for(const f of Array.from(inp.files||[])){if(L.length>=4){aviso("Máximo 4 fotos");break}try{const d=await leer2(f);if(d.
length>2e5){aviso("⚠️ La foto pesa mucho");continue}L.push(d),muestra.append(h("img",{src:d,alt:"Foto "+L.length}))}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),aviso("⚠️ "+(e.
message||e))}}inp.value=""}),{el:h("label",null,titulo+" (hasta 4)",inp,muestra),lista:()=>L.slice()}}const verFotos=(t,l)=>l&&l.length?h("div",null,h("div",{class:"cfx-ar-sut"},t),h("div",{class:"cfx\
-ar-fotos"},l.map((u,i)=>h("img",{src:u,alt:t+" "+(i+1),loading:"lazy"})))):null;function cobro(caja,it,boton,fin){if(caja.replaceChildren(),window.CFX_VENTA&&window.CFX_VENTA.montar){const item=Object.
assign({id:"arr",cat:"📅 Arriendo"},it),api=window.CFX_VENTA.montar(caja,{titulo:"Cobro",ico:"caja",boton,flotante:!1,calcId:"arriendos",recibido:!0,items:it.precio>0?[item]:[],cobrar:async v=>{if(!(v.
total>0))throw new Error("Escribe el monto");return fin(v)}});api&&api.agregar&&it.precio>0&&api.agregar(item,1);return}const mon=h("input",{inputmode:"numeric",placeholder:"Monto","aria-label":"Monto",
value:it.precio>0?String(it.precio):""}),bt=h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:async()=>{bt.disabled=!0;try{await fin({total:num(mon.value),medio:"efectivo"})}catch(e){window.
CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},boton);caja.append(mon,bt)}function fechas(onCambio){const z=h("div",{class:"cfx-ar-l"}),f={d:h(
"input",{"aria-label":"Desde"}),h:h("input",{"aria-label":"Hasta"}),m:h("input",{inputmode:"numeric",maxlength:"2",value:"1","aria-label":"Meses"})};let u="dia";return Object.values(f).forEach(x=>x.addEventListener(
"change",onCambio)),f.m.addEventListener("input",onCambio),{el:z,desde:()=>u==="hora"?f.d.value:dia(f.d.value),hasta:()=>u==="hora"?f.h.value:u==="mes"?f.d.value?sumar(f.d.value,0,Math.max(1,num(f.m.value))):
"":f.h.value?sumar(f.h.value,1):"",poner:(unidad,d0)=>{const viejo=dia(f.d.value)||dia(d0)||dia(hoyLocal());u=unidad||"dia",u==="hora"?(f.d.type=f.h.type="datetime-local",f.d.value=d0&&d0.length>10?d0:
viejo+"T10:00",f.h.value=f.d.value.slice(0,11)+pad(Math.min(23,+f.d.value.slice(11,13)+2))+f.d.value.slice(13,16)):(f.d.type=f.h.type="date",f.d.value=viejo,f.h.value=viejo),z.replaceChildren(u==="mes"?
h("div",{class:"cfx-ar-dos"},h("label",null,"Desde",f.d),h("label",null,"Meses",f.m)):h("div",{class:"cfx-ar-dos"},h("label",null,u==="hora"?"Desde":"Desde (día)",f.d),h("label",null,u==="hora"?"Hast\
a":"Hasta (día, incluido)",f.h)))},fijar:a=>{u==="hora"?(f.d.value=a.desde,f.h.value=a.hasta):(f.d.value=dia(a.desde),f.h.value=sumar(a.hasta,-1),f.m.value=String(Math.max(1,a.unidades||1)))}}}function formArriendo(z,o,d,a,base,listo){
const v=a||base||{},items=(d.items||[]).filter(i=>i.activo||i.id===v.item_id);if(!items.length){z.replaceChildren(h("div",{class:"cfx-ar-c"},h("p",null,"Primero agrega lo que arriendas en 🏷️ Ítems.")));
return}const sel=h("select",{"aria-label":"Qué se arrienda"},items.map(i=>h("option",{value:i.id,selected:i.id===v.item_id},i.nombre+" · "+plata(i.precio)+"/"+uni(i.unidad,1)))),cot=h("div",{class:"\
cfx-ar-sut","aria-live":"polite"}),ocup=h("div",{class:"cfx-ar-sut"});let t=0;const cotizar=()=>{clearTimeout(t),t=setTimeout(async()=>{const it=items.find(i=>i.id===sel.value),de=F.desde(),ha=F.hasta(),
hoy=d.hoy||hoyLocal(),prox=(d.lista||[]).filter(x=>x.item_id===sel.value&&["pedido","reservado","entregado"].includes(x.estado)&&finEf(x,hoy)>hoy.slice(0,10)&&(!a||x.id!==a.id));if(ocup.textContent=prox.
length?"📅 Ocupado: "+prox.slice(0,6).map(x=>fecha(x.desde)+" → "+fecha(finEf(x,hoy))).join(" · "):"📅 Sin arriendos próximos",!it||!de||!ha){cot.textContent="";return}try{const q=await o.rpc(
"cfx_arriendo_cotizar",{p_item:it.id,p_desde:de,p_hasta:ha,p_menos:a?a.id:null});cot.textContent=q?q.error?"⚠️ "+q.error:q.unidades+" "+uni(q.unidad,q.unidades)+" × "+plata(q.precio_u)+" = "+plata(
q.precio)+(q.deposito?" · depósito "+plata(q.deposito):"")+(q.libre?" · ✅ libre":" · ⚠️ ya está arrendado en esas fechas"):""}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),cot.
textContent="⚠️ "+(e.message||e)}},250)},F=fechas(cotizar),f={nombre:h("input",{maxlength:"80",placeholder:"Nombre del cliente",value:v.nombre||"","aria-label":"Cliente"}),tel:h("input",{inputmode:"\
tel",maxlength:"20",placeholder:"9 1234 5678",value:v.telefono||"","aria-label":"WhatsApp"}),precio:h("input",{inputmode:"numeric",placeholder:"Vacío = el de la tarifa",value:a?String(a.precio):"","a\
ria-label":"Precio total"}),nota:h("textarea",{maxlength:"300",placeholder:"Talla, accesorios que lleva… (opcional)","aria-label":"Nota"},v.nota||"")},ponerItem=()=>{const it=items.find(i=>i.id===sel.
value);F.poner(it&&it.unidad,v.desde),cotizar()};sel.addEventListener("change",ponerItem);const bt=h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:async()=>{bt.disabled=!0;try{const r=await o.
rpc("cfx_arriendo_guardar",{p:{id:a?a.id:null,item_id:sel.value,desde:F.desde(),hasta:F.hasta(),nombre:f.nombre.value,tel:f.tel.value,nota:f.nota.value,precio:f.precio.value.trim()===""?null:num(f.precio.
value)}});aviso(a?"✅ Guardado":"📅 Arriendo "+r.codigo+" reservado"),listo(r)}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},
a?"Guardar cambios":"📅 Reservar");z.replaceChildren(h("div",{class:"cfx-ar-c"},h("h3",null,a?"✏️ Corregir "+a.codigo:"➕ Arrendar"),h("label",null,"¿Qué?",sel),F.el,ocup,cot,h("div",{class:"\
cfx-ar-dos"},h("label",null,"Cliente",f.nombre),h("label",null,"WhatsApp",f.tel)),h("label",null,"Precio total",f.precio),h("label",null,"Nota",f.nota),bt,h("button",{type:"button",class:"cfx-ar-bt an\
c",onclick:()=>listo(null)},"Cancelar"))),ponerItem(),a&&(F.fijar(a),cotizar())}function mensaje(a,o,tipo){const n=String(a.nombre||"").split(" ")[0],url=linkDe(o,a.token),neg=o.negocio?" en "+o.negocio:
"";return tipo==="atraso"?"Hola "+n+", tu arriendo de "+a.item+neg+" venció el "+fecha(a.hasta,!0)+". Por favor devuélvelo lo antes posible: cada "+uni(a.unidad,1)+" de atraso tiene recargo. "+url:"\
Hola "+n+", tu arriendo de "+a.item+neg+": "+fecha(a.desde,a.unidad==="hora")+" → "+fecha(a.hasta,a.unidad==="hora")+" · "+plata(a.precio)+(a.deposito?" + depósito "+plata(a.deposito):"")+"."+(a.firmado?
"":" Revisa y firma el contrato aquí:")+" "+url}const botonWa=(a,o,tipo,txt)=>{const n=wa(a.telefono),m=mensaje(a,o,tipo);return n?h("a",{class:"cfx-ar-bt"+(tipo==="atraso"?" pri":""),href:"https://w\
a.me/"+n+"?text="+encodeURIComponent(m),target:"_blank",rel:"noopener"},txt):h("button",{type:"button",class:"cfx-ar-bt",onclick:()=>{try{navigator.clipboard.writeText(m).then(()=>aviso("📋 Mensaje co\
piado"))}catch{aviso(m)}}},txt+" (copiar)")};function tarjeta(a,o,d,recargar){const e=est(a),zona=h("div"),acc=h("div",{class:"cfx-ar-acc"}),abierto=["pedido","reservado","entregado"].includes(a.estado),
it=(d.items||[]).find(i=>i.id===a.item_id)||{},accion=async(f,args,ok)=>{try{await o.rpc(f,args),ok&&aviso(ok),recargar()}catch(er){window.CFX_ERRORES&&CFX_ERRORES.falla(er,"arriendos"),aviso("⚠️ "+
(er.message||er))}};a.estado==="pedido"&&acc.append(h("button",{type:"button",class:"cfx-ar-bt pri",onclick:()=>accion("cfx_arriendo_estado",{p_id:a.id,p_estado:"reservado",p:{}},"✅ Confirmado")},"✅\
 Confirmar")),abierto&&!a.firmado&&acc.append(h("button",{type:"button",class:"cfx-ar-bt",onclick:()=>{const pad_=firmaPad(),nom=h("input",{maxlength:"80",value:a.nombre||"","aria-label":"Nombre de qu\
ien firma"}),ok=h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:async()=>{if(pad_.vacia()){aviso("Firma con el dedo en el recuadro");return}ok.disabled=!0;try{const r=await o.rpc("cfx_arri\
endo_firmar",{p_token:a.token,p_firma:pad_.dato(),p_nombre:nom.value});r&&r.ok?(aviso("✍️ Contrato firmado"),recargar()):aviso("⚠️ "+(r&&r.error||"No se pudo"))}catch(er){window.CFX_ERRORES&&CFX_ERRORES.
falla(er,"arriendos"),aviso("⚠️ "+(er.message||er))}finally{ok.disabled=!1}}},"Firmar");zona.replaceChildren(h("div",{class:"cfx-ar-c"},h("b",null,"✍️ Contrato"),h("div",{class:"cfx-ar-ctr"},a.
contrato),h("label",null,"Nombre de quien firma",nom),pad_.el,ok))}},"✍️ Firmar aquí")),abierto&&acc.append(botonWa(a,o,"link","📲 Link")),a.estado!=="anulado"&&a.saldo>0&&acc.append(h("button",
{type:"button",class:"cfx-ar-bt",onclick:()=>{const caja=h("div");zona.replaceChildren(h("div",{class:"cfx-ar-c"},caja)),cobro(caja,{t:a.item+" · "+a.codigo,precio:a.saldo},"Cobrar",async vt=>{const r=await o.
rpc("cfx_arriendo_cobrar",{p_id:a.id,p_monto:vt.total,p_medio:vt.medio,p_tipo:"arriendo"});return aviso("💵 Cobrado "+plata(vt.total)),recargar(),r})}},"💵 Cobrar "+plata(a.saldo))),abierto&&a.deposito>
0&&!a.deposito_est&&acc.append(h("button",{type:"button",class:"cfx-ar-bt",onclick:()=>{const caja=h("div");zona.replaceChildren(h("div",{class:"cfx-ar-c"},h("p",{class:"cfx-ar-sut"},"El depósito se d\
evuelve al recibir el ítem sin daños."),caja)),cobro(caja,{t:"Depósito "+a.codigo,precio:a.deposito},"Cobrar depósito",async vt=>{const r=await o.rpc("cfx_arriendo_cobrar",{p_id:a.id,p_monto:vt.total,
p_medio:vt.medio,p_tipo:"deposito"});return aviso("🔒 Depósito cobrado"),recargar(),r})}},"🔒 Depósito "+plata(a.deposito))),(a.estado==="pedido"||a.estado==="reservado")&&acc.append(h("button",
{type:"button",class:"cfx-ar-bt",onclick:()=>{const fo=fotosIn("📸 Fotos de cómo se entrega"),nota=h("input",{maxlength:"300",placeholder:"Ej: con casco y candado (opcional)","aria-label":"Nota de \
la entrega"});zona.replaceChildren(h("div",{class:"cfx-ar-c"},h("b",null,"📤 Entregar"),a.firmado?null:h("p",null,"⚠️ Aún no firma el contrato"),a.deposito>0&&!a.deposito_est?h("p",null,"⚠️ Aún\
 no cobras el depósito"):null,fo.el,h("label",null,"Nota",nota),h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:()=>accion("cfx_arriendo_estado",{p_id:a.id,p_estado:"entregado",p:{fotos:fo.
lista(),nota:nota.value}},"📤 Entregado")},"Confirmar entrega")))}},"📤 Entregar"),h("button",{type:"button",class:"cfx-ar-bt",onclick:()=>formArriendo(zona,o,d,a,null,r=>r?recargar():zona.replaceChildren())},
"✏️")),a.estado==="entregado"&&(a.atrasado&&acc.append(botonWa(a,o,"atraso","⏰ Avisar atraso")),acc.append(h("button",{type:"button",class:"cfx-ar-bt pri",onclick:()=>{const ms=Date.now()-new Date(
a.hasta+":00").getTime()-(d.gracia||0)*6e4,U={hora:36e5,dia:864e5,mes:30*864e5}[it.unidad||"dia"],rec=ms>0?Math.ceil(ms/U)*(it.recargo||0):0,fo=fotosIn("📸 Fotos de cómo vuelve"),nota=h("input",{maxlength:"\
300",placeholder:"Ej: rayón en el marco (opcional)","aria-label":"Nota de la devolución"}),r=h("input",{inputmode:"numeric",value:String(rec),"aria-label":"Recargo"}),dv=h("input",{inputmode:"numeri\
c",value:String(a.deposito_est==="cobrado"?a.deposito:0),"aria-label":"Depósito a devolver"});zona.replaceChildren(h("div",{class:"cfx-ar-c"},h("b",null,"📥 Recibir"),fo.el,h("label",null,"Nota",nota),
h("div",{class:"cfx-ar-dos"},h("label",null,"Recargo por atraso",r),a.deposito_est==="cobrado"?h("label",null,"Depósito que devuelves",dv):null),h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:()=>accion(
"cfx_arriendo_estado",{p_id:a.id,p_estado:"devuelto",p:{fotos:fo.lista(),nota:nota.value,recargo:String(num(r.value)),devolver:a.deposito_est==="cobrado"?String(num(dv.value)):null}},"📥 Recibido")},
"Confirmar devolución")))}},"📥 Recibir"))),d.dueno&&(a.estado==="pedido"||a.estado==="reservado")&&acc.append(h("button",{type:"button",class:"cfx-ar-bt","aria-label":"Anular arriendo",onclick:async()=>{
await confirmar("¿Anular "+a.codigo+" ("+a.item+")?"+(a.deposito_est==="cobrado"?" Se anota la devolución del depósito.":""))&&accion("cfx_arriendo_estado",{p_id:a.id,p_estado:"anulado",p:{}},"Anul\
ado")}},"❌"));const montos=["Total "+plata(a.precio)].concat(a.pagado?["pagado "+plata(a.pagado)]:[],a.recargo?["recargo "+plata(a.recargo)]:[],a.saldo?["debe "+plata(a.saldo)]:[],a.deposito?["depós\
ito "+plata(a.deposito)+({cobrado:" (cobrado)",devuelto:" (devuelto)",retenido:" (devolviste "+plata(a.deposito_dev)+")"}[a.deposito_est]||" (sin cobrar)")]:[]);return h("div",{class:"cfx-ar-c"+(a.estado===
"devuelto"||a.estado==="anulado"?" cfx-ar-off":""),"data-cfx-estado":e,"data-cfx-fecha":a.desde,"data-cfx-nombre":a.nombre,"data-cfx-buscar":[a.codigo,a.item,a.telefono].join(" ")},h("div",{class:"cfx\
-ar-cab"},h("div",null,h("b",null,a.item),h("div",{class:"cfx-ar-sut"},[a.codigo,a.nombre,a.telefono].filter(Boolean).join(" · "))),h("span",{class:"cfx-ar-est "+e},ESTADO[e])),h("div",null,"📅 "+fecha(
a.desde,a.unidad==="hora")+" → "+fecha(a.hasta,a.unidad==="hora")+" · "+a.unidades+" "+uni(a.unidad,a.unidades)),h("div",{class:"cfx-ar-sut"},montos.join(" · ")),h("div",{class:"cfx-ar-sut"},a.firmado?
"✍️ Firmado por "+a.firma_nombre:"✍️ Sin firmar",a.origen==="publico"?" · pedido desde tu página":""),a.nota?h("div",{class:"cfx-ar-sut"},a.nota):null,verFotos("📤 Entrega",a.fotos_entrega),
verFotos("📥 Devolución",a.fotos_vuelta),a.nota_vuelta?h("div",{class:"cfx-ar-sut"},a.nota_vuelta):null,acc,zona)}function formItem(z,o,i,listo){const v=i||{unidad:o.unidad||"dia",publico:!0,activo:!0,
minimo:1},tr=[0,1,2].map(k=>{const t=(v.tramos||[])[k]||{};return[h("input",{inputmode:"numeric",placeholder:"Desde",value:t.desde?String(t.desde):"","aria-label":"Tramo desde"}),h("input",{inputmode:"\
numeric",placeholder:"Precio c/u",value:t.precio!=null?String(t.precio):"","aria-label":"Precio del tramo"})]}),f={nombre:h("input",{maxlength:"80",placeholder:"Ej: Bici de ruta talla M · Sala de reun\
iones · Box 12",value:v.nombre||"","aria-label":"Nombre"}),detalle:h("textarea",{maxlength:"300",placeholder:"Qué incluye (opcional)","aria-label":"Detalle"},v.detalle||""),unidad:h("select",{"aria-\
label":"Se arrienda por"},[["hora","Hora"],["dia","Día"],["mes","Mes"]].map(([k,t])=>h("option",{value:k,selected:v.unidad===k},t))),precio:h("input",{inputmode:"numeric",value:v.precio!=null?String(
v.precio):"","aria-label":"Precio"}),deposito:h("input",{inputmode:"numeric",value:String(v.deposito||0),"aria-label":"Depósito"}),recargo:h("input",{inputmode:"numeric",value:String(v.recargo||0),"a\
ria-label":"Recargo por atraso"}),minimo:h("input",{inputmode:"numeric",value:String(v.minimo||1),"aria-label":"Mínimo"}),publico:h("input",{type:"checkbox",checked:v.publico!==!1}),activo:h("input",
{type:"checkbox",checked:v.activo!==!1})};let foto=v.foto||"";const fimg=h("div",{class:"cfx-ar-fotos"},foto?h("img",{src:foto,alt:"Foto"}):null),finp=h("input",{type:"file",accept:"image/*","aria-lab\
el":"Foto del ítem"});finp.addEventListener("change",async()=>{const fl=finp.files&&finp.files[0];if(fl)try{const dato=window.CFX_ACHICAR?await window.CFX_ACHICAR(fl,"vitrina"):"",url=dato&&window.CFX_NUBE?
await window.CFX_NUBE.subir(dato):"";/^https:\/\//.test(url||"")?(foto=url,fimg.replaceChildren(h("img",{src:url,alt:"Foto"}))):aviso("⚠️ No se pudo subir la foto: inténtalo más tarde")}catch(e){
window.CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),aviso("⚠️ "+(e.message||e))}});const bt=h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:async()=>{bt.disabled=!0;try{await o.rpc("c\
fx_arriendo_item_guardar",{p:{id:i?i.id:null,nombre:f.nombre.value,detalle:f.detalle.value,unidad:f.unidad.value,precio:String(num(f.precio.value)),deposito:String(num(f.deposito.value)),recargo:String(
num(f.recargo.value)),minimo:String(num(f.minimo.value)||1),publico:f.publico.checked,activo:f.activo.checked,foto,tramos:tr.map(([a,b])=>({desde:a.value,precio:b.value})).filter(t=>num(t.desde)>1&&String(
t.precio).trim()!=="")}}),aviso("✅ Guardado"),listo(!0)}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},i?"Guardar cambios":"A\
gregar");z.replaceChildren(h("div",{class:"cfx-ar-c"},h("h3",null,i?"✏️ "+i.nombre:"➕ Ítem para arrendar"),h("label",null,"Nombre",f.nombre),h("label",null,"Detalle",f.detalle),h("div",{class:"\
cfx-ar-dos"},h("label",null,"Se arrienda por",f.unidad),h("label",null,"Precio por unidad",f.precio)),h("div",{class:"cfx-ar-dos"},h("label",null,"Depósito en garantía",f.deposito),h("label",null,"R\
ecargo por unidad de atraso",f.recargo)),h("label",null,"Mínimo de unidades",f.minimo),h("div",{class:"cfx-ar-sut"},"Precio por tramo (opcional): desde N unidades, otro precio por unidad. Ej: desde 7\
 días → $8.000 c/u."),tr.map(([a,b])=>h("div",{class:"cfx-ar-dos"},a,b)),h("label",null,"Foto (opcional)",finp,fimg),h("label",{class:"cfx-ar-ch"},f.publico,"Se ve en mi página"),h("label",{class:"\
cfx-ar-ch"},f.activo,"Disponible"),bt,h("button",{type:"button",class:"cfx-ar-bt anc",onclick:()=>listo(!1)},"Cancelar"))),f.nombre.focus()}async function panel(z,o){o=Object.assign({},o||{}),estilo(),
z.replaceChildren(h("p",{class:"cfx-ar-sut"},"Cargando…"));let d;try{d=await o.rpc("cfx_arriendo_panel",{})}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),z.replaceChildren(h("p",{class:"\
cfx-ar-sut"},"⚠️ "+(e.message||e)));return}const R=h("div",{class:"cfx-ar"});if(!d||!d.activo){R.append(h("div",{class:"cfx-ar-c"},h("h3",null,"📅 Arriendos"),h("p",null,"Arrienda equipos, ropa,\
 bicis, salas o estacionamientos por hora, día o mes: calendario sin choques, depósito, contrato firmado con el dedo, fotos y recargo por atraso."),typeof o.probar=="function"?h("button",{type:"butt\
on",class:"cfx-ar-bt pri anc",onclick:()=>o.probar("arriendos")},"🧩 Ver el módulo"):null)),z.replaceChildren(R);return}const recargar=()=>panel(z,o),cu=d.cuenta||{},hoy=d.hoy||hoyLocal();R.append(
h("div",{class:"cfx-ar-k"},[["Por confirmar",cu.pedidos],["Reservados",cu.reservados],["Entregados",cu.en_curso],["Atrasados",cu.atrasados]].map(([t,n])=>h("div",null,h("small",{class:"cfx-ar-sut"},t),
h("b",null,String(n||0))))));const cuerpo=h("div",{class:"cfx-ar-l"}),tabs=[["cal","📅 Calendario"],["items","🏷️ Ítems"]].concat(d.dueno?[["ctr","⚙️ Contrato"]]:[]),bts=tabs.map(([k,t])=>h(
"button",{type:"button",class:"cfx-ar-bt","aria-pressed":"false",onclick:()=>ver(k)},t));R.append(h("div",{class:"cfx-ar-tabs"},bts),cuerpo),z.replaceChildren(R);let diaSel=hoy.slice(0,10);function ver(k){
bts.forEach((b,i)=>b.setAttribute("aria-pressed",String(tabs[i][0]===k)));try{sessionStorage.setItem("cfx-arr-tab",k)}catch{}return k==="items"?verItems():k==="ctr"?verContrato():verCal()}function verCal(){
const form=h("div"),cal=h("div",{class:"cfx-ar-c"}),lista=h("div",{class:"cfx-ar-l"}),barra=h("div"),activos=(d.items||[]).filter(i=>i.activo),ocupa=(a,d0)=>["pedido","reservado","entregado"].includes(
a.estado)&&a.desde<sumar(d0,1)+"T00:00"&&finEf(a,hoy)>d0+"T00:00",pintarCal=()=>{const dias=h("div",{class:"cfx-ar-dias",role:"tablist","aria-label":"Días"});for(let k=0;k<14;k++){const d0=sumar(hoy,
k),n=(d.lista||[]).filter(a=>ocupa(a,d0)).length,nom=["dom","lun","mar","mié","jue","vie","sáb"][new Date(d0+"T12:00").getDay()];dias.append(h("button",{type:"button",class:"cfx-ar-bt","aria-pressed":String(
d0===diaSel),onclick:()=>{diaSel=d0,pintarCal()}},h("small",null,nom),h("b",null,d0.slice(8)),h("small",null,n?n+" ocup.":"libre")))}const filas=activos.map(i=>{const oc=(d.lista||[]).filter(a=>a.item_id===
i.id&&ocupa(a,diaSel));return h("div",{class:"cfx-ar-fila"},h("div",null,h("b",null,i.nombre),h("div",{class:"cfx-ar-sut"},oc.length?oc.map(a=>(a.atrasado?"⏰ ":"")+a.nombre+" · "+fecha(a.desde,i.unidad===
"hora")+" → "+fecha(finEf(a,hoy),i.unidad==="hora")).join(" · "):"✅ Libre")),h("button",{type:"button",class:"cfx-ar-bt","aria-label":"Arrendar "+i.nombre,onclick:()=>formArriendo(form,o,d,null,{
item_id:i.id,desde:diaSel},r=>r?recargar():form.replaceChildren())},"➕"))});cal.replaceChildren(h("h3",null,"📅 "+fecha(diaSel)),dias,...activos.length?filas:[h("p",{class:"cfx-ar-sut"},"Agrega lo\
 que arriendas en 🏷️ Ítems.")])};pintarCal();const ls=d.lista||[];ls.forEach(a=>lista.append(tarjeta(a,o,d,recargar))),cuerpo.replaceChildren(h("button",{type:"button",class:"cfx-ar-bt pri anc",
onclick:()=>formArriendo(form,o,d,null,{desde:diaSel},r=>r?recargar():form.replaceChildren())},"➕ Arrendar"),form,cal,h("div",{class:"cfx-ar-c"},h("h3",null,"Arriendos"),ls.length?[barra,lista]:h("p",
{class:"cfx-ar-sut"},"Aún no hay arriendos."))),ls.length&&window.CFX_FILTRO&&window.CFX_FILTRO.montar&&window.CFX_FILTRO.montar(barra,{en:lista,buscar:"Buscar código, ítem, cliente o teléfono…",
fecha:!0,orden:!0,clave:"cfx-arriendos",min:4,grupos:[{k:"estado",t:"Estado",op:[["abiertos","Abiertos",["pedido","reservado","entregado","atrasado"]],["pedido","Por confirmar"],["atrasado","Atrasados"],
["devuelto","Devueltos"],["anulado","Anulados"]]}],inicial:{g:{estado:"abiertos"},o:"",f:""},vacio:"Ningún arriendo coincide"})}function verItems(){const form=h("div"),L=h("div",{class:"cfx-ar-l"});(d.
items||[]).forEach(i=>L.append(h("div",{class:"cfx-ar-fila"+(i.activo?"":" cfx-ar-off")},h("div",null,h("b",null,i.nombre),h("div",{class:"cfx-ar-sut"},plata(i.precio)+"/"+uni(i.unidad,1)+(i.deposito?
" · depósito "+plata(i.deposito):"")+(i.recargo?" · atraso "+plata(i.recargo)+"/"+uni(i.unidad,1):"")+(tramosTxt(i)?" · "+tramosTxt(i):"")+(i.publico?"":" · solo interno")+(i.activo?"":" · no dis\
ponible"))),d.dueno?h("button",{type:"button",class:"cfx-ar-bt","aria-label":"Editar "+i.nombre,onclick:()=>formItem(form,o,i,ok=>ok?recargar():form.replaceChildren())},"✏️"):null,d.dueno?h("butto\
n",{type:"button",class:"cfx-ar-bt","aria-label":"Borrar "+i.nombre,onclick:async()=>{if(await confirmar('¿Borrar "'+i.nombre+'"? Si ya tiene arriendos, solo queda no disponible (el historial no se p\
ierde).'))try{const r=await o.rpc("cfx_arriendo_item_borrar",{p_id:i.id});aviso(r==="desactivado"?"Quedó no disponible (tiene historial)":"Borrado"),recargar()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.
falla(e,"arriendos"),aviso("⚠️ "+(e.message||e))}}},"🗑️"):null))),cuerpo.replaceChildren(d.dueno?h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:()=>formItem(form,o,null,ok=>ok?recargar():
form.replaceChildren())},"➕ Agregar ítem"):null,form,h("div",{class:"cfx-ar-c"},h("h3",null,"🏷️ Lo que arriendas"),(d.items||[]).length?L:h("p",{class:"cfx-ar-sut"},d.dueno?"Agrega tu primer í\
tem: una bici, un equipo, una sala…":"El dueño aún no agrega ítems.")))}function verContrato(){const t=h("textarea",{maxlength:"4000",rows:"9","aria-label":"Contrato"},d.contrato||""),g=h("input",
{inputmode:"numeric",value:String(d.gracia==null?60:d.gracia),"aria-label":"Minutos de gracia"}),bt=h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:async()=>{bt.disabled=!0;try{await o.rpc(
"cfx_arriendo_conf_guardar",{p:{contrato:t.value,gracia:String(num(g.value))}}),aviso("✅ Guardado"),recargar()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),aviso("⚠️ "+(e.message||
e))}finally{bt.disabled=!1}}},"Guardar");cuerpo.replaceChildren(h("div",{class:"cfx-ar-c"},h("h3",null,"⚙️ Contrato"),h("p",{class:"cfx-ar-sut"},"El cliente lo firma con el dedo. Cada arriendo gua\
rda el texto que firmó (cambiarlo no toca lo ya firmado). Vacío = el de fábrica."),h("label",null,"Texto",t),h("label",null,"Minutos de gracia antes del recargo",g),bt))}let tab="cal";try{tab=sessionStorage.
getItem("cfx-arr-tab")||"cal"}catch{}ver(tabs.some(x=>x[0]===tab)?tab:"cal")}const GUARDA="cfx-arriendos",leer=()=>{try{return JSON.parse(localStorage.getItem(GUARDA)||"[]").filter(t=>/^[0-9a-f]{32}$/.
test(t))}catch{return[]}},guardar=t=>{try{localStorage.setItem(GUARDA,JSON.stringify([t].concat(leer().filter(x=>x!==t)).slice(0,10)))}catch{}};function pedir(zona,o,P,it){const cot=h("div",{"aria-liv\
e":"polite"}),hoy=hoyLocal(),ocup=(P.ocupado||[]).filter(x=>x.item===it.id&&x.hasta>hoy);let t=0,libre=!1;const cotizar=()=>{clearTimeout(t),t=setTimeout(async()=>{const de=F.desde(),ha=F.hasta();if(!(!de||
!ha))try{const q=await o.rpc("cfx_arriendo_cotizar",{p_item:it.id,p_desde:de,p_hasta:ha,p_menos:null});libre=!!(q&&q.libre),cot.textContent=q?q.error?"⚠️ "+q.error:q.unidades+" "+uni(q.unidad,q.unidades)+
" · "+plata(q.precio)+(q.deposito?" + depósito "+plata(q.deposito)+" (se devuelve)":"")+(q.libre?" · ✅ disponible":" · ⚠️ ocupado en esas fechas"):""}catch(e){window.CFX_ERRORES&&CFX_ERRORES.
falla(e,"arriendos"),cot.textContent="⚠️ "+(e.message||e)}},250)},F=fechas(cotizar),nom=h("input",{maxlength:"80",placeholder:"Tu nombre","aria-label":"Tu nombre",autocomplete:"name"}),tel=h("inpu\
t",{inputmode:"tel",maxlength:"20",placeholder:"9 1234 5678","aria-label":"Tu WhatsApp",autocomplete:"tel"}),nota=h("input",{maxlength:"300",placeholder:"Talla, hora para retirar… (opcional)","aria-\
label":"Nota"}),pad_=firmaPad(),bt=h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:async()=>{if(!libre){aviso("Elige fechas en que esté disponible");return}if(pad_.vacia()){aviso("Firma e\
l contrato con el dedo");return}bt.disabled=!0;try{const r=await o.rpc("cfx_arriendo_pedir",{p_llave:String(o.llave),p:{item_id:it.id,desde:F.desde(),hasta:F.hasta(),nombre:nom.value,tel:tel.value,nota:nota.
value,firma:pad_.dato()}});guardar(r.token),aviso("✅ Pedido "+r.codigo+" enviado: "+(P.negocio||"el negocio")+' te confirma por WhatsApp. Lo ves en "Tus arriendos".'),publico(o._z,Object.assign({},o,
{_sin:!0,token:r.token})).then(()=>o._z.scrollIntoView({block:"start"}))}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"arriendos"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},"Pedir \
arriendo");zona.replaceChildren(h("div",{class:"cfx-ar-c"},h("b",null,"📅 "+it.nombre),h("div",{class:"cfx-ar-sut"},ocup.length?"Ocupado: "+ocup.slice(0,8).map(x=>fecha(x.desde)+" → "+fecha(x.hasta)).
join(" · "):"Sin reservas próximas"),F.el,cot,h("div",{class:"cfx-ar-dos"},h("label",null,"Nombre",nom),h("label",null,"WhatsApp",tel)),h("label",null,"Nota",nota),h("details",null,h("summary",null,
"📄 Leer el contrato"),h("div",{class:"cfx-ar-ctr"},P.contrato||"")),h("label",null,"✍️ Firma con el dedo (aceptas el contrato)",pad_.el),bt)),F.poner(it.unidad,""),cotizar()}async function publico(z,o){
if(o=Object.assign({},o||{}),!z||!o.rpc)return;estilo(),o._z=z;const m=/(?:^|[#&?])arriendo=([0-9a-f]{32})/.exec((location.hash||"")+"&"+(location.search||"")),nueva=o.token||m&&m[1];nueva&&guardar(nueva);
const[vs,P]=await Promise.all([Promise.all(leer().map(t=>o.rpc("cfx_arriendo_ver",{p_token:t}).then(a=>a&&Object.assign(a,{token:t})).catch(()=>null))).then(l=>l.filter(Boolean)),o.llave?o.rpc("cfx_ar\
riendos_publico",{p_llave:String(o.llave)}).catch(()=>null):Promise.resolve(null)]);if(!vs.length&&!P){z.replaceChildren();return}const R=h("div",{class:"cfx-ar"});if(vs.length&&(R.append(h("h3",null,
"📅 Tus arriendos")),vs.forEach(a=>{const e=est(a),zona=h("div"),firmar=!a.firmado&&["pedido","reservado","entregado"].includes(a.estado)?h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:()=>{
const pad_=firmaPad(),nom=h("input",{maxlength:"80",placeholder:"Tu nombre","aria-label":"Tu nombre"}),ok=h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:async()=>{if(pad_.vacia()){aviso("\
Firma con el dedo en el recuadro");return}ok.disabled=!0;try{const r=await o.rpc("cfx_arriendo_firmar",{p_token:a.token,p_firma:pad_.dato(),p_nombre:nom.value});r&&r.ok?(zona.replaceChildren(h("p",null,
"✅ Contrato firmado. ¡Gracias!")),firmar.hidden=!0):aviso("⚠️ "+(r&&r.error||"No se pudo"))}catch(er){window.CFX_ERRORES&&CFX_ERRORES.falla(er,"arriendos"),aviso("⚠️ "+(er.message||er))}finally{
ok.disabled=!1}}},"Firmar");zona.replaceChildren(h("label",null,"Nombre",nom),pad_.el,ok)}},"✍️ Firmar el contrato"):null;R.append(h("div",{class:"cfx-ar-c"},h("div",{class:"cfx-ar-cab"},h("div",null,
h("b",null,a.item),h("div",{class:"cfx-ar-sut"},[a.negocio,a.codigo].filter(Boolean).join(" · "))),h("span",{class:"cfx-ar-est "+e},ESTADO[e])),h("div",null,"📅 "+fecha(a.desde,a.unidad==="hora")+"\
 → "+fecha(a.hasta,a.unidad==="hora")),h("div",{class:"cfx-ar-sut"},"Total "+plata(a.precio)+(a.saldo?" · por pagar "+plata(a.saldo):"")+(a.deposito?" · depósito "+plata(a.deposito)+(a.deposito_est===
"devuelto"?" (devuelto)":""):"")+(a.recargo?" · recargo "+plata(a.recargo):a.recargo_u&&["reservado","entregado"].includes(a.estado)?" · atraso: "+plata(a.recargo_u)+" por "+uni(a.unidad,1):"")),a.atrasado?
h("p",null,"⏰ Venció: devuélvelo lo antes posible."):null,h("details",null,h("summary",null,a.firmado?"✍️ Contrato firmado por "+a.firma_nombre:"📄 Contrato"),h("div",{class:"cfx-ar-ctr"},a.
contrato||"")),verFotos("📤 Así se entregó",a.fotos_entrega),verFotos("📥 Así volvió",a.fotos_vuelta),firmar,zona))})),P&&(P.items||[]).length){const zona=h("div");R.append(h("h3",null,"📅 Arr\
ienda en "+(P.negocio||"este negocio"))),P.items.forEach(it=>R.append(h("div",{class:"cfx-ar-c cfx-ar-it"},it.foto?h("img",{src:it.foto,alt:it.nombre,loading:"lazy"}):null,h("b",null,it.nombre),it.detalle?
h("div",{class:"cfx-ar-sut"},it.detalle):null,h("div",null,plata(it.precio)+" por "+uni(it.unidad,1)+(it.minimo>1?" · mínimo "+it.minimo+" "+uni(it.unidad,it.minimo):"")),tramosTxt(it)?h("div",{class:"\
cfx-ar-sut"},tramosTxt(it)):null,it.deposito?h("div",{class:"cfx-ar-sut"},"Depósito en garantía "+plata(it.deposito)+" (se devuelve)"):null,h("button",{type:"button",class:"cfx-ar-bt pri anc",onclick:()=>{
pedir(zona,o,P,it),zona.scrollIntoView({block:"start"})}},"📅 Ver disponibilidad y arrendar")))),R.append(zona)}z.replaceChildren(R),nueva&&!o._sin&&z.scrollIntoView({block:"start"})}window.CFX_ARRIENDOS=
{panel,publico}})();
