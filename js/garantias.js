/* Copia reducida: se edita en centromando/nucleo/garantias.js */
(function(){"use strict";if(window.CFX_GARANTIAS&&!window.CFX_GARANTIAS.cargador)return;const CSS=".cfx-ga{display:grid;gap:10px;min-width:0;max-width:760px;margin:0 auto}.cfx-ga h3{margin:4px 0;font-\
size:16px}.cfx-ga p{margin:2px 0}.cfx-ga-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;display:grid;gap:8px;min-width:0;background:var(--cfx-tarjeta,tran\
sparent)}.cfx-ga-k{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cfx-ga-k div{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:12px;padding:8px;min-width:0}.cfx-ga-k b{display:block\
;font-size:18px;font-variant-numeric:tabular-nums}.cfx-ga-sut{color:var(--cfx-texto-2,#71717a);font-size:13px;overflow-wrap:anywhere}.cfx-ga input,.cfx-ga textarea,.cfx-ga select{width:100%;box-sizing\
:border-box;min-height:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 10px}.cfx-ga textarea{min-height\
:64px;resize:vertical}.cfx-ga label{display:grid;gap:4px;font-size:13px;color:var(--cfx-texto-2,#71717a);min-width:0}.cfx-ga-bt{display:inline-flex;align-items:center;justify-content:center;gap:4px;mi\
n-height:44px;min-width:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px \
12px;box-sizing:border-box;text-decoration:none}.cfx-ga-bt.pri{border:0;background:var(--brand,var(--marca,#059669));color:#fff;font-weight:800}.cfx-ga-bt.anc{width:100%}.cfx-ga-bt:disabled{opacity:.5\
}.cfx-ga-dos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cfx-ga-l{display:grid;gap:8px}.cfx-ga-acc{display:flex;flex-wrap:wrap;gap:6px}.cfx-ga-cab{display:flex;align-items:flex-start;gap:8px;m\
in-width:0}.cfx-ga-cab>div{flex:1;min-width:0}.cfx-ga-cab b{overflow-wrap:anywhere}.cfx-ga-est{flex:none;font-size:12px;font-weight:700;border-radius:999px;padding:3px 9px;border:1px solid currentColo\
r;white-space:nowrap}.cfx-ga-est.vig{color:#16a34a}.cfx-ga-est.pronto{color:#d97706}.cfx-ga-est.venc{color:var(--cfx-texto-2,#71717a)}.cfx-ga-est.rec{color:#dc2626}.cfx-ga-off{opacity:.6}@media (max-w\
idth:420px){.cfx-ga-dos{grid-template-columns:1fr}.cfx-ga-k b{font-size:16px}}";function estilo(){if(!document.getElementById("cfx-ga-css")){const s=document.createElement("style");s.id="cfx-ga-css",s.
textContent=CSS,document.head.appendChild(s)}}function h(tag,at,...hijos){const e=document.createElement(tag);return Object.entries(at||{}).forEach(([k,v])=>{v==null||v===!1||(k.startsWith("on")?e.addEventListener(
k.slice(2),v):k==="class"?e.className=v:e.setAttribute(k,v===!0?"":v))}),hijos.flat(1/0).forEach(x=>{x!=null&&x!==!1&&e.append(x.nodeType?x:String(x))}),e}const fecha=d=>{const p=String(d||"").slice(0,
10).split("-");return p.length===3?p[2]+"/"+p[1]+"/"+p[0]:""},aviso=t=>window.CFX_AVISO?window.CFX_AVISO(t):window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(t):console.log(t),confirmar=t=>window.CFX_DIALOGO&&
window.CFX_DIALOGO.confirmar?window.CFX_DIALOGO.confirmar(t):Promise.resolve(!1),wa=t=>{let d=String(t||"").replace(/\D/g,"");return d.length===9&&d[0]==="9"?d="56"+d:d.length===8&&(d="569"+d),d.length>=
10?d:""},CUBRE=[["trabajo","El trabajo"],["repuestos","Los repuestos"],["producto","El producto"],["servicio","El servicio"],["todo","Todo"],["bici","La bici"]],CUBRE_T=Object.fromEntries(CUBRE),estado=g=>g.
reclamo==="abierto"?["rec","Reclamo"]:g.dias<0?["venc","Vencida"]:g.dias<=30?["pronto","Vence pronto"]:["vig","Vigente"],linkDe=(o,token)=>typeof o.link=="function"?o.link(token):location.origin+location.
pathname.replace(/[^/]*$/,"")+"#garantia="+token;function enviar(o,g){const n=wa(g.telefono),url=linkDe(o,g.token),txt="Hola "+(String(g.nombre||"").split(" ")[0]||"")+", tu garantía de "+g.que+(o.negocio?
" en "+o.negocio:"")+" vale hasta el "+fecha(g.hasta)+". Aquí la ves y la usas si la necesitas: "+url;return h("div",{class:"cfx-ga-acc"},n?h("a",{class:"cfx-ga-bt pri",href:"https://wa.me/"+n+"?text\
="+encodeURIComponent(txt),target:"_blank",rel:"noopener"},"📲 Enviar por WhatsApp"):null,h("button",{type:"button",class:"cfx-ga-bt",onclick:()=>{try{navigator.clipboard.writeText(url).then(()=>aviso(
"📋 Link copiado"))}catch{aviso(url)}}},"📋 Copiar link"))}function formulario(z,o,g,base,listo){const v=g||base||{},f={que:h("input",{maxlength:"120",placeholder:"Ej: bici Trek, zapatillas, repar\
ación de pantalla",value:v.que||"","aria-label":"Qué cubre"}),nombre:h("input",{maxlength:"80",placeholder:"Nombre del cliente",value:v.nombre||"","aria-label":"Nombre del cliente"}),tel:h("input",{
inputmode:"tel",maxlength:"20",placeholder:"9 1234 5678",value:v.telefono||v.tel||"","aria-label":"WhatsApp del cliente"}),cubre:h("select",{"aria-label":"Qué cubre"},CUBRE.map(([k,t])=>h("option",{value:k,
selected:(v.cubre||"trabajo")===k},t))),meses:h("input",{inputmode:"numeric",maxlength:"2",value:String(v.meses||3),"aria-label":"Meses"}),desde:h("input",{type:"date",value:(v.desde||"").slice(0,10),
"aria-label":"Desde"}),detalle:h("textarea",{maxlength:"300",placeholder:"Qué cubre y qué no (opcional)","aria-label":"Detalle"},v.detalle||"")},bt=h("button",{type:"button",class:"cfx-ga-bt pri anc",
onclick:async()=>{bt.disabled=!0;try{const r=await o.rpc("cfx_garantia_guardar",{p:{id:g?g.id:null,ref_tipo:v.ref_tipo||"",ref_id:v.ref_id||null,cliente_uid:v.cliente_uid||null,que:f.que.value,nombre:f.
nombre.value,tel:f.tel.value,cubre:f.cubre.value,meses:f.meses.value,desde:f.desde.value,detalle:f.detalle.value}});z.replaceChildren(h("div",{class:"cfx-ga-c"},h("p",null,"✅ Garantía guardada: vale h\
asta el "+fecha(r.hasta)+"."),enviar(o,r),h("button",{type:"button",class:"cfx-ga-bt anc",onclick:()=>listo?listo(r):z.replaceChildren()},"Listo")))}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"g\
arantias"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},g?"Guardar cambios":"🛡️ Dar garantía");z.replaceChildren(h("div",{class:"cfx-ga-c"},h("h3",null,g?"✏️ Corregir garantía":
"🛡️ Garantía nueva"),h("label",null,"¿De qué es?",f.que),h("div",{class:"cfx-ga-dos"},h("label",null,"Cliente",f.nombre),h("label",null,"WhatsApp",f.tel)),h("div",{class:"cfx-ga-dos"},h("label",
null,"Cubre",f.cubre),h("label",null,"Meses",f.meses)),h("label",null,"Desde (vacío = hoy)",f.desde),h("label",null,"Detalle",f.detalle),bt,h("button",{type:"button",class:"cfx-ga-bt anc",onclick:()=>z.
replaceChildren()},"Cancelar"))),f.que.focus()}function tarjeta(g,o,d,recargar){const[cls,txt]=estado(g),zona=h("div"),acc=h("div",{class:"cfx-ga-acc"});if(acc.append(h("button",{type:"button",class:"\
cfx-ga-bt",onclick:()=>zona.replaceChildren(h("div",{class:"cfx-ga-c"},enviar(o,g)))},"📲 Link"),h("button",{type:"button",class:"cfx-ga-bt",onclick:()=>formulario(zona,o,g,null,recargar)},"✏️ Corre\
gir")),g.reclamo==="abierto"){const resp=h("textarea",{maxlength:"300",placeholder:"Respuesta para el cliente (opcional)","aria-label":"Respuesta"}),responder=async est=>{try{await o.rpc("cfx_garantia\
_resolver",{p_id:g.id,p_estado:est,p_resp:resp.value}),aviso(est==="resuelto"?"✅ Reclamo resuelto":"Respondido"),recargar()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"garantias"),aviso("⚠️ "+
(e.message||e))}};acc.append(h("button",{type:"button",class:"cfx-ga-bt pri",onclick:()=>zona.replaceChildren(h("div",{class:"cfx-ga-c"},h("label",null,"Respuesta",resp),h("div",{class:"cfx-ga-acc"},h(
"button",{type:"button",class:"cfx-ga-bt pri",onclick:()=>responder("resuelto")},"✅ Resuelto"),h("button",{type:"button",class:"cfx-ga-bt",onclick:()=>responder("rechazado")},"❌ No lo cubre"))))},
"💬 Responder reclamo"))}return d.dueno&&acc.append(h("button",{type:"button",class:"cfx-ga-bt","aria-label":"Borrar garantía",onclick:async()=>{if(await confirmar('¿Borrar la garantía de "'+g.que+
'"? El link del cliente deja de funcionar.'))try{await o.rpc("cfx_garantia_borrar",{p_id:g.id}),recargar()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"garantias"),aviso("⚠️ "+(e.message||e))}}},
"🗑️")),h("div",{class:"cfx-ga-c"+(cls==="venc"?" cfx-ga-off":""),"data-cfx-estado":cls,"data-cfx-fecha":g.created_at,"data-cfx-nombre":g.nombre,"data-cfx-buscar":[g.que,g.telefono].join(" ")},h("\
div",{class:"cfx-ga-cab"},h("div",null,h("b",null,g.que),h("div",{class:"cfx-ga-sut"},[g.nombre,g.telefono].filter(Boolean).join(" · "))),h("span",{class:"cfx-ga-est "+cls},txt)),h("div",{class:"cfx-\
ga-sut"},"Cubre: "+(CUBRE_T[g.cubre]||g.cubre)+" · "+g.meses+(g.meses===1?" mes":" meses")+" · hasta "+fecha(g.hasta)+(g.dias>=0?" ("+g.dias+" días)":"")),g.detalle?h("div",{class:"cfx-ga-sut"},g.detalle):
null,g.reclamo==="abierto"?h("div",null,"🛎️ "+(g.reclamo_nota||"El cliente usó la garantía")):g.reclamo?h("div",{class:"cfx-ga-sut"},(g.reclamo==="resuelto"?"✅ Reclamo resuelto":"❌ Reclamo no\
 cubierto")+(g.respuesta?": "+g.respuesta:"")):null,acc,zona)}async function panel(z,o){o=Object.assign({},o||{}),estilo(),z.replaceChildren(h("p",{class:"cfx-ga-sut"},"Cargando…"));let d;try{d=await o.
rpc("cfx_garantia_lista",{})}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"garantias"),z.replaceChildren(h("p",{class:"cfx-ga-sut"},"⚠️ "+(e.message||e)));return}const recargar=()=>panel(z,o),
R=h("div",{class:"cfx-ga"});if(!d.activo){R.append(h("div",{class:"cfx-ga-c"},h("h3",null,"🛡️ Garantías"),h("p",null,"Da garantía a lo que vendes o al trabajo que haces: el cliente la ve en su l\
ink, sabe hasta cuándo vale y la usa en 1 toque si la necesita."),typeof o.probar=="function"?h("button",{type:"button",class:"cfx-ga-bt pri anc",onclick:()=>o.probar("garantias")},"🧩 Ver el módulo"):
null)),z.replaceChildren(R);return}const cu=d.cuenta||{};R.append(h("div",{class:"cfx-ga-k"},h("div",null,h("small",{class:"cfx-ga-sut"},"Vigentes"),h("b",null,String(cu.vigentes||0))),h("div",null,h(
"small",{class:"cfx-ga-sut"},"Vencen en 30 días"),h("b",null,String(cu.vencen||0))),h("div",null,h("small",{class:"cfx-ga-sut"},"Reclamos"),h("b",null,String(cu.reclamos||0)))));const form=h("div");R.
append(h("button",{type:"button",class:"cfx-ga-bt pri anc",onclick:()=>formulario(form,o,null,null,recargar)},"➕ Dar garantía"),form);const lista=h("div",{class:"cfx-ga-l"}),barra=h("div");(d.lista||
[]).forEach(g=>lista.append(tarjeta(g,o,d,recargar))),R.append(h("div",{class:"cfx-ga-c"},h("h3",null,"Tus garantías"),(d.lista||[]).length?[barra,lista]:h("p",{class:"cfx-ga-sut"},"Aún no das garant\
ías."))),z.replaceChildren(R),(d.lista||[]).length&&window.CFX_FILTRO&&window.CFX_FILTRO.montar&&window.CFX_FILTRO.montar(barra,{en:lista,buscar:"Buscar garantía, cliente o teléfono…",fecha:!0,orden:!0,
clave:"cfx-garantias",min:4,grupos:[{k:"estado",t:"Estado",op:[["activas","Vigentes",["vig","pronto","rec"]],["rec","Reclamos"],["pronto","Vencen pronto"],["venc","Vencidas"]]}],inicial:{g:{estado:"ac\
tivas"},o:"",f:""},vacio:"Ninguna garantía coincide"})}async function boton(el,o){if(o=Object.assign({},o||{}),!el||!o.rpc||!o.ref_id)return;estilo();let g=null;try{g=await o.rpc("cfx_garantia_de",{p_tipo:o.
ref_tipo||"",p_ref:String(o.ref_id)})}catch{el.replaceChildren();return}const zona=h("div"),pintar=x=>{const R=h("div",{class:"cfx-ga"});if(x){const[cls,txt]=estado(x);R.append(h("div",{class:"cfx-ga-\
c"},h("div",{class:"cfx-ga-cab"},h("div",null,h("b",null,"🛡️ Garantía"),h("div",{class:"cfx-ga-sut"},(CUBRE_T[x.cubre]||x.cubre)+" · hasta "+fecha(x.hasta))),h("span",{class:"cfx-ga-est "+cls},
txt)),enviar(o,x),h("button",{type:"button",class:"cfx-ga-bt",onclick:()=>formulario(zona,o,x,null,pintar)},"✏️ Corregir"),zona))}else R.append(h("button",{type:"button",class:"cfx-ga-bt anc",onclick:()=>formulario(
zona,o,null,{ref_tipo:o.ref_tipo||"",ref_id:String(o.ref_id),que:o.que,nombre:o.nombre,tel:o.tel,cliente_uid:o.cliente_uid},pintar)},"🛡️ Dar garantía"),zona);el.replaceChildren(R)};pintar(g)}const GUARDA="\
cfx-garantias",leer=()=>{try{return JSON.parse(localStorage.getItem(GUARDA)||"[]").filter(t=>/^[0-9a-f]{20,40}$/.test(t))}catch{return[]}},guardar=t=>{try{localStorage.setItem(GUARDA,JSON.stringify([t].
concat(leer().filter(x=>x!==t)).slice(0,10)))}catch{}};async function publico(z,o){if(o=Object.assign({},o||{}),!z||!o.rpc)return;estilo();const m=/(?:^|[#&?])garantia=([0-9a-f]{20,40})/.exec((location.
hash||"")+"&"+(location.search||"")),nueva=o.token||m&&m[1];nueva&&guardar(nueva);const l=leer();if(!l.length){z.replaceChildren();return}const vs=(await Promise.all(l.map(t=>o.rpc("cfx_garantia_ver",
{p_token:t}).then(g=>g&&Object.assign(g,{token:t})).catch(()=>null)))).filter(Boolean);if(!vs.length){z.replaceChildren();return}const R=h("div",{class:"cfx-ga"},h("h3",null,"🛡️ Tus garantías"));
vs.forEach(g=>{const[cls,txt]=estado(g),zona=h("div"),usar=g.dias>=0&&g.reclamo!=="abierto"?h("button",{type:"button",class:"cfx-ga-bt pri anc",onclick:()=>{const nota=h("textarea",{maxlength:"300",placeholder:"\
Cuéntanos qué pasó","aria-label":"Qué pasó"}),env=h("button",{type:"button",class:"cfx-ga-bt pri anc",onclick:async()=>{env.disabled=!0;try{const r=await o.rpc("cfx_garantia_reclamar",{p_token:g.
token,p_nota:nota.value});r&&r.ok?(zona.replaceChildren(h("p",null,"✅ Listo: el negocio recibió tu aviso y te va a contactar.")),usar.hidden=!0):aviso("⚠️ "+(r&&r.error||"No se pudo enviar"))}catch(e){
window.CFX_ERRORES&&CFX_ERRORES.falla(e,"garantias"),aviso("⚠️ "+(e.message||e))}finally{env.disabled=!1}}},"Enviar");zona.replaceChildren(h("label",null,"¿Qué pasó?",nota),env),nota.focus()}},
"🛡️ Usar mi garantía"):null;R.append(h("div",{class:"cfx-ga-c"},h("div",{class:"cfx-ga-cab"},h("div",null,h("b",null,g.que),h("div",{class:"cfx-ga-sut"},g.negocio||"")),h("span",{class:"cfx-ga-e\
st "+cls},txt)),h("div",{class:"cfx-ga-sut"},"Cubre: "+(CUBRE_T[g.cubre]||g.cubre)+" · vale hasta el "+fecha(g.hasta)+(g.dias>=0?" (quedan "+g.dias+" días)":"")),g.detalle?h("div",{class:"cfx-ga-sut"},
g.detalle):null,g.reclamo==="abierto"?h("p",null,"🛎️ Ya avisaste: el negocio te va a contactar."):g.reclamo?h("p",{class:"cfx-ga-sut"},(g.reclamo==="resuelto"?"✅ Resuelto":"❌ No lo cubre la gar\
antía")+(g.respuesta?": "+g.respuesta:"")):null,usar,zona))}),z.replaceChildren(R),nueva&&z.scrollIntoView({block:"start"})}window.CFX_GARANTIAS={panel,boton,publico}})();
