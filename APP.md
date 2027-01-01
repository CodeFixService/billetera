# APP.md · 📒 Billetera

Leer esto antes que el código (G42j). Repo `billetera` (carpeta Emprendedor) · id `billetera` · Supabase zbgfvxsqajtixjzxoxeu · marca «Billetera» (G216: antes «Libreta de Cobros»; claves del teléfono `lc-*`, Supabase y web NO cambian).

## 🗺️ Mapa corto (G212)
| URL | Qué es | Código |
|---|---|---|
| `/` | Portada, crear cuenta, entrar, recuperar clave, invitaciones de ayudante | index.html + js/inicio.js |
| `/app/` | App del negocio: Inicio, ＋ Ingreso (CFX_VENTA) / － Gasto, clientes y fiados/cuotas, Caja (abrir y cerrar), Más | js/app.js (+ js/core.js) |
| `/c/` | Link del cliente: código + PIN, ve saldo y cuotas, sube comprobantes | js/portal.js |
| `/admin/` | G217 ↪️ Solo desvía al CM (sin núcleo). El panel vive en CM → Control → 🧭 Panel | admin/index.html |
| `/admin/socio/` | Panel de los 🤝 socios (CM → Control → Socios); el admin que entra salta al CM | js/admin.js |
- Propios: `js/app.js`, `js/core.js` (VERSION/BD l.4-5), `js/inicio.js`, `js/portal.js`, `js/admin.js`, `js/config.js` (⚠️ correo: solo Edit). El resto de `js/*.js` = núcleo.
- Escrituras por `escribir()` → CFX_COLA (G199, sin internet). Buscador: opciones del Más con `extra` (G212: "cierre de caja" encuentra Caja).
- Base: `supabase/instalar.sql` ('version_bd' l.20) · función Edge `enviar`.
- Tablas propias: negocios, miembros, clientes, movimientos, cuotas/ventas_cuotas, acuerdos, productos, categorias, caja/cierres_caja, gastos_fijos, cuentas_pagar, cupones, solicitudes_pago, sesiones_cliente, conexiones…
- Versiones: SIEMPRE `python3 SaaS/nucleo/versiones.py --subir emprendedor`.
- Nombre (decidido en G216): la app se llama **Billetera** en todo lo que ve la gente. "Emprendedor" y "LC" quedan solo como nombres internos.

## Historial

