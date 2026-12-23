/* Copia reducida: se edita en centromando/nucleo/respaldo.js */
(function(){"use strict";const IC=(e,n,c)=>window.CodeFixIconos?window.CodeFixIconos.ic(n,c):e;if(window.CFX_RESPALDO&&!window.CFX_RESPALDO.tarde)return;const enc=new TextEncoder,CRC=(()=>{const t=new Uint32Array(
256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?3988292384^c>>>1:c>>>1;t[n]=c>>>0}return t})(),crc32=b=>{let c=4294967295;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^c>>>8;return(c^4294967295)>>>
0};function zip(archivos){const partes=[],central=[];let pos=0;const u16=v=>[v&255,v>>>8&255],u32=v=>[v&255,v>>>8&255,v>>>16&255,v>>>24&255];for(const[nombre,texto]of archivos){const n=enc.encode(nombre),
d=enc.encode(texto),c=crc32(d),cab=new Uint8Array([80,75,3,4,...u16(20),...u16(2048),...u16(0),...u16(0),...u16(33),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0)]);partes.push(
cab,n,d),central.push(new Uint8Array([80,75,1,2,...u16(20),...u16(20),...u16(2048),...u16(0),...u16(0),...u16(33),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0),...u16(0),...u16(
0),...u16(0),...u32(0),...u32(pos)]),n),pos+=cab.length+n.length+d.length}const tam=central.reduce((s,x2)=>s+x2.length,0),fin=new Uint8Array([80,75,5,6,...u16(0),...u16(0),...u16(archivos.length),...u16(
archivos.length),...u32(tam),...u32(pos),...u16(0)]);return new Blob([...partes,...central,fin],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}const x=s=>String(s).replace(
/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),col=i=>{let s="";for(i++;i;){const m=(i-1)%26;s=String.fromCharCode(65+m)+s,
i=(i-m-1)/26}return s},FECHA=/^\d{4}-\d\d-\d\d([T ]\d\d:\d\d(:\d\d(\.\d+)?)?([+-]\d\d(:?\d\d)?|Z)?)?$/;function celda(v){if(v==null||v==="")return null;if(typeof v=="number"&&isFinite(v))return{n:v};if(typeof v==
"boolean")return{t:v?"Sí":"No"};if(typeof v=="object"&&(v=JSON.stringify(v)),v=String(v),FECHA.test(v)&&v.length>10){const d=new Date(v);isNaN(d)||(v=d.toLocaleString("es-CL",{day:"2-digit",month:"2-\
digit",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}))}return v.startsWith("data:")&&(v="(imagen)"),{t:v.length>32e3?v.slice(0,32e3)+"…":v}}function hoja(filas){filas=Array.isArray(filas)?
filas:filas&&typeof filas=="object"?[filas]:[];const cols=[];filas.forEach(f=>Object.keys(f||{}).forEach(k=>{cols.includes(k)||cols.push(k)}));const fila=(r,vals)=>'<row r="'+r+'">'+vals.map((v,i)=>{const c=celda(
v);if(!c)return"";const ref=col(i)+r;return"n"in c?'<c r="'+ref+'"><v>'+c.n+"</v></c>":'<c r="'+ref+'" t="inlineStr"'+(r===1?' s="1"':"")+'><is><t xml:space="preserve">'+x(c.t)+"</t></is></c>"}).join(
"")+"</row>",filasXml=[fila(1,cols.map(c=>c.replace(/_/g," ")))].concat(filas.map((f,i)=>fila(i+2,cols.map(c=>f[c]))));return'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="h\
ttp://schemas.openxmlformats.org/spreadsheetml/2006/main">'+(cols.length?'<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetVie\
w></sheetViews>':"")+"<sheetData>"+(cols.length?filasXml.join(""):'<row r="1"><c r="A1" t="inlineStr"><is><t>Sin datos</t></is></c></row>')+"</sheetData></worksheet>"}function libro(hojas){const nombres=[],
usados=new Set;Object.keys(hojas).forEach(k=>{let n=String(k).replace(/[\[\]:*?/\\]/g," ").trim().slice(0,31)||"Hoja",b=n,i=2;for(;usados.has(n.toLowerCase());)n=b.slice(0,28)+" "+i++;usados.add(n.toLowerCase()),
nombres.push(n)});const files=[["[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Exten\
sion="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="applicati\
on/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+nombres.
map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join("")+"</Types>"],["_rels/.rels",'<?xm\
l version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/o\
fficeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],["xl/workbook.xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas\
.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+nombres.map((n,i)=>'<sheet name="'+x(n)+'" sheetId="'+(i+1)+'" r:id\
="rId'+(i+1)+'"/>').join("")+"</sheets></workbook>"],["xl/_rels/workbook.xml.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/packa\
ge/2006/relationships">'+nombres.map((_,i)=>'<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"\
/>').join("")+'<Relationship Id="rId'+(nombres.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],["xl/styles.xml",'\
<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><f\
ont><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><bo\
rder/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtI\
d="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']];return Object.keys(hojas).
forEach((k,i)=>files.push(["xl/worksheets/sheet"+(i+1)+".xml",hoja(hojas[k])])),zip(files)}function bajar(blob,nombre){const a=document.createElement("a");a.href=URL.createObjectURL(blob),a.download=nombre,
document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}const limpio=n=>String(n||"respaldo").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9-]+/g,
"-").replace(/^-|-$/g,"").toLowerCase()+"-"+new Date().toISOString().slice(0,10),hojasDe=d=>{const o={};return Object.keys(d||{}).forEach(k=>{o[k]=d[k]==null?[]:d[k]}),o};function csv(t){t=String(t||"").
replace(/^\ufeff/,"").replace(/\r\n?/g,`
`);const l1=t.split(`
`)[0],sep=["	",";",","].sort((a,b)=>l1.split(b).length-l1.split(a).length)[0],filas=[];let f=[],c="",q=!1;for(let i=0;i<t.length;i++){const ch=t[i];if(q){ch==='"'?t[i+1]==='"'?(c+='"',i++):q=!1:c+=ch;
continue}ch==='"'&&c===""?q=!0:ch===sep?(f.push(c.trim()),c=""):ch===`
`?(f.push(c.trim()),filas.push(f),f=[],c=""):c+=ch}return f.push(c.trim()),filas.push(f),filas.filter(r=>r.some(x2=>x2!==""))}async function xlsx(buf){const b=new Uint8Array(buf),dv=new DataView(buf),
td=new TextDecoder;let e=b.length-22;for(;e>=0&&dv.getUint32(e,!0)!==101010256;)e--;if(e<0)throw new Error("El archivo no es un Excel (.xlsx)");const zipA={};let p=dv.getUint32(e+16,!0);for(let i=0,n=dv.
getUint16(e+10,!0);i<n&&dv.getUint32(p,!0)===33639248;i++){const nl=dv.getUint16(p+28,!0),xl=dv.getUint16(p+30,!0),cl=dv.getUint16(p+32,!0);zipA[td.decode(b.subarray(p+46,p+46+nl))]={m:dv.getUint16(p+
10,!0),t:dv.getUint32(p+20,!0),o:dv.getUint32(p+42,!0)},p+=46+nl+xl+cl}const sacar=async nombre=>{const z=zipA[nombre];if(!z)return null;const ini=z.o+30+dv.getUint16(z.o+26,!0)+dv.getUint16(z.o+28,!0),
datos=b.subarray(ini,ini+z.t);if(z.m===0)return td.decode(datos);if(typeof DecompressionStream>"u")throw new Error("Este teléfono no abre Excel: guárdalo como CSV");return new Response(new Blob([datos]).
stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()},xml=t=>new DOMParser().parseFromString(t,"application/xml"),ss=await sacar("xl/sharedStrings.xml"),textos=ss?[...xml(ss).getElementsByTagName(
"si")].map(x2=>[...x2.getElementsByTagName("t")].filter(t=>!t.closest||!t.closest("rPh")).map(t=>t.textContent).join("")):[],hoja2=Object.keys(zipA).filter(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k)).
sort((a,c)=>parseInt(a.replace(/\D/g,""),10)-parseInt(c.replace(/\D/g,""),10))[0];if(!hoja2)throw new Error("El Excel no tiene hojas");const colN=r=>{let n=0;for(const ch of String(r).replace(/\d/g,""))
n=n*26+ch.charCodeAt(0)-64;return n-1};return[...xml(await sacar(hoja2)).getElementsByTagName("row")].map(row=>{const f=[];return[...row.getElementsByTagName("c")].forEach((c,i)=>{const tipo=c.getAttribute(
"t"),v=c.getElementsByTagName("v")[0],k=c.getAttribute("r")?colN(c.getAttribute("r")):i;f[k]=(tipo==="s"?textos[Number(v&&v.textContent)]:tipo==="inlineStr"?[...c.getElementsByTagName("t")].map(t=>t.textContent).
join(""):v?v.textContent:"")||""}),Array.from(f,x2=>String(x2??"").trim())}).filter(r=>r.some(x2=>x2!==""))}async function leer(archivo){if(!archivo)return[];if(archivo.size>5e6)throw new Error("El ar\
chivo es muy grande (máximo 5 MB)");if(/\.xlsx$/i.test(archivo.name)||/spreadsheetml/.test(archivo.type))return xlsx(await archivo.arrayBuffer());if(/\.xls$/i.test(archivo.name))throw new Error("Ese \
Excel es antiguo (.xls): ábrelo y guárdalo como .xlsx o CSV");return csv(await archivo.text())}const sinTilde=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\(.*?\)/g,"").replace(
/[^a-z0-9 ]/gi," ").replace(/\s+/g," ").trim().toLowerCase(),plata=t=>{const s=String(t??"").replace(/[\s$]/g,"");if(!s)return null;if(/^\d{1,3}([.,]\d{3})+$/.test(s))return+s.replace(/[.,]/g,"");const n=Number(
s.replace(",","."));return isFinite(n)?Math.round(n):NaN};function valor(c,v){const s=String(v??"").trim();if(!s)return c.req?{e:"falta "+c.t.toLowerCase()}:{v:null};if(c.tipo==="plata"||c.tipo==="ent\
ero"){const n=plata(s);return isNaN(n)||n<0||n>(c.tope||99999999)?{e:c.t.toLowerCase()+" no es un número válido"}:{v:n}}if(c.tipo==="si_no")return/^(s[ií]|si|x|1|yes|true|ok)$/i.test(s)?{v:!0}:/^(no|0|false|-)$/i.
test(s)?{v:!1}:{e:c.t.toLowerCase()+": escribe sí o no"};if(c.tipo==="telefono"){let d=s.replace(/\D/g,"");return d.length===9&&d[0]==="9"&&(d="56"+d),d.length===8&&(d="569"+d),/^569\d{8}$/.test(d)?{
v:d}:{e:"teléfono no es +56 9 válido"}}if(c.tipo==="correo")return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)?{v:s.toLowerCase()}:{e:"correo no válido"};if(c.tipo==="lista"){const o=(c.ops||[]).find(x2=>sinTilde(
x2)===sinTilde(s));return o?{v:o}:{e:c.t.toLowerCase()+": usa "+c.ops.join(", ")}}return{v:s.slice(0,c.max||120)}}function interpretar(filas,o){const cols=o.cols;let ti=filas.findIndex(f=>f.filter(x2=>cols.
some(c=>sinTilde(c.t)===sinTilde(x2)||c.al&&c.al.test(sinTilde(x2)))).length>=Math.min(2,cols.length));const idx={};ti>=0?filas[ti].forEach((x2,i)=>{const c=cols.find(c2=>idx[c2.k]==null&&(sinTilde(c2.
t)===sinTilde(x2)||c2.al&&c2.al.test(sinTilde(x2))));c&&(idx[c.k]=i)}):cols.forEach((c,i)=>{idx[c.k]=i});let falta=cols.filter(c=>c.req&&idx[c.k]==null).map(c=>c.t);ti<0&&filas[0]&&cols.some(c=>c.req&&
/plata|entero/.test(c.tipo||"")&&valor(c,filas[0][idx[c.k]]).e)&&(falta=cols.filter(c=>c.req).map(c=>c.t));const vistos={},L=[];return filas.slice(ti+1).forEach((f,j)=>{const n=ti+2+j,d={},e=[];if(f.every(
x2=>!String(x2||"").trim()))return;cols.forEach(c=>{if(idx[c.k]==null)return;const r=valor(c,f[idx[c.k]]);r.e?e.push(r.e):r.v!=null&&(d[c.k]=r.v)});const k=sinTilde(d[o.clave||cols[0].k]);k&&vistos[k]?
e.push("repetida (igual a la fila "+vistos[k]+")"):k&&(vistos[k]=n),L.push({fila:n,d,e})}),{L,falta}}function planilla(nodo,o){if(!nodo)return;const E=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&am\
p;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[m]),max=o.max||500,que=o.que||"filas";if(!document.getElementById("cfxPlEst")){const st=document.createElement("style");st.id="cfxPlEst",st.textContent=
".cfx-pl{display:flex;flex-direction:column;gap:8px}.cfx-pl .cfx-pl-b{display:flex;flex-wrap:wrap;gap:8px}.cfx-pl .cfx-pl-b>*{flex:1 1 140px;min-height:44px;border-radius:14px!important;display:flex!i\
mportant;align-items:center;justify-content:center;gap:6px;font-weight:700;text-align:center}.cfx-pl .cfx-pl-b>button.alt{background:var(--cfx-tarjeta,transparent)!important;border:1.5px solid var(--c\
fx-acento,var(--brand,#2563eb))!important;color:var(--cfx-texto,inherit)!important}.cfx-pl-res{border-radius:12px;padding:10px;background:var(--field);font-size:14px}.cfx-pl-res ul{margin:6px 0 0;padd\
ing-left:18px;max-height:180px;overflow:auto}.cfx-pl-err{color:var(--cfx-rojo,#dc2626)}.cfx-pl-ok{color:var(--cfx-verde,#15803d)}.cfx-pl textarea{min-height:110px;font-family:inherit}.cfx-pl details s\
ummary{cursor:pointer;font-weight:700}.cfx-pl pre{white-space:pre-wrap;font:13px/1.4 inherit;background:var(--field);padding:8px;border-radius:10px;margin:6px 0}",document.head.appendChild(st)}const encab=o.
cols.map(c=>c.t),textoClaude="Hazme una planilla para cargar mis "+que+" en mi app. Mi negocio es: "+(o.rubro||"(escribe aquí tu rubro)")+`.
Columnas, en este orden, separadas por punto y coma (;):
`+o.cols.map(c=>"- "+c.t+(c.req?" (obligatoria)":" (opcional)")+(c.ayuda?": "+c.ayuda:c.tipo==="plata"?": número sin $ ni puntos":c.tipo==="si_no"?": sí o no":c.tipo==="lista"?": "+c.ops.join(" / "):
"")).join(`
`)+`
Primera fila = los títulos. Una fila por cada uno. Ejemplo:
`+encab.join(";")+`
`+(o.ejemplos||[]).slice(0,2).map(r=>o.cols.map(c=>r[c.k]==null?"":r[c.k]).join(";")).join(`
`)+`
Devuélvemela como texto para copiar (sin explicaciones).`;nodo.innerHTML='<div class="cfx-pl"><p class="muted" style="margin:0;font-size:13px">1) Descarga la planilla, 2) llénala en Excel o Google Sh\
eets, 3) súbela. Si ya existe (mismo '+E((o.cols.find(c=>c.k===(o.clave||o.cols[0].k))||{}).t||"nombre")+"), "+(o.soloCrear?"no se toca":"se <b>actualiza</b>")+'; nunca se borra nada.</p><div class="\
cfx-pl-b"><button type="button" class="alt" data-pl="bajar">'+IC("⬇️ ","bajar")+'Descargar planilla</button><label class="btn" style="display:flex;align-items:center;justify-content:center;gap:6px\
;margin:0;cursor:pointer">'+IC("⬆️ ","subir")+'Subir planilla<input type="file" data-pl="arch" accept=".xlsx,.csv,.txt,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" h\
idden></label></div><details><summary>'+IC("🤖 ","bot")+'Pídele a Claude que te la llene</summary><p class="muted" style="font-size:13px;margin:6px 0">Copia esto, pégalo en Claude con tu lista (foto\
s, texto, lo que tengas) y pega aquí lo que te responda.</p><pre>'+E(textoClaude)+'</pre><button type="button" class="alt" data-cfx-copiar="'+E(textoClaude)+'">'+IC("📋 ","portapapeles")+'Copiar te\
xto para Claude</button><textarea data-pl="txt" placeholder="Pega aquí lo que te dio Claude (o tu planilla copiada)" style="margin-top:8px"></textarea><button type="button" class="alt" data-pl="leer">'+
IC("👀 ","ojo")+'Ver qué se carga</button></details><div data-pl="vista"></div></div>';const vista=nodo.querySelector('[data-pl="vista"]');let actual=null;const bajarErrores=L=>window.CFX_RESPALDO.
excel((o.archivo||"planilla")+"-con-errores",{Errores:L.map(x2=>Object.assign({Fila:x2.fila,Error:x2.e.join(", ")},Object.fromEntries(o.cols.map(c=>[c.t,x2.d[c.k]==null?"":x2.d[c.k]]))))});function mostrar(filas){
const r=interpretar(filas,o);if(r.falta.length){vista.innerHTML='<div class="cfx-pl-res cfx-pl-err">'+IC("⚠️ ","alerta","ambar")+"No encontré la columna "+E(r.falta.join(", "))+". Usa la planilla\
 descargada ("+IC("⬇️","bajar","en")+") o pon esos títulos en la primera fila.</div>";return}if(!r.L.length){vista.innerHTML='<div class="cfx-pl-res cfx-pl-err">'+IC("⚠️ ","alerta","ambar")+"\
La planilla no tiene filas con datos.</div>";return}if(r.L.length>max){vista.innerHTML='<div class="cfx-pl-res cfx-pl-err">'+IC("⚠️ ","alerta","ambar")+"Son "+r.L.length+" filas: el máximo es "+max+
" por vez. Divide la planilla.</div>";return}let buenas=r.L.filter(x2=>!x2.e.length);const malas=r.L.filter(x2=>x2.e.length),act=buenas.filter(x2=>o.existe&&o.existe(x2.d)).length,nuevas=buenas.length-
act;o.soloCrear&&(buenas=buenas.filter(x2=>!(o.existe&&o.existe(x2.d)))),actual={buenas,malas},vista.innerHTML='<div class="cfx-pl-res"><b>'+[nuevas?IC("🆕 ","chispa")+"Se crean "+nuevas:"",act?o.soloCrear?
IC("⏭️ ","siguiente")+act+" ya están (no se tocan)":IC("🔄 ","refrescar")+"se actualizan "+act:"",malas.length?'<span class="cfx-pl-err">'+IC("⚠️ ","alerta","ambar")+malas.length+" con erro\
r</span>":""].filter(Boolean).join(" · ")+"</b>"+(malas.length?"<ul>"+malas.slice(0,30).map(x2=>"<li>Fila "+x2.fila+": "+E(x2.e.join(", "))+"</li>").join("")+'</ul><p class="muted" style="font-size:1\
3px;margin:6px 0 0">Las filas con error no se cargan: corrígelas y vuelve a subir (no se duplican).</p>':"")+'<div class="cfx-pl-b" style="margin-top:8px">'+(buenas.length?'<button type="button" data\
-pl="ok">'+IC("✅ ","ok","verde")+"Confirmar "+buenas.length+"</button>":"")+(malas.length?'<button type="button" class="alt" data-pl="errs">'+IC("⬇️ ","bajar")+"Bajar filas con error</button>":"")+
'<button type="button" class="alt" data-pl="cancelar">Cancelar</button></div></div>',vista.scrollIntoView&&vista.scrollIntoView({behavior:"smooth",block:"nearest"})}nodo.addEventListener("change",async e=>{
if(e.target.dataset.pl!=="arch")return;const f=e.target.files[0];if(e.target.value="",!!f)try{mostrar(await window.CFX_RESPALDO.leer(f))}catch(er){window.CFX_ERRORES&&CFX_ERRORES.falla(er,"respaldo"),
vista.innerHTML='<div class="cfx-pl-res cfx-pl-err">'+IC("⚠️ ","alerta","ambar")+E(er.message)+"</div>"}}),nodo.addEventListener("click",async e=>{const b=e.target.closest("[data-pl]");if(!b)return;
const k=b.dataset.pl;if(k==="bajar")window.CFX_RESPALDO.excel(o.archivo||"planilla",{[que.charAt(0).toUpperCase()+que.slice(1)]:(o.ejemplos&&o.ejemplos.length?o.ejemplos:[{}]).map(r=>Object.fromEntries(
o.cols.map(c=>[c.t,r[c.k]==null?"":r[c.k]])))});else if(k==="leer")mostrar(window.CFX_RESPALDO.csv(nodo.querySelector('[data-pl="txt"]').value));else if(k==="cancelar")vista.innerHTML="",actual=null;else if(k===
"errs"&&actual)bajarErrores(actual.malas);else if(k==="ok"&&actual){b.disabled=!0;const antes=b.textContent;b.textContent="⏳ Cargando…";try{const r=await o.guardar(actual.buenas.map(x2=>Object.assign(
{_fila:x2.fila},x2.d)))||{},er=r.errores||[];vista.innerHTML='<div class="cfx-pl-res"><b class="cfx-pl-ok">'+IC("✅ ","ok","verde")+"Listo: "+[(r.creados||0)+" creados",(r.actualizados||0)+" actualiz\
ados"].join(" · ")+"</b>"+(er.length?'<p class="cfx-pl-err" style="margin:6px 0 0">'+IC("⚠️ ","alerta","ambar")+er.length+" no se cargaron:</p><ul>"+er.slice(0,30).map(x2=>"<li>Fila "+E(x2.fila)+
": "+E(x2.msg)+"</li>").join("")+"</ul>":"")+"</div>",actual=null,o.listo&&o.listo(r)}catch(er){window.CFX_ERRORES&&CFX_ERRORES.falla(er,"respaldo"),b.disabled=!1,b.textContent=antes,vista.insertAdjacentHTML(
"beforeend",'<p class="cfx-pl-err">'+IC("⚠️ ","alerta","ambar")+E(er.message)+" — no se cargó nada, prueba de nuevo.</p>")}}})}window.CFX_RESPALDO={leer,csv,planilla,interpretar,excel:(nombre,hojas)=>bajar(
libro(hojasDe(hojas)),limpio(nombre)+".xlsx"),json:(nombre,datos)=>bajar(new Blob([JSON.stringify(datos,null,1)],{type:"application/json"}),limpio(nombre)+".json"),libro}})();
