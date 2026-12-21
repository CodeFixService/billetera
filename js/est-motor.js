/* Copia reducida: se edita en centromando/nucleo/est-motor.js */
(function(global){"use strict";const ESTRUCTURAS_BASE=["Error que cuesta: El error de {error} te sale caro | {Error}: el error que más plata cuesta","Síntoma: {Sintoma}: no lo ignores | Síntoma: {sin\
toma}. ¿Sabes qué es?","Pregunta directa: ¿Culpable? {Error} 🙋 | ¿Tú también? {Error}","Dato revelador: Nadie te dice que {dato} | Dato que pocos saben: {dato}","Situación: Llegó diciendo: «{\
sintoma}». Mira lo que era | El cliente: «{sintoma}». Nosotros: 👀","Así llegó: {Parte}: así llegó 😬 | Mira cómo llegó: {parte} 😬","Mito vs. realidad: «{Mito}». Falso. | Mito: {mito}.\
 La verdad 👇","Reto: Reto 🔎 Pista: {parte}. ¿Qué tiene? | ¿Qué falla aquí? Pista: {parte}","Costo: Lo barato que sale caro: {costo} | {Costo}. Haz la cuenta","Detrás de cámaras: Así lo hace\
mos: {idea_video} | Detrás de cámaras: {idea_video}"],PRINCIPAL=["error","sintoma","dato","mito","parte","costo","idea_video"],FORMATOS=[{k:"educativo",t:"Reel educativo (problema → solución)",redes:[
"tiktok","instagram","facebook"],dur:30},{k:"diagnostico",t:"Diagnóstico por síntoma o sonido",redes:["tiktok","instagram","facebook"],dur:20},{k:"mito",t:"Mito vs. realidad",redes:["tiktok","instag\
ram","facebook"],dur:20},{k:"tip",t:"Tip rápido (1 consejo en 15 s)",redes:["tiktok","instagram","facebook"],dur:15},{k:"pov",t:"POV o sketch (cliente / equipo)",redes:["tiktok","instagram"],dur:25},
{k:"antes_despues",t:"Antes y después",redes:["tiktok","instagram","facebook"],dur:15},{k:"proceso",t:"Proceso (timelapse o sonido real)",redes:["tiktok","instagram"],dur:20},{k:"respuesta",t:"Respue\
sta a comentario",redes:["tiktok","instagram"],dur:25},{k:"top",t:'Top o lista ("3 errores que…")',redes:["tiktok","instagram","facebook"],dur:30},{k:"testimonio",t:"Testimonio de cliente",redes:["i\
nstagram","facebook"],dur:30},{k:"serie",t:"Serie por partes (parte 1, 2, 3)",redes:["tiktok","instagram"],dur:30},{k:"tendencia",t:"Tendencia adaptada (audio o formato del momento)",redes:["tiktok"],
dur:15},{k:"carrusel_pasos",t:"Carrusel educativo paso a paso (4:5)",redes:["instagram","facebook"],dur:0},{k:"carrusel_check",t:"Carrusel checklist para guardar (4:5)",redes:["instagram","facebook"],
dur:0},{k:"carrusel_compara",t:"Carrusel comparativa (bien vs. mal) (4:5)",redes:["instagram","facebook"],dur:0},{k:"carrusel_caso",t:"Carrusel caso real (llegó → diagnóstico → resultado) (4:5)",
redes:["instagram","facebook"],dur:0},{k:"h_llega_se_va",t:"Historia: cómo llega y cómo se va",redes:["historias"],dur:15},{k:"h_interactiva",t:"Historia interactiva (encuesta, quiz, pregunta)",redes:[
"historias"],dur:15},{k:"h_agenda",t:"Historia: prueba social y agenda (cupos)",redes:["historias"],dur:15}],TOMAS_BASE=["Primer plano de la pieza con problema","Detalle del sonido (micrófono cerca)",
"Manos trabajando","Pantalla dividida antes / después","Cámara lenta del movimiento","Producto completo girando","Toma en primera persona (POV)","Timelapse del proceso completo","Mirando a cámara ex\
plicando","Zoom al detalle que nadie ve"],CTAS_BASE=["Guárdalo para después","Compártelo con quien lo necesita",'Comenta "SÍ" si te pasó',"Agenda por DM","Link en la bio","Síguenos para la parte \
2"],PANTALLA=["MIRA HASTA EL FINAL","ERROR COMÚN","NO HAGAS ESTO","¿TE PASA?","GUARDA ESTO","NADIE TE LO DICE","ANTES DE QUE SEA TARDE"],HORAS={tiktok:"19:00",instagram:"20:00",facebook:"20:30",historias:"\
12:30"},REDES=["tiktok","instagram","facebook","historias"],may=s=>(s=String(s||"").trim(),s&&s[0].toUpperCase()+s.slice(1)),norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
function azar(semilla){let x=semilla==null?Math.floor(Math.random()*2147483646)+1:semilla%2147483646+1;return()=>(x=x*48271%2147483647,(x-1)/2147483646)}function elegir(lista,rnd,peso){if(!lista.length)
return null;if(!peso)return lista[Math.floor(rnd()*lista.length)];const p=lista.map(x=>Math.max(1e-4,peso(x))),t=p.reduce((a,b)=>a+b,0);let r=rnd()*t;for(let i=0;i<lista.length;i++)if(r-=p[i],r<=0)return lista[i];
return lista[lista.length-1]}function leerEstructura(txt){const s=String(txt||"").trim(),i=s.indexOf(":"),nombre=i>0&&i<40&&!/[{]/.test(s.slice(0,i))?s.slice(0,i).trim():"Gancho",plantillas=(i>0&&nombre!==
"Gancho"?s.slice(i+1):s).split(" | ").map(x=>x.trim().replace(/^['"]|['"]$/g,"").trim()).filter(Boolean),todas=plantillas.join(" "),principal=PRINCIPAL.find(c=>new RegExp("\\{"+c+"\\}","i").test(todas))||
"idea_video";return{k:norm(nombre).replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"gancho",nombre,plantillas:plantillas.length?plantillas:[s],principal}}function rellenar(plantilla,valores){let out=plantilla.
replace(/\{([A-Za-zÁÉÍÓÚáéíóú_]+)\}/g,(m,c)=>{const v=valores[norm(c)];return v==null?m:c[0]===c[0].toUpperCase()&&c[0]!==c[0].toLowerCase()?may(v):String(v)});return/\{[a-z_]+\}/i.test(out)?
null:(out=out.replace(/\s+/g," ").trim(),may(out))}function contexto(base,ideas,opciones){opciones=opciones||{};const porTema={},general={cta:[],toma:[],estructura_gancho:[],formato:[]};(base||[]).forEach(
b=>{if(b.tema==="General"){(general[b.categoria]=general[b.categoria]||[]).push(b);return}const t=porTema[b.tema]=porTema[b.tema]||{};(t[b.categoria]=t[b.categoria]||[]).push(b)});const estructuras=(general.
estructura_gancho.length?general.estructura_gancho.map(b=>b.texto):ESTRUCTURAS_BASE).map(leerEstructura),usados=new Set((ideas||[]).map(i=>i.combo)),temas=Object.keys(porTema).filter(t=>Object.keys(porTema[t]).
some(c=>PRINCIPAL.includes(c)||c==="idea_video"));return{porTema,general,estructuras,usados,temas,ideas:ideas||[],tomas:general.toma.length?general.toma.map(b=>b.texto):TOMAS_BASE,ctasGenerales:general.
cta.length?general.cta.map(b=>b.texto):CTAS_BASE,rendimiento:opciones.rendimiento||{estructura:{},tema:{}},horas:Object.assign({},HORAS,opciones.horas||{}),rnd:azar(opciones.semilla)}}function capacidad(ctx){
let total=0,libres=0;return ctx.estructuras.forEach(e=>ctx.temas.forEach(t=>{(ctx.porTema[t][e.principal]||[]).forEach(el=>{total++,ctx.usados.has(e.k+"|"+el.id)||libres++})})),{total,libres,usados:total-
libres}}function rendimiento(ideas,publicaciones,metricas){const ultima={};(metricas||[]).forEach(m=>{const u=ultima[m.publicacion_id];(!u||m.fecha_corte>u.fecha_corte)&&(ultima[m.publicacion_id]=m)});
const filas=[];if((publicaciones||[]).forEach(p=>{const m=ultima[p.id],i=p.idea_id&&(ideas||[]).find(x=>x.id===p.idea_id);!m||!i||filas.push({e:i.estructura,t:i.tema,v:+m.vistas||0,c:+m.compartidos||0,
g:+m.guardados||0,cl:+m.clientes_generados||0})}),!filas.length)return{estructura:{},tema:{},n:0};const prom=k=>Math.max(1,filas.reduce((a,f)=>a+f[k],0)/filas.length),pv=prom("v"),pc=prom("c"),pg=prom(
"g"),punt=f=>f.v/pv+2*(f.c/pc)+f.g/pg+3*f.cl,media=filas.reduce((a,f)=>a+punt(f),0)/filas.length||1,agrupar=k=>{const o={};return filas.forEach(f=>{(o[f[k]]=o[f[k]]||[]).push(punt(f)/media)}),Object.keys(
o).forEach(x=>{o[x]=o[x].reduce((a,b)=>a+b,0)/o[x].length}),o};return{estructura:agrupar("e"),tema:agrupar("t"),n:filas.length}}const formatosDe=red=>FORMATOS.filter(f=>f.redes.includes(red));function temaPara(ctx,evitar){
const recientes=new Set(ctx.ideas.filter(i=>Date.now()-new Date(i.created_at||Date.now())<6048e5).map(i=>i.tema).concat(evitar||[]));let cand=ctx.temas.filter(t=>!recientes.has(t));cand.length||(cand=
ctx.temas.slice());const r=ctx.rendimiento.tema;return ctx.rnd()<.3?elegir(cand,ctx.rnd):elegir(cand,ctx.rnd,t=>r[t]||1)}function estructuraPara(ctx,tema,anterior){const conDatos=ctx.estructuras.filter(
e=>(ctx.porTema[tema][e.principal]||[]).some(el=>!ctx.usados.has(e.k+"|"+el.id)));let cand=conDatos.filter(e=>e.k!==anterior);cand.length||(cand=conDatos);const r=ctx.rendimiento.estructura;return ctx.
rnd()<.3?elegir(cand,ctx.rnd):elegir(cand,ctx.rnd,e=>r[e.k]||1)}function gancho(ctx,tema,est,elemento){const T=ctx.porTema[tema]||{},val={tema};PRINCIPAL.forEach(c=>{const l=T[c]||[];l.length&&(val[c]=
(elegir(l,ctx.rnd)||{}).texto)}),val[est.principal]=elemento.texto;let txt=rellenar(elegir(est.plantillas,ctx.rnd),val);return txt||(txt=may(elemento.texto)),est.principal==="idea_video"&&est.plantillas.
every(p=>!/\{/.test(p))&&(txt=may(est.plantillas[0])+" · "+elemento.texto),txt}function textoPantalla(ctx,elemento,actual){const op=PANTALLA.concat([String(elemento.texto).toUpperCase().slice(0,42)]).
filter(x=>x!==actual);return elegir(op,ctx.rnd)}function tomaPara(ctx,tema,actual){const ideasVideo=((ctx.porTema[tema]||{}).idea_video||[]).map(b=>b.texto),op=[];ctx.tomas.forEach(t=>op.push(t)),ideasVideo.
forEach(iv=>op.push(elegir(ctx.tomas,ctx.rnd)+" · Idea: "+iv));const libres=op.filter(x=>x!==actual);return elegir(libres.length?libres:op,ctx.rnd)}function ctaPara(ctx,tema,actual){const op=((ctx.porTema[tema]||
{}).cta||[]).map(b=>b.texto).concat(ctx.ctasGenerales).filter(x=>x!==actual);return elegir(op,ctx.rnd)||actual||""}function formatoPara(ctx,red,actual,usadosSemana){let op=formatosDe(red).filter(f=>f.
t!==actual&&!(usadosSemana||[]).includes(f.t));return op.length||(op=formatosDe(red).filter(f=>f.t!==actual)),elegir(op.length?op:formatosDe(red),ctx.rnd)}function nueva(ctx,red,fecha,opc){if(opc=opc||
{},!ctx.temas.length)return null;const probados=new Set;for(let intento=0;intento<14;intento++){let tema=opc.tema||temaPara(ctx,Array.from(probados).concat(opc.evitarTemas||[])),est=tema&&estructuraPara(
ctx,tema,opc.estructuraAnterior);if(!est&&intento>=6){const libre=[];(opc.tema?[opc.tema]:ctx.temas).forEach(t=>ctx.estructuras.forEach(e=>{(ctx.porTema[t][e.principal]||[]).some(el2=>!ctx.usados.has(
e.k+"|"+el2.id))&&libre.push([t,e])}));const par=elegir(libre,ctx.rnd);if(!par)return null;tema=par[0],est=par[1]}if(probados.add(tema),!est)continue;const libres=(ctx.porTema[tema][est.principal]||[]).
filter(el2=>!ctx.usados.has(est.k+"|"+el2.id)),el=elegir(libres,ctx.rnd);if(!el)continue;const combo=est.k+"|"+el.id;ctx.usados.add(combo);const f=formatoPara(ctx,red,null,opc.formatosSemana);return{combo,
tema,red,estructura:est.k,estructura_nombre:est.nombre,elemento_id:el.id,elemento:el.texto,gancho:gancho(ctx,tema,est,el),formato:f.t,duracion_seg:f.dur||15,toma:tomaPara(ctx,tema),texto_pantalla:textoPantalla(
ctx,el),cta:ctaPara(ctx,tema),hora:ctx.horas[red]||"19:00",fecha_plan:fecha||null,estado:"pendiente",bloqueados:[]}}return null}function refrescar(ctx,idea,campo){const i=Object.assign({},idea);if((i.
bloqueados||[]).includes(campo))return i;if(campo==="gancho"){const temaFijo=(i.bloqueados||[]).includes("tema")?i.tema:null,n=nueva(ctx,i.red,i.fecha_plan,{tema:temaFijo||i.tema,estructuraAnterior:i.
estructura})||nueva(ctx,i.red,i.fecha_plan,{estructuraAnterior:i.estructura});if(!n)return i;ctx.usados.delete(i.combo),["combo","tema","estructura","estructura_nombre","elemento_id","elemento","ganch\
o"].forEach(k=>{i[k]=n[k]}),(i.bloqueados||[]).includes("texto_pantalla")||(i.texto_pantalla=n.texto_pantalla)}else if(campo==="formato"){const f=formatoPara(ctx,i.red,i.formato);i.formato=f.t,i.duracion_seg=
f.dur||i.duracion_seg}else if(campo==="toma")i.toma=tomaPara(ctx,i.tema,i.toma);else if(campo==="texto_pantalla")i.texto_pantalla=textoPantalla(ctx,{texto:i.elemento||i.tema},i.texto_pantalla);else if(campo===
"cta")i.cta=ctaPara(ctx,i.tema,i.cta);else if(campo==="red"){const sig=REDES[(REDES.indexOf(i.red)+1)%REDES.length];if(i.red=sig,i.hora=ctx.horas[sig]||i.hora,!formatosDe(sig).some(f=>f.t===i.formato)){
const f=formatoPara(ctx,sig);i.formato=f.t,i.duracion_seg=f.dur||i.duracion_seg}}return i}function semana(ctx,ritmo,lunes){ritmo=Object.assign({tiktok:7,instagram:5,facebook:5,historias:4},ritmo||{});
const dias=Array.from({length:7},(_,d)=>{const x=new Date(lunes+"T12:00:00");return x.setDate(x.getDate()+d),x.toISOString().slice(0,10)}),out=[],usadosF={};let anterior=null;return REDES.forEach(red=>{
const n=red==="historias"?ritmo.historias>0?7:0:Math.max(0,Math.min(21,+ritmo[red]||0));for(let k=0;k<n;k++){const dia=dias[Math.floor(k*7/Math.max(n,1))%7],temasDia=out.filter(x=>x.fecha_plan===dia).
map(x=>x.tema),idea=nueva(ctx,red,dia,{estructuraAnterior:anterior,evitarTemas:temasDia,formatosSemana:usadosF[red]});if(!idea)return;anterior=idea.estructura,(usadosF[red]=usadosF[red]||[]).push(idea.
formato),usadosF[red].length>=formatosDe(red).length&&(usadosF[red]=[]),out.push(idea)}}),out}function mensajePedido(idea,empresa,para){const vertical=/Carrusel/.test(idea.formato)?"Fotos verticales 4\
:5 (mínimo 5)":"Video vertical 9:16, sin música"+(idea.duracion_seg?", "+idea.duracion_seg+" s aprox.":"");return"🎬 Pedido de grabación"+(empresa?" · "+empresa:"")+`
`+(para?"Para: "+para+`
`:"")+(idea.fecha_plan?"Lo necesito para el "+idea.fecha_plan.split("-").reverse().join("/")+`
`:"")+`
Formato: `+idea.formato+`
`+vertical+`
Qué grabar: `+may(idea.toma)+`
Tema: `+idea.tema+(idea.elemento?" — "+idea.elemento:"")+`

Tips: buena luz, cámara firme, sonido real cerca de la pieza.
Mándalo por aquí cuando esté 🙌`}global.Motor={ESTRUCTURAS_BASE,FORMATOS,TOMAS_BASE,CTAS_BASE,HORAS,REDES,leerEstructura,rellenar,contexto,capacidad,rendimiento,nueva,refrescar,semana,mensajePedido,
formatosDe,may},typeof module<"u"&&(module.exports=global.Motor)})(typeof window<"u"?window:globalThis);
