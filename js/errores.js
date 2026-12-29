/* Copia reducida: se edita en centromando/nucleo/errores.js */
(function(){"use strict";if(!window.CFX_LISTO){let ya=document.readyState==="complete";document.addEventListener("DOMContentLoaded",()=>{ya=!0}),window.CFX_LISTO=f=>{ya?f():document.addEventListener("\
DOMContentLoaded",()=>f())}}if(window.CFX_ERRORES)return;const w=window,d=document,f0=w.fetch,K="cfx-err-cola",KA="cfx-err-on",KY="cfx-err-yo",KF="cfx-err-freno",KP="cfx-err-pend",MAX=40,LOTE=20,RAIZ=(()=>{
try{return new URL("../",d.currentScript.src).href}catch{return location.origin+"/"}})(),RUIDO=/ResizeObserver loop|^Script error\.?$|Failed to fetch|NetworkError|Load failed|AbortError|aborted|cancelad|extension:\/\/|Non-Error promise rejection|Sin internet|offline/i,
LEEN=new Set("acuerdos_de admin_actividad admin_actividad_hoy admin_auditoria admin_barberia admin_barberias admin_calificaciones admin_clientes admin_config admin_conversacion admin_cuentas_inactivas\
 admin_denuncias admin_empresa admin_empresa_actividad admin_estacionamientos admin_id admin_ingresos admin_negocio_detalle admin_negocios admin_oportunidades admin_pagos admin_por_vencer admin_report\
es admin_resumen admin_secret_status admin_secretos_estado admin_socios admin_talleres admin_uso admin_usuarios admin_verificaciones ajustes_publicos aviso_vence_estado avisos_de_reserva avisos_enviad\
os bar_caja_boleta_ver barberia_publica bodegas_lista boleta_estado caja_registros_desde catalog_of catalogo_codigos catalogo_publico catalogo_venta_negocio catalogo_venta_publica catalogo_venta_ver c\
fx_analisis_app cfx_analisis_mio cfx_anuncios_admin cfx_anuncios_ver cfx_arriendo_cotizar cfx_arriendo_panel cfx_arriendo_ver cfx_arriendos_publico cfx_aviso_ver cfx_avisos_admin cfx_avisos_calendario\
 cfx_avisos_para_mi cfx_avisos_pref cfx_boleta_estado cfx_brechas_lista cfx_caja_estado cfx_carritos_mios cfx_catalogo_mio cfx_cf_token_hay cfx_chat_bandeja cfx_clave_debo cfx_clave_lista cfx_cm_estad\
o cfx_consent_estado cfx_contador_estado cfx_contador_ver cfx_cupon_ver cfx_cupones_lista cfx_derechos_lista cfx_derechos_mios cfx_desc_lista cfx_desc_validar cfx_dominio cfx_dominio_mio cfx_dominios_\
admin cfx_dominios_registro cfx_empresa cfx_encargo_lista cfx_encargo_ver cfx_encargos_abierto cfx_equipos_conf_admin cfx_equipos_venta cfx_error_conf cfx_es_socio cfx_estudio_mio cfx_fallas_fotos cfx\
_fallas_lista cfx_fallas_mias cfx_ficha_cfg cfx_ficha_lista cfx_ficha_publica cfx_ficha_ver cfx_flow_estado cfx_flow_neg_estado cfx_fotos_viejas cfx_garantia_de cfx_garantia_lista cfx_garantia_ver cfx\
_giftcard_buscar cfx_giftcard_lista cfx_guia cfx_hilos_sin_leer cfx_humano cfx_ia_coach cfx_ia_resumen cfx_keys_lista cfx_lanzamientos_para_mi cfx_legal_estado cfx_limpieza_auto_ver cfx_login_bloquead\
o cfx_modulo_cupon_ver cfx_modulo_negocio_admin cfx_modulos cfx_modulos_admin cfx_modulos_cm cfx_modulos_metricas cfx_modulos_plan_propuesta cfx_modulos_tienda cfx_mp_estado cfx_mp_neg_estado cfx_mp_s\
ubs_admin cfx_msg_lista cfx_msg_reportes cfx_msg_restantes cfx_msg_sin_leer cfx_negocios cfx_novedades_admin cfx_ofertas_abierto cfx_opt_config_ver cfx_opt_historial_ver cfx_pago_comprobante cfx_modul\
o_cotizar cfx_modulo_quitar_ver cfx_pago_estado cfx_pagos_config cfx_pagos_lista cfx_personal cfx_pin_estado cfx_planes cfx_precios cfx_privacidad_resumen cfx_fechas_mias cfx_promos_mias cfx_pruebas_a\
dmin cfx_qr_ver cfx_recurrente_lista cfx_recurrente_mias cfx_redes_equipo cfx_redes_mias cfx_redes_persona_mias cfx_redes_publicas cfx_registro_lista cfx_resenas_estado cfx_respaldo cfx_salud cfx_segu\
ridad cfx_sellos_mios cfx_series cfx_sitio cfx_socios_lista cfx_tallas_cfg cfx_tallas_ver cfx_textos cfx_tunel_estado cfx_venta_admin cfx_verif_estado cfx_verif_fotos cfx_verif_lista chat_imagen chat_\
lista chat_restantes cierres_mios cliente_bicis cliente_inicio cliente_puntos cm_campanas cm_github compartido_historial compartidos_info comprobante_pedido config_publica contadores courier_con_etiqu\
eta courier_estado courier_etiqueta_ver cpp_lista cpp_pronto db_version dias_libres directorio domicilio_info entrega_estimada espera_resumen esperas_mias estacionamiento_detalle estadisticas estadist\
icas_tienda factura_disponible fotos_catalogo fotos_productos fotos_publicas frecuentes ganancias garantia_ver gastos_fijos_lista giftcard_buscar giftcard_lista giftcard_saldo horas_libres hoy_negocio\
 imagenes_publicaciones inventario kit_whatsapp mapa marca_publica membresia_lista mi_correo mi_cuenta mi_despacho mi_equipo mi_estado mi_marca_web mi_membresia mi_respaldo mi_uso mis_arriendos mis_av\
isos mis_avisos_stock mis_calificaciones mis_clientes mis_contactos mis_conversaciones mis_estacionamientos mis_estadisticas mis_favoritos mis_fichas mis_horas mis_links mis_links_pago mis_modulos mis\
_notificaciones mis_patentes mis_pedidos mis_pendientes mis_referidos mis_respuestas mis_sellos mis_vinculos ml_app_estado ml_estado mp_estado my_account my_clients my_contacts my_inbox my_offers nego\
cio_publico no_vuelven notification_views ocupacion ocupacion_publica ofertas_publicas panel pasaporte_ver pedido_proveedor pedidos_tienda perfil_publico pesos ping planes_publicos politica portafolio\
_lista portal_ver premium_info productos_lista proveedores_lista public_config public_settings ref_publico registro_info registro_negocios_abierto regla reglas reserva_fotos resumen resumen_mes stock_\
catalogo taller_caja taller_cliente_bicis taller_clientes taller_comprobante taller_estadisticas taller_fotos taller_garantia taller_garantias taller_panel taller_pasaporte taller_pasaportes taller_pl\
an_orden taller_planes taller_publico taller_puntos taller_recordatorio_ver taller_recordatorios taller_referidos taller_reporte taller_repuesto_foto taller_reservas taller_ruta taller_stock taller_us\
ada taller_usadas tienda_info tienda_por_dominio tienda_publica ultima_conexion usada_ver usadas_publicas variantes_de ver_barberia ver_caja ver_comprobante ver_lista_negra ver_pedido ver_publicacione\
s vista_publica".split(" ")),PROPIAS=/\/rpc\/cfx_(error_|carga_anotar|ping)/,local=()=>/^(localhost|127\.)/.test(location.hostname)&&!w.CFX_ERRORES_LOCAL,conf=()=>{for(const k of Object.keys(w))if(/_CONFIG$/.
test(k)&&w[k]&&w[k].SUPABASE_URL&&w[k].SUPABASE_ANON_KEY)return w[k];return null},leer=k=>{try{return localStorage.getItem(k)}catch{return null}},poner=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};let activo={
1:!0,0:!1}[leer(KA)];activo===void 0&&(activo=null);let saliendo=!1,enviando=!1,tGuardar=0,tEnviar=0,cola=[];try{const c=JSON.parse(leer(K)||"[]");Array.isArray(c)&&(cola=c.filter(x=>x&&x.m&&x.t))}catch{}
function limpio(s){return String(s??"").replace(/(\.\.\.)?"[\s\S]*"(\.\.\.)?(?= is not valid JSON)/,"‹dato›").replace(/eyJ[\w-]+\.[\w-]+(\.[\w-]+)?/g,"‹clave›").replace(/[\w.+%-]+@[\w-]+(\.[\w-]+)+/g,
"‹correo›").replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,"‹id›").replace(/\b\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]\b/g,"‹rut›").replace(/\+?\b\d[\d ]{7,}\d\b/g,"‹número\
›").replace(/\b(?:[A-Z]{4}[ ·-]?\d{2}|[A-Z]{2}[ ·-]?\d{4})\b/g,"‹patente›").replace(/\b(?=[\w-]*\d)(?=[\w-]*[a-zA-Z])[\w-]{24,}\b/g,"‹código›")}const pagina=()=>limpio((location.pathname+
location.hash.split("?")[0]).slice(0,300)).slice(0,200),navegador=()=>(navigator.userAgent.match(/(Android|iPhone|iPad|Windows|Mac OS X|Linux)[^;)]*/)||[""])[0]+" · "+(navigator.userAgent.match(/(Chrome|Firefox|Safari|Edg|SamsungBrowser)\/[\d]+/)||
[""])[0],guardar=()=>{clearTimeout(tGuardar),tGuardar=0,poner(K,JSON.stringify(cola))};function anotar(tipo,mensaje,donde,o){try{const m=limpio(mensaje).trim().slice(0,300),dd=limpio(donde).slice(0,600),
ahora=Date.now();if(activo===!1||!m||local()||saliendo)return!1;const l1=dd.split(`
`)[0],x=cola.find(q=>q.t===tipo&&q.m===m&&q.d.split(`
`)[0]===l1),rec=o&&o.r?1:0,hasta=o&&o.espera?ahora+o.espera:0;if(x)x.n=Math.min(x.n+1,1e3),x.r=Math.min((x.r||0)+rec,x.n),x.h=hasta,x.u=ahora,tGuardar||(tGuardar=setTimeout(guardar,1e3));else{if(cola.
length>=MAX)return!1;const cfg=conf();cola.push({t:tipo,m,d:dd,p:pagina(),b:navegador().slice(0,120),v:String(cfg&&cfg.VERSION||w.Core&&w.Core.version||"").slice(0,20),n:1,r:rec,h:hasta,u:ahora}),guardar()}
return pronto(3e3),!0}catch{return!1}}function resolver(q,si){const x=cola.find(c=>c.t===q.t&&c.m===q.m&&c.d===q.d);x&&(si&&(x.r=Math.min((x.r||0)+1,x.n)),x.h=0,guardar(),pronto(1e3))}let hEnviar=0;const pronto=ms=>{
const h=Date.now()+ms;tEnviar&&hEnviar<=h||(clearTimeout(tEnviar),hEnviar=h,tEnviar=setTimeout(()=>{tEnviar=0,enviar()},ms))};let yo=leer(KY);if(!/^[a-z0-9]{12,24}$/.test(yo||"")){for(yo="";yo.length<
16;)yo+=Math.random().toString(36).slice(2);yo=yo.slice(0,16),poner(KY,yo)}function sesion(cfg){try{const host=new URL(cfg.SUPABASE_URL).host;for(const k of Object.keys(localStorage)){const v=leer(k)||
"";if(!(v.indexOf("access_token")<0))try{const o=JSON.parse(v),t=o&&(o.access_token||(o.currentSession||{}).access_token)||"",c=JSON.parse(atob(t.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));if(c.
sub&&c.exp*1e3>Date.now()+3e4&&(!c.iss||new URL(c.iss).host===host))return t}catch{}}}catch{}return""}const rpc=(cfg,fn,cuerpo,tk)=>f0.call(w,cfg.SUPABASE_URL.replace(/\/$/,"")+"/rest/v1/rpc/"+fn,{method:"\
POST",keepalive:!0,headers:{apikey:cfg.SUPABASE_ANON_KEY,Authorization:"Bearer "+(tk||cfg.SUPABASE_ANON_KEY),"Content-Type":"application/json"},body:JSON.stringify(cuerpo)});async function enviar(){const cfg=conf(),
listos=cola.filter(x=>!(x.h>Date.now()));if(!listos.length&&cola.length&&pronto(15e3),enviando||activo!==!0||!listos.length||!cfg||!f0||local()||navigator.onLine===!1)return!1;enviando=!0;let ok=!1;try{
const lote=listos.slice(0,LOTE).map(x=>({x,n:x.n,r:Math.min(x.r||0,x.n)})),envio={p_lote:lote.map(q=>({t:q.x.t,m:q.x.m,d:q.x.d,p:q.x.p,b:q.x.b,v:q.x.v,n:q.n,r:q.r,u:q.x.u,y:yo}))},tk=sesion(cfg);let r=await rpc(
cfg,"cfx_error_lote",envio,tk);tk&&(r.status===401||r.status===403)&&(r=await rpc(cfg,"cfx_error_lote",envio)),ok=r.ok,ok&&(lote.forEach(q=>{q.x.n-=q.n,q.x.r=Math.max(0,(q.x.r||0)-q.r)}),cola=cola.filter(
x=>x.n>0),guardar())}catch{}return enviando=!1,cola.length&&pronto(ok?3e3:6e4),ok}async function preguntar(){const cfg=conf();let hecho=!1;try{hecho=!!sessionStorage.getItem(KA)}catch{}if(!(!cfg||!f0||
local()||navigator.onLine===!1)){if(!hecho||activo===null)try{const r=await rpc(cfg,"cfx_error_conf",{});if(r.ok){const c=await r.json();activo=!!(c&&c.activo)}else if(r.status===404)activo=!1;else return;
poner(KA,activo?"1":"0");try{sessionStorage.setItem(KA,"1")}catch{}!activo&&cola.length&&(cola=[],guardar())}catch{return}enviar()}}const corto=u=>String(u||"").replace(location.origin,"").split(/[?#]/)[0],
alError=e=>{const el=e&&e.target;if(el&&el!==w&&el.tagName){const u=el.src||el.href||"";if(/^(SCRIPT|LINK)$/.test(el.tagName)&&u&&navigator.onLine!==!1&&!/extension:\/\//.test(u)&&(el.tagName==="SCRIP\
T"||/stylesheet/.test(el.rel))){const q={t:"recurso",m:"No cargó "+corto(u),d:corto(u)};archivoMalo(u,q)||anotar(q.t,q.m,q.d)}return}const lugar=corto(e.filename)+":"+(e.lineno||0)+":"+(e.colno||0),pila=e.
error&&e.error.stack?`
`+e.error.stack:"";if(e.message&&!RUIDO.test(e.message)&&!RUIDO.test(lugar+pila)){const q={t:"js",m:e.message,d:lugar+pila};/Unexpected token '?</.test(e.message)&&archivoMalo(e.filename,q)||anotar(q.
t,q.m,q.d)}fallo()};w.addEventListener("error",alError,!0);const alPromesa=e=>{const r=e&&e.reason,m=r&&r.message?r.message:typeof r=="string"?r:"",p=r&&r.stack?String(r.stack):"promesa";m&&!(r&&r.code===
"P0001")&&!RUIDO.test(m)&&!RUIDO.test(p)&&anotar("promesa",m,p),fallo()};w.addEventListener("unhandledrejection",alPromesa);function falla(e,donde){try{if(e&&/^(TypeError|ReferenceError|RangeError|SyntaxError|URIError)$/.
test(e.name)&&!RUIDO.test(e.message)&&!/network|fetch|connection|conexión|internet/i.test(e.message)){const pila=String(e.stack||"").split(`
`).filter(l=>/:\d+:\d+/.test(l)).slice(0,5).map(l=>l.trim().replace(location.origin,"").replace(/\?[^:)]*/,""));anotar("js",e.message,(donde||"atajado")+(pila.length?`
`+pila.join(`
`):""))}}catch{}return e}async function delSW(f){if(activo!==!0||!f||!f.m)return;if(!/install$/.test(f.d)){RUIDO.test(f.m)||anotar("js",f.m,f.d);return}if(navigator.onLine===!1||paso("sw")!==1)return;
let malos=[],sinRed=!1;const l=(f.lista||[]).filter(u=>String(u).startsWith(location.origin+"/")).slice(0,200);for(let i=0;i<l.length&&!sinRed;i+=10)(await Promise.all(l.slice(i,i+10).map(u=>f0.call(w,
u,{method:"HEAD",cache:"no-store"}).then(r=>r.status>=400?corto(u)+" ("+r.status+")":"",()=>(sinRed=!0,""))))).forEach(x=>{x&&malos.push(x)});malos.length?anotar("recurso","La app no se pudo guardar e\
n el teléfono: falta "+malos.slice(0,3).join(", ")+(malos.length>3?" y "+(malos.length-3)+" más":""),f.d):!sinRed&&!RUIDO.test(f.m)&&anotar("recurso","La app no se pudo guardar en el teléfono: "+f.
m,f.d)}try{navigator.serviceWorker&&navigator.serviceWorker.addEventListener("message",e=>{e.data&&e.data.cfxFalla&&delSW(e.data.cfxFalla).catch(()=>{})})}catch{}const TIPO={rest:"base",functions:"fun\
cion",storage:"archivo",auth:"sesion"};function servicio(url){try{const u=new URL(url,location.href),cfg=conf();if(cfg?u.host!==new URL(cfg.SUPABASE_URL).host:!/\.supabase\.co$/.test(u.host))return null;
const p=u.pathname.split("/").filter(Boolean),s=p[0];if(!TIPO[s]||PROPIAS.test(u.pathname))return null;const q=p.slice(2),que=s==="storage"?"storage/"+(q.find(x=>!/^(object|public|sign|authenticated|upload|render|image|list)$/.
test(x))||""):s+"/"+q.slice(0,s==="rest"&&q[0]!=="rpc"?1:2).join("/");return{tipo:TIPO[s],que,refresco:/grant_type=refresh_token/.test(u.search)}}catch{return null}}async function leerError(s,metodo,r){
let j=null;try{j=JSON.parse((await r.text()).slice(0,4e3))}catch{}const cod=String(j&&(j.code||j.error_code||j.statusCode)||""),msg=j&&(j.message||j.msg||j.error_description||j.error)||"";return cod===
"P0001"||cod==="PGRST116"||s.tipo==="sesion"&&r.status<500&&!s.refresco?null:{t:s.tipo,m:r.status+(cod?" · "+cod:"")+" · "+(typeof msg=="string"&&msg?msg:"sin detalle"),d:metodo+" "+s.que,st:r.status,
cod,vencida:r.status===401&&s.tipo!=="sesion"&&(/^PGRST30[123]$/.test(cod)||/jwt/i.test(String(msg)))}}const deRed=(s,metodo)=>({t:"red",m:"La consulta no llegó al servidor",d:metodo+" "+s.que,red:!0}),
cancelada=(e,o)=>!!(e&&e.name==="AbortError")||!!(o&&o.signal&&o.signal.aborted),dormir=ms=>new Promise(ok=>setTimeout(ok,ms)),soloLee=(s,metodo)=>/^(GET|HEAD)$/.test(metodo)?s.tipo!=="funcion":metodo===
"POST"&&/^rest\/rpc\//.test(s.que)&&LEEN.has(s.que.slice(9)),pasajera=f=>f.red||[408,429,502,503,504].includes(f.st)||f.st>=520&&f.st<=530||f.st===500&&!f.cod||/^(57014|55P03|40P01|40001|08...|53...|57P..|PGRST00.)$/.
test(f.cod||"");let cupo=[],vuelo=0,escribiendo=0,tResp=0;const hayCupo=()=>{const h=Date.now();return cupo=cupo.filter(t=>h-t<6e4),cupo.length<12&&!!cupo.push(h)};async function insistir(pide,s,metodo,o){
const ini=Date.now();let primera=null,tk="";for(let i=0;;i++){let r=null,err=null,f=null;try{r=await pide(tk)}catch(e){err=e}if(err?f=cancelada(err,o)||navigator.onLine===!1?null:deRed(s,metodo):r.status>=
400&&(f=await leerError(s,metodo,r.clone()).catch(()=>null)),!f){if(primera&&!err?anotar(primera.t,primera.m,primera.d,{r:1}):primera&&!cancelada(err,o)&&anotar(primera.t,primera.m,primera.d),err)throw err;
return r}primera=primera||f;let otra=!1;if(f.vencida)tk||(tk=await renovar(),otra=!!tk);else if(pasajera(f)&&i<(f.cod==="57014"||f.st===429?1:2)&&Date.now()-ini<12e3&&hayCupo()){const pide429=r?Number(
r.headers.get("retry-after"))*1e3:0;await dormir(Math.min(Math.max(pide429||0,(i?2e3:700)+Math.random()*300),5e3)),otra=!saliendo&&navigator.onLine!==!1&&!cancelada(null,o)}if(!otra){if(err&&await dormir(
300),cancelada(err,o)||(anotar(primera.t,primera.m,primera.d),fallo()),err)throw err;return r}}}const cliente=()=>{try{const c=w.CFX_NUBE_SB||w.CFX_COLA&&w.CFX_COLA.cliente&&w.CFX_COLA.cliente()||[w.App,
w.Api,w.LC].map(x=>x&&x.sb).find(Boolean);return c&&c.auth?c:null}catch{return null}};let renovando=null,tRenovar=0;function renovar(){if(renovando)return renovando;const c=cliente();return!c||Date.now()-
tRenovar<2e4?Promise.resolve(""):(renovando=Promise.race([dormir(8e3).then(()=>""),(async()=>{try{const g=await c.auth.getSession();if(!(g.data&&g.data.session))return"";const{data,error}=await c.auth.
refreshSession();if(data&&data.session)return data.session.access_token;error&&error.status>=400&&error.status<500&&error.status!==429&&sesionTerminada()}catch{}return""})()]).then(t=>(tRenovar=Date.now(),
renovando=null,t)),renovando)}const sesionTerminada=()=>setTimeout(()=>{[...d.querySelectorAll("input[type=password]")].some(visible)||aviso("sesion","Tu sesión terminó. Vuelve a entrar para seguir.",
"Entrar",()=>location.reload())},1500),PLATA=/pago|pagar|cobr|venta|vender|vend|caja|cierre|abon|fiad|cuota|boleta|factura|giftcard|cupon|comprobante|stock|inventario|pedido|mp_|flow_|suscri|saldo|membresia|canjear|devuelto|devoluc|gasto|movimiento|arriendo|extension|_corte/,
dudosa=(s,f)=>s.tipo==="base"&&PLATA.test(s.que)&&!/\/cfx_op$/.test(s.que)&&(f.red||!f.cod&&[408,502,504,520,522,524].includes(f.st));function avisarDuda(){const lleno=formulario();aviso("duda","No al\
canzamos a confirmar si quedó guardado. Revisa antes de hacerlo de nuevo.",lleno?"Entendido":"Revisar",()=>{lleno||reiniciar()})}const conToken=(a,o,tk)=>{const h=new Headers(o&&o.headers||{});return h.
set("Authorization","Bearer "+tk),[a,Object.assign({},o,{headers:h})]};f0&&(w.fetch=function(a,o){const yoMismo=this,args=arguments;let s=null,metodo="GET",lee=!1,on=!1;try{if(s=servicio(typeof a=="st\
ring"?a:a&&(a.url||a.href)||""),s&&(metodo=String(o&&o.method||a&&a.method||"GET").toUpperCase(),on=navigator.onLine!==!1,lee=soloLee(s,metodo),activo===!0&&lee&&on&&!(a instanceof Request)&&(!o||o.body==
null||typeof o.body=="string"))){vuelo++;const fin=()=>{vuelo--,tResp=Date.now()},p2=insistir(tk=>f0.apply(yoMismo,tk?conToken(a,o,tk):args),s,metodo,o);return p2.then(fin,fin),p2}}catch{}let p=f0.apply(
this,arguments);try{if(s&&activo===!0&&on&&s.tipo==="base"&&!(a instanceof Request)&&(!o||o.body==null||typeof o.body=="string")&&(p=p.then(async r=>{if(r.status!==401)return r;const f=await leerError(
s,metodo,r.clone()).catch(()=>null);if(!f||!/^PGRST30[13]$/.test(f.cod))return r;const tk=await renovar();if(!tk||cancelada(null,o))return r;const r2=await f0.apply(yoMismo,conToken(a,o,tk));return r2.
status<400&&anotar(f.t,f.m,f.d,{r:1}),r2})),s){vuelo++,lee||escribiendo++;const fin=()=>{vuelo--,lee||escribiendo--,tResp=Date.now()};p.then(fin,fin),p.then(r=>{r&&r.status>=400&&leerError(s,metodo,r.
clone()).then(f=>{f&&(anotar(f.t,f.m,f.d),activo===!0&&(s.refresco&&f.st<500&&f.st!==429?sesionTerminada():f.vencida&&renovar(),!lee&&dudosa(s,f)&&avisarDuda()))}).catch(()=>{})},e=>{cancelada(e,o)||!on||
setTimeout(()=>{if(saliendo)return;const f=deRed(s,metodo);navigator.onLine!==!1&&anotar(f.t,f.m,f.d),activo===!0&&!lee&&dudosa(s,f)&&avisarDuda()},300)})}}catch{}return p});const visible=x=>!!(x.offsetWidth||
x.getBoundingClientRect().width)&&getComputedStyle(x).visibility!=="hidden",json=k=>{try{return JSON.parse(sessionStorage.getItem(k)||"null")}catch{return null}};function paso(k){try{const a=json(KF)||
{},x=a[k],sigue=x&&Date.now()-x.t<6e5;return a[k]={t:sigue?x.t:Date.now(),n:sigue?x.n+1:1},sessionStorage.setItem(KF,JSON.stringify(a)),a[k].n}catch{return 99}}const tocados=new Set;d.addEventListener(
"input",e=>{const x=e.target;x&&x.type!=="search"&&tocados.add(x)},!0);function formulario(){for(const x of tocados)x.isConnected||tocados.delete(x);return[...tocados].some(x=>visible(x)&&(/^(checkbox|radio)$/.
test(x.type)||String(x.isContentEditable?x.textContent:x.value||"").trim()))}const reiniciar=()=>{try{w.dispatchEvent(new HashChangeEvent("hashchange",{oldURL:location.href,newURL:location.href}))}catch{}};
async function recargarLimpio(solo,archivo){try{if(!await Promise.race([f0.call(w,RAIZ+"version.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.ok),dormir(8e3)])||escribiendo||solo&&(formulario()||paso(
"recarga")!==1))return!1;if(archivo&&await Promise.race([f0.call(w,archivo,{cache:"reload"}).catch(()=>0),dormir(5e3)]),w.caches)for(const k of await caches.keys())/foto|imagen|tesela/.test(k)||(/meta/.
test(k)?await(await caches.open(k)).delete(RAIZ+"actual"):await caches.delete(k));return escribiendo||solo&&formulario()?!1:(guardar(),location.reload(),!0)}catch{return!1}}const COLOR="background:var\
(--cfx-tarjeta,#fff);color:var(--cfx-texto,#111827);font:500 15px/1.4 var(--cfx-letra,system-ui,sans-serif);",BOTON="min-height:44px;padding:0 16px;border:0;border-radius:12px;background:var(--brand,#\
2563eb);color:var(--brand-ink,#fff);font:700 15px var(--cfx-letra,system-ui,sans-serif);cursor:pointer;",nodo=(tag,estilo,texto)=>{const x=d.createElement(tag);return x.style.cssText=estilo,texto&&(x.
textContent=texto),x},boton=(texto,fn)=>{const b=nodo("button",BOTON,texto);return b.type="button",b.onclick=fn,b};let barra=null;function aviso(k,texto,bt,fn){try{if(barra&&barra.isConnected){if(barra.
dataset.k===k)return;barra.remove()}const alto=w.CFX_FIJO&&w.CFX_FIJO.arriba&&w.CFX_FIJO.arriba()||0;barra=nodo("div",COLOR+"position:fixed;left:12px;right:12px;top:"+(Math.max(0,alto)+8)+"px;margin:0\
 auto;max-width:460px;box-sizing:border-box;z-index:2147482500;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:12px;border:1px solid var(--cfx-borde,#dce3ea);border-radius:16px;box-shad\
ow:0 10px 30px -10px rgba(0,0,0,.5)"),barra.id="cfxRec",barra.dataset.k=k,barra.setAttribute("role","alert");const x=nodo("button","width:44px;height:44px;border:0;background:none;color:inherit;font-s\
ize:18px;cursor:pointer;","✕");x.type="button",x.setAttribute("aria-label","Cerrar");const este=barra;x.onclick=()=>este.remove(),barra.append(nodo("span","flex:1 1 180px;min-width:0",texto),boton(bt,
()=>{este.remove(),fn()}),x),([...d.querySelectorAll("dialog[open]")].pop()||d.body||d.documentElement).appendChild(barra)}catch{}}function pantalla(){if(d.getElementById("cfxRecP"))return;const p=nodo(
"div",COLOR+"background:var(--cfx-fondo,#fff);position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:ce\
nter");p.id="cfxRecP",p.setAttribute("role","alert");const t=nodo("p","margin:0;max-width:320px","No pudimos mostrar esta pantalla. Lo que ya guardaste sigue ahí."),b=boton("Reintentar",async()=>{if(b.
disabled=!0,b.textContent="Reintentando…",reiniciar(),await dormir(1500),!vacia()){p.remove();return}await recargarLimpio(!1)||(t.textContent="Todavía no hay respuesta. Revisa tu internet y prueba d\
e nuevo.",b.disabled=!1,b.textContent="Reintentar")});p.append(t,b),d.documentElement.appendChild(p)}let fallaron=0;function archivoMalo(u,q){try{if(activo!==!0||d.readyState==="complete"||new URL(u,location.
href).origin!==location.origin)return!1;fallaron++,anotar(q.t,q.m,q.d,{espera:6e4});const l=(json(KP)||[]).filter(x=>x.m!==q.m).concat({t:q.t,m:limpio(q.m).trim().slice(0,300),d:limpio(q.d).slice(0,600)}).
slice(-10);try{sessionStorage.setItem(KP,JSON.stringify(l))}catch{}return fallaron===1&&setTimeout(async()=>{await recargarLimpio(!0,u)||(cerrarPendientes(!1),aviso("archivo","Una parte de la app no c\
argó.","Reintentar",async()=>{await recargarLimpio(!1,u)||aviso("archivo2","Todavía no hay respuesta. Revisa tu internet y prueba de nuevo.","Entendido",()=>{})}))},300),!0}catch{return!1}}function cerrarPendientes(si){
const l=json(KP)||[];try{sessionStorage.removeItem(KP)}catch{}l.forEach(q=>resolver(q,si))}let tParte=0,otraFalla=!1;const cargando=()=>[...d.querySelectorAll(".spin,.spinner,.cfx-esq")].filter(x=>!x.
closest("button")&&visible(x)),quieta=()=>vuelo===0&&Date.now()-tResp>2500;function fallo(){if(activo!==!0)return;if(tBlanco||vigilar(),tParte){otraFalla=!0;return}otraFalla=!1;const fin=()=>{tParte=0,
otraFalla&&fallo()};tParte=setTimeout(()=>{const antes2=quieta()?cargando():[];if(!antes2.length){fin();return}tParte=setTimeout(()=>{const siguen=quieta()?cargando().filter(x=>antes2.includes(x)):[];
siguen.length&&levantarParte(siguen),fin()},3e3)},5e3)}function levantarParte(l){const pg=pagina(),q={t:"js",m:"Una parte de la pantalla no terminó de cargar",d:pg};if(anotar(q.t,q.m,q.d,{espera:3e4}),
formulario()||d.querySelector("dialog[open]")||paso("parte:"+pg)!==1){resolver(q,!1),cambiarPorBoton(l);return}reiniciar(),setTimeout(()=>{const siguen=cargando();resolver(q,!siguen.length),siguen.length&&
cambiarPorBoton(siguen)},5e3)}const cambiarPorBoton=l=>l.forEach(x=>{if(x.nextElementSibling&&x.nextElementSibling.dataset.cfxRec)return;const c=nodo("div","display:flex;flex-direction:column;align-it\
ems:center;gap:10px;padding:16px;text-align:center;color:var(--cfx-texto,inherit)");c.dataset.cfxRec="1",c.append(nodo("span","","Esta parte no cargó."),boton("Reintentar",()=>{reiniciar(),setTimeout(
()=>{c.isConnected&&visible(c)&&!formulario()&&recargarLimpio(!1)},2500)})),x.style.display="none",x.after(c)});let tBlanco=0;const vacia=()=>{const b=d.body;if(!b)return!0;if(b.innerText.trim())return!1;
const flota=x=>{let h=x;for(;h.parentElement&&h.parentElement!==b;)h=h.parentElement;const c=h.getBoundingClientRect();return getComputedStyle(h).position==="fixed"&&c.width*c.height<w.innerWidth*w.innerHeight/
4};return![...b.querySelectorAll("img,svg,canvas,video,iframe,input,button,.cfx-esq")].some(x=>(x.offsetWidth||x.getBoundingClientRect().width)&&!flota(x))},vigilar=()=>{clearTimeout(tBlanco),tBlanco=
setTimeout(()=>{if(tBlanco=0,d.visibilityState==="visible"&&d.documentElement.style.visibility!=="hidden"&&vacia()){const q={t:"blanco",m:"La página quedó en blanco",d:pagina()};anotar(q.t,q.m,q.d,activo===
!0?{espera:6e4}:null),activo===!0&&levantar(q)}},8e3)};async function levantar(q){const n=paso("blanco");if(n===1){if(reiniciar(),await dormir(3e3),!vacia()){resolver(q,!0);return}paso("blanco")}if(n<=
2){try{sessionStorage.setItem(KP,JSON.stringify([q]))}catch{}if(await recargarLimpio(!0))return;cerrarPendientes(!1)}resolver(q,!1),pantalla()}w.addEventListener("load",vigilar),w.addEventListener("ha\
shchange",vigilar);try{new PerformanceObserver(l=>l.getEntries().forEach(e=>{e.duration>3e3&&anotar("pegada","La página se congeló más de 3 segundos",pagina())})).observe({type:"longtask",buffered:!0})}catch{}
w.addEventListener("pagehide",()=>{tGuardar&&guardar(),saliendo=!0}),w.addEventListener("pageshow",()=>{saliendo=!1}),w.addEventListener("online",()=>{activo===null?preguntar():enviar()}),d.addEventListener(
"visibilitychange",()=>{d.visibilityState==="hidden"?(tGuardar&&guardar(),enviar()):activo===!0&&!tBlanco&&vigilar()}),w.addEventListener("load",()=>setTimeout(preguntar,2e3)),json(KP)&&w.addEventListener(
"load",()=>{const ver=ultima=>{fallaron||!json(KP)||d.visibilityState!=="visible"||(vacia()?ultima?cerrarPendientes(!1):setTimeout(ver,4e3,!0):cerrarPendientes(!0))};setTimeout(ver,3e3,!1)});const antes=w.
CFX_ANTES;antes&&(w.removeEventListener("error",antes.error,!0),w.removeEventListener("unhandledrejection",antes.unhandledrejection,!0),antes.splice(0).forEach(([t,e])=>{try{(t==="error"?alError:alPromesa)(
e)}catch{}})),w.CFX_ERRORES={anotar:(t,m,x)=>anotar(t,m,x),lee:f=>LEEN.has(f),falla,enviar,limpio,activo:()=>activo===!0,pendientes:()=>cola.map(x=>Object.assign({},x))}})();