- 📴 G199 (piloto sin internet): toda escritura por `escribir()` (js/app.js) → bandeja del núcleo CFX_COLA (IndexedDB, cfx_op = nunca duplica). Sin red: toast "Guardado sin internet ⏳" (pista 'COLA'). `lc-cola-<uid>` vieja se migra sola. Por subir (#pendientes) = bandeja de la cuenta (⚠️ motivo · Anotar igual · Reintentar · Descartar). Pagar fiado/cuota sin red → aviso (anotar Abono). Prueba: SaaS/pruebas/g199d.js.

- G189 (1.21.163 · núcleo 3.92): 🔎 buscador universal (CFX_BUSCAR) arriba del Inicio (js/app.js buscador(), nodo BUS): clientes (S.clientes → #cliente/id), productos, atajos a las #rutas del Más. Prueba: SaaS/pruebas/g189.js billetera.

- G185 b (1.21.157 · bd 90): 🎡 rueda de colores del núcleo en Color de la app (perfil libre:true) · guardar_perfil acepta cualquier #rrggbb (antes solo privado.colores(), que queda sin uso). Prueba: SaaS/pruebas/g185b.js billetera.
- G175 b (1.21.147 · bd 88): 📦 #14+#12 productos.costo/stock (null = sin control) · guardar_producto(+p_costo,p_stock default -1 = no tocar) · registrar_caja(+p_producto,p_cantidad): venta −stock, gasto +stock, caja.producto/cantidad/costo_total · anular_caja devuelve stock · resumen_caja prod_ventas/prod_costo → #cjMargen · formCaja chips + #cjProd. Fiado con stock: pendiente. #15 cuentas_pagar.mensual + cpp_guardar(+p_mensual): al pagar crea la del mes siguiente (#cpMensual). Prueba: SaaS/pruebas/g175b.js.
- G175 (1.21.146): 🐞 #17 Caja: los cobros de Me deben (movimientos abono, no anulados) sumaban en "Cobros de deudas" pero no salían en Movimientos → ahora salen como "Cobro · Nombre" (abren la ficha). Prueba: SaaS/pruebas/g175.js.
- G171 (1.21.143 · bd 87): 💵 Cierre de caja → cierres_caja.retiro (💸 lo que sacaste al banco; no toca el balance) · cierre_guardar(p_dia,p_inicial,p_contado,p_nota,p_retiro default 0) · efectivo_dia + otros_abonos/otros_gastos (tarjeta 📲 aparte) · #ccComo #ccSinEf #ccDigital #ccRet #ccTodo #ccQueda. Prueba: SaaS/pruebas/g171.js.

- G95 (1.21.82 · bd 56): la billetera parte FREE (crear_negocio sin prueba) · 🎁 Probar Pro (núcleo) → cfx_pro_prueba_app = prueba_hasta (estado 'prueba') · privado.pruebas_usadas → cfx_pruebas_usadas · 🐞 cfx_negocio_dueno_app (el dueño ya puede probar/comprar módulos) · landing: "Partes gratis". Prueba: SaaS/pruebas/g95.js.
- G99 a (1.21.86 · bd 60 · enviar 1.4.1): ⚡ aviso instantáneo de Mercado Pago (núcleo): cfx_mp_aviso_url_app = privado.config url_proyecto + /functions/v1/enviar · enviar atiende ?cfx_mp=. Prueba: SaaS/pruebas/g99.js.

- G104 (1.21.90 · bd 64): 🧩 3 módulos más → 📤 cuentas_pagar (tabla cuentas_pagar · cpp_lista/guardar/borrar/pagar/pronto; pagar = gasto "Proveedores" en caja; banda en Inicio) · 💵 cierre_caja (cierres_caja · privado.efectivo_dia · cierre_ver/cierre_guardar; ayudante con diferencia → aviso al dueño) · 🔔 aviso_vence (cron lc-vence 3×/día → privado.avisar_vencimientos: push al cliente con push_subs, cuenta como recordatorio tono "auto" y respeta cobro_permitido; resumen al dueño). Rutas #pagar #cierre #avisovence. 🐞 atraso de "Cobrar" salía 1 día menos antes del mediodía → hoyISO(). Prueba: SaaS/pruebas/g104a.js.

## 🧠 Del núcleo: falta aplicar aquí
- G48 (núcleo 2.77): revisar en el celular ✋ mover secciones desde el título y 🎨 Color y modo → Colores a tu gusto (fondo, texto, íconos y +); si la app pinta íconos o fondo con colores fijos, pasarlos a var(--cfx-icono)/var(--cfx-fondo).
- G37: ✅ comprobante.js del núcleo (lo abre pagos.js). Falta: 🔑 entrar con QR (la función ya atiende qr_entrar): #lQR en el ingreso + ?qr=, como CM/Reservaki.
- G42 (núcleo 2.75, ya activo solo): ⬆️ subir, 🪟 ventanas del núcleo (✕+Cerrar / ← Volver), 📌 títulos fijos y ✋ ordenar en CFX_AJUSTES/CFX_MENU. Falta aquí: ✋ marcar otras listas propias con data-cfx-orden si sirve; 🪟 revisar ventanas propias (dialog) que no usan la hoja del núcleo; 🔐 usar CFX_TAPAR en avisos de enlace/validación y CFX_URL en links que pone el negocio (boleta, pago).
- G43: revisar la tarjeta "🚀 Termina de armar tu negocio" (núcleo) en app/ (o marcar data-cfx-guia); afinar guiaPasos (whatsapp, cobro, logo → campo exacto en Ajustes); quitar avisos propios de instalar/notificaciones si se repiten.

- 🧩 G112 b · Packs 🌱 Básico · ⭐ Normal (clave `crecer`, destacado) · 💎 Completo, iguales en las 6; precios y módulos: SaaS/LANZAMIENTO.md (Módulos, paso 3). Solo cambian si siguen de fábrica.
- 🎬 G112 d · Estudio de contenido = 🧩 módulo 'estudio' (núcleo estudio.sql/estudio.js; ayuda.js lo carga al abrir: CFX_ESTUDIO.montar(zona, { rpc, probar, nombre })). Datos en cfx_estudio (solo el dueño por funciones). Entra en ⭐ Normal (si sigue de fábrica) y 💎 Completo. Dónde: Más → 🎬 Estudio (/app/#estudio, vEstudio).
- G113 (núcleo 3.21): ☰ Más en páginas que se deslizan de lado (pestañas + ⇅ ordenar/renombrar por persona), ≥ 900 px opciones en grilla pareja, 🗂️ CFX_CAJA y CFX_DIALOGO { lista } disponibles para elegir entre muchas opciones / mostrar listas.
- 📊 G118 (1.21.105): Clientes → 📊 Cargar muchos clientes (núcleo CFX_RESPALDO.planilla, soloCrear: los que existen no se tocan; pide autorización; crear_cliente por fila).
- G140 (núcleo 3.36): Mi perfil → 🎨 Personalizar (ex Color y modo): temas listos, barra de abajo (tipo/tamaño/nombres), ↩️ de fábrica; se guarda en public.cfx_personal (nucleo/sql/personal.sql). Prueba: SaaS/pruebas/g140.js.
- 📱 G141 (núcleo 3.37): 🔗 Mis redes (CodeFixVitrina.redes + nucleo/sql/redes.sql, gancho cfx_redes_llave_app en instalar/schema) y 🎬 Estudio por link + 📸 pantallazo + 📊 gráficos + 💡 ideas sin base (nucleo/est-links.js). Pruebas: SaaS/pruebas/g141.js, g141b.js.
- 🛡️ G144 (núcleo 3.40): sin fila "Panel de administración" ni limpieza/respaldo dentro de la app (todo en CM → Apps) · .cfx-num/.cfx-redondo (círculo perfecto) · 🎤/⬜ = íconos de línea · 💬 WhatsApp del registro → Mis redes (cfx_redes_con_wa; gancho cfx_whatsapp_app donde aplica; uno solo, el botón antiguo se oculta con redes.unWa) · .assetsignore: notas, SQL y pruebas NO se publican.
- 🙂 G148 (1.21.123, núcleo 3.43): perfiles sin ícono → foto o la letra del nombre (el ícono guardado se conserva, no se muestra).

## 🐞 G156 (1.21.132)
- Anotar: ＋ Nueva categoría → gestionarCategorias({ tipo, alCambiar }) la deja elegida sin recargar · medios de pago `.medios-ico` (ícono arriba, texto abajo) · Caja: botón 💵 Cierre de caja (#cierre) del mes actual. Prueba: SaaS/pruebas/g156.js.

## 🔁 G162 (1.21.137 · bd 84, núcleo 3.56)
- Más → 🔁 Cobros recurrentes (#recurrentes, vRecurrentes) = núcleo recurrente.js con S.clientes (nombre + WhatsApp, sin cuenta) y S.productos. Módulo 'suscripciones' en cfx_modulos_app · gancho cfx_negocio_nombre_app (negocios.nombre). Prueba g162b.js.

## 📱 G164 b (1.21.155 · bd 89, núcleo 3.83)
- ✏️ Nombre propio de cada equipo (⚙️ Mi cuenta → Avanzado → 📱 Mis equipos → ✏️). 📱 Equipos extra a la venta: tarjeta **Más equipos conectados** arriba de 🧩 Módulos y en Mis equipos (+1/+3/+5, precio por equipo desde el CM, $500 por defecto). Todo en el núcleo (equipos.js, equipos.sql); la app no tiene código propio.

## 📱 G164 (1.21.142 · bd 86, núcleo 3.62)
- Máx. equipos por cuenta (tope del CM → Control → 📱 Equipos, por defecto 3): núcleo equipos.js en el <head> + sql/equipos.sql (bloque núcleo de instalar.sql). Sin código propio de la app. Mi perfil → Avanzado → 📱 Mis equipos. Prueba SaaS/pruebas/g164.js.

## 🛒 G194 (1.21.169, núcleo 3.99)
- Venta o ingreso (app.js ventaIngreso; formCaja('ingreso') la llama si hay CFX_VENTA) = venta universal del núcleo (igual a Despega): productos en cajón, Otro monto, − cantidad +, precio con 🧮, cómo te pagaron, vuelto; categoría (Ventas por defecto), detalle y fecha en "Opcional". Cada línea = 1 ingreso (registrar_caja; producto con cantidad → baja stock). Sin red → cola. Deshacer anula todas las líneas. Gasto y Fiado/Abono siguen igual. Pruebas g194.js, g175b.js, g186b.js, g192b.js.

## 🧩 G195 (núcleo 4.00) módulos = derechos de uso
Fichas en cfx_modulos_registro (bloque G195 al final de instalar.sql: cfx_modulos_fichas(lista, premium) + cfx_modulos_app lee el registro). Módulo nuevo → agregarlo a esa lista (llega APAGADO al precio general). Acceso SOLO con cfx_modulo_de. Precios/ofertas/cupones/regalos: CM → Control → 🧩 Módulos. ⭐ Premium de fábrica: aviso_vence, cierre_caja (9 fichas).
- G196 #13: Más → 🧮 Calculadora (núcleo CFX_CALC con 🧰 Más cálculos: promedio, %, descuento, margen, precio con ganancia, IVA, subió/bajó, cuotas, regla de 3) + 🏷️ Mis productos: app.js registra CFX_CALC.productos con S.productos (tocar = sumar su precio). Prueba: SaaS/pruebas/g196f.js.

## 🧠 G209 (1.21.186 · bd 104, núcleo 4.10)
- 🧠 Asistente IA (núcleo ia.js, módulo 'ia' APAGADO): busca en tus datos, responde preguntas (¿cuánto vendí?, ¿quién me debe?), ☀️ Tu día con consejos del Análisis nocturno y conversa con contexto. Pruebas: SaaS/pruebas/g209a…e.js.

## 🧠 G208 (1.21.185 · bd 103, núcleo 4.09)
- Módulo 🧠 Asistente IA (núcleo js/ia.js; ficha 'ia' APAGADA). Con el módulo prendido sale solo en el Más (Inteligencia) y en el buscador; 📸 lee el cuaderno de fiados. Prueba: SaaS/pruebas/g208.js.

## 🗂️ G207 (1.21.184 · bd 102, núcleo 4.08)
- Más agrupado por categoría (js/app.js: CFX_MENU.montar(caja, items, { categorias: true })): antes todo iba en "Tu negocio". Prueba: SaaS/pruebas/g207.js.

## ⛓️ G209 dominio + módulos universales (1.21.187 · bd 105, núcleo 4.11)
- Módulos núcleo (APAGADOS): 📦 encargos · 🛡️ garantías · 📋 ficha · 📏 tallas · 📅 arriendos · 💬 ofertas (Más #ofertas = vOfertas; portal c/ muestra Hacer una oferta + Tus ofertas; c/?oferta=<token> abre la respuesta sin el código de la cuenta). Detalle: SaaS/CADENA.md. Prueba: SaaS/pruebas/g209p1…p6.

## ⛓️ G211 🛠️ arreglos de la revisión de las 6 apps (1.21.190 · bd 107 · función 1.4.3, núcleo 4.14)
- cfx_negocio_rubro_app = negocios.rubro · cfx_aviso_cliente_app (push del portal c/ por teléfono) · función enviar 1.4.3: cola solo cron/servicio y limpiar solo cron/admin (llamar_funcion manda la clave). Pruebas g211p1…p6. Detalle: docs/CADENA-G211.md (en el CM).

## ⛓️ G210 🚀 lanzamiento de módulos uno a uno (1.21.188 · bd 106, núcleo 4.12)
- gancho cfx_modulos_plan_app() (FREE acuerdo, contador · PREMIOS aviso_vence, cierre_caja; ficha/ofertas/arriendos/tallas al final con nota) + cfx_modulo_usado_app (gastos fijos, cuentas por pagar) · pop-up 🚀 al lanzar (núcleo lanzamientos.sql + ayuda.js). Lo lanza Josué en CM → 🧩 Módulos → 🚀 Lanzamientos. Detalle: SaaS/docs/CADENA-G210.md.
- 🎨 Íconos (1.21.194 · núcleo 4.18 · bd y función sin cambio): emoji de la interfaz sin dibujo → se agrega en centromando/nucleo/iconos.js (catálogo P + asignar) y se sincroniza; nunca a mano en la app. Avatares y selectores de emojis quedan a color (contenido).
- 🛟 G214 (1.21.193 · bd 109 · núcleo 4.17 · enviar 1.4.4): capturador universal de errores = js/errores.js (núcleo, PRIMERO en el <head>). Llega APAGADO. Se prende por app en CM → Control → 🩺 Salud. Error que un catch esconde → CFX_ERRORES.falla(e, 'dónde'). Función nueva que solo lee → node SaaS/pruebas/lecturas.js. Detalle: SaaS/docs/CADENA-G214.md.

## 🔒 G215 (1.21.195 · núcleo 4.19 · bd y función sin cambio) Apagados
- ☰ Más: lo que el negocio no tiene encendido va junto a la pestaña "Apagados" (núcleo CFX_CATEGORIAS, x.apagado); al encenderlo vuelve solo a su categoría. js/app.js vMas: enc(k) = módulo sin encender → { dato:'🔒', apagado:true }; lo Pro (Cobrar a todos, Billeteras conectadas) sale '🔒 PRO'.
- Opción nueva de un módulo → ponerle su candado igual. ✕ de la demo redonda (núcleo). Prueba: centromando/pruebas/g215b.js
- 🪶 G213 (1.21.196 · bd 109 · núcleo 4.20 · bd y función sin cambio): los archivos del núcleo en `js/` van REDUCIDOS: se editan solo en centromando/nucleo/ y se sincronizan. Todos los `<script src>` con defer + fetchpriority="high" (los pone sincronizar.py); lo que necesita todo cargado → CFX_LISTO(f). Detalle: SaaS/docs/CADENA-G213.md.
- G218 🧠 (1.21.199 · bd 111 · núcleo 4.23) js/app.js `conectarIA`: venta, gasto, fiado y abono con registrar_caja / registrar_movimiento; si una línea falla se anula lo anterior · cfx_ia_datos_app y cfx_nota_aviso_app en instalar.sql. Prueba: SaaS/pruebas/g218b.js.
- G220 🧠 (1.21.201 · núcleo 4.25) solo núcleo: un medio de pago que la app no tiene se pregunta.
- G217 🧹 (1.21.198 · bd 110 · núcleo 4.22 · función sin cambio) `/admin/` solo desvía al CM; los 🤝 socios usan `/admin/socio/` · ingreso más claro · CFX_ERRORES.falla en los catch. Pruebas: SaaS/pruebas/g217p2.js, g217p4.js y g217p5.js.
- G216 🙈 (1.21.197 · bd 110 · núcleo 4.21 · función sin cambio) Módulos ocultos de fábrica: ficha, tallas, ofertas, arriendos y garantias (no calzan aquí; no se borran). supabase/instalar.sql → cfx_modulos_ocultos_fabrica. Quien los tiene o usó los sigue viendo; se muestran en CM → 🧩 Módulos → 👁️. Pruebas: SaaS/pruebas/g216p3.js y g216p4.js (nombre).
- G225 2/6 🧹 (sale con G225): al eliminar la cuenta o el negocio, el núcleo limpia sus cfx_* (`cfx_cuenta_borrar`). Se conservan pagos y boletas. Prueba: SaaS/pruebas/g225p2.js.
- G225 🎯 Ajuste fino (1.21.205 · bd 115 · núcleo 4.30 · función sin cambio): "Venta o ingreso" tiene "➕ Crear o borrar categorías" y no borra el monto (#21) · "Otro" a 320 px · tareas con tope de 20 s.
- G226 2/6: `privado.recalcular`, `pagar_fiado` y `anular_venta_cuotas` bloquean primero al cliente (saldo correcto con dos personas a la vez) · `cuentas_pagar.dia` guarda el día original de las mensuales (31 → 28 feb → 31 mar) · al borrarse un negocio, el conectado recibe el aviso con el saldo. Prueba: SaaS/pruebas/g226p2.js.
- G226 4/6 (sale con G226, sin SQL): `LC.sesion()` abre con lo guardado sin internet · cerrar sesión SIEMPRE con `LC.cerrarSesion()` · consultas de listas con `LC.todas(...)` (el servidor entrega de a 1000) · fechas de cuotas con `LC.fechaPago` · `LC.dialogo` no acepta doble toque; `alGuardar` deja la ventana abierta si el servidor rechaza · la vista no se redibuja si hay algo escrito. Prueba: SaaS/pruebas/g226p4.js.
- G226 🔎 Revisión completa (1.21.206 · bd 116 · núcleo 4.31 · función sin cambio): lo de cada parte está en las líneas "G226 N/6" de este archivo; detalle en centromando/docs/CADENA-G226.md.
- G228 5/6 📐: solo aspecto, todo al final de `css/app.css` ("G228 📐"): letra de color con `--cfx-marca-tx`, `--cfx-mal-tx`, `--cfx-ok-tx`, `--cfx-aviso-tx`; montos sin partir (`.kpi` es contenedor), filas `.item` que bajan el monto si no cabe, ventanas con todos los botones a la vista. Prueba: centromando/pruebas/g228p5.js.
- G227 🚀 Velocidad (1.21.207 · bd 116 · núcleo 4.32 · función sin cambio): `/app/` NO usa tarde.js (medido: atrasaba los datos). `nucleo/adelanto.js` (`window.CFX_PIDE` en el `<head>`: lo que el Inicio pide siempre; si cambia un pedido, cambiarlo ahí) · `nucleo/tarde.js` (pagos, vitrina, respaldo y modulos llegan después: `CFX_TARDE.traer('…')`) · sw.js sin íconos de 512 ni letras que no se usan. Detalle en centromando/docs/CADENA-G227.md.
- G228 🎨 Todo cuadradito (1.21.208 · bd 116 · núcleo 4.33 · base y función sin cambio): solo aspecto, al final de `css/app.css` ("G228 📐") y de `nucleo/tema.css`. Letra de color → `--cfx-marca-tx`, `--cfx-mal-tx`, `--cfx-ok-tx` (nunca de fondo) · fila de botones y campos = misma altura · botón que se toca ≥ 40 px · montos nunca partidos. Antes de publicar algo visual: `pruebas/alineado.js`. Detalle en centromando/docs/CADENA-G228.md.
- 📏 Guía de tallas (1.21.209 · bd 116 · núcleo 4.33 · base y función sin cambio): `vTallas` pasa `guia` como getter, porque `CFX_TALLAS.guiaDe` recién existe cuando carga `tallas.js` (el cargador de `ayuda.js` solo trae `panel` y `publico`). No llamar otras funciones de un módulo del núcleo antes de que cargue.
- G229 🗂️ Módulos simples (1.21.210 · bd 117 · núcleo 4.35 · función sin cambio): Más = Ventas · Clientes · Mi negocio · Ajustes; una opción con `apagado: true` no se pinta (nada de candados ni "Apagados") · lo que se vende y no tiene está solo en 🛒 Adquirir módulos (combos arriba) · Mi plan lleva a los combos (`combos` en CFX_PLAN.pintar); combo Completo → 💎 Pro. Prueba g229b.js (CM).
- G230 🚀 Lanzamientos fáciles (1.21.211 · bd 118 · núcleo 4.36 · función sin cambio): lo que el negocio obtuvo dice 🆕 7 días en ☰ Más y en 🛒 Adquirir módulos; pop-up de lanzamiento 7 días, hasta 2 al día; precio de lanzamiento conservado mientras pague a tiempo. Detalle: centromando/docs/CADENA-G230.md.

- 🚪 G231 Portada universal: la primera página para quien no ha entrado viene del núcleo (`nucleo/portada.py` textos por negocio · `portada.css` · `portada-entrada.js`), entre las marcas `CFX portada` del index.html: no editar ahí. `#entrar` (Billetera `#ingresar`) = ingreso directo. Prueba: SaaS/pruebas/portada.js.
- 💰 G233 Planes sin módulos (1.21.214 · bd 119 · núcleo 4.39): ningún módulo viene con el plan; los gratis son la lista `free` de `cfx_modulos_plan_app`, el resto parte apagado y se compra. Rige al aplicar 🧹 en el CM. Ganchos: `cfx_premium_hasta_app` (hasta cuándo conserva lo suyo) · `cfx_crece_app` (consejo 📈 según uso).
- 🛸 G234 Socio solo crea (1.21.215 · bd 120 · enviar 1.4.5 · núcleo 4.40): El socio (CM → Control → 🤝 Socios) ya no administra (`cfx_es_socio()` responde siempre que no). Crea negocios desde el CM (función `enviar` → `srv_socio_puede`, máx. 30 al día; `negocios.socio_id` guarda quién) y ve los suyos con `cfx_socio_mios`. `/admin/socio/` queda sin uso.
- 🔔 G235 Avisos y temporadas (1.21.217 · bd 122 · núcleo 4.42 · función sin cambio; detalle en centromando docs/CADENA-G235.md): turno único de avisos y precio de temporada vienen del núcleo. Ganchos propios: `cfx_avisar_promo` · `cfx_temporadas_app`. No lleva 🎉 Campañas (`fechas`): sus clientes no tienen cuenta ligada al negocio.
- 👛 G239 Varias billeteras (1.21.218 · bd 123 · núcleo y función sin cambio): módulo propio `billeteras` (llega APAGADO). `negocios.de` null = principal (1 por cuenta: plan, pagos y módulos); con id = extra. La abierta se guarda en el teléfono (`lc-billetera-<uid>`, solo si es extra) y viaja en la cabecera `x-billetera` (js/core.js `pedir`); la lee `privado.mi_negocio()`, así todo lo que use `privado.exigir()` ya queda en la billetera abierta. Cabecera ajena o archivada → null, nunca cae en otra. Reglas: consulta por `dueno` → agregar `de is null` · módulo de un negocio → `privado.raiz(n)` · clave nueva del teléfono → `S.k`, no `S.uid` · lo anotado sin internet sube a SU billetera (`LC.opsBilletera`) · `cfx_negocio_de_cuenta` = la principal, por eso encargos, recurrentes, redes y otros del núcleo son comunes (aviso `#billComun`). Prueba: SaaS/pruebas/g239.js.
- 📆 G240 Movimientos por día (1.21.219 · bd 123 · base, núcleo y función sin cambio): Caja → Por mes (`vCaja`): `porDias` agrupa y `filaDia` pinta un `details.dia-mov[data-dia]` por día (detalle recién al abrir; anulados en `details.dia-anul`, fuera del total). Chips `#cjRango` (7 días solo en el mes actual · Todo el mes · Elegir día). Con búsqueda o filtro (`filtraCj()`) se mira todo el mes y los chips se apagan; "Mayor monto" = lista plana. Lo abierto o cerrado a mano vive en `cjTocados` (por billetera y mes, no se guarda). Ya no existe `#cjDias`. Prueba g240.js. Detalle: centromando/docs/CADENA-G240.md.
- ⚡ G242 Caja y cambio de billetera rápidos (1.21.222 · bd 123 · base, núcleo y función sin cambio): lo visto en Caja queda en memoria (`conMemo`, `cjMemo`): se dibuja al tiro, se revisa por detrás y solo se redibuja si cambió. Lo que escribe en Caja y no pasa por `escribir()` → llamar `olvidarCaja()`. `vCaja`/`vCajaDia` piden y `dibujarMes`/`dibujarDia` dibujan. Billetera extra: el adelanto del `<head>` (`CFX_PIDE`) no la cubre (va sin cabecera), así que `arrancar()` pide lo mismo junto (`ade`, `S.ade`): si cambia `CFX_PIDE`, cambiar también ahí. `fechaISO` usa un solo formateador. Prueba g242.js (MEDIR=1 muestra tiempos).
