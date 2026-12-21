/* Copia reducida: se edita en centromando/nucleo/est-importador.js */
(function(global){"use strict";function decodificar(bytes){const b=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);let enc="utf-8",ini=0;return b[0]===255&&b[1]===254?(enc="utf-16le",ini=2):b[0]===
254&&b[1]===255?(enc="utf-16be",ini=2):b[0]===239&&b[1]===187&&b[2]===191?ini=3:b.length>3&&b[1]===0&&b[3]===0&&(enc="utf-16le"),new TextDecoder(enc).decode(b.subarray(ini)).replace(/\r\n?/g,`
`)}function csv(texto){let t=String(texto||"").replace(/^﻿/,""),sep=",";const m=t.match(/^sep=(.)\n/i);if(m)sep=m[1],t=t.slice(m[0].length);else{const l1=t.split(`
`,1)[0];(l1.match(/;/g)||[]).length>(l1.match(/,/g)||[]).length?sep=";":(l1.match(/\t/g)||[]).length>(l1.match(/,/g)||[]).length&&(sep="	")}const filas=[];let fila=[],campo="",q=!1;for(let i=0;i<t.length;i++){
const c=t[i];q?c==='"'?t[i+1]==='"'?(campo+='"',i++):q=!1:campo+=c:c==='"'?q=!0:c===sep?(fila.push(campo),campo=""):c===`
`?(fila.push(campo),filas.push(fila),fila=[],campo=""):campo+=c}return(campo!==""||fila.length)&&(fila.push(campo),filas.push(fila)),filas.map(f=>f.map(x=>x.trim()))}function numero(v){if(v==null)return null;
if(typeof v=="number")return isFinite(v)?v:null;let s=String(v).trim().toLowerCase().replace(/\s+/g," ");if(!s||s==="-"||s==="—")return null;let mult=1;const suf=s.match(/\s?(mill(ones|\.)?|millón|m|mil|k)\.?$/);
if(suf&&(mult=/^(mil|k)$/.test(suf[1])?1e3:1e6,s=s.slice(0,suf.index).trim()),s=s.replace(/^[+]/,"").replace(/[%$\s]/g,""),!/^-?[\d.,]+$/.test(s))return null;mult>1?s=s.replace(",","."):/^-?\d{1,3}([.,]\d{3})+$/.
test(s)?s=s.replace(/[.,]/g,""):/^-?\d+,\d+$/.test(s)?s=s.replace(",","."):s=s.replace(/,/g,"");const n=Number(s)*mult;return isFinite(n)?Math.round(n*100)/100:null}const norm=s=>String(s||"").toLowerCase().
normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9%]+/g," ").trim(),SINONIMOS={vistas:["visualizaciones","views","video views","reproducciones","impresiones","impressions","plays","visualizacio\
nes del video"],espectadores:["espectadores","viewers","cuentas alcanzadas","alcance","reach","personas alcanzadas","total de espectadores"],espectadores_nuevos:["espectadores nuevos","new viewers"],espectadores_recurrentes:[
"espectadores recurrentes","returning viewers"],me_gusta:["me gusta","likes","reacciones","reactions"],comentarios:["comentarios","comments"],compartidos:["compartidos","shares","veces que se comparti\
o","compartir","envios"],guardados:["guardados","saves","veces que se guardo","guardar"],seguidores_nuevos:["seguimientos","follows","seguidores nuevos","nuevos seguidores","seguidores netos","new fol\
lowers","personas que empezaron a seguirte"],visitas_perfil:["visitas al perfil","profile views","visitas a perfil","visitas"],retencion:["retencion","tiempo de reproduccion promedio","average watch t\
ime","duracion media","watched full video","vieron el video completo"],interacciones:["interacciones","interacciones con el contenido","engagement","interactions"],clics_enlace:["clics en el enlace","\
link clicks"],id_plataforma:["identificador de la publicacion","post id","id de la publicacion","video id","id"],link:["enlace permanente","permalink","link","enlace","url","video link"],fecha_hora:["\
hora de publicacion","fecha de publicacion","publish time","post time","date posted","fecha","date","created"],texto:["descripcion","description","titulo","title","caption","video title","texto"],tipo:[
"tipo de publicacion","post type","tipo","type","formato"],clientes_generados:["clientes","clientes generados"]},METRICAS=Object.keys(SINONIMOS).filter(k=>!["id_plataforma","link","fecha_hora","texto",
"tipo"].includes(k));function columna(encabezado,mapeos){const n=norm(encabezado);if(!n)return null;if(mapeos&&mapeos[n])return mapeos[n];for(const k in SINONIMOS)if(SINONIMOS[k].some(s=>norm(s)===n))
return k;let mejor=null,largo=0;for(const k in SINONIMOS)SINONIMOS[k].forEach(s=>{const x=norm(s);x.length>3&&n.includes(x)&&x.length>largo&&(mejor=k,largo=x.length)});return mejor}const clave=s=>norm(
s).replace(/ /g,"_").slice(0,40);function redDe(t){const n=norm(t);return/instagram/.test(n)?"instagram":/facebook/.test(n)?"facebook":/tiktok/.test(n)?"tiktok":null}const MESES={enero:1,febrero:2,marzo:3,
abril:4,mayo:5,junio:6,julio:7,agosto:8,septiembre:9,setiembre:9,octubre:10,noviembre:11,diciembre:12,ene:1,feb:2,mar:3,abr:4,may:5,jun:6,jul:7,ago:8,sep:9,sept:9,oct:10,nov:11,dic:12,january:1,february:2,
march:3,april:4,june:6,july:7,august:8,september:9,october:10,november:11,december:12,jan:1,aug:8,dec:12},dos=n=>String(n).padStart(2,"0");function fecha(v,anioBase){const s=String(v||"").trim();let m=s.
match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[1]+"-"+m[2]+"-"+m[3];if(m=norm(s).match(/^(\d{1,2}) (?:de )?([a-z]+)(?: (?:de )?(\d{4}))?$/)||null,m&&MESES[m[2]])return(m[3]||anioPara(MESES[m[2]],anioBase))+
"-"+dos(MESES[m[2]])+"-"+dos(m[1]);if(m=norm(s).match(/^([a-z]+) (\d{1,2})(?: (\d{4}))?$/),m&&MESES[m[1]])return(m[3]||anioPara(MESES[m[1]],anioBase))+"-"+dos(MESES[m[1]])+"-"+dos(m[2]);if(m=s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/),
m){const a=+m[1],b=+m[2];return a>12?m[3]+"-"+dos(b)+"-"+dos(a):b>12?m[3]+"-"+dos(a)+"-"+dos(b):m[3]+"-"+dos(b)+"-"+dos(a)}const d=new Date(s);return isNaN(d)?null:d.getFullYear()+"-"+dos(d.getMonth()+
1)+"-"+dos(d.getDate())}function anioPara(mes,anioBase){if(anioBase)return anioBase;const h=new Date;return mes>h.getMonth()+1?h.getFullYear()-1:h.getFullYear()}const anioDeNombre=nombre=>{const m=String(
nombre||"").match(/(20\d{2})[-_]\d{2}[-_]\d{2}/);return m?+m[1]:null};function metaSerie(filas,nombre){if(filas.length<3||filas[0].length!==1||norm(filas[1][0])!=="fecha")return null;const titulo=filas[0][0];
let metrica=columna(titulo)||clave(titulo);metrica==="vistas"&&(metrica="visualizaciones"),/seguidores/.test(norm(titulo))&&(metrica="seguidores_nuevos"),/visitas/.test(norm(titulo))&&(metrica="visita\
s_perfil");const out=[];return filas.slice(2).forEach(f=>{const d=fecha(f[0]),v=numero(f[1]);d&&v!=null&&out.push({fecha:d,metrica,valor:v})}),{tipo:"cuenta",red:redDe(titulo)||redDe(nombre),titulo,metrica,
filas:out,origen:"Meta Business Suite (serie diaria)"}}function metaBloques(filas,nombre){const bloques=[];let b=[];if(filas.forEach(f=>{f.every(x=>x==="")?(b.length&&bloques.push(b),b=[]):b.push(f)}),
b.length&&bloques.push(b),!bloques.length||!bloques.every(x=>x[0].length===1&&x.length>=3))return null;const out=[];return bloques.forEach(x=>{const t=norm(x[0][0]);if(/edad y sexo|age and gender/.test(
t)){const cab=x[1];x.slice(2).forEach(f=>cab.forEach((c,i)=>{i&&numero(f[i])!=null&&out.push({dimension:"edad_sexo",valor:f[0]+" · "+c,porcentaje:numero(f[i])})}));return}const dim=/ciudad|cities/.test(
t)?"ciudad":/pais|countries/.test(t)?"pais":/sexo|gender/.test(t)?"sexo":/edad|age/.test(t)?"edad":"formato";x[1].forEach((n,i)=>{const v=numero((x[2]||[])[i]);n&&v!=null&&out.push({dimension:dim,valor:dim===
"formato"?x[0][0]+" · "+n:n,porcentaje:v})})}),out.length?{tipo:"audiencia",red:redDe(nombre),filas:out,origen:"Meta Business Suite (resumen)"}:null}function tabla(filas,nombre,mapeos){if(filas.length<
2)return null;const cab=filas[0],cols=cab.map(h=>columna(h,mapeos));if(!cols.filter(Boolean).length)return{tipo:"desconocido",encabezados:cab,filas:filas.slice(1),origen:"Tabla sin columnas conocidas"};
const anio=anioDeNombre(nombre),iF=cols.indexOf("fecha_hora"),porPublicacion=cols.includes("id_plataforma")||cols.includes("link")||cols.includes("texto"),red=redDe(nombre)||(cab.some(h=>/^Video Views$|^Profile Views$/.
test(h))?"tiktok":null),sinMapear=cab.filter((h,i)=>h&&!cols[i]);if(!porPublicacion&&iF>=0){const out2=[];return filas.slice(1).forEach(f=>{const d=fecha(f[iF],anio);d&&cols.forEach((c,i)=>{if(!c||i===
iF)return;const v=numero(f[i]);v!=null&&out2.push({fecha:d,metrica:c==="vistas"?"visualizaciones":c,valor:v})})}),{tipo:"cuenta",red,filas:out2,sinMapear,origen:red==="tiktok"?"TikTok Studio (resumen \
diario)":"Tabla diaria"}}const out=[];return filas.slice(1).forEach(f=>{if(f.every(x=>!x))return;const o={extra:{}};cols.forEach((c,i)=>{if(!c){cab[i]&&f[i]&&(o.extra[cab[i]]=f[i]);return}if(c==="fech\
a_hora"){const raw=f[i],d=fecha(raw,anio),h=String(raw).match(/(\d{1,2}):(\d{2})/);o.fecha_hora=d?d+"T"+(h?dos(h[1])+":"+h[2]:"12:00")+":00":null}else if(["id_plataforma","link","texto"].includes(c))o[c]=
String(f[i]||"").slice(0,c==="texto"?600:400);else if(c==="tipo")o.tipo=tipoDe(f[i]);else{const v=numero(f[i]);v!=null&&(o[c]=v)}}),(o.id_plataforma||o.link||o.texto)&&out.push(o)}),{tipo:"contenido",
red,filas:out,sinMapear,origen:"Tabla por publicación"}}function tipoDe(t){const n=norm(t);return/carrusel|carousel|varias|diversas/.test(n)?"carrusel":/histori|stor/.test(n)?"historia":/reel/.test(n)?
"reel":/video/.test(n)?"video":/foto|photo|imagen|image/.test(n)?"foto":/enlace|link/.test(n)?"enlace":/texto|status|text/.test(n)?"texto":"reel"}function base(filas){if(!filas.length)return null;const cab=filas[0].
map(norm),it=cab.indexOf("tema"),ic=cab.indexOf("categoria"),ix=cab.indexOf("texto");return it<0||ic<0||ix<0?null:{tipo:"base",filas:filas.slice(1).filter(f=>f[it]&&f[ic]&&f[ix]).map(f=>({tema:f[it],categoria:norm(
f[ic]).replace(/ /g,"_"),texto:f[ix]})),origen:"Base de contenido"}}function analizar(texto,nombre,mapeos){const filas=csv(texto);return filas.length?base(filas)||metaSerie(filas,nombre)||metaBloques(
filas,nombre)||(filas[0].length>1?tabla(filas,nombre,mapeos):null)||pegado(texto):{tipo:"vacio"}}const NUM=/([+-]?\d[\d.,]*\s?(?:mil|k|mill\.?|m)?)(?=\s|$|%)/i;function pegado(texto){const lineas=String(
texto||"").split(`
`).map(l=>l.replace(/\s+/g," ").trim()).filter(Boolean),pares=[],lista=[],periodo=(String(texto).match(/(\d{1,3})\s*d[ií]as/i)||[])[1],red=redDe(texto)||(/espectadores nuevos|recurrentes|tiktok/i.test(
texto)?"tiktok":null);for(let i=0;i<lineas.length;i++){const l=lineas[i],mm=l.match(/^(.{12,}?)\s+([\d.,]+\s?(?:mil|k|mill\.?)?)\s+(visualizaciones|views)$/i);if(mm){lista.push({texto:mm[1].replace(/[…\.]+$/,
""),vistas:numero(mm[2])});continue}const sinNum=l.replace(NUM,"").replace(/[%+]/g,"").trim(),n=(l.match(NUM)||[])[1],c=columna(sinNum);if(c&&n!=null&&numero(n)!=null){pares.push({clave:c,valor:numero(
n),etiqueta:sinNum});continue}if(/^[+-]?\d[\d.,]*\s?(mil|k|mill\.?|m)?%?$/i.test(l)){const prev=lineas[i-1]&&columna(lineas[i-1]),sig=lineas[i+1]&&columna(lineas[i+1]);if(sig&&/visualizaciones|views/i.
test(lineas[i+1])&&lineas[i-1]&&!columna(lineas[i-1])&&lineas[i-1].length>12){lista.push({texto:lineas[i-1].replace(/[…\.]+$/,""),vistas:numero(l)}),i++;continue}prev?pares.push({clave:prev,valor:numero(
l),etiqueta:lineas[i-1]}):sig&&(pares.push({clave:sig,valor:numero(l),etiqueta:lineas[i+1]}),i++);continue}}const vistos=new Set,unicos=pares.filter(p=>{const k=p.clave+p.valor;return vistos.has(k)?!1:
(vistos.add(k),!0)});return{tipo:"pares",red,periodo:periodo?+periodo:null,pares:unicos,lista,origen:"Texto o captura"}}let cargando=null;function tesseract(){return global.Tesseract?Promise.resolve(global.
Tesseract):(cargando||(cargando=new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js",s.onload=()=>ok(global.Tesseract),
s.onerror=()=>{cargando=null,no(new Error("No se pudo cargar el lector de capturas. Revisa tu internet."))},document.head.appendChild(s)})),cargando)}async function leerCaptura(archivo,avance){const r=await(await tesseract()).
recognize(archivo,"spa+eng",{logger:m=>{avance&&m.status==="recognizing text"&&avance(Math.round(m.progress*100))}});return pegado(r.data.text)}global.Importador={decodificar,csv,numero,columna,fecha,
analizar,pegado,leerCaptura,redDe,SINONIMOS,METRICAS,norm},typeof module<"u"&&(module.exports=global.Importador)})(typeof window<"u"?window:globalThis);
