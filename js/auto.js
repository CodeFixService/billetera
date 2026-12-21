/* Copia reducida: se edita en centromando/nucleo/auto.js */
(function(){"use strict";const IC=(e,n,c)=>window.CodeFixIconos?window.CodeFixIconos.ic(n,c):e;if(window.CodeFixAuto)return;const K="cfx:auto:",LISTA="cfx:actualizada",HECHA="cfx:auto:hecha:",ESPERA=1800*
1e3;let recien="",fallo=!1;try{recien=sessionStorage.getItem(LISTA)||""}catch{}const hecha=v=>{try{return Date.now()-(Number(localStorage.getItem(HECHA+v))||0)<ESPERA}catch{return!1}},marcar=v=>{try{sessionStorage.
setItem(LISTA,v),localStorage.setItem(HECHA+v,String(Date.now()))}catch{}},ocupado=()=>!!document.querySelector("dialog[open], .modal:not([hidden]), .velo, .cfx-mv")||!!(document.activeElement&&/^(INPUT|TEXTAREA|SELECT)$/.
test(document.activeElement.tagName))||document.hidden;function aviso(t){const d=document.createElement("div");d.className="cfx-auto-aviso",d.textContent=t,d.setAttribute("role","status"),d.style.cssText=
"position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));z-index:120;background:#111827;color:#fff;padding:11px 16px;border-radius:12px;font:600 14px/1.3 sys\
tem-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:90vw;pointer-events:none",document.body.appendChild(d),setTimeout(()=>d.remove(),3500)}function tarjeta(version,actualizar){if(document.
getElementById("cfxAutoUpd"))return;try{if(sessionStorage.getItem(K+"luego:"+version))return}catch{}const d=document.createElement("div");d.id="cfxAutoUpd",d.setAttribute("role","status"),d.style.cssText=
"position:fixed;left:50%;transform:translateX(-50%);bottom:calc(92px + env(safe-area-inset-bottom));z-index:2147480000;width:min(420px,calc(100vw - 24px));box-sizing:border-box;display:flex;gap:10px;a\
lign-items:center;background:#111827;color:#fff;border:1px solid rgba(255,255,255,.22);padding:12px 12px 12px 14px;border-radius:14px;font:500 14px/1.35 system-ui,sans-serif;box-shadow:0 8px 24px rgba\
(0,0,0,.35)",d.innerHTML='<div style="flex:1;min-width:0"><b style="display:block">'+IC("🔄 ","refrescar")+'Versión nueva</b><span style="opacity:.8;font-size:13px">v'+String(version).replace(/[^0-9.]/g,
"")+' · toma segundos</span></div><button type="button" data-si style="flex:none;min-height:42px;padding:0 14px;border:0;border-radius:10px;background:#fff;color:#111827;font:700 14px system-ui,sans-s\
erif;cursor:pointer">'+IC("🔄 ","refrescar")+'Actualizar</button><button type="button" data-no aria-label="Después" style="flex:none;width:34px;height:34px;border:0;border-radius:9px;background:tran\
sparent;color:#fff;font-size:18px;cursor:pointer">'+IC("✕","cerrar","solo")+"</button>",d.querySelector("[data-si]").onclick=ev=>{ev.target.disabled=!0,ev.target.textContent="Actualizando…",marcar(
version);try{actualizar()}catch{ev.target.disabled=!1,ev.target.textContent="🔄 Actualizar"}},d.querySelector("[data-no]").onclick=()=>{try{sessionStorage.setItem(K+"luego:"+version,"1")}catch{}d.remove()},
document.body.appendChild(d)}if(window.CodeFixAuto=function(version,actualizar,o){if(!version||typeof actualizar!="function")return;const admin=o&&"admin"in o?!!o.admin:!!(window.CFX_AYUDA&&window.CFX_AYUDA.
esAdmin&&window.CFX_AYUDA.esAdmin());if(version===recien||hecha(version)){version===recien&&(fallo=!0);try{if(admin&&!sessionStorage.getItem(K+"aviso:"+version)){sessionStorage.setItem(K+"aviso:"+version,
"1");const ir=()=>document.body?aviso("⚠️ La v"+version+" quedó mal publicada (el código trae otra versión). Tu app sigue funcionando; súbela de nuevo con las dos versiones iguales."):setTimeout(
ir,300);setTimeout(ir,1600)}}catch{}return}if(!admin){const ir=()=>document.body?tarjeta(version,actualizar):setTimeout(ir,300);ir();return}let t=0;try{t=Number(sessionStorage.getItem(K+version))||0}catch{}
if(Date.now()-t<600*1e3)return;let I=[];try{I=JSON.parse(localStorage.getItem(K+"n:"+version)||"[]").filter(x=>Date.now()-x<1800*1e3)}catch{I=[]}if(I.length>=2)return;const correr=()=>{if(ocupado()){setTimeout(
correr,4e3);return}try{sessionStorage.setItem(K+version,String(Date.now())),I.push(Date.now()),localStorage.setItem(K+"n:"+version,JSON.stringify(I))}catch{}marcar(version),aviso("Actualizando a la v"+
version+"…");try{actualizar()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"auto · actualizar")}};correr()},recien){try{sessionStorage.removeItem(LISTA)}catch{}setTimeout(()=>{fallo||aviso("App\
 actualizada a la v"+recien+" ✓")},6e3)}})();
