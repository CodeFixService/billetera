/* Copia reducida: se edita en centromando/nucleo/tallas.js */
(function(){"use strict";if(window.CFX_TALLAS&&!window.CFX_TALLAS.cargador)return;const CSS=".cfx-ta{display:grid;gap:10px;min-width:0;max-width:760px;margin:0 auto}.cfx-ta h3{margin:4px 0;font-size:1\
6px}.cfx-ta p{margin:2px 0}.cfx-ta-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;display:grid;gap:8px;min-width:0;background:var(--cfx-tarjeta,transparen\
t)}.cfx-ta-sut{color:var(--cfx-texto-2,#71717a);font-size:13px;overflow-wrap:anywhere}.cfx-ta input,.cfx-ta select,.cfx-ta textarea{width:100%;box-sizing:border-box;min-height:44px;border-radius:12px;\
border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 10px}.cfx-ta label{display:grid;gap:4px;font-size:13px;color:var(--cfx-texto-2,\
#71717a);min-width:0}.cfx-ta label.cfx-ta-chk{display:flex;align-items:center;gap:8px;margin:0;color:inherit;font-size:14px;min-height:44px}.cfx-ta label.cfx-ta-chk input{width:22px;height:22px;min-he\
ight:22px;margin:0;flex:none}.cfx-ta-bt{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;min-width:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8\
);background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px 12px;box-sizing:border-box}.cfx-ta-bt.pri{border:0;background:var(--brand,var(--marca,#0\
59669));color:#fff;font-weight:800}.cfx-ta-bt.anc{width:100%}.cfx-ta-bt.on{background:var(--brand,var(--marca,#059669));color:#fff;border-color:transparent}.cfx-ta-dos{display:grid;grid-template-colum\
ns:1fr 1fr;gap:8px}.cfx-ta-pl{display:flex;flex-wrap:wrap;gap:6px}.cfx-ta-res{font-size:22px;font-weight:800;text-align:center}.cfx-ta-fila{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:6px}.cf\
x-ta details.cfx-ta-c{margin:0;max-width:none}.cfx-ta details.cfx-ta-c:not([open]){display:block;padding-block:0}.cfx-ta details summary{cursor:pointer;min-height:44px;display:flex;align-items:center;\
font-weight:700}@media (max-width:420px){.cfx-ta-dos{grid-template-columns:1fr}}";function estilo(){if(!document.getElementById("cfx-ta-css")){const s=document.createElement("style");s.id="cfx-ta-css",
s.textContent=CSS,document.head.appendChild(s)}}function h(tag,at,...hijos){const e=document.createElement(tag);return Object.entries(at||{}).forEach(([k,v])=>{v==null||v===!1||(k.startsWith("on")?e.addEventListener(
k.slice(2),v):k==="class"?e.className=v:e.setAttribute(k,v===!0?"":v))}),hijos.flat(1/0).forEach(x=>{x!=null&&x!==!1&&e.append(x.nodeType?x:String(x))}),e}const aviso=t=>window.CFX_AVISO?window.CFX_AVISO(
t):window.CFX_DIALOGO?window.CFX_DIALOGO.avisar(t):console.log(t),n=v=>{const x=parseFloat(String(v??"").replace(",","."));return isFinite(x)?x:0},FABRICA={bici_mtb:[["XS",148,157],["S",158,167],["M",
168,177],["L",178,187],["XL",188,197],["XXL",198,210]],bici_ruta:[["XS (47-49)",150,159],["S (50-52)",160,169],["M (53-55)",170,179],["L (56-58)",180,189],["XL (59-61)",190,200]],bici_urbana:[["S",150,
164],["M",165,177],["L",178,189],["XL",190,205]],ropa:[["XS",78,85],["S",86,93],["M",94,101],["L",102,109],["XL",110,117],["XXL",118,125]],zapatos:[["35",21.5,22.4],["36",22.5,23],["37",23.1,23.7],["3\
8",23.8,24.4],["39",24.5,25],["40",25.1,25.7],["41",25.8,26.4],["42",26.5,27],["43",27.1,27.7],["44",27.8,28.4],["45",28.5,29],["46",29.1,29.7]]},NOMBRES={bici:"🚲 Bici",ropa:"👕 Ropa",zapatos:"👟\
 Zapatos"},TIPOS_BICI=[["mtb","Montaña"],["ruta","Ruta"],["urbana","Urbana"]],TABLAS_T={bici_mtb:"🚲 Bici de montaña (altura, cm)",bici_ruta:"🚲 Bici de ruta (altura, cm)",bici_urbana:"🚲 Bici u\
rbana (altura, cm)",ropa:"👕 Ropa (pecho, cm)",zapatos:"👟 Zapatos (largo del pie, cm)"};function buscar(tabla,v){if(!(v>0)||!tabla||!tabla.length)return null;const t=tabla.slice().sort((a,b)=>n(a[1])-
n(b[1]));if(v<n(t[0][1])-3||v>n(t[t.length-1][2])+3)return null;let mejor=null,dist=1/0;return t.forEach(f=>{const d=v<n(f[1])?n(f[1])-v:v>n(f[2])?v-n(f[2]):0;d<dist&&(dist=d,mejor=f)}),mejor?String(mejor[0]):
null}function calcular(guia,m,tablas){m=m||{};const T=Object.assign({},FABRICA,tablas||{});if(guia==="bici"){const tipo=["mtb","ruta","urbana"].includes(m.tipo)?m.tipo:"mtb",talla=buscar(T["bici_"+tipo],
n(m.altura)),e=n(m.entrepierna);let extra="";return e>=50&&e<=110&&(extra=tipo==="mtb"?"Cuadro ≈ "+Math.round(e*.226)+"″ ("+Math.round(e*.574)+" cm)":"Cuadro ≈ "+Math.round(e*(tipo==="ruta"?.665:
.685))+" cm"),{talla,extra}}return guia==="ropa"?{talla:buscar(T.ropa,n(m.pecho)),extra:""}:guia==="zapatos"?{talla:buscar(T.zapatos,n(m.pie)),extra:n(m.pie)>0?"Talla EU (la que se usa en Chile)":""}:
{talla:null,extra:""}}function calculadora(z,d,guiaInicial){const guias=(d.guias||[]).filter(g2=>NOMBRES[g2]);if(!guias.length){z.replaceChildren();return}let g=guias.includes(guiaInicial)?guiaInicial:
guias.find(k=>k!=="bici")||guias[0];const zona=h("div",{class:"cfx-ta-c"}),pl=h("div",{class:"cfx-ta-pl"}),pintar=()=>{pl.replaceChildren(...guias.length>1?guias.map(k=>h("button",{type:"button",class:"\
cfx-ta-bt"+(k===g?" on":""),onclick:()=>{g=k,pintar()}},NOMBRES[k])):[]);const res=h("div",{class:"cfx-ta-res","aria-live":"polite"}),extra=h("p",{class:"cfx-ta-sut"}),f={};let campos;g==="bici"?(f.tipo=
h("select",{"aria-label":"Tipo de bici"},TIPOS_BICI.map(([k,t])=>h("option",{value:k},t))),f.altura=h("input",{inputmode:"decimal",placeholder:"Ej: 172","aria-label":"Tu altura en cm"}),f.entrepierna=
h("input",{inputmode:"decimal",placeholder:"Opcional, ej: 80","aria-label":"Entrepierna en cm"}),campos=[h("label",null,"Tipo de bici",f.tipo),h("div",{class:"cfx-ta-dos"},h("label",null,"Tu altura (c\
m)",f.altura),h("label",null,"Entrepierna (cm)",f.entrepierna)),h("p",{class:"cfx-ta-sut"},"Entrepierna: de pie y descalzo, del piso a la entrepierna.")]):g==="ropa"?(f.pecho=h("input",{inputmode:"dec\
imal",placeholder:"Ej: 96","aria-label":"Contorno de pecho en cm"}),campos=[h("label",null,"Contorno de pecho (cm)",f.pecho),h("p",{class:"cfx-ta-sut"},"Mide con una huincha bajo los brazos, por la pa\
rte más ancha.")]):(f.pie=h("input",{inputmode:"decimal",placeholder:"Ej: 26","aria-label":"Largo del pie en cm"}),campos=[h("label",null,"Largo del pie (cm)",f.pie),h("p",{class:"cfx-ta-sut"},"Pisa \
una hoja, marca el talón y el dedo más largo, y mide.")]);const calc=()=>{const r=calcular(g,Object.fromEntries(Object.entries(f).map(([k,x])=>[k,x.value])),d.tablas),algo=Object.entries(f).some(([k,
x])=>k!=="tipo"&&x.value);res.textContent=r.talla?"Tu talla: "+r.talla:algo?"Fuera de la tabla: pregúntanos":"",extra.textContent=r.talla?r.extra:""};Object.values(f).forEach(x=>x.addEventListener(x.
tagName==="SELECT"?"change":"input",calc)),zona.replaceChildren(pl,...campos,res,extra,...d.nota?[h("p",{class:"cfx-ta-sut"},d.nota)]:[])};pintar(),z.replaceChildren(zona)}function guiaDe(...txt){const t=txt.
filter(Boolean).join(" ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");return/bici|cicl|mtb|ebike/.test(t)?"bici":/zapat|calzad|zapatill/.test(t)?"zapatos":/ropa|vestu|moda|textil|boutique|polera/.
test(t)?"ropa":null}async function publico(z,o){if(o=Object.assign({},o||{}),!z||!o.rpc||!o.llave)return;estilo();let d=null;try{d=await o.rpc("cfx_tallas_ver",{p_llave:String(o.llave)})}catch{d=null}
if(!d||!(d.guias||[]).length){z.replaceChildren();return}const cuerpo=h("div"),det=h("details",{class:"cfx-ta-c"},h("summary",null,"📏 ¿Cuál es mi talla?"),cuerpo);det.addEventListener("toggle",()=>{
det.open&&!cuerpo.childNodes.length&&calculadora(cuerpo,d,o.guia)}),z.replaceChildren(h("div",{class:"cfx-ta"},det))}async function panel(z,o){o=Object.assign({},o||{}),estilo(),z.replaceChildren(h("p",
{class:"cfx-ta-sut"},"Cargando…"));let d;try{d=await o.rpc("cfx_tallas_cfg",{})}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"tallas"),z.replaceChildren(h("p",{class:"cfx-ta-sut"},"⚠️ "+(e.message||
e)));return}const R=h("div",{class:"cfx-ta"});if(!d.activo){R.append(h("div",{class:"cfx-ta-c"},h("h3",null,"📏 Guía de tallas"),h("p",null,"Tu cliente pone sus medidas en tu página y ve su talla: \
bici (altura y entrepierna), ropa y zapatos. Menos cambios y devoluciones."),typeof o.probar=="function"?h("button",{type:"button",class:"cfx-ta-bt pri anc",onclick:()=>o.probar("tallas")},"🧩 Ver el \
módulo"):null)),z.replaceChildren(R);return}const previa=h("div");if(d.dueno){const ch={};Object.keys(NOMBRES).forEach(k=>{ch[k]=h("input",{type:"checkbox",checked:(d.guias||[]).includes(k)})});const filas={},
tablas=h("div",{class:"cfx-ta"},Object.keys(FABRICA).map(k=>{const propia=(d.tablas||{})[k];return filas[k]=(propia&&propia.length?propia:FABRICA[k]).map(f=>[h("input",{maxlength:"12",value:f[0],"aria\
-label":"Talla"}),h("input",{inputmode:"decimal",value:String(f[1]),"aria-label":"Desde"}),h("input",{inputmode:"decimal",value:String(f[2]),"aria-label":"Hasta"})]),h("details",{class:"cfx-ta-c"},h("\
summary",null,TABLAS_T[k]+(propia&&propia.length?" · tuya":"")),h("div",{class:"cfx-ta-fila cfx-ta-sut"},h("span",null,"Talla"),h("span",null,"Desde"),h("span",null,"Hasta")),filas[k].map(r=>h("div",
{class:"cfx-ta-fila"},r)),h("button",{type:"button",class:"cfx-ta-bt",onclick:()=>{filas[k]=FABRICA[k].map(f=>[h("input",{value:f[0]}),h("input",{value:String(f[1])}),h("input",{value:String(f[2])})]),
filas[k].fabrica=!0,aviso("Al guardar vuelve a la tabla de fábrica")}},"↩️ Volver a la de fábrica"))})),nota=h("textarea",{maxlength:"300",placeholder:"Nota para el cliente (ej: si estás entre d\
os tallas, elige la más grande)","aria-label":"Nota"},d.nota||""),bt=h("button",{type:"button",class:"cfx-ta-bt pri anc",onclick:async()=>{const tb={};Object.entries(filas).forEach(([k,fs])=>{if(fs.fabrica)
return;const t=fs.map(r=>[r[0].value.trim(),n(r[1].value),n(r[2].value)]).filter(r=>r[0]&&r[2]>0);JSON.stringify(t)!==JSON.stringify(FABRICA[k])&&(tb[k]=t)}),bt.disabled=!0;try{d=await o.rpc("cfx_tall\
as_guardar",{p:{guias:Object.keys(ch).filter(k=>ch[k].checked),tablas:tb,nota:nota.value}}),aviso("✅ Guía guardada"),calculadora(previa,d,o.guia)}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"t\
allas"),aviso("⚠️ "+(e.message||e))}finally{bt.disabled=!1}}},"Guardar");R.append(h("div",{class:"cfx-ta-c"},h("h3",null,"📏 Qué guías muestras"),Object.keys(NOMBRES).map(k=>h("label",{class:"\
cfx-ta-chk"},ch[k],NOMBRES[k])),h("label",null,"Nota",nota)),h("h3",null,"Tus tablas (opcional)"),tablas,bt)}R.append(h("h3",null,"👀 Así la ve tu cliente"),previa),z.replaceChildren(R),calculadora(
previa,d,o.guia)}window.CFX_TALLAS={panel,publico,calcular,guiaDe,FABRICA}})();
