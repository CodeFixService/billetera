/* Copia reducida: se edita en centromando/nucleo/tarde.js */
(function(){"use strict";if(window.CFX_TARDE)return;const d=document,w=window,yo=d.currentScript,DIR=yo.src.replace(/[^/]*$/,""),FALTA=(yo.dataset.falta||"").split(" ").filter(Boolean),carga={},traer=n=>FALTA.
includes(n)?carga[n]||(carga[n]=new Promise((ok,mal)=>{const s=d.createElement("script");s.src=DIR+n+".js",s.async=!1,s.onload=()=>ok(),s.onerror=()=>{s.remove(),delete carga[n],mal(new Error("No se p\
udo abrir. Revisa tu conexión y toca de nuevo."))},d.head.appendChild(s)})):Promise.resolve();let todos=null;const todo=()=>todos||(todos=Promise.all(FALTA.map(n=>traer(n).catch(()=>{todos=null}))));
w.CFX_TARDE={traer,todo};const luego=(n,real)=>(...a)=>traer(n).then(()=>real()(...a),e=>{throw w.CFX_AVISO&&w.CFX_AVISO("⚠️ "+e.message),e}),varias=(n,casa,l)=>l.reduce((o,f)=>(o[f]=luego(n,()=>casa()[f]),
o),{tarde:!0}),pon=(n,nombre,o)=>{FALTA.includes(n)&&!w[nombre]&&(w[nombre]=o)};pon("pagos","CFX_PAGOS",Object.assign(varias("pagos",()=>w.CFX_PAGOS,["abrir","mpNegocio","flowNegocio"]),{cerrar:()=>{},
mpVolver:async rpc=>{let t=0;try{t=+localStorage.getItem("cfx-mp-pago")||0}catch{}if(t&&Date.now()-t<2*864e5)return await traer("pagos"),w.CFX_PAGOS.mpVolver(rpc)},revisar:async o=>{try{const e=await o.
rpc("cfx_pago_estado");return e&&(e.bloqueado||o.comoNegocio&&e.debe_inicio)&&(await traer("pagos"),await w.CFX_PAGOS.abrir(Object.assign({},o,{obligatorio:!0}))),e}catch{return null}}})),pon("pagos",
"CFX_COBRO",varias("pagos",()=>w.CFX_COBRO,["sinMedios"])),pon("respaldo","CFX_RESPALDO",varias("respaldo",()=>w.CFX_RESPALDO,["excel","json","leer","planilla"])),pon("vitrina","CodeFixVitrina",Object.
assign(varias("vitrina",()=>w.CodeFixVitrina,["montar","editor","horario","transferencia"]),{redes:varias("vitrina",()=>w.CodeFixVitrina.redes,["editor","publico","equipo","bajoQR"])})),pon("modulos",
"CFX_MODULOS_TIENDA",Object.assign(varias("modulos",()=>w.CFX_MODULOS_TIENDA,["probar","candado","prueba"]),{montar:(el,o)=>{let t=null;const de=()=>t||(t=w.CFX_MODULOS_TIENDA.montar(el,o));return{cargar:luego(
"modulos",()=>()=>de().cargar()),datos:()=>t?t.datos():null}}}));const GESTOS=["pointerdown","keydown"],ya=()=>{GESTOS.forEach(g=>removeEventListener(g,ya,!0)),todo()};GESTOS.forEach(g=>addEventListener(
g,ya,{capture:!0,passive:!0})),addEventListener("load",()=>setTimeout(ya,4e3))})();
