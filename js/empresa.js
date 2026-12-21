/* Copia reducida: se edita en centromando/nucleo/empresa.js */
(function(){"use strict";if(window.CFX_EMPRESA)return;const D={razon:"",rut:"",giro:"",domicilio:"",correo:""},K=["razon","rut","giro","domicilio","correo"],E={};function aplicar(b){K.forEach(k=>{const v=b&&
typeof b[k]=="string"?b[k].trim():"";E[k]=v||D[k]})}try{aplicar(JSON.parse(localStorage.getItem("cfx:empresa")||"null"))}catch{aplicar(null)}const lista=()=>!!(E.razon&&E.rut);function texto(){return lista()?
E.razon+", RUT "+E.rut+(E.domicilio?", con domicilio en "+E.domicilio:"")+(E.correo?" (correo: "+E.correo+")":""):"CodeFix (Chile)"}function llenar(){document.querySelectorAll("[data-cfx-empresa]").forEach(
el=>{el.textContent=texto()})}function usar(b){if(!(!b||typeof b!="object")){aplicar(b),llenar();try{localStorage.setItem("cfx:empresa",JSON.stringify(b))}catch{}}}const respaldo=()=>Object.assign({},
D);window.CFX_EMPRESA=Object.assign(E,{lista,texto,llenar,usar,respaldo}),window.CFX_LISTO?CFX_LISTO(llenar):document.readyState==="loading"?document.addEventListener("DOMContentLoaded",llenar):llenar()})();
