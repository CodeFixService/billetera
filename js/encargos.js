/* Copia reducida: se edita en centromando/nucleo/encargos.js */
(function(){"use strict";if(window.CFX_ENCARGOS&&!window.CFX_ENCARGOS.cargador)return;const CSS=".cfx-en{display:grid;gap:10px;min-width:0;max-width:760px;margin:0 auto}.cfx-en h3{margin:4px 0;font-si\
ze:16px}.cfx-en p{margin:2px 0}.cfx-en-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;display:grid;gap:8px;min-width:0;background:var(--cfx-tarjeta,transp\
arent)}.cfx-en-k{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cfx-en-k div{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:12px;padding:8px;min-width:0}.cfx-en-k b{display:block;f\
ont-size:18px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.cfx-en-sut{color:var(--cfx-texto-2,#71717a);font-size:13px}.cfx-en input,.cfx-en textarea{width:100%;box-sizing:border-box;min-h\
eight:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 10px}.cfx-en textarea{min-height:64px;resize:vert\
ical}.cfx-en label{display:grid;gap:4px;font-size:13px;color:var(--cfx-texto-2,#71717a);min-width:0}.cfx-en-bt{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;min\
-width:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px 12px;box-sizing:b\
order-box}.cfx-en-bt.pri{border:0;background:var(--brand,var(--marca,#059669));color:#fff;font-weight:800}.cfx-en-bt.anc{width:100%}.cfx-en-bt:disabled{opacity:.5}.cfx-en-dos{display:grid;grid-templat\
e-columns:1fr 1fr;gap:8px}.cfx-en-l{display:grid;gap:8px}.cfx-en-acc{display:flex;flex-wrap:wrap;gap:6px}.cfx-en-cab{display:flex;align-items:flex-start;gap:8px;min-width:0}.cfx-en-cab>div{flex:1;min-\
width:0}.cfx-en-cab b{overflow-wrap:anywhere}.cfx-en-cod{font-family:ui-monospace,monospace;letter-spacing:.5px}.cfx-en-big{font-family:ui-monospace,monospace;font-size:22px;font-weight:800;letter-spa\
cing:1px;text-align:center}.cfx-en-est{flex:none;font-size:12px;font-weight:700;border-radius:999px;padding:3px 9px;border:1px solid currentColor;white-space:nowrap}.cfx-en-est.pedido{color:var(--cfx-\
texto-2,#71717a)}.cfx-en-est.encargado{color:#2563eb}.cfx-en-est.llego{color:#059669}.cfx-en-est.entregado{color:#16a34a}.cfx-en-est.anulado{color:#dc2626}.cfx-en-off{opacity:.6}.cfx-en-pasos{display:\
flex;gap:4px;flex-wrap:wrap}.cfx-en-pasos span{font-size:12px;border-radius:999px;padding:3px 8px;border:1px solid var(--cfx-borde,#d4d4d8)}.cfx-en-pasos span.on{background:var(--brand,var(--marca,#05\
9669));border-color:transparent;color:#fff}@media (max-width:420px){.cfx-en-dos{grid-template-columns:1fr}.cfx-en-k b{font-size:16px}}";function estilo(){if(!document.getElementById("cfx-en-css")){const s=document.
createElement("style");s.id="cfx-en-css",s.textContent=CSS,document.head.appendChild(s)}}function h(tag,at,...hijos){const e=document.createElement(tag);return Object.entries(at||{}).forEach(([k,v])=>{
v==null||v===!1||(k.startsWith("on")?e.addEventListener(k.slice(2),v):k==="class"?e.className=v:e.setAttribute(k,v===!0?"":v))}),hijos.flat().forEach(x=>{x!=null&&x!==!1&&e.append(x.nodeType?x:String(
x))}),e}const plata=n=>"$"+Math.round(+n||0).toLocaleString("es-CL"),num=v=>Math.round(+String(v??"").replace(/\D/g,"")||0),fecha=d=>{const p=String(d||"").slice(0,10).split("-");return p.length===3?p[2]+
"/"+p[1]+"/"+p[0]:""},aviso=t=>window.CFX_AVISO?window.CFX_AVISO(t):window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(t):console.log(t),confirmar=t=>window.CFX_DIALOGO&&window.CFX_DIALOGO.confirmar?window.
CFX_DIALOGO.confirmar(t):Promise.resolve(!1),ESTADOS=[["pedido","Pedido"],["encargado","Encargado"],["llego","Llegó"],["entregado","Entregado"],["anulado","Anulado"]],NOMBRE=Object.fromEntries(ESTADOS),
wa=t=>{let d=String(t||"").replace(/\D/g,"");return d.length===9&&d[0]==="9"?d="56"+d:d.length===8&&(d="569"+d),d.length>=10?d:""};function pasos(est){const orden=["pedido","encargado","llego","entreg\
ado"],i=orden.indexOf(est);return est==="anulado"?h("div",{class:"cfx-en-pasos"},h("span",{class:"on"},"❌ Anulado")):h("div",{class:"cfx-en-pasos","aria-label":"Avance: "+NOMBRE[est]},orden.map((k,j)=>h(
"span",{class:j<=i?"on":""},NOMBRE[k])))}function cobro(caja,o,it,boton,fin){if(caja.replaceChildren(),window.CFX_VENTA&&window.CFX_VENTA.montar){const api=window.CFX_VENTA.montar(caja,{titulo:"Cobro",
ico:"caja",boton,flotante:!1,calcId:"encargos",recibido:!0,items:it&&it.precio>0?[Object.assign({id:"enc",cat:"📦 Encargo"},it)]:[],cobrar:async v=>{if(!(v.total>0))throw new Error("Escribe el monto");
return fin(v)}});api&&api.agregar&&it&&it.precio>0&&api.agregar(Object.assign({id:"enc",cat:"📦 Encargo"},it),1);return}const mon=h("input",{inputmode:"numeric",placeholder:"Monto","aria-label":"Mon\
to",value:it&&it.precio>0?String(it.precio):""}),bt=h("button",{type:"button",class:"cfx-en-bt pri anc",onclick:async()=>{bt.disabled=!0;try{await fin({total:num(mon.value),medio:"efectivo"})}catch(e){
window.CFX_ERRORES&&CFX_ERRORES.falla(e,"encargos"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},boton);caja.append(mon,bt)}function formulario(z,o,d,e,listo){const v=e||{},dl="cfx-en-pro\
v-"+Math.random().toString(36).slice(2,7),f={que:h("input",{maxlength:"200",placeholder:"Ej: casco talla M rojo",value:v.que||"","aria-label":"Qué encargó"}),cant:h("input",{inputmode:"numeric",maxlength:"\
3",value:String(v.cant||1),"aria-label":"Cantidad"}),nombre:h("input",{maxlength:"60",placeholder:"Nombre del cliente",value:v.nombre||"","aria-label":"Nombre del cliente"}),tel:h("input",{inputmode:"\
tel",maxlength:"20",placeholder:"9 1234 5678",value:v.tel||"","aria-label":"WhatsApp del cliente"}),precio:h("input",{inputmode:"numeric",placeholder:"Total acordado (opcional)",value:v.precio!=null?String(
v.precio):"","aria-label":"Precio"}),abono:h("input",{inputmode:"numeric",placeholder:"0","aria-label":"Abono"}),proveedor:h("input",{maxlength:"60",placeholder:"Opcional",value:v.proveedor||"",list:dl,
"aria-label":"Proveedor"}),para:h("input",{type:"date",value:v.para||"","aria-label":"Llega aprox."}),nota:h("textarea",{maxlength:"300",placeholder:"Talla, color, modelo… (opcional)","aria-label":"\
Nota"},v.nota||"")},caja=h("div"),datos=extra=>Object.assign({id:v.id||null,que:f.que.value,cant:num(f.cant.value)||1,nombre:f.nombre.value,tel:f.tel.value,precio:f.precio.value.trim()===""?null:num(f.
precio.value),proveedor:f.proveedor.value,para:f.para.value||null,nota:f.nota.value},extra||{}),guardar2=h("button",{type:"button",class:"cfx-en-bt pri anc",onclick:async()=>{const ab=e?0:num(f.abono.
value);if(ab>0){cobro(caja,o,{t:"Abono encargo · "+(f.que.value||"").slice(0,40),precio:ab},"Cobrar abono y guardar",async vt=>{const r=await o.rpc("cfx_encargo_guardar",{p:datos({abono:vt.total,medio:vt.
medio})});return aviso("📦 Encargo "+r.codigo+" anotado · abono "+plata(r.abono)),listo(r),r}),guardar2.hidden=!0;return}guardar2.disabled=!0;try{const r=await o.rpc("cfx_encargo_guardar",{p:datos()});
aviso(e?"✅ Guardado":"📦 Encargo "+r.codigo+" anotado"),listo(r)}catch(er){window.CFX_ERRORES&&CFX_ERRORES.falla(er,"encargos"),aviso("⚠️ "+(er.message||er))}finally{guardar2.disabled=!1}}},e?
"Guardar cambios":"Guardar encargo"),cerrar=h("button",{type:"button",class:"cfx-en-bt",onclick:()=>listo(null)},"Cancelar");z.replaceChildren(h("div",{class:"cfx-en-c"},h("h3",null,e?"✏️ Corregir "+
v.codigo:"➕ Anotar encargo"),h("label",null,"¿Qué encargó?",f.que),h("div",{class:"cfx-en-dos"},h("label",null,"Cantidad",f.cant),h("label",null,"Precio total",f.precio)),h("div",{class:"cfx-en-d\
os"},h("label",null,"Cliente",f.nombre),h("label",null,"WhatsApp",f.tel)),h("div",{class:"cfx-en-dos"},h("label",null,"Proveedor",f.proveedor),h("label",null,"Llega aprox.",f.para)),h("datalist",{id:dl},
(d.proveedores||[]).map(p=>h("option",{value:String(p)}))),h("label",null,"Nota",f.nota),e?null:h("label",null,"Abono hoy (opcional)",f.abono),caja,guardar2,cerrar)),f.que.focus()}function mensaje(e,o){
const base=typeof o.linkPublico=="function"?String(o.linkPublico()||""):"";return"Hola "+String(e.nombre||"").split(" ")[0]+", llegó tu encargo: "+e.que+" ("+e.codigo+")"+(o.negocio?" en "+o.negocio:
"")+"."+(e.saldo>0?" Saldo por pagar: "+plata(e.saldo)+".":"")+(base?" Míralo aquí: "+base.replace(/#.*$/,"")+"#encargo="+e.token:"")}function tarjeta(e,o,d,recargar){const zona=h("div"),accion=(t,fn,cls)=>h(
"button",{type:"button",class:"cfx-en-bt"+(cls?" "+cls:""),onclick:fn},t),estado=async(k,extra)=>{try{const r=await o.rpc("cfx_encargo_estado",Object.assign({p_id:e.id,p_estado:k},extra||{}));aviso(k===
"llego"?r.avisado?"📦 Llegó · el cliente ya recibió el aviso":"📦 Llegó · avísale por WhatsApp":"✅ "+NOMBRE[k]),recargar()}catch(er){window.CFX_ERRORES&&CFX_ERRORES.falla(er,"encargos"),aviso(
"⚠️ "+(er.message||er))}},abierto=["pedido","encargado","llego"].includes(e.estado),acc=h("div",{class:"cfx-en-acc"});e.estado==="pedido"&&acc.append(accion("🚚 Encargado",()=>estado("encargado"))),
(e.estado==="pedido"||e.estado==="encargado")&&acc.append(accion("📦 Llegó",()=>estado("llego"),"pri")),e.estado==="llego"&&acc.append(accion("✅ Entregar",()=>{cobro(zona,o,e.saldo>0?{t:"Saldo en\
cargo "+e.codigo,precio:e.saldo}:null,"Cobrar y entregar",async v=>{const r=await o.rpc("cfx_encargo_estado",{p_id:e.id,p_estado:"entregado",p_cobro:v.total,p_medio:v.medio});return aviso("✅ Entregado\
 · "+plata(v.total)),recargar(),r}),zona.append(h("button",{type:"button",class:"cfx-en-bt anc",onclick:()=>estado("entregado",{p_cobro:0})},e.saldo>0?"Entregar sin cobrar ahora":"✅ Entregar (nada po\
r cobrar)"))},"pri"));const num2=wa(e.tel);e.estado==="llego"&&num2&&acc.append(h("a",{class:"cfx-en-bt"+(e.avisado_at?"":" pri"),href:"https://wa.me/"+num2+"?text="+encodeURIComponent(mensaje(e,o)),target:"\
_blank",rel:"noopener",onclick:()=>{o.rpc("cfx_encargo_avisado",{p_id:e.id}).catch(()=>{})}},e.avisado_at?"📲 Avisar de nuevo":"📲 Avisar por WhatsApp")),abierto&&(acc.append(accion("💵 Abonar",
()=>cobro(zona,o,null,"Cobrar abono",async v=>{const r=await o.rpc("cfx_encargo_abonar",{p_id:e.id,p_monto:v.total,p_medio:v.medio});return aviso("💵 Abono "+plata(v.total)),recargar(),r}))),acc.append(
accion("✏️",()=>formulario(zona,o,d,e,r=>r?recargar():zona.replaceChildren()),null)),acc.lastChild.setAttribute("aria-label","Corregir "+e.codigo),d.dueno&&acc.append(accion("Anular",async()=>{await confirmar(
"¿Anular el encargo "+e.codigo+"?"+(e.abono>0?" Se anota la devolución del abono ("+plata(e.abono)+").":""))&&estado("anulado")})));const plataTxt=[e.precio!=null?"Total "+plata(e.precio):null,e.abono>
0?"Abonó "+plata(e.abono):null,e.pagado>0?"Pagó "+plata(e.pagado):null,e.saldo>0&&abierto?"Saldo "+plata(e.saldo):null,e.devuelto>0?"Devuelto "+plata(e.devuelto):null].filter(Boolean).join(" · ");return h(
"div",{class:"cfx-en-c"+(abierto?"":" cfx-en-off"),"data-cfx-estado":e.estado,"data-cfx-fecha":e.created_at,"data-cfx-nombre":e.nombre,"data-cfx-buscar":[e.codigo,e.tel,e.proveedor].filter(Boolean).join(
" ")},h("div",{class:"cfx-en-cab"},h("div",null,h("b",null,e.que+(e.cant>1?" ×"+e.cant:"")),h("div",{class:"cfx-en-sut"},h("span",{class:"cfx-en-cod"},e.codigo)," · "+e.nombre+(e.tel?" · "+e.tel:"")+
(e.origen==="publico"?" · 🌐 desde tu página":""))),h("span",{class:"cfx-en-est "+e.estado},NOMBRE[e.estado])),pasos(e.estado),plataTxt?h("div",{class:"cfx-en-sut"},plataTxt):null,e.proveedor||e.para?
h("div",{class:"cfx-en-sut"},[e.proveedor?"🚚 "+e.proveedor:null,e.para?"Llega aprox. "+fecha(e.para):null].filter(Boolean).join(" · ")):null,e.nota?h("div",{class:"cfx-en-sut"},e.nota):null,acc.childNodes.
length?acc:null,zona)}async function panel(z,o){o=Object.assign({},o||{}),estilo(),z.replaceChildren(h("p",{class:"cfx-en-sut"},"Cargando…"));let d;try{d=await o.rpc("cfx_encargo_lista",{})}catch(e){
window.CFX_ERRORES&&CFX_ERRORES.falla(e,"encargos"),z.replaceChildren(h("p",{class:"cfx-en-sut"},"⚠️ "+(e.message||e)));return}const recargar=()=>panel(z,o),R=h("div",{class:"cfx-en"}),cu=d.cuenta||
{};if(!d.activo)R.append(h("div",{class:"cfx-en-c"},h("h3",null,"📦 Encargos con abono"),h("p",null,"Cuando un cliente pide algo que no tienes, lo anotas, deja un abono y le avisamos solo cuando lle\
ga. También pueden pedirlo desde tu página."),typeof o.probar=="function"?h("button",{type:"button",class:"cfx-en-bt pri anc",onclick:()=>o.probar("encargos")},"🧩 Ver el módulo"):null));else{R.append(
h("div",{class:"cfx-en-k"},h("div",null,h("small",{class:"cfx-en-sut"},"Por llegar"),h("b",null,String((cu.pedido||0)+(cu.encargado||0)))),h("div",null,h("small",{class:"cfx-en-sut"},"Por entregar"),h(
"b",null,String(cu.llego||0))),h("div",null,h("small",{class:"cfx-en-sut"},"Abonos"),h("b",null,plata(d.abonos)))));const form=h("div");R.append(h("button",{type:"button",class:"cfx-en-bt pri anc",onclick:()=>formulario(
form,o,d,null,r=>r?recargar():form.replaceChildren())},"➕ Anotar encargo"),form)}const lista=h("div",{class:"cfx-en-l"});(d.lista||[]).forEach(e=>lista.append(tarjeta(e,o,d,recargar)));const barra=h(
"div");R.append(h("div",{class:"cfx-en-c"},h("h3",null,"Tus encargos"),(d.lista||[]).length?[barra,lista]:h("p",{class:"cfx-en-sut"},"Aún no hay encargos."))),z.replaceChildren(R),(d.lista||[]).length&&
window.CFX_FILTRO&&window.CFX_FILTRO.montar&&window.CFX_FILTRO.montar(barra,{en:lista,buscar:"Buscar encargo, cliente o código…",fecha:!0,orden:!0,clave:"cfx-encargos",min:4,grupos:[{k:"estado",t:"\
Estado",op:[["abiertos","Abiertos",["pedido","encargado","llego"]]].concat(ESTADOS)}],inicial:{g:{estado:"abiertos"},o:"",f:""},vacio:"Ningún encargo coincide"})}const GUARDA="cfx-encargos",leer=()=>{
try{return JSON.parse(localStorage.getItem(GUARDA)||"[]").filter(t=>/^[0-9a-f]{32}$/.test(t))}catch{return[]}},guardar=t=>{try{const l=[t].concat(leer().filter(x=>x!==t)).slice(0,10);localStorage.setItem(
GUARDA,JSON.stringify(l))}catch{}};async function publico(z,o){o=Object.assign({},o||{});const llave=String(o.llave||o.negocio||"");if(!z||!o.rpc||!llave)return;estilo();const m=/(?:^|[#&])encargo=([0-9a-f]{32})/.
exec(location.hash||"");m&&guardar(m[1]);let abierto=!1;try{abierto=!!await o.rpc("cfx_encargos_abierto",{p_llave:llave})}catch{abierto=!1}const tokens=leer();if(!abierto&&!tokens.length){z.replaceChildren();
return}const R=h("div",{class:"cfx-en"}),mios=h("div",{class:"cfx-en-l"}),pintarMios=async()=>{const l=leer();if(!l.length){mios.replaceChildren();return}const vs=(await Promise.all(l.map(t=>o.rpc("cf\
x_encargo_ver",{p_token:t}).catch(()=>null)))).filter(Boolean);mios.replaceChildren(...vs.length?[h("h3",null,"📦 Tus encargos")]:[],...vs.map(e=>h("div",{class:"cfx-en-c"},h("div",{class:"cfx-en-ca\
b"},h("div",null,h("b",null,e.que+(e.cant>1?" ×"+e.cant:"")),h("div",{class:"cfx-en-sut"},h("span",{class:"cfx-en-cod"},e.codigo),e.negocio?" · "+e.negocio:"")),h("span",{class:"cfx-en-est "+e.estado},
NOMBRE[e.estado]||e.estado)),pasos(e.estado),h("div",{class:"cfx-en-sut"},e.estado==="llego"?"✅ Ya llegó: pasa a retirarlo"+(e.saldo>0?" · saldo "+plata(e.saldo):""):e.estado==="entregado"?"Entreg\
ado. ¡Gracias!":e.estado==="anulado"?"Este encargo se anuló.":(e.abono>0?"Abonaste "+plata(e.abono)+" · ":"")+(e.para?"Llega aprox. "+fecha(e.para):"Te avisamos por WhatsApp cuando llegue")))))};if(abierto){
const zona=h("div"),abrir=h("button",{type:"button",class:"cfx-en-bt pri anc",onclick:()=>{abrir.hidden=!0;const f={que:h("input",{maxlength:"200",placeholder:"¿Qué necesitas? (modelo, talla, color…)",
"aria-label":"Qué necesitas"}),cant:h("input",{inputmode:"numeric",maxlength:"3",value:"1","aria-label":"Cantidad"}),nombre:h("input",{maxlength:"60",placeholder:"Tu nombre",autocomplete:"name","aria\
-label":"Tu nombre"}),tel:h("input",{inputmode:"tel",maxlength:"20",placeholder:"Tu WhatsApp: 9 1234 5678",autocomplete:"tel","aria-label":"Tu WhatsApp"}),nota:h("textarea",{maxlength:"300",placeholder:"\
Algo más (opcional)","aria-label":"Nota"})},env=h("button",{type:"button",class:"cfx-en-bt pri anc",onclick:async()=>{env.disabled=!0;try{const r=await o.rpc("cfx_encargo_pedir",{p_llave:llave,p:{que:f.
que.value,cant:num(f.cant.value)||1,nombre:f.nombre.value,tel:f.tel.value,nota:f.nota.value}});guardar(r.token),zona.replaceChildren(h("div",{class:"cfx-en-c"},h("p",null,"✅ ¡Listo! El negocio recibió\
 tu encargo. Te avisamos por WhatsApp cuando llegue."),h("div",{class:"cfx-en-big"},r.codigo))),abrir.hidden=!1,pintarMios()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"encargos"),aviso("⚠️ "+
(e.message||e))}finally{env.disabled=!1}}},"Enviar encargo");zona.replaceChildren(h("div",{class:"cfx-en-c"},h("label",null,"¿Qué necesitas?",f.que),h("div",{class:"cfx-en-dos"},h("label",null,"Tu n\
ombre",f.nombre),h("label",null,"Cantidad",f.cant)),h("label",null,"WhatsApp",f.tel),h("label",null,"Nota",f.nota),env)),f.que.focus()}},"📦 Encargar algo que no está");R.append(h("div",{class:"cfx\
-en-c"},h("h3",null,"¿No encuentras lo que buscas?"),h("p",{class:"cfx-en-sut"},"Encárgalo: lo pedimos y te avisamos cuando llegue."),abrir,zona))}R.append(mios),z.replaceChildren(R),pintarMios(),m&&
z.scrollIntoView({block:"start"})}window.CFX_ENCARGOS={panel,publico}})();
