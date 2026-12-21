/* Copia reducida: se edita en centromando/nucleo/fotos.js */
(function(){"use strict";window.CFX_FOTO=window.CFX_FOTO||{comprobante:{lado:1e3,calidad:.6,kb:110},documento:{lado:1400,calidad:.72,kb:300},vitrina:{lado:1080,calidad:.8,kb:220},portada:{lado:1280,calidad:.8,
kb:300},perfil:{lado:400,calidad:.8,kb:45},logo:{lado:256,calidad:.85,kb:30}},window.CFX_FOTO_DE=k=>window.CFX_FOTO[k]||window.CFX_FOTO.comprobante,window.CFX_FOTO_URL=(c,q)=>{const w=c.toDataURL("ima\
ge/webp",q);return w.indexOf("data:image/webp")===0?w:c.toDataURL("image/jpeg",q)},window.CFX_ACHICAR=(src,tipo)=>new Promise((ok,mal)=>{const q=window.CFX_FOTO_DE(tipo),img=new Image,u=typeof src=="s\
tring"?src:URL.createObjectURL(src),tope=q.kb*1400;img.onload=()=>{const c=document.createElement("canvas"),g=c.getContext("2d");let lado=q.lado,d="";for(let v=0;v<4;v++,lado=Math.round(lado*.8)){const k=Math.
min(1,lado/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*k)),c.height=Math.max(1,Math.round(img.height*k)),g.fillStyle="#fff",g.fillRect(0,0,c.width,c.height),g.drawImage(img,
0,0,c.width,c.height);let cal=q.calidad;for(d=window.CFX_FOTO_URL(c,cal);d.length>tope&&cal>.45;)cal-=.1,d=window.CFX_FOTO_URL(c,cal);if(d.length<=tope)break}u!==src&&URL.revokeObjectURL(u),ok(d)},img.
onerror=()=>{u!==src&&URL.revokeObjectURL(u),mal(new Error("No se pudo leer la foto. Usa una imagen JPG o PNG."))},img.src=u});const NUBE=/^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\/vitrina\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(webp|jpg|png)$/,
cli=sb=>sb||window.CFX_NUBE_SB||null,blobDe=d=>{const i=d.indexOf(","),type=d.slice(5,d.indexOf(";")),bin=atob(d.slice(i+1)),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(
k);return new Blob([u],{type})},uuid=()=>window.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==="x"?r:r&3|
8).toString(16)});async function miId(c){try{const{data}=await c.auth.getSession();return data&&data.session&&data.session.user&&data.session.user.id||""}catch{return""}}async function subir(dato,sb){
const c=cli(sb);if(typeof dato!="string"||!/^data:image\/(webp|jpeg|png);base64,/.test(dato)||!c||!c.storage)return dato;try{const uid=await miId(c);if(!uid)return dato;const b=blobDe(dato),ruta=uid+"\
/"+uuid()+"."+(b.type==="image/png"?"png":b.type==="image/jpeg"?"jpg":"webp"),{error}=await c.storage.from("vitrina").upload(ruta,b,{contentType:b.type,cacheControl:"31536000",upsert:!1});if(error)return dato;
const url=c.storage.from("vitrina").getPublicUrl(ruta).data.publicUrl;return NUBE.test(url)?url:dato}catch{return dato}}async function borrar(url,sb){const c=cli(sb);if(!(!c||!NUBE.test(url||"")))try{
const uid=await miId(c),r=url.split("/vitrina/")[1];uid&&r.indexOf(uid+"/")===0&&await c.storage.from("vitrina").remove([r])}catch{}}async function pasarViejas(rpc,sb){const c=cli(sb);if(!c||!rpc)return 0;
try{if(sessionStorage.getItem("cfx-nube-pasadas"))return 0;sessionStorage.setItem("cfx-nube-pasadas","1")}catch{}let n=0,l;try{l=await rpc("cfx_fotos_viejas")}catch{return 0}for(const x of Array.isArray(
l)?l:[]){const url=await subir(x.foto,c);if(url===x.foto)break;try{await rpc("cfx_foto_pasar",{p_t:x.t,p_id:String(x.id),p_i:x.i==null?-1:x.i,p_largo:x.foto.length,p_nueva:url})?n++:await borrar(url,c)}catch{
await borrar(url,c)}}return n}const DIAS=7;async function limpiar(rpc,sb){const c=cli(sb);if(!c||!c.storage||!rpc)return 0;const uid=await miId(c);if(!uid)return 0;const k="cfx-nube-limpia-"+uid;try{const v=+localStorage.
getItem(k)||0;if(Date.now()-v<DIAS*864e5)return 0;localStorage.setItem(k,String(Date.now()))}catch{return 0}try{const{data,error}=await c.storage.from("vitrina").list(uid,{limit:1e3,sortBy:{column:"na\
me",order:"asc"}});if(error||!Array.isArray(data))return 0;const viejo=Date.now()-DIAS*864e5,cand=data.filter(o=>o&&o.id&&/^[0-9a-f-]{36}\.(webp|jpg|png)$/.test(o.name||"")&&o.created_at&&Date.parse(o.
created_at)<viejo).map(o=>o.name);if(!cand.length)return 0;const libres=await rpc("cfx_fotos_libres",{p_nombres:cand}),borrar2=(Array.isArray(libres)?libres:[]).filter(n=>cand.includes(n)).map(n=>uid+
"/"+n);for(let i=0;i<borrar2.length;i+=100)await c.storage.from("vitrina").remove(borrar2.slice(i,i+100));return borrar2.length}catch{return 0}}window.CFX_NUBE={subir,borrar,pasarViejas,limpiar,es:u=>NUBE.
test(u||"")}})();
