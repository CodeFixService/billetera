/* Copia reducida: se edita en centromando/nucleo/buscar.js */
(function(){"use strict";if(window.CFX_BUSCAR)return;const d=document,css=d.createElement("style");css.textContent=".cfx-bus{position:relative;margin:4px 0 12px;min-width:0}.cfx-bus-caja{position:rela\
tive;display:flex;align-items:center;min-width:0}.cfx-bus-caja>svg{position:absolute;left:14px;width:19px;height:19px;opacity:.65;pointer-events:none;color:var(--cfx-texto-2,#5b6472)}.cfx-bus input.cf\
x-bus-q{width:100%;min-width:0;height:48px;margin:0!important;padding:0 44px 0 44px!important;border-radius:var(--cfx-radio,14px)!important;border:1.5px solid var(--cfx-borde,#dce3ea)!important;backgr\
ound:var(--cfx-tarjeta,#fff)!important;color:var(--cfx-texto,#111827)!important;font:inherit;font-size:16px;box-shadow:0 1px 3px rgba(0,0,0,.05)!important;-webkit-appearance:none;appearance:none}.cfx-\
bus input.cfx-bus-q:focus{outline:none;border-color:var(--brand,var(--marca,#2563eb))!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--brand,var(--marca,#2563eb)) 18%,transparent)!important}.cfx\
-bus input.cfx-bus-q::-webkit-search-cancel-button{display:none}.cfx-bus-x{position:absolute;right:8px;width:34px;height:34px;min-width:0!important;min-height:0!important;padding:0!important;margin:0!\
important;border:0!important;border-radius:50%!important;background:transparent!important;color:var(--cfx-texto-2,#5b6472)!important;display:grid;place-items:center;cursor:pointer;box-shadow:none!impo\
rtant}.cfx-bus-x[hidden]{display:none}.cfx-bus-res{margin-top:6px;border-radius:var(--cfx-radio,14px);background:var(--cfx-tarjeta,#fff);border:1px solid var(--cfx-borde,#dce3ea);box-shadow:0 8px 24px\
 rgba(0,0,0,.10);overflow:hidden;max-height:min(70vh,560px);overflow-y:auto;overscroll-behavior:contain}.cfx-bus-res[hidden]{display:none}.cfx-bus-g{padding:10px 14px 4px;font-size:12px;font-weight:70\
0;letter-spacing:.02em;text-transform:uppercase;color:var(--cfx-texto-2,#5b6472)}.cfx-bus-it{display:flex!important;align-items:center;gap:12px;width:100%;min-height:52px!important;margin:0!important;\
padding:8px 14px!important;border:0!important;border-radius:0!important;background:transparent!important;color:var(--cfx-texto,#111827)!important;font:inherit;text-align:left;cursor:pointer;box-shadow\
:none!important;-webkit-tap-highlight-color:transparent}.cfx-bus-it:hover,.cfx-bus-it.on{background:color-mix(in srgb,var(--brand,var(--marca,#2563eb)) 10%,transparent)!important}.cfx-bus-ic{flex:none\
;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--cfx-campo,#f1f4f8);color:var(--cfx-icono,var(--brand,#2563eb));font-size:17px;overflow:hidden}.cfx-bus-ic sv\
g{width:19px;height:19px}.cfx-bus-ic img{width:100%;height:100%;object-fit:cover}.cfx-bus-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.cfx-bus-tx b{font-weight:600;font-size:15px;\
white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cfx-bus-tx small{font-size:12.5px;color:var(--cfx-texto-2,#5b6472);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cfx-bus-tx mark\
{background:color-mix(in srgb,var(--brand,var(--marca,#2563eb)) 22%,transparent);color:inherit;border-radius:3px;padding:0 1px}.cfx-bus-dn{flex:none;font-size:11.5px;font-weight:600;color:var(--cfx-te\
xto-2,#5b6472);max-width:34%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cfx-bus-mas{display:block;width:100%;margin:0!important;padding:8px 14px 10px!important;min-height:0!important;b\
order:0!important;background:none!important;box-shadow:none!important;color:var(--brand,var(--marca,#2563eb))!important;font:inherit;font-size:13.5px;font-weight:700;text-align:left;cursor:pointer}.cf\
x-bus-msg{padding:12px 14px;font-size:13.5px;color:var(--cfx-texto-2,#5b6472)}.cfx-bus-enganche{margin:0}.cfx-bus-enganche .cfx-bus-res{margin-top:6px}.cfx-bus-vacio{padding:18px 14px;text-align:cente\
r;font-size:14px;color:var(--cfx-texto-2,#5b6472)}",(d.head||d.documentElement).appendChild(css);const SVG={lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-lin\
ecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',x:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" s\
troke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',ir:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin=\
"round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'},esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]),norm=s=>String(s??"").toLowerCase().
normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu," ").replace(/\s+/g," ").trim(),limpio=s=>String(s??"").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu,
"").replace(/\s+/g," ").trim(),visible=el=>!!(el&&el.isConnected&&el.getClientRects().length),LLAVE="cfx-bus:"+location.pathname,leer=(k,def)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??
def}catch{return def}},guardar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};function icono(ic,def){const I=window.CodeFixIconos;if(ic&&/^\s*</.test(ic))return ic;if(I&&I.svg){if(ic&&
I.iconos&&I.iconos.includes(ic))return I.svg(ic);const n=ic&&I.deEmoji?I.deEmoji(String(ic).trim()):null;if(n)return I.svg(n);if(def)return I.svg(def)}return ic?esc(ic):SVG.ir}const REG=window.CFX_BUSCAR_REG=
window.CFX_BUSCAR_REG||[],vivos=()=>REG.filter(r=>r.el&&r.el.isConnected);function recordarMenu(){const m=vivos().filter(r=>r.menu);if(!m.length)return;const L=[];m.forEach(r=>(r.L()||[]).forEach(s=>{
s&&s.k&&s.t&&s.k!=="salir"&&!/^cfx-barra-/.test(s.k)&&L.push({k:s.k,t:limpio(s.t),d:limpio(s.d||""),e:limpio(s.extra||""),g:s.grupo||"",ic:typeof s.ico=="string"&&!/^\s*</.test(s.ico)?s.ico:"",m:s.modulo})})),
L.length&&guardar(LLAVE+":menu",L.slice(0,200))}const extras={fuentes:[],atajos:[]};function textoDe(b){return limpio((b.getAttribute("aria-label")||b.textContent||"").replace(/\d+/g,""))}function indice(cfg){
const out=[],vistos=new Map,push=x=>{const t=limpio(x.t);if(!t)return;const n=norm(t),ya=vistos.get(n);if(ya){(x.extra||x.d)&&(ya.n+=" "+norm((x.d||"")+" "+(x.extra||"")));return}vistos.set(n,x),x.t=t,
x.n=norm(t+" "+(x.d||"")+" "+(x.g||"")+" "+(x.extra||"")),out.push(x)};[].concat(typeof cfg.atajos=="function"?cfg.atajos()||[]:cfg.atajos||[],...extras.atajos.map(a=>typeof a=="function"?a()||[]:[a])).
filter(Boolean).forEach(a=>push(Object.assign({g:"Ir a",ico:a.ico},a)));const nav=d.querySelector("nav.cfx-barra");nav&&[...nav.querySelectorAll(":scope > button, :scope > a")].concat(nav.cfxExtras||[]).
forEach(b=>{if(b.classList.contains("cfx-menu-app")||b.classList.contains("cfx-menu")||b.classList.contains("cfx-mas")||b.hidden)return;const t=textoDe(b);if(!t||/^m[aá]s$/i.test(t)||t==="+")return;const ic=b.
querySelector(".cfx-ico svg, svg");push({t,g:"Pantalla",ico:ic?ic.outerHTML:"",accion:()=>b.click()})});const enVivo=new Set;vivos().forEach(r=>(r.L()||[]).forEach(s=>{!s||!s.t||s.k==="salir"||(enVivo.
add(s.k),push({t:s.t,d:s.d||"",extra:s.extra||"",g:s.grupo==="Configuración"?"Ajustes":s.grupo||(r.menu?"Más":"Ajustes"),ico:s.ico,accion:()=>r.abrir(s.k)}))}));const esOc=s=>!!(window.CFX_CATEGORIAS&&
CFX_CATEGORIAS.oculto&&CFX_CATEGORIAS.oculto({k:s.k,modulo:s.m,apagado:s.g==="Apagados"}));return leer(LLAVE+":menu",[]).forEach(s=>{!enVivo.has(s.k)&&!esOc(s)&&push({t:s.t,d:s.d,extra:s.e||"",g:s.g===
"Configuración"?"Ajustes":s.g||"Más",ico:s.ic,accion:()=>abrirDelMenu(s.k,cfg)})}),d.querySelectorAll("[data-cfx-pestanas] > button, nav.tabs.sub > button, [data-cfx-pestanas] > a").forEach(b=>{const t=textoDe(
b);if(!t||b.disabled)return;const sec=b.closest("section[id], .view[id], [data-v-id]"),padre=sec&&nav?[...nav.querySelectorAll("button, a")].concat(nav.cfxExtras||[]).find(x=>{const k=x.dataset.v||x.dataset.
r||x.dataset.k||x.dataset.tab||(x.getAttribute("href")||"").replace(/^#\/?/,"");return k&&("v-"+k===sec.id||k===sec.id)}):null;push({t,d:padre?textoDe(padre):"",g:"Sección",accion:()=>{padre&&!visible(
b)&&padre.click(),setTimeout(()=>b.click(),padre?60:0)}})}),out}function abrirDelMenu(k,cfg){const ya=vivos().find(r=>(r.L()||[]).some(s=>s&&s.k===k));if(ya)return ya.abrir(k);try{if(cfg.abrirMenu)cfg.
abrirMenu();else{const m=d.querySelector("nav.cfx-barra .cfx-menu-app")||[...d.querySelectorAll("nav.cfx-barra > button, nav.cfx-barra > a")].find(b=>/^m[aá]s$/i.test(textoDe(b)));m&&m.click()}}catch{}
let n=0;const t=setInterval(()=>{const r=vivos().find(x=>(x.L()||[]).some(s=>s&&s.k===k));r?(clearInterval(t),r.abrir(k)):++n>40&&clearInterval(t)},100)}const DIC=[],TERM=new Map;let FRASES=[];const diccionario=txt=>{
txt.split(`
`).forEach(l=>{const g=l.split(",").map(norm).filter(Boolean);if(g.length<2)return;const i=DIC.push(g)-1;g.forEach(w=>{TERM.set(w,(TERM.get(w)||[]).concat(i))})}),FRASES=[...TERM.keys()].filter(w=>w.includes(
" ")).sort((a,b)=>b.length-a.length)};diccionario(`fiado, fiados, deuda, deudas, deudor, deudores, me deben, quien me debe, debe, debe hoy, morosos, moroso, atrasados, por cobrar, credito, al fiado, l\
ibreta, cuaderno
cobrar, cobro, cobros, cobranza, cobrarle, link de pago, links de pago, recordar pago
abono, abonos, anticipo, adelanto, seña, reserva pagada, pie, parte de pago
venta, ventas, vender, vendido, vendi, ingresos, lo que gane, facturacion, movimientos
gasto, gastos, egresos, egreso, compras, gaste, salidas, boletas de compra, gastos fijos, cuentas por pagar
cuentas por pagar, proveedores, proveedor, debo, lo que debo, facturas, luz agua, arriendo del local, pagar cuentas
caja, cierre, cierre de caja, cuadrar, cuadratura, arqueo, abrir caja, cerrar caja, turno, efectivo, plata, fondo, sencillo
cuotas, cuota, a plazo, parcelado, en partes, mensualidades
recurrente, recurrentes, suscripcion, suscripciones, mensualidad, cobro automatico, cada mes, membresia, membresias
transferencia, transferencias, datos bancarios, cuenta bancaria, cuenta rut, banco, deposito, medios de pago, medio de pago, como me pagan, mercado pago, tarjeta, debito
comprobante, comprobantes, recibo, recibos, voucher, pantallazo, captura, foto del pago
boleta, boletas, factura, facturas, sii, impuesto, impuestos, iva, boleta electronica, tributario
contador, contadora, contabilidad, link para el contador, declaracion, f29
cliente, clientes, clienta, caseros, casero, compradores, contactos, contacto, usuarios, agenda de contactos
producto, productos, catalogo, articulos, articulo, mercaderia, inventario, cosas que vendo, items
stock, inventario, existencias, bodega, unidades, me queda, falta mercaderia, reponer, quiebre
precio, precios, tarifa, tarifas, valor, valores, lista de precios, cuanto cobro, costo
campana, campanas, campanas de temporada, temporada, dia de la madre, dia del padre, navidad, cyber, black friday, san valentin, fiestas patrias, aniversario, avisar a mis clientes
oferta, ofertas, descuento, descuentos, promocion, promociones, promo, rebaja, liquidacion, cupon, cupones, codigo de descuento
pedido, pedidos, orden, ordenes, encargo, encargos, compras online, por despachar
despacho, despachos, envio, envios, delivery, reparto, entrega, entregas, encomienda, starken, chilexpress, blue express
tienda, vitrina, pagina, pagina web, sitio, web, negocio online, mi tienda, tienda online, catalogo online
link, enlace, url, direccion web, compartir, qr, codigo qr, link y qr
dominio, mi dominio, punto cl, nic, pagina propia, dominio propio, direccion propia
servicio, servicios, corte, cortes, tratamientos, tratamiento, lo que ofrezco
reserva, reservas, hora, horas, cita, citas, agendar, agenda, turnos, agendamiento, calendario, reservar
horario, horarios, dias libres, feriado, feriados, cuando abro, cuando cierro, bloquear hora, disponibilidad, vacaciones, colacion
recordatorio, recordatorios, avisar cliente, no llego, plantones, planton, confirmar hora
equipo, trabajadores, trabajador, empleados, empleado, personal, barbero, barberos, profesional, profesionales, estilista, mecanico, mecanicos, ayudante, vendedores, vendedor, colaboradores
comision, comisiones, porcentaje, liquidar, pagar al equipo, sueldo, sueldos, propina, propinas
reporte, reportes, estadistica, estadisticas, grafico, graficos, informe, informes, resumen, numeros, metricas, cuanto gane, ganancia, ganancias, utilidad
calificacion, calificaciones, resena, resenas, opinion, opiniones, estrellas, comentarios, reclamos, google maps, reputacion
sello, sellos, puntos, premios, fidelidad, cliente frecuente, tarjeta de puntos, mis puntos y premios
gift card, giftcard, gift cards, giftcards, tarjeta de regalo, vale, regalo
portafolio, galeria, fotos, foto, imagenes, imagen, trabajos, antes y despues
garantia, garantias, cambio, cambios, devolucion, devoluciones, boleta de cambio
presupuesto, presupuestos, cotizacion, cotizaciones, cotizar
taller, bici, bicis, bicicleta, bicicletas, orden de trabajo, ordenes de trabajo, reparacion, reparaciones, mantencion, arreglo, ficha tecnica
estacionamiento, estacionamientos, parking, aparcamiento, cochera, garaje, garage, parqueo, donde estacionar, publicar, mis estacionamientos
patente, patentes, auto, autos, vehiculo, vehiculos, camioneta, moto, placa, mis patentes
arriendo, arriendos, arrendar, alquiler, alquilar, contrato, inquilino, arrendatario
talla, tallas, guia de tallas, medidas, numero de zapato
etiqueta, etiquetas, codigo de barras, imprimir precio
impresora, imprimir, ticket, boletera, termica, impresion
mensaje, mensajes, chat, conversacion, conversaciones, inbox, responder
whatsapp, wsp, wasap, guasap, whatsap, wapp, telefono
redes, redes sociales, instagram, insta, facebook, tiktok, mis redes, vender en redes
contenido, estudio de contenido, ideas, publicaciones, posts, reels, historias, marketing, publicidad, anuncio, anuncios, campaña
aviso, avisos, notificacion, notificaciones, alerta, alertas, push, campana, no me avisa, sonido
plan, mi plan, premium, pro, suscribirme, mejorar, pasar a pro, cuanto cuesta, pagar la app, cancelar plan, vencimiento
modulo, modulos, adquirir modulos, funciones extra, agregar funciones, complementos, extras, paquete, combo
invitar, invita y gana, recomendar, referidos, referido, gana gratis, dias gratis, amigos
perfil, mi perfil, mis datos, foto y nombre, cambiar nombre, logo, mi cuenta, cuenta, cambiar correo
clave, contraseña, contrasena, password, pin, seguridad, huella, bloqueo, cambiar clave, olvide mi clave, verificar
verificar, verificacion, verificaciones, identidad, carnet, cedula, rut, verificar identidad
personalizar, colores, color, tema, modo oscuro, oscuro, noche, apariencia, diseño, fondo, letra grande, letra mas grande, tamaño de letra, no veo bien
ajuste, ajustes, configuracion, configurar, opciones, preferencias, ajustes generales, ajustes del negocio
ayuda, soporte, chat con soporte, chat de soporte, ayudame, como se usa, tutorial, guia, guia para partir, recorrido, ver el recorrido, no entiendo, preguntas
falla, fallas, error, errores, no funciona, se cae, pegado, lento, malo, problema, reparar la app, reportar una falla, no carga, bug, actualizar
respaldo, respaldos, respaldar, copia de seguridad, backup, exportar, excel, pdf, descargar datos, mis datos y privacidad
instalar, instalar la app, descargar app, icono, pantalla de inicio, bajar app
salir, cerrar sesion, desconectar, cambiar de cuenta, entrar en un computador
eliminar cuenta, borrar cuenta, darme de baja, mis datos y privacidad, privacidad, politica de privacidad
terminos, condiciones, legal, terminos y condiciones, privacidad, politica de privacidad
calculadora, calcular, sumar, margen, porcentaje, sacar cuentas
nota, notas, apuntes, anotar, lista de tareas, tareas, pendientes, idea
sucursal, sucursales, local, locales, direccion, ubicacion, mapa, donde estoy
favorito, favoritos, guardados, me gusta
socio, socios, vendedores de la app, referidores
empresa, empresas, negocio, negocios, rubro`);const lev1=(a,b)=>{if(Math.abs(a.length-b.length)>1)return!1;let i=0,j=0,e=0;for(;i<a.length&&j<b.length;){if(a[i]===b[j]){i++,j++;continue}if(++e>1)return!1;
a.length===b.length&&a[i]===b[j+1]&&a[i+1]===b[j]?(i+=2,j+=2):a.length>b.length?i++:(b.length>a.length||i++,j++)}return e+a.length-i+b.length-j<=1},VACIAS=new Set("a al como con cual cuando de del des\
de donde el en es esta este hacer hago la las le lo los me mi mis para poner por puedo que quiero se si sin su sus tengo un una unos unas y ya ver veo buscar".split(" ")),SUAVES=new Set("cambio cambia\
r agregar anadir crear editar modificar borrar eliminar abrir cerrar activar apagar nuevo nueva".split(" ")),FICHAS={q:null,L:[]};function fichas(q){if(FICHAS.q===q)return FICHAS.L;let r=" "+q+" ";const L=[],
de=(p,ids,cerca)=>L.push({p,cerca,alt:[...new Set([].concat(...ids.map(i=>DIC[i])))].filter(w=>w!==p)});FRASES.forEach(f=>{r.includes(" "+f+" ")&&(r=r.replace(" "+f+" ","  "),de(f,TERM.get(f)))});const W=r.
split(" ").filter(Boolean),U=W.filter(w=>!VACIAS.has(w)),S=U.filter(w=>!SUAVES.has(w));return(S.length||L.length?S:U.length?U:W).forEach(w=>{const ex=TERM.get(w)||w.length>4&&/s$/.test(w)&&(TERM.get(w.
slice(0,-1))||TERM.get(w.replace(/es$/,"")));if(ex)return de(w,ex);const ini=w.length>=4?[...TERM.keys()].filter(k=>k.startsWith(w)):[];if(ini.length)return de(w,[].concat(...ini.map(k=>TERM.get(k))),
ini);const mal=w.length>=5?[...TERM.keys()].filter(k=>k.length>=5&&!k.includes(" ")&&lev1(w,k)):[];de(w,[].concat(...mal.map(k=>TERM.get(k))),mal)}),FICHAS.q=q,FICHAS.L=L,L}function calza(n,f){if(n.includes(
f.p))return 0;const t=" "+n.replace(/[^a-z0-9]+/g," ")+" ";return(f.cerca||[]).some(w=>t.includes(" "+w))||f.alt.some(w=>t.includes(w.length<5?" "+w+" ":" "+w))?1:f.p.length>=5&&n.split(/[^a-z0-9]+/).
some(w=>w.length>=5&&lev1(f.p,w))?2:-1}function puntaje(x,q,P){const t=norm(x.t);if(!P.every(p=>x.n.includes(p))){const F=fichas(q);if(!F.length)return-1;const C=F.map(f=>calza(x.n,f));return C.includes(
-1)?-1:10+Math.max(...C)*10+(F.every(f=>calza(t,f)>=0)?0:5)}return t===q?0:t.startsWith(q)?1:(" "+t).includes(" "+q)?2:t.includes(q)?3:P.every(p=>t.includes(p))?4:5}function resaltar(txt,P){const s=String(
txt||""),n=s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");if(n.length!==s.length||!P.length)return esc(s);const marcas=[];if(P.forEach(p=>{let i=n.indexOf(p);for(;p&&i>=0;)marcas.push([i,i+p.
length]),i=n.indexOf(p,i+p.length)}),!marcas.length)return esc(s);marcas.sort((a,b)=>a[0]-b[0]);let o="",j=0;return marcas.forEach(([a,b])=>{a<j||(o+=esc(s.slice(j,a))+"<mark>"+esc(s.slice(a,b))+"</ma\
rk>",j=b)}),o+esc(s.slice(j))}const BARRAS=[];function montar(nodo,cfg){if(!nodo)return null;if(cfg=cfg||{},nodo._cfxBus)return Object.assign(nodo._cfxBus.cfg,cfg),BARRAS.includes(nodo._cfxBus)||BARRAS.
push(nodo._cfxBus),nodo._cfxBus;const ph=cfg.texto||"Buscar en la app…";nodo.classList.add("cfx-bus");let I,X,R;cfg.campo?(I=cfg.campo,nodo.classList.add("cfx-bus-enganche"),nodo.innerHTML='<div cla\
ss="cfx-bus-res" role="listbox" hidden></div>',R=nodo.querySelector(".cfx-bus-res"),X=d.createElement("span"),cfg.texto&&(I.placeholder=ph,I.setAttribute("aria-label",ph)),I.setAttribute("aria-expande\
d","false"),I.setAttribute("aria-autocomplete","list"),I.setAttribute("autocomplete","off")):(nodo.setAttribute("role","search"),nodo.innerHTML='<label class="cfx-bus-caja">'+SVG.lupa+'<input class="c\
fx-bus-q cfx-nativo" type="search" data-sin-voz data-tipo="no" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80" placeholder="'+esc(ph)+'" aria-label="'+esc(
ph)+'" aria-expanded="false" aria-autocomplete="list"><button type="button" class="cfx-bus-x no-ico" aria-label="Borrar búsqueda" hidden>'+SVG.x+'</button></label><div class="cfx-bus-res" role="listb\
ox" hidden></div>',I=nodo.querySelector(".cfx-bus-q"),X=nodo.querySelector(".cfx-bus-x"),R=nodo.querySelector(".cfx-bus-res"));const ctl={cfg,nodo,enfocar:()=>{I.focus()},limpiar:()=>{I.value="",pintar()}};
nodo._cfxBus=ctl,BARRAS.push(ctl);let preparado=!1,turno=0,items=[],sel=-1,tm=0;const abiertos={},recientes=()=>leer(LLAVE+":rec",[]),sumarReciente=x=>{if(!x||x.fuente)return;const L=recientes().filter(
t=>norm(t)!==norm(x.t));L.unshift(x.t),guardar(LLAVE+":rec",L.slice(0,5))};function elegir(x){if(x){sumarReciente(x),I.value="",cerrar(),I.blur();try{x.ir?/^#/.test(x.ir)?location.hash===x.ir?window.dispatchEvent(
new HashChangeEvent("hashchange")):location.hash=x.ir:location.href=x.ir:x.accion&&x.accion()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"buscar"),window.CFX_AVISO&&CFX_AVISO.mostrar&&CFX_AVISO.
mostrar("No se pudo abrir: "+e.message)}}}function cerrar(){R.hidden=!0,R.innerHTML="",I.setAttribute("aria-expanded","false"),X.hidden=!I.value,items=[],sel=-1}function fila(x,P,i){return'<button typ\
e="button" class="cfx-bus-it no-ico" role="option" data-i="'+i+'"><span class="cfx-bus-ic">'+(x.img?'<img alt="" loading="lazy" src="'+esc(window.CFX_URL?CFX_URL(x.img):x.img)+'">':icono(x.ico,x.fuente?
x.fuente.icoDef:"siguiente"))+'</span><span class="cfx-bus-tx"><b>'+resaltar(x.t,P)+"</b>"+(x.d?"<small>"+resaltar(limpio(x.d),P)+"</small>":"")+"</span>"+(x.g&&!x.fuente&&x.g!=="Ir a"?'<span class="c\
fx-bus-dn">'+esc(x.g)+"</span>":"")+"</button>"}function pintar(){const q=norm(I.value),P=q.split(" ").filter(Boolean),yo=++turno;if(X.hidden=!I.value,items=[],sel=-1,!q){const rec=recientes();if(!rec.
length)return cerrar();const idx=indice(cfg),L=rec.map(t=>idx.find(x=>norm(x.t)===norm(t))).filter(Boolean);if(!L.length)return cerrar();items=L,R.innerHTML='<div class="cfx-bus-g">Abriste hace poco</\
div>'+L.map((x,i)=>fila(x,[],i)).join(""),R.hidden=!1,I.setAttribute("aria-expanded","true");return}const nav=indice(cfg).map(x=>[x,puntaje(x,q,P)]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]).map(x=>x[0]),
F=[].concat(cfg.fuentes||[],extras.fuentes).filter(f=>f&&f.buscar),bloques=[],NAV_MAX=abiertos._nav?50:6;nav.length&&bloques.push({k:"_nav",t:"Ir a",L:nav,max:NAV_MAX}),F.forEach(f=>bloques.push({k:f.
k||f.t,f,t:f.t||"Datos",L:null}));const dibujar=()=>{if(yo!==turno)return;items=[];let h="";bloques.forEach(b=>{if(b.f&&q.length<(b.f.min||2))return;if(b.L===null){h+='<div class="cfx-bus-g">'+esc(b.t)+
'</div><div class="cfx-bus-msg">Buscando…</div>';return}if(b.error){h+='<div class="cfx-bus-g">'+esc(b.t)+'</div><div class="cfx-bus-msg">No se pudo buscar aquí ahora.</div>';return}if(!b.L.length)
return;const max=b.f?abiertos[b.k]?50:b.f.max||5:b.max;h+='<div class="cfx-bus-g">'+esc(b.t)+"</div>"+b.L.slice(0,max).map(x=>(items.push(x),fila(x,P,items.length-1))).join(""),b.L.length>max&&(h+='<b\
utton type="button" class="cfx-bus-mas no-ico" data-mas="'+esc(b.k)+'">Ver '+(Math.min(b.L.length,50)-max)+" más</button>")});const cargando=bloques.some(b=>b.L===null&&!(b.f&&q.length<(b.f.min||2)));
!items.length&&!cargando&&(h='<div class="cfx-bus-vacio">Nada con “'+esc(I.value.trim())+"”. Prueba con otra palabra.</div>"),R.innerHTML=h,R.hidden=!1,I.setAttribute("aria-expanded","true"),items.
length&&marcar(0)};dibujar(),bloques.filter(b=>b.f&&q.length>=(b.f.min||2)).forEach(b=>{Promise.resolve().then(()=>b.f.buscar(I.value.trim(),norm)).then(L=>{b.L=(L||[]).filter(x=>x&&x.t).slice(0,50).map(
x=>Object.assign({fuente:b.f},x))}).catch(e=>{b.L=[],b.error=!0,window.console&&console.warn("CFX_BUSCAR",b.t,e)}).then(dibujar)})}function marcar(i){const bs=R.querySelectorAll(".cfx-bus-it");bs.forEach(
b=>b.classList.remove("on")),sel=Math.max(-1,Math.min(i,bs.length-1)),sel>=0&&(bs[sel].classList.add("on"),bs[sel].scrollIntoView({block:"nearest"}))}const preparar=()=>{if(!preparado){preparado=!0;try{
cfg.preparar&&cfg.preparar()}catch(e){window.CFX_ERRORES&&CFX_ERRORES.falla(e,"buscar · preparar")}setTimeout(recordarMenu,300)}};return I.addEventListener("focus",()=>{preparar(),pintar()}),I.addEventListener(
"input",()=>{clearTimeout(tm),X.hidden=!I.value,Object.keys(abiertos).forEach(k=>delete abiertos[k]),tm=setTimeout(pintar,160)}),I.addEventListener("keydown",e=>{e.key==="ArrowDown"?(e.preventDefault(),
marcar(sel+1)):e.key==="ArrowUp"?(e.preventDefault(),marcar(sel-1)):e.key==="Enter"?(e.preventDefault(),clearTimeout(tm),sel>=0&&items[sel]?elegir(items[sel]):pintar()):e.key==="Escape"&&(e.preventDefault(),
e.stopPropagation(),I.value?(I.value="",pintar()):(cerrar(),I.blur()))}),X.addEventListener("click",()=>{I.value="",Object.keys(abiertos).forEach(k=>delete abiertos[k]),pintar(),I.focus()}),R.addEventListener(
"mousedown",e=>e.preventDefault()),R.addEventListener("click",e=>{const m=e.target.closest("[data-mas]");if(m){abiertos[m.dataset.mas]=1,pintar(),I.focus();return}const b=e.target.closest(".cfx-bus-it");
b&&elegir(items[+b.dataset.i])}),ctl.fuera=e=>{!R.hidden&&!nodo.contains(e.target)&&e.target!==I&&(I.value?(R.hidden=!0,I.setAttribute("aria-expanded","false")):cerrar())},setTimeout(recordarMenu,1500),
ctl}d.addEventListener("pointerdown",e=>{for(let i=BARRAS.length-1;i>=0;i--){const b=BARRAS[i];if(!b.nodo.isConnected){BARRAS.splice(i,1);continue}b.fuera(e)}},!0);function enfocar(){const b=BARRAS.find(
x=>visible(x.cfg.campo||x.nodo));return b?((b.cfg.campo||b.nodo).scrollIntoView({block:"nearest"}),b.enfocar(),!0):!1}d.addEventListener("keydown",e=>{const t=e.target,escribe=t&&(t.isContentEditable||
/^(input|textarea|select)$/i.test(t.tagName));((e.ctrlKey||e.metaKey)&&(e.key==="k"||e.key==="K")||e.key==="/"&&!escribe&&!e.ctrlKey&&!e.metaKey&&!e.altKey)&&enfocar()&&e.preventDefault()}),d.addEventListener(
"cfx-buscar-menu",()=>setTimeout(recordarMenu,50));function lista(cargar,o){o=o||{};let cache=null,t=0,prom=null;return async q=>{(!cache||Date.now()-t>(o.ttl||6e4))&&(prom||(prom=Promise.resolve().then(
cargar).then(L2=>(cache=(L2||[]).filter(x=>x&&x.t).map(x=>Object.assign({_n:norm([x.t,x.d,x.extra].join(" "))},x)),t=Date.now(),prom=null,cache),e=>{throw prom=null,e})),await prom);const n=norm(q),P=n.
split(" ").filter(Boolean);let L=cache.filter(x=>P.every(p=>x._n.includes(p)));if(!L.length&&n.length>=4){const F=fichas(n);F.length&&(L=cache.filter(x=>F.every(f=>calza(x._n,f)>=0)))}return L.sort((a,b)=>(norm(
a.t).startsWith(n)?0:1)-(norm(b.t).startsWith(n)?0:1))}}window.CFX_BUSCAR={montar,lista,enfocar,fuente:f=>{f&&extras.fuentes.push(f)},atajo:a=>{typeof a=="function"?extras.atajos.push(a):[].concat(a||
[]).forEach(x=>extras.atajos.push(x))},norm,diccionario,fuentes:()=>{const out=[];return BARRAS.forEach(b=>{const F=typeof b.cfg.fuentes=="function"?b.cfg.fuentes():b.cfg.fuentes;[].concat(F||[]).forEach(
f=>out.push(f))}),extras.fuentes.forEach(f=>out.push(f)),out.filter((f,i)=>f&&typeof f.buscar=="function"&&f.k!=="ia"&&out.indexOf(f)===i&&!out.slice(0,i).some(g=>g&&f.k&&g.k===f.k))},menuRecordado:()=>leer(
LLAVE+":menu",[]).filter(s=>!(window.CFX_CATEGORIAS&&CFX_CATEGORIAS.oculto&&CFX_CATEGORIAS.oculto({k:s.k,modulo:s.m,apagado:s.g==="Apagados"}))),abrirDelMenu:k=>abrirDelMenu(k,BARRAS[0]&&BARRAS[0].cfg||
{}),faltaMenu:()=>/(^\/|\/(app|equipo|taller)\/)(index\.html)?$/.test(location.pathname)&&!vivos().some(r=>r.menu)&&!leer(LLAVE+":menu",[]).length,conocerMenu:async()=>{if(!window.CFX_BUSCAR.faltaMenu()||
[...d.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea")].some(i=>visible(i)&&!i.closest(".cfxia")&&i.value!==i.defaultValue))return!1;const bs=[...d.querySelectorAll(
"nav.cfx-barra > button, nav.cfx-barra > a")],m=bs.find(b=>b.classList.contains("cfx-menu-app")||/^m[aá]s$/i.test(textoDe(b))&&!b.classList.contains("cfx-mas"));if(!m)return!1;const url=location.href,
antes=bs.find(b=>b!==m&&b.matches(".on, .active, .activo, .sel, [aria-current], [aria-selected=true]"));if(!antes)return!1;m.click();for(let i=0;i<30&&!vivos().some(r=>r.menu);i++)await new Promise(r=>setTimeout(
r,100));recordarMenu(),antes.click();const h=new URL(url).hash;return await new Promise(r=>setTimeout(r,80)),h&&location.hash!==h&&(location.hash=h,await new Promise(r=>setTimeout(r,80))),!0},_puntaje:(t,q)=>{
const n=norm(q);return puntaje({t,n:norm(t)},n,n.split(" ").filter(Boolean))},_indice:cfg=>indice(cfg||{})};const auto=()=>d.querySelectorAll("[data-cfx-buscar]").forEach(n=>{n._cfxBus||montar(n,Object.
assign({texto:n.dataset.cfxBuscar||void 0},window.CFX_BUSCAR_CFG||{}))});window.CFX_LISTO?CFX_LISTO(auto):d.readyState==="loading"?d.addEventListener("DOMContentLoaded",auto):auto()})();
