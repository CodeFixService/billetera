/* Copia reducida: se edita en centromando/nucleo/publica.js */
(function(){"use strict";if(window.CFX_PUBLICA)return;const d=document,yo=d.currentScript,DIR=yo.src.replace(/[^/]*$/,""),FALTA=(yo.dataset.falta||"").split(" ").filter(Boolean),YA=["instalar","barra",
"ayuda","datos"],carga={},traer=n=>FALTA.includes(n)?carga[n]||(carga[n]=new Promise((ok,mal)=>{const s=d.createElement("script");s.src=DIR+n+".js",s.async=!1,s.onload=()=>ok(),s.onerror=()=>{s.remove(),
delete carga[n],mal(new Error("No se pudo abrir. Revisa tu conexión y toca de nuevo."))},d.head.appendChild(s)})):Promise.resolve(),varios=l=>Promise.all(l.map(n=>traer(n).catch(()=>{})));let todos=null;
const P=window.CFX_PUBLICA={completa:!1,traer,todo:()=>todos||(todos=varios(FALTA).then(()=>{P.completa=!0}))};(()=>{try{return Object.keys(localStorage).some(k=>/-auth(-token)?$/.test(k)&&localStorage.
getItem(k))}catch{return!1}})()?P.todo():varios(YA.filter(n=>FALTA.includes(n)));const alEscribir=e=>{const c=e.target;!c||!/^(INPUT|TEXTAREA)$/.test(c.tagName)||(d.removeEventListener("focusin",alEscribir),
!window.CodeFixVoz&&traer("voz").then(()=>{d.activeElement===c&&c.dispatchEvent(new FocusEvent("focusin",{bubbles:!0}))},()=>d.addEventListener("focusin",alEscribir)))};d.addEventListener("focusin",alEscribir),
d.activeElement&&alEscribir({target:d.activeElement}),d.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-cfx-copiar]");!b||window.CodeFixVitrina||traer("vitrina").then(()=>b.
click(),er=>{window.CFX_AVISO&&window.CFX_AVISO("⚠️ "+er.message)})})})();
