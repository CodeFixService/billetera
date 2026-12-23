/* Copia reducida: se edita en centromando/nucleo/adelanto.js */
(function(){"use strict";const w=window,P=w.CFX_PIDE;if(w.CFX_ADELANTO||!P||!w.fetch||navigator.onLine===!1)return;const C=["BT_CONFIG","CFX_CONFIG","BARB_CONFIG","LC_CONFIG","EST_CONFIG"].map(k=>w[k]).
find(x=>x&&x.SUPABASE_URL);if(!C)return;let tk="",id="";try{const s=JSON.parse(localStorage.getItem(P.sesion)||"null");s&&s.access_token&&s.user&&s.expires_at*1e3-Date.now()>12e4&&(tk=s.access_token,id=
s.user.id)}catch{}if(!tk)return;let L=[];try{L=P.lista(id)||[]}catch(e){w.CFX_ERRORES&&w.CFX_ERRORES.falla(e,"adelanto")}if(!L.length)return;let pin=!1;try{pin=!sessionStorage.getItem("cfx-pin-ok")&&!localStorage.
getItem("cfx-pin-reset")}catch{}L=L.concat("cfx_clave_debo*","cfx_guia*","cfx_personal",pin?"cfx_pin_estado":[]);const REST=C.SUPABASE_URL+"/rest/v1/",USO=1e4,REPE=2e3,vivas=new Map,dentro=w.fetch,INOFENSIVAS=new Set(
"registrar_visto registrar_actividad uso_evento cfx_push_abri cfx_equipo_registrar cfx_error_anotar".split(" ")),orden=t=>{try{const o=JSON.parse(t||"{}");return JSON.stringify(Object.keys(o).sort().map(
k=>[k,o[k]]))}catch{return String(t)}},claro=u=>{try{return decodeURIComponent(u.replace(/\+/g," "))}catch{return u}},clave=(ruta,get,cuerpo)=>get?"G "+claro(ruta):ruta.replace(/^rpc\//,"R ")+" "+orden(
cuerpo),info=w.CFX_ADELANTO={pedidos:[],usados:[]};L.forEach(x=>{const repe=typeof x=="string"&&/\*$/.test(x)&&!/=\*$/.test(x);repe&&(x=x.slice(0,-1));const tabla=typeof x=="string"&&x.includes("?"),ruta=tabla?
x:"rpc/"+(typeof x=="string"?x:x[0]),cuerpo=tabla?null:JSON.stringify(typeof x=="string"?{}:x[1]||{}),k=clave(ruta,tabla,cuerpo),e={t:0,usada:!1,repe};if(vivas.has(k))return;const h={apikey:C.SUPABASE_ANON_KEY,
Authorization:"Bearer "+tk};tabla||(h["Content-Type"]="application/json"),e.p=dentro.call(w,REST+ruta,tabla?{headers:h}:{method:"POST",headers:h,body:cuerpo}).then(r=>(e.t=Date.now(),r.ok?r:null),()=>(e.
t=Date.now(),null)),vivas.set(k,e),info.pedidos.push(k)});const cab=(o,n)=>{const h=o&&o.headers;return h&&(typeof h.get=="function"?h.get(n):(Object.entries(h).find(([k])=>k.toLowerCase()===n)||[])[1])||
""};function mia(a,o){if(!vivas.size||typeof a!="string"&&!(a instanceof URL))return null;const u=String(a);if(!u.startsWith(C.SUPABASE_URL))return null;const m=String(o&&o.method||"GET").toUpperCase(),
rest=u.startsWith(REST),ruta=u.slice(REST.length),fn=rest&&/^rpc\/(\w+)$/.test(ruta)?ruta.slice(4):"",get=m==="GET",k=rest&&(get||m==="POST"&&fn)?clave(ruta,get,o&&o.body):"",e=k&&vivas.get(k);if(e&&cab(
o,"authorization")==="Bearer "+tk){const pasa=e.t?Date.now()-e.t:0;if(e.usada?e.repe&&pasa<REPE:pasa<USO)return e.usada=!0,info.usados.push(k),e;vivas.delete(k)}return fn&&P.escribe&&P.escribe[fn]?{fn}:
(get||m==="HEAD"||fn&&(INOFENSIVAS.has(fn)||w.CFX_ERRORES&&w.CFX_ERRORES.lee&&w.CFX_ERRORES.lee(fn)||e)||vivas.clear(),null)}w.fetch=function(a,o){let e=null;try{e=mia(a,o)}catch{}return e?e.fn?dentro.
apply(this,arguments).then(async r=>{let si=!0;try{si=!r.ok||!!P.escribe[e.fn](await r.clone().json())}catch{}return si&&vivas.clear(),r},x=>{throw vivas.clear(),x}):e.p.then(r=>r?r.clone():dentro.call(
w,a,o)):dentro.apply(this,arguments)},setTimeout(()=>vivas.clear(),3e4)})();
