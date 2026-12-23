/* Copia reducida: se edita en centromando/nucleo/ficha.js */
(function(){"use strict";if(window.CFX_FICHA&&!window.CFX_FICHA.cargador)return;const CSS=".cfx-fi{display:grid;gap:10px;min-width:0;max-width:760px;margin:0 auto}.cfx-fi h3{margin:4px 0;font-size:16p\
x}.cfx-fi p{margin:2px 0}.cfx-fi-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;display:grid;gap:8px;min-width:0;background:var(--cfx-tarjeta,transparent)\
}.cfx-fi-sut{color:var(--cfx-texto-2,#71717a);font-size:13px;overflow-wrap:anywhere}.cfx-fi input,.cfx-fi select{width:100%;box-sizing:border-box;min-height:44px;border-radius:12px;border:1px solid va\
r(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 10px}.cfx-fi label{display:grid;gap:4px;font-size:13px;color:var(--cfx-texto-2,#71717a);min-width:\
0}.cfx-fi label.cfx-fi-chk{display:flex;align-items:center;gap:8px;margin:0;color:inherit;font-size:14px;min-height:44px}.cfx-fi label.cfx-fi-chk input{width:22px;height:22px;min-height:22px;margin:0;\
flex:none}.cfx-fi-bt{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;min-width:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--\
cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px 12px;box-sizing:border-box}.cfx-fi-bt.pri{border:0;background:var(--brand,var(--marca,#059669));color:#fff;\
font-weight:800}.cfx-fi-bt.anc{width:100%}.cfx-fi-bt:disabled{opacity:.5}.cfx-fi-dos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cfx-fi-l{display:grid;gap:8px}.cfx-fi-acc{display:flex;flex-wra\
p:wrap;gap:6px}.cfx-fi-pl{display:flex;flex-wrap:wrap;gap:6px}.cfx-fi-pl button.on{background:var(--brand,var(--marca,#059669));color:#fff;border-color:transparent}.cfx-fi-t{display:grid;grid-template\
-columns:auto 1fr;gap:4px 12px;font-size:14px}.cfx-fi-t dt{color:var(--cfx-texto-2,#71717a)}.cfx-fi-t dd{margin:0;overflow-wrap:anywhere;font-weight:600}@media (max-width:420px){.cfx-fi-dos{grid-templ\
ate-columns:1fr}}";function estilo(){if(!document.getElementById("cfx-fi-css")){const s=document.createElement("style");s.id="cfx-fi-css",s.textContent=CSS,document.head.appendChild(s)}}function h(tag,at,...hijos){
const e=document.createElement(tag);return Object.entries(at||{}).forEach(([k,v])=>{v==null||v===!1||(k.startsWith("on")?e.addEventListener(k.slice(2),v):k==="class"?e.className=v:e.setAttribute(k,v===
!0?"":v))}),hijos.flat(1/0).forEach(x=>{x!=null&&x!==!1&&e.append(x.nodeType?x:String(x))}),e}const aviso=t=>window.CFX_AVISO?window.CFX_AVISO(t):window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(t):console.
log(t),confirmar=t=>window.CFX_DIALOGO&&window.CFX_DIALOGO.confirmar?window.CFX_DIALOGO.confirmar(t):Promise.resolve(!1),fecha=d=>{const p=String(d||"").slice(0,10).split("-");return p.length===3?p[2]+
"/"+p[1]+"/"+p[0]:""},C=(k,t,tipo,x)=>Object.assign({k,t,tipo:tipo||"texto"},x||{}),PLANTILLAS={ebike:{t:"⚡ E-bike",c:[C("marca","Marca y modelo"),C("motor","Motor"),C("bateria","Batería","texto",{
u:"Wh"}),C("ciclos","Ciclos de carga","numero"),C("km","Kilómetros","numero",{u:"km"}),C("serie","N° de serie"),C("firmware","Firmware")]},bici:{t:"🚲 Bici",c:[C("marca","Marca y modelo"),C("talla",
"Talla del cuadro"),C("aro","Aro","opcion",{op:["12","16","20","24","26","27,5","29","700c"]}),C("serie","N° de serie"),C("color","Color"),C("transmision","Transmisión")]},auto:{t:"🚗 Auto",c:[C("\
patente","Patente"),C("marca","Marca y modelo"),C("anio","Año","numero"),C("km","Kilómetros","numero",{u:"km"}),C("color","Color"),C("vin","VIN / chasis"),C("combustible","Combustible","opcion",{op:[
"Bencina","Diésel","Híbrido","Eléctrico","Gas"]})]},moto:{t:"🏍️ Moto",c:[C("patente","Patente"),C("marca","Marca y modelo"),C("cc","Cilindrada","numero",{u:"cc"}),C("anio","Año","numero"),C("\
km","Kilómetros","numero",{u:"km"})]},celular:{t:"📱 Celular / equipo",c:[C("marca","Marca y modelo"),C("imei","IMEI / serie"),C("color","Color"),C("estado","Estado al recibir"),C("accesorios","Acc\
esorios que deja")]},producto:{t:"🏷️ Producto",c:[C("marca","Marca"),C("modelo","Modelo"),C("material","Material"),C("medidas","Medidas"),C("peso","Peso","texto",{u:"kg"}),C("origen","Origen"),C(
"cuidado","Cuidado")]},cabello:{t:"💈 Cabello",c:[C("tipo","Tipo de pelo","opcion",{op:["Liso","Ondulado","Rizado","Afro"]}),C("maquina","N° de máquina"),C("producto","Producto que usa"),C("alergi\
as","Alergias"),C("nota","Cómo le gusta")]},mascota:{t:"🐶 Mascota",c:[C("especie","Especie"),C("raza","Raza"),C("edad","Edad"),C("peso","Peso","numero",{u:"kg"}),C("vacunas","Vacunas al día","si"),
C("cuidados","Cuidados")]},propia:{t:"✍️ Mía",c:[]}};function control(c,v){return c.tipo==="opcion"?h("select",{"aria-label":c.t},h("option",{value:""},"—"),(c.op||[]).map(x=>h("option",{value:x,
selected:v===x},x))):c.tipo==="si"?h("select",{"aria-label":c.t},[["","—"],["Sí","Sí"],["No","No"]].map(([k,t])=>h("option",{value:k,selected:v===k},t))):h("input",{"aria-label":c.t,maxlength:"120",
value:v||"",type:c.tipo==="fecha"?"date":"text",inputmode:c.tipo==="numero"?"decimal":null,placeholder:c.u?c.u:""})}const valor=(c,v)=>v==null||v===""?"":c.tipo==="fecha"?fecha(v):v+(c.u?" "+c.u:"");function tabla(campos,datos){
const fil=(campos||[]).filter(c=>datos&&datos[c.k]!=null&&datos[c.k]!=="");return fil.length?h("dl",{class:"cfx-fi-t"},fil.map(c=>[h("dt",null,c.t),h("dd",null,valor(c,datos[c.k]))])):null}function configurar(z,o,d,listo){
let sel=d.plantilla||o.plantilla||"";const orig=d.plantilla||"",propios=(d.campos||[]).filter(c=>!Object.values(PLANTILLAS).some(p=>p.c.some(x=>x.k===c.k))),zona=h("div",{class:"cfx-fi-l"}),marcas=new Map,
pintar=()=>{marcas.clear();const base=sel&&PLANTILLAS[sel]?PLANTILLAS[sel].c:[],actuales=new Set((d.campos||[]).map(c=>c.k)),lista=base.concat(propios.filter(c=>!base.some(x=>x.k===c.k)));zona.replaceChildren(
...lista.map(c=>{const ch=h("input",{type:"checkbox",checked:!(d.campos||[]).length||actuales.has(c.k)||sel!==orig});return marcas.set(c.k,[ch,c]),h("label",{class:"cfx-fi-chk"},ch,c.t+(c.u?" ("+c.u+"\
)":""))}))},pls=h("div",{class:"cfx-fi-pl"},Object.entries(PLANTILLAS).map(([k,p])=>h("button",{type:"button",class:"cfx-fi-bt"+(k===sel?" on":""),onclick:ev=>{sel=k,pls.querySelectorAll("button").forEach(
b=>b.classList.remove("on")),ev.currentTarget.classList.add("on"),pintar()}},p.t))),nuevo=h("input",{maxlength:"40",placeholder:"Campo propio, ej: Aro trasero","aria-label":"Campo propio"}),tipo=h("se\
lect",{"aria-label":"Tipo"},[["texto","Texto"],["numero","Número"],["fecha","Fecha"],["si","Sí / No"]].map(([k,t])=>h("option",{value:k},t))),sumar=h("button",{type:"button",class:"cfx-fi-bt",onclick:()=>{
const t=nuevo.value.trim();if(t.length<2)return aviso("Escribe el nombre del campo");const k=(t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,
"")||"campo").slice(0,20)+"_p";propios.push(C(k,t,tipo.value)),d=Object.assign({},d,{campos:(d.campos||[]).concat([C(k,t,tipo.value)])}),nuevo.value="",pintar()}},"➕ Sumar"),bt=h("button",{type:"but\
ton",class:"cfx-fi-bt pri anc",onclick:async()=>{const campos=[...marcas.values()].filter(([ch])=>ch.checked).map(([,c])=>c);bt.disabled=!0;try{await o.rpc("cfx_ficha_cfg_guardar",{p_plantilla:sel,p_campos:campos}),
aviso("✅ Ficha guardada"),listo()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"ficha"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},"Guardar campos");pintar(),z.replaceChildren(h("\
div",{class:"cfx-fi-c"},h("h3",null,"⚙️ Campos de tu ficha"),h("p",{class:"cfx-fi-sut"},"Elige una plantilla y marca lo que quieres anotar. Lo ya escrito nunca se borra."),pls,zona,h("div",{class:"\
cfx-fi-dos"},nuevo,tipo),sumar,bt))}async function panel(z,o){o=Object.assign({},o||{}),estilo(),z.replaceChildren(h("p",{class:"cfx-fi-sut"},"Cargando…"));let d,l=[];try{d=await o.rpc("cfx_ficha_cf\
g",{}),d.activo&&(l=await o.rpc("cfx_ficha_lista",{})||[])}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"ficha"),z.replaceChildren(h("p",{class:"cfx-fi-sut"},"⚠️ "+(e.message||e)));return}const recargar=()=>panel(
z,o),R=h("div",{class:"cfx-fi"});if(!d.activo){R.append(h("div",{class:"cfx-fi-c"},h("h3",null,"📋 Ficha técnica"),h("p",null,"Anota los datos de lo que atiendes con tus propios campos (e-bike: mot\
or, batería, ciclos, km · auto: patente, modelo…) y míralos en cada orden, reserva o producto."),typeof o.probar=="function"?h("button",{type:"button",class:"cfx-fi-bt pri anc",onclick:()=>o.probar(
"ficha")},"🧩 Ver el módulo"):null)),z.replaceChildren(R);return}const cfg=h("div");d.dueno?(d.campos||[]).length?R.append(h("div",{class:"cfx-fi-c"},h("h3",null,"📋 Tus campos"),h("p",{class:"cf\
x-fi-sut"},d.campos.map(c=>c.t).join(" · ")),h("button",{type:"button",class:"cfx-fi-bt anc",onclick:()=>configurar(cfg,o,d,recargar)},"⚙️ Cambiar campos"))):configurar(cfg,o,d,recargar):(d.campos||
[]).length||R.append(h("p",{class:"cfx-fi-sut"},"El dueño aún no elige los campos de la ficha.")),R.append(cfg);const lista=h("div",{class:"cfx-fi-l"}),barra=h("div");l.forEach(f=>lista.append(h("di\
v",{class:"cfx-fi-c","data-cfx-fecha":f.updated_at,"data-cfx-nombre":f.titulo,"data-cfx-buscar":Object.values(f.datos||{}).join(" ")},h("b",null,f.titulo||"Ficha"),h("div",{class:"cfx-fi-sut"},"Actual\
izada "+fecha(f.updated_at)),tabla(d.campos,f.datos),d.dueno?h("div",{class:"cfx-fi-acc"},h("button",{type:"button",class:"cfx-fi-bt","aria-label":"Borrar ficha",onclick:async()=>{if(await confirmar('\
¿Borrar la ficha "'+(f.titulo||"")+'"?'))try{await o.rpc("cfx_ficha_borrar",{p_id:f.id}),recargar()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"ficha"),aviso("⚠️ "+(e.message||e))}}},"🗑️")):
null))),R.append(h("div",{class:"cfx-fi-c"},h("h3",null,"Últimas fichas"),l.length?[barra,lista]:h("p",{class:"cfx-fi-sut"},"Se llenan desde cada orden, reserva o producto (botón 📋 Ficha técnica)."))),
z.replaceChildren(R),l.length&&window.CFX_FILTRO&&window.CFX_FILTRO.montar&&window.CFX_FILTRO.montar(barra,{en:lista,buscar:"Buscar patente, modelo, serie…",fecha:!0,orden:!0,clave:"cfx-fichas",min:4,
vacio:"Ninguna ficha coincide"})}async function boton(el,o){if(o=Object.assign({},o||{}),!el||!o.rpc||!o.ref_id)return;estilo();let d;try{d=await o.rpc("cfx_ficha_ver",{p_tipo:o.ref_tipo||"",p_ref:String(
o.ref_id)})}catch{el.replaceChildren();return}if(!d||!d.activo){el.replaceChildren();return}const pintar=()=>{const f=d.ficha,zona=h("div"),editar=()=>{if(!(d.campos||[]).length)return aviso("Primero \
elige los campos de tu ficha (Más → 📋 Ficha técnica)");const ctl=d.campos.map(c=>[c,control(c,f&&f.datos?f.datos[c.k]:"")]),bt=h("button",{type:"button",class:"cfx-fi-bt pri anc",onclick:async()=>{
bt.disabled=!0;try{const r=await o.rpc("cfx_ficha_guardar",{p_tipo:o.ref_tipo||"",p_ref:String(o.ref_id),p_titulo:o.titulo||"",p_datos:Object.fromEntries(ctl.map(([c,x])=>[c.k,x.value]))});d.ficha=r,pintar()}catch(e){
window.CFX_ERRORES&&CFX_ERRORES.falla(e,"ficha"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},"Guardar ficha");zona.replaceChildren(h("div",{class:"cfx-fi-l"},ctl.map(([c,x])=>h("label",null,
c.t+(c.u?" ("+c.u+")":""),x)),bt,h("button",{type:"button",class:"cfx-fi-bt anc",onclick:pintar},"Cancelar")))};el.replaceChildren(h("div",{class:"cfx-fi"},h("div",{class:"cfx-fi-c"},h("b",null,"📋 Fi\
cha técnica"),f?tabla(d.campos,f.datos)||h("p",{class:"cfx-fi-sut"},"Sin datos aún."):h("p",{class:"cfx-fi-sut"},"Aún sin ficha."),h("button",{type:"button",class:"cfx-fi-bt anc",onclick:editar},f?
"✏️ Editar ficha":"➕ Llenar ficha"),zona)))};pintar()}async function publica(el,o){if(o=Object.assign({},o||{}),!el||!o.rpc||!o.llave||o.ref==null)return;estilo();let d=null;try{d=await o.rpc("c\
fx_ficha_publica",{p_llave:String(o.llave),p_ref:String(o.ref)})}catch{d=null}const t=d&&tabla(d.campos,d.datos);el.replaceChildren(...t?[h("div",{class:"cfx-fi"},h("div",{class:"cfx-fi-c"},h("b",null,
"📋 Ficha técnica"),t))]:[])}async function conFicha(o){try{const r=await o.rpc("cfx_ficha_publica",{p_llave:String(o.llave),p_ref:null});return new Set(r&&r.refs||[])}catch{return new Set}}window.
CFX_FICHA={panel,boton,publica,conFicha,PLANTILLAS}})();
