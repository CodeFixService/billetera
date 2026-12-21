/* G214 🛟 Capturador universal de errores · CFX_ERRORES (núcleo, igual en las 6 apps). Va PRIMERO en el <head>: así ve también lo que falla al abrir.
   Llega APAGADO: cada app se prende en su base (cfx_error_interruptor). Apagado no envía nada y sigue el monitoreo de siempre (carga.js, G8).
   Qué captura (tipo):
     js · promesa   errores de JavaScript
     recurso        un .js o .css que no cargó
     base · funcion · archivo · sesion   respuestas con error de Supabase (rest · functions · storage · auth)
     red            la consulta no llegó habiendo internet (sin internet NO es error: de eso se encarga cola.js)
     blanco         la página quedó vacía · pegada = la página se congeló más de 3 s
   No son errores: los avisos de la app (raise exception, P0001), clave mal escrita, "no hay filas" (PGRST116) y lo que se cancela al salir.
   Se agrupan (mismo mensaje y lugar = 1 con su cuenta) y quedan en el teléfono hasta que la base confirma: sin internet no se pierden.
   Privacidad: nunca se manda lo que se envió ni los filtros de la consulta; correos, RUT, teléfonos, patentes, claves y códigos largos se tapan.
   La base clasifica (categoría, gravedad, si toca dinero) y cuenta a cuántos afecta: 'y' es un número al azar de este teléfono y la sesión solo sirve
   para saber el negocio; la base los convierte en una cuenta y no guarda ninguno de los dos (nucleo/sql/salud.sql).
   Recuperar (parte 3, solo con el capturador prendido). Si se arregló sola, la persona no ve nada y el error viaja con 'r' = veces recuperadas:
     lectura que falló        se repite hasta 2 veces con espera. SOLO lecturas: GET y las funciones de LEEN (revisadas en la base con pruebas/lecturas.js)
     sesión vencida           se renueva y se repite la lectura; si terminó de verdad, aviso con "Entrar"
     archivo que no cargó     se limpia la copia guardada y se recarga 1 sola vez cada 10 min
     pantalla en blanco       se reinicia la pantalla → se recarga limpia → mensaje con "Reintentar" · una parte pegada cargando: lo mismo, sin recargar
     escribir (ventas, pagos…) NUNCA se repite aquí: si no se supo si quedó, se avisa que revise antes. La bandeja (cola.js + cfx_op) es la única que reenvía.
   Nunca se recarga con un formulario a medio llenar ni con algo guardándose, y nunca se toca 'cfx-offline'.
   Lo que la app ataja (parte 4): un catch que muestra un mensaje o sigue de largo escondía también errores de programación. CFX_ERRORES.falla(e, 'dónde') anota SOLO
     esos (TypeError, ReferenceError…); un aviso de la app, algo de la base (ya se vio al consultar) o la falta de internet no se anotan. Las fallas del service worker llegan por mensaje (sw-errores.js).
   API: CFX_ERRORES.anotar(tipo, mensaje, donde) · .falla(error, donde) · .activo() · .enviar() · .pendientes() · .limpio(texto) */
(function () {
  'use strict';
  if (window.CFX_ERRORES) return;
  const w = window, d = document, f0 = w.fetch, K = 'cfx-err-cola', KA = 'cfx-err-on', KY = 'cfx-err-yo', KF = 'cfx-err-freno', KP = 'cfx-err-pend', MAX = 40, LOTE = 20;
  const RAIZ = (() => { try { return new URL('../', d.currentScript.src).href; } catch (e) { return location.origin + '/'; } })();
  const RUIDO = /ResizeObserver loop|^Script error\.?$|Failed to fetch|NetworkError|Load failed|AbortError|aborted|cancelad|extension:\/\/|Non-Error promise rejection|Sin internet|offline/i;
  // Funciones que solo leen (o que al leer ponen algo al día y repetirlas da lo mismo). Función nueva: node pruebas/lecturas.js --lista
  const LEEN = new Set(('acuerdos_de admin_actividad admin_actividad_hoy admin_auditoria admin_barberia admin_barberias admin_calificaciones admin_clientes admin_config admin_conversacion ' +
    'admin_cuentas_inactivas admin_denuncias admin_empresa admin_empresa_actividad admin_estacionamientos admin_id admin_ingresos admin_negocio_detalle admin_negocios ' +
    'admin_oportunidades admin_pagos admin_por_vencer admin_reportes admin_resumen admin_secret_status admin_secretos_estado admin_socios admin_talleres admin_uso ' +
    'admin_usuarios admin_verificaciones ajustes_publicos aviso_vence_estado avisos_de_reserva avisos_enviados bar_caja_boleta_ver barberia_publica bodegas_lista ' +
    'boleta_estado caja_registros_desde catalog_of catalogo_codigos catalogo_publico catalogo_venta_negocio catalogo_venta_publica catalogo_venta_ver cfx_analisis_app ' +
    'cfx_analisis_mio cfx_anuncios_admin cfx_anuncios_ver cfx_arriendo_cotizar cfx_arriendo_panel cfx_arriendo_ver cfx_arriendos_publico cfx_boleta_estado cfx_brechas_lista ' +
    'cfx_caja_estado cfx_carritos_mios cfx_catalogo_mio cfx_cf_token_hay cfx_chat_bandeja cfx_clave_debo cfx_clave_lista cfx_cm_estado cfx_consent_estado ' +
    'cfx_contador_estado cfx_contador_ver cfx_cupon_ver cfx_cupones_lista cfx_derechos_lista cfx_derechos_mios cfx_desc_lista cfx_desc_validar cfx_dominio cfx_dominio_mio ' +
    'cfx_dominios_admin cfx_dominios_registro cfx_empresa cfx_encargo_lista cfx_encargo_ver cfx_encargos_abierto cfx_equipos_conf_admin cfx_equipos_venta cfx_error_conf ' +
    'cfx_es_socio cfx_estudio_mio cfx_fallas_fotos cfx_fallas_lista cfx_fallas_mias cfx_ficha_cfg cfx_ficha_lista cfx_ficha_publica cfx_ficha_ver cfx_flow_estado ' +
    'cfx_flow_neg_estado cfx_fotos_viejas cfx_garantia_de cfx_garantia_lista cfx_garantia_ver cfx_giftcard_buscar cfx_giftcard_lista cfx_guia cfx_hilos_sin_leer cfx_humano ' +
    'cfx_ia_coach cfx_ia_resumen cfx_keys_lista cfx_lanzamientos_para_mi cfx_legal_estado cfx_limpieza_auto_ver cfx_login_bloqueado cfx_modulo_cupon_ver ' +
    'cfx_modulo_negocio_admin cfx_modulos cfx_modulos_admin cfx_modulos_cm cfx_modulos_metricas cfx_modulos_plan_propuesta cfx_modulos_tienda cfx_mp_estado ' +
    'cfx_mp_neg_estado cfx_mp_subs_admin cfx_msg_lista cfx_msg_reportes cfx_msg_restantes cfx_msg_sin_leer cfx_negocios cfx_ofertas_abierto cfx_opt_config_ver ' +
    'cfx_opt_historial_ver cfx_pago_comprobante cfx_pago_estado cfx_pagos_config cfx_pagos_lista cfx_personal cfx_pin_estado cfx_planes cfx_precios cfx_privacidad_resumen ' +
    'cfx_promos_mias cfx_pruebas_admin cfx_qr_ver cfx_recurrente_lista cfx_recurrente_mias cfx_redes_equipo cfx_redes_mias cfx_redes_persona_mias cfx_redes_publicas ' +
    'cfx_registro_lista cfx_resenas_estado cfx_respaldo cfx_salud cfx_seguridad cfx_sellos_mios cfx_series cfx_sitio cfx_socios_lista cfx_tallas_cfg cfx_tallas_ver ' +
    'cfx_textos cfx_tunel_estado cfx_venta_admin cfx_verif_estado cfx_verif_fotos cfx_verif_lista chat_imagen chat_lista chat_restantes cierres_mios cliente_bicis ' +
    'cliente_inicio cliente_puntos cm_campanas cm_github compartido_historial compartidos_info comprobante_pedido config_publica contadores courier_con_etiqueta ' +
    'courier_estado courier_etiqueta_ver cpp_lista cpp_pronto db_version dias_libres directorio domicilio_info entrega_estimada espera_resumen esperas_mias ' +
    'estacionamiento_detalle estadisticas estadisticas_tienda factura_disponible fotos_catalogo fotos_productos fotos_publicas frecuentes ganancias garantia_ver ' +
    'gastos_fijos_lista giftcard_buscar giftcard_lista giftcard_saldo horas_libres hoy_negocio imagenes_publicaciones inventario kit_whatsapp mapa marca_publica ' +
    'membresia_lista mi_correo mi_cuenta mi_despacho mi_equipo mi_estado mi_marca_web mi_membresia mi_respaldo mi_uso mis_arriendos mis_avisos mis_avisos_stock ' +
    'mis_calificaciones mis_clientes mis_contactos mis_conversaciones mis_estacionamientos mis_estadisticas mis_favoritos mis_fichas mis_horas mis_links mis_links_pago ' +
    'mis_modulos mis_notificaciones mis_patentes mis_pedidos mis_pendientes mis_referidos mis_respuestas mis_sellos mis_vinculos ml_app_estado ml_estado mp_estado ' +
    'my_account my_clients my_contacts my_inbox my_offers negocio_publico no_vuelven notification_views ocupacion ocupacion_publica ofertas_publicas panel pasaporte_ver ' +
    'pedido_proveedor pedidos_tienda perfil_publico pesos ping planes_publicos politica portafolio_lista portal_ver premium_info productos_lista proveedores_lista ' +
    'public_config public_settings ref_publico registro_info registro_negocios_abierto regla reglas reserva_fotos resumen resumen_mes stock_catalogo taller_caja ' +
    'taller_cliente_bicis taller_clientes taller_comprobante taller_estadisticas taller_fotos taller_garantia taller_garantias taller_panel taller_pasaporte ' +
    'taller_pasaportes taller_plan_orden taller_planes taller_publico taller_puntos taller_recordatorio_ver taller_recordatorios taller_referidos taller_reporte ' +
    'taller_repuesto_foto taller_reservas taller_ruta taller_stock taller_usada taller_usadas tienda_info tienda_por_dominio tienda_publica ultima_conexion usada_ver ' +
    'usadas_publicas variantes_de ver_barberia ver_caja ver_comprobante ver_lista_negra ver_pedido ver_publicaciones vista_publica').split(' '));
  const PROPIAS = /\/rpc\/cfx_(error_|carga_anotar|ping)/;
  const local = () => /^(localhost|127\.)/.test(location.hostname) && !w.CFX_ERRORES_LOCAL;
  const conf = () => { for (const k of Object.keys(w)) if (/_CONFIG$/.test(k) && w[k] && w[k].SUPABASE_URL && w[k].SUPABASE_ANON_KEY) return w[k]; return null; };
  const leer = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const poner = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* lleno o sin permiso: queda en memoria */ } };

  // null = todavía no se sabe (se junta y se decide al preguntar) · true/false = lo último que dijo la base
  let activo = { 1: true, 0: false }[leer(KA)]; if (activo === undefined) activo = null;
  let saliendo = false, enviando = false, tGuardar = 0, tEnviar = 0, cola = [];
  try { const c = JSON.parse(leer(K) || '[]'); if (Array.isArray(c)) cola = c.filter((x) => x && x.m && x.t); } catch (e) { /* dañada: parte de cero */ }

  function limpio(s) {
    return String(s == null ? '' : s)
      .replace(/(\.\.\.)?"[\s\S]*"(\.\.\.)?(?= is not valid JSON)/, '‹dato›')
      .replace(/eyJ[\w-]+\.[\w-]+(\.[\w-]+)?/g, '‹clave›')
      .replace(/[\w.+%-]+@[\w-]+(\.[\w-]+)+/g, '‹correo›')
      .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '‹id›')
      .replace(/\b\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]\b/g, '‹rut›')
      .replace(/\+?\b\d[\d ]{7,}\d\b/g, '‹número›')
      .replace(/\b(?:[A-Z]{4}[ ·-]?\d{2}|[A-Z]{2}[ ·-]?\d{4})\b/g, '‹patente›')
      .replace(/\b(?=[\w-]*\d)(?=[\w-]*[a-zA-Z])[\w-]{24,}\b/g, '‹código›');
  }
  const pagina = () => limpio((location.pathname + location.hash.split('?')[0]).slice(0, 300)).slice(0, 200);
  const navegador = () => (navigator.userAgent.match(/(Android|iPhone|iPad|Windows|Mac OS X|Linux)[^;)]*/) || [''])[0] + ' · ' + (navigator.userAgent.match(/(Chrome|Firefox|Safari|Edg|SamsungBrowser)\/[\d]+/) || [''])[0];

  const guardar = () => { clearTimeout(tGuardar); tGuardar = 0; poner(K, JSON.stringify(cola)); };
  // o (solo aquí dentro): { r: 1 } = la app se recuperó sola · { espera: ms } = no se envía todavía, falta saber si se recupera
  function anotar(tipo, mensaje, donde, o) {
    try {
      const m = limpio(mensaje).trim().slice(0, 300), dd = limpio(donde).slice(0, 600), ahora = Date.now();
      if (activo === false || !m || local() || saliendo) return false;
      const l1 = dd.split('\n')[0], x = cola.find((q) => q.t === tipo && q.m === m && q.d.split('\n')[0] === l1);
      const rec = o && o.r ? 1 : 0, hasta = o && o.espera ? ahora + o.espera : 0;
      if (x) { x.n = Math.min(x.n + 1, 1000); x.r = Math.min((x.r || 0) + rec, x.n); x.h = hasta; x.u = ahora; if (!tGuardar) tGuardar = setTimeout(guardar, 1000); } // repetido: no se escribe en cada vuelta
      else {
        if (cola.length >= MAX) return false;
        const cfg = conf();
        cola.push({ t: tipo, m, d: dd, p: pagina(), b: navegador().slice(0, 120), v: String((cfg && cfg.VERSION) || (w.Core && w.Core.version) || '').slice(0, 20), n: 1, r: rec, h: hasta, u: ahora });
        guardar();
      }
      pronto(3000);
      return true;
    } catch (e) { return false; /* capturar nunca rompe la app */ }
  }

  // Lo que estaba en espera se arregló solo (si) o no (no): recién ahora se envía.
  function resolver(q, si) {
    const x = cola.find((c) => c.t === q.t && c.m === q.m && c.d === q.d); if (!x) return;
    if (si) x.r = Math.min((x.r || 0) + 1, x.n); x.h = 0; guardar(); pronto(1000);
  }

  // ---------- Envío ----------
  let hEnviar = 0;
  const pronto = (ms) => { const h = Date.now() + ms; if (tEnviar && hEnviar <= h) return; clearTimeout(tEnviar); hEnviar = h; tEnviar = setTimeout(() => { tEnviar = 0; enviar(); }, ms); }; // gana el más cercano
  let yo = leer(KY); if (!/^[a-z0-9]{12,24}$/.test(yo || '')) { yo = ''; while (yo.length < 16) yo += Math.random().toString(36).slice(2); yo = yo.slice(0, 16); poner(KY, yo); }
  // La sesión abierta de ESTA app (en el CM pueden convivir varias): vigente y de esta base. Sin sesión → '' (va sin cuenta).
  function sesion(cfg) {
    try {
      const host = new URL(cfg.SUPABASE_URL).host;
      for (const k of Object.keys(localStorage)) {
        const v = leer(k) || ''; if (v.indexOf('access_token') < 0) continue;
        try {
          const o = JSON.parse(v), t = (o && (o.access_token || (o.currentSession || {}).access_token)) || '', c = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
          if (c.sub && c.exp * 1000 > Date.now() + 30000 && (!c.iss || new URL(c.iss).host === host)) return t;
        } catch (e) { /* no era una sesión */ }
      }
    } catch (e) { /* sin permiso para leer */ }
    return '';
  }
  const rpc = (cfg, fn, cuerpo, tk) => f0.call(w, cfg.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', keepalive: true,
    headers: { apikey: cfg.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + (tk || cfg.SUPABASE_ANON_KEY), 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
  async function enviar() {
    const cfg = conf();
    const listos = cola.filter((x) => !(x.h > Date.now()));
    if (!listos.length && cola.length) pronto(15000);
    if (enviando || activo !== true || !listos.length || !cfg || !f0 || local() || navigator.onLine === false) return false;
    enviando = true; let ok = false;
    try {
      const lote = listos.slice(0, LOTE).map((x) => ({ x, n: x.n, r: Math.min(x.r || 0, x.n) }));
      const envio = { p_lote: lote.map((q) => ({ t: q.x.t, m: q.x.m, d: q.x.d, p: q.x.p, b: q.x.b, v: q.x.v, n: q.n, r: q.r, u: q.x.u, y: yo })) }, tk = sesion(cfg);
      let r = await rpc(cfg, 'cfx_error_lote', envio, tk);
      if (tk && (r.status === 401 || r.status === 403)) r = await rpc(cfg, 'cfx_error_lote', envio); // sesión vencida o cerrada: igual llega, sin cuenta
      ok = r.ok;
      // Solo sale del teléfono lo que la base confirmó; lo que se repitió mientras viajaba sigue en la cola.
      if (ok) { lote.forEach((q) => { q.x.n -= q.n; q.x.r = Math.max(0, (q.x.r || 0) - q.r); }); cola = cola.filter((x) => x.n > 0); guardar(); }
    } catch (e) { /* sin red: queda para después */ }
    enviando = false;
    if (cola.length) pronto(ok ? 3000 : 60000);
    return ok;
  }
  // ¿Está prendido en esta app? 1 vez por sesión; mientras tanto vale lo último que se supo.
  async function preguntar() {
    const cfg = conf(); let hecho = false;
    try { hecho = !!sessionStorage.getItem(KA); } catch (e) { /* nada */ }
    if (!cfg || !f0 || local() || navigator.onLine === false) return;
    if (!hecho || activo === null) {
      try {
        const r = await rpc(cfg, 'cfx_error_conf', {});
        if (r.ok) { const c = await r.json(); activo = !!(c && c.activo); } else if (r.status === 404) activo = false; // base aún sin actualizar
        else return;
        poner(KA, activo ? '1' : '0'); try { sessionStorage.setItem(KA, '1'); } catch (e) { /* nada */ }
        if (!activo && cola.length) { cola = []; guardar(); }
      } catch (e) { return; }
    }
    enviar();
  }

  // ---------- Qué se escucha ----------
  const corto = (u) => String(u || '').replace(location.origin, '').split(/[?#]/)[0];
  w.addEventListener('error', (e) => {
    const el = e && e.target;
    if (el && el !== w && el.tagName) { // un archivo que no cargó (no burbujea: por eso se escucha en captura)
      const u = el.src || el.href || '';
      if (/^(SCRIPT|LINK)$/.test(el.tagName) && u && navigator.onLine !== false && !/extension:\/\//.test(u) && (el.tagName === 'SCRIPT' || /stylesheet/.test(el.rel))) {
        const q = { t: 'recurso', m: 'No cargó ' + corto(u), d: corto(u) };
        if (!archivoMalo(u, q)) anotar(q.t, q.m, q.d);
      }
      return;
    }
    const lugar = corto(e.filename) + ':' + (e.lineno || 0) + ':' + (e.colno || 0), pila = e.error && e.error.stack ? '\n' + e.error.stack : '';
    if (e.message && !RUIDO.test(e.message) && !RUIDO.test(lugar + pila)) {
      const q = { t: 'js', m: e.message, d: lugar + pila };
      if (!(/Unexpected token '?</.test(e.message) && archivoMalo(e.filename, q))) anotar(q.t, q.m, q.d); // llegó una página en vez del archivo: copia guardada dañada
    }
    fallo();
  }, true);
  w.addEventListener('unhandledrejection', (e) => {
    const r = e && e.reason, m = r && r.message ? r.message : (typeof r === 'string' ? r : ''), p = r && r.stack ? String(r.stack) : 'promesa';
    if (m && !(r && r.code === 'P0001') && !RUIDO.test(m) && !RUIDO.test(p)) anotar('promesa', m, p);
    fallo();
  });

  // Error que un catch atajó. Devuelve el mismo error, para usarlo de paso.
  function falla(e, donde) {
    try {
      if (e && /^(TypeError|ReferenceError|RangeError|SyntaxError|URIError)$/.test(e.name) && !RUIDO.test(e.message) && !/network|fetch|connection|conexión|internet/i.test(e.message)) {
        const pila = String(e.stack || '').split('\n').filter((l) => /:\d+:\d+/.test(l)).slice(0, 5).map((l) => l.trim().replace(location.origin, '').replace(/\?[^:)]*/, ''));
        anotar('js', e.message, (donde || 'atajado') + (pila.length ? '\n' + pila.join('\n') : ''));
      }
    } catch (x) { /* anotar nunca rompe la app */ }
    return e;
  }
  // Fallas del service worker. Al instalar: ¿qué archivo falta? (solo si el servidor responde que no está; máx. 1 vez cada 10 min).
  async function delSW(f) {
    if (activo !== true || !f || !f.m) return;
    if (!/install$/.test(f.d)) { if (!RUIDO.test(f.m)) anotar('js', f.m, f.d); return; }
    if (navigator.onLine === false || paso('sw') !== 1) return;
    let malos = [], sinRed = false;
    const l = (f.lista || []).filter((u) => String(u).startsWith(location.origin + '/')).slice(0, 200);
    for (let i = 0; i < l.length && !sinRed; i += 10) (await Promise.all(l.slice(i, i + 10).map((u) => f0.call(w, u, { method: 'HEAD', cache: 'no-store' }).then((r) => (r.status >= 400 ? corto(u) + ' (' + r.status + ')' : ''), () => { sinRed = true; return ''; })))).forEach((x) => { if (x) malos.push(x); });
    if (malos.length) anotar('recurso', 'La app no se pudo guardar en el teléfono: falta ' + malos.slice(0, 3).join(', ') + (malos.length > 3 ? ' y ' + (malos.length - 3) + ' más' : ''), f.d);
    else if (!sinRed && !RUIDO.test(f.m)) anotar('recurso', 'La app no se pudo guardar en el teléfono: ' + f.m, f.d);
  }
  try { if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', (e) => { if (e.data && e.data.cfxFalla) delSW(e.data.cfxFalla).catch(() => {}); }); } catch (e) { /* sin service worker */ }

  const TIPO = { rest: 'base', functions: 'funcion', storage: 'archivo', auth: 'sesion' };
  // De la dirección solo queda QUÉ se pidió (tabla, función o carpeta), nunca los filtros ni el nombre del archivo.
  function servicio(url) {
    try {
      const u = new URL(url, location.href), cfg = conf();
      if (cfg ? u.host !== new URL(cfg.SUPABASE_URL).host : !/\.supabase\.co$/.test(u.host)) return null;
      const p = u.pathname.split('/').filter(Boolean), s = p[0];
      if (!TIPO[s] || PROPIAS.test(u.pathname)) return null;
      const q = p.slice(2);
      const que = s === 'storage' ? 'storage/' + (q.find((x) => !/^(object|public|sign|authenticated|upload|render|image|list)$/.test(x)) || '') : s + '/' + q.slice(0, s === 'rest' && q[0] !== 'rpc' ? 1 : 2).join('/');
      return { tipo: TIPO[s], que, refresco: /grant_type=refresh_token/.test(u.search) };
    } catch (e) { return null; }
  }
  // Qué error trae una respuesta (null = aviso normal de la app, no es un error).
  async function leerError(s, metodo, r) {
    let j = null;
    try { j = JSON.parse((await r.text()).slice(0, 4000)); } catch (e) { /* no era JSON */ }
    const cod = String((j && (j.code || j.error_code || j.statusCode)) || ''), msg = (j && (j.message || j.msg || j.error_description || j.error)) || '';
    if (cod === 'P0001' || cod === 'PGRST116') return null;
    if (s.tipo === 'sesion' && r.status < 500 && !s.refresco) return null; // clave mal escrita, correo ya usado…
    return { t: s.tipo, m: r.status + (cod ? ' · ' + cod : '') + ' · ' + (typeof msg === 'string' && msg ? msg : 'sin detalle'), d: metodo + ' ' + s.que, st: r.status, cod,
      vencida: r.status === 401 && s.tipo !== 'sesion' && (/^PGRST30[123]$/.test(cod) || /jwt/i.test(String(msg))) };
  }
  const deRed = (s, metodo) => ({ t: 'red', m: 'La consulta no llegó al servidor', d: metodo + ' ' + s.que, red: true });
  const cancelada = (e, o) => !!(e && e.name === 'AbortError') || !!(o && o.signal && o.signal.aborted);
  const dormir = (ms) => new Promise((ok) => setTimeout(ok, ms));

  // ---------- Recuperar: lecturas ----------
  const soloLee = (s, metodo) => /^(GET|HEAD)$/.test(metodo) ? s.tipo !== 'funcion' : metodo === 'POST' && /^rest\/rpc\//.test(s.que) && LEEN.has(s.que.slice(9));
  // ¿Puede que en un rato resulte? (red, servidor ocupado o reiniciando, tope de tiempo). Un error de código o de permiso daría lo mismo: no se insiste.
  const pasajera = (f) => f.red || [408, 429, 502, 503, 504].includes(f.st) || (f.st >= 520 && f.st <= 530) || (f.st === 500 && !f.cod) || /^(57014|55P03|40P01|40001|08...|53...|57P..|PGRST00.)$/.test(f.cod || '');
  let cupo = [], vuelo = 0, escribiendo = 0, tResp = 0;
  const hayCupo = () => { const h = Date.now(); cupo = cupo.filter((t) => h - t < 60000); return cupo.length < 12 && !!cupo.push(h); }; // servidor caído: no se le suma una lluvia de repeticiones
  async function insistir(pide, s, metodo, o) {
    const ini = Date.now(); let primera = null, tk = '';
    for (let i = 0; ; i++) {
      let r = null, err = null, f = null;
      try { r = await pide(tk); } catch (e) { err = e; }
      if (err) f = cancelada(err, o) || navigator.onLine === false ? null : deRed(s, metodo);
      else if (r.status >= 400) f = await leerError(s, metodo, r.clone()).catch(() => null);
      if (!f) { if (primera && !err) anotar(primera.t, primera.m, primera.d, { r: 1 }); else if (primera && !cancelada(err, o)) anotar(primera.t, primera.m, primera.d); if (err) throw err; return r; }
      primera = primera || f;
      let otra = false;
      if (f.vencida) { if (!tk) { tk = await renovar(); otra = !!tk; } }
      else if (pasajera(f) && i < (f.cod === '57014' || f.st === 429 ? 1 : 2) && Date.now() - ini < 12000 && hayCupo()) {
        const pide429 = r ? Number(r.headers.get('retry-after')) * 1000 : 0;
        await dormir(Math.min(Math.max(pide429 || 0, (i ? 2000 : 700) + Math.random() * 300), 5000));
        otra = !saliendo && navigator.onLine !== false && !cancelada(null, o);
      }
      if (!otra) {
        if (err) await dormir(300); // si era porque la página se iba, saliendo ya es true
        if (!cancelada(err, o)) { anotar(primera.t, primera.m, primera.d); fallo(); }
        if (err) throw err; return r;
      }
    }
  }

  // ---------- Recuperar: sesión ----------
  const cliente = () => { try { const c = w.CFX_NUBE_SB || (w.CFX_COLA && w.CFX_COLA.cliente && w.CFX_COLA.cliente()) || [w.App, w.Api, w.LC].map((x) => x && x.sb).find(Boolean); return c && c.auth ? c : null; } catch (e) { return null; } };
  let renovando = null, tRenovar = 0;
  // Token nuevo o ''. Solo si hay una sesión en este teléfono; varias consultas a la vez esperan la misma renovación.
  function renovar() {
    if (renovando) return renovando;
    const c = cliente(); if (!c || Date.now() - tRenovar < 20000) return Promise.resolve('');
    renovando = Promise.race([dormir(8000).then(() => ''), (async () => { // tope: si la app consulta desde su aviso de sesión, supabase espera a la app y la app a supabase
      try {
        const g = await c.auth.getSession(); if (!(g.data && g.data.session)) return '';
        const { data, error } = await c.auth.refreshSession();
        if (data && data.session) return data.session.access_token;
        if (error && error.status >= 400 && error.status < 500 && error.status !== 429) sesionTerminada();
      } catch (e) { /* sin red: se intenta después */ }
      return '';
    })()]).then((t) => { tRenovar = Date.now(); renovando = null; return t; });
    return renovando;
  }
  const sesionTerminada = () => setTimeout(() => {
    if ([...d.querySelectorAll('input[type=password]')].some(visible)) return; // ya está en el ingreso
    aviso('sesion', 'Tu sesión terminó. Vuelve a entrar para seguir.', 'Entrar', () => location.reload());
  }, 1500);

  // ---------- Recuperar: escribir sin saber si quedó ----------
  const PLATA = /pago|pagar|cobr|venta|vender|vend|caja|cierre|abon|fiad|cuota|boleta|factura|giftcard|cupon|comprobante|stock|inventario|pedido|mp_|flow_|suscri|saldo|membresia|canjear|devuelto|devoluc|gasto|movimiento|arriendo|extension|_corte/;
  const dudosa = (s, f) => s.tipo === 'base' && PLATA.test(s.que) && !/\/cfx_op$/.test(s.que) && (f.red || (!f.cod && [408, 502, 504, 520, 522, 524].includes(f.st)));
  function avisarDuda() {
    const lleno = formulario();
    aviso('duda', 'No alcanzamos a confirmar si quedó guardado. Revisa antes de hacerlo de nuevo.', lleno ? 'Entendido' : 'Revisar', () => { if (!lleno) reiniciar(); });
  }

  const conToken = (a, o, tk) => { const h = new Headers((o && o.headers) || {}); h.set('Authorization', 'Bearer ' + tk); return [a, Object.assign({}, o, { headers: h })]; };
  if (f0) w.fetch = function (a, o) {
    const yoMismo = this, args = arguments; let s = null, metodo = 'GET', lee = false, on = false;
    try {
      s = servicio(typeof a === 'string' ? a : (a && (a.url || a.href)) || '');
      if (s) {
        metodo = String((o && o.method) || (a && a.method) || 'GET').toUpperCase(); on = navigator.onLine !== false; lee = soloLee(s, metodo);
        // Se puede repetir solo si la dirección y lo enviado se pueden volver a usar tal cual.
        if (activo === true && lee && on && !(a instanceof Request) && (!o || o.body == null || typeof o.body === 'string')) {
          vuelo++; const fin = () => { vuelo--; tResp = Date.now(); };
          const p = insistir((tk) => f0.apply(yoMismo, tk ? conToken(a, o, tk) : args), s, metodo, o);
          p.then(fin, fin); return p;
        }
      }
    } catch (e) { /* mirar nunca cambia la consulta */ }
    const p = f0.apply(this, arguments);
    try {
      if (s) {
        vuelo++; if (!lee) escribiendo++;
        const fin = () => { vuelo--; if (!lee) escribiendo--; tResp = Date.now(); };
        p.then(fin, fin);
        p.then((r) => {
          if (r && r.status >= 400) leerError(s, metodo, r.clone()).then((f) => {
            if (!f) return;
            anotar(f.t, f.m, f.d);
            if (activo !== true) return;
            if (s.refresco && f.st < 500 && f.st !== 429) sesionTerminada(); else if (f.vencida) renovar(); // no se repite, pero al tocar de nuevo ya resulta
            if (!lee && dudosa(s, f)) avisarDuda();
          }).catch(() => {});
        }, (e) => {
          if (cancelada(e, o) || !on) return;
          setTimeout(() => { // 300 ms: si era porque la página se iba, saliendo ya es true
            if (saliendo) return;
            const f = deRed(s, metodo); if (navigator.onLine !== false) anotar(f.t, f.m, f.d);
            if (activo === true && !lee && dudosa(s, f)) avisarDuda();
          }, 300);
        });
      }
    } catch (e) { /* mirar nunca cambia la consulta */ }
    return p;
  };

  // ---------- Recuperar: pantalla ----------
  const visible = (x) => !!(x.offsetWidth || x.getBoundingClientRect().width) && getComputedStyle(x).visibility !== 'hidden';
  const json = (k) => { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  // Freno: cuántas veces van de esto en 10 minutos (1 = la primera). Sin dónde anotarlo → 99: nada automático, así nunca hay recargas sin fin.
  function paso(k) {
    try {
      const a = json(KF) || {}, x = a[k], sigue = x && Date.now() - x.t < 600000;
      a[k] = { t: sigue ? x.t : Date.now(), n: sigue ? x.n + 1 : 1 };
      sessionStorage.setItem(KF, JSON.stringify(a)); return a[k].n;
    } catch (e) { return 99; }
  }
  // ¿Hay algo a medio llenar? Cualquier campo que la persona tocó, sigue a la vista y tiene algo.
  const tocados = new Set();
  d.addEventListener('input', (e) => { const x = e.target; if (x && x.type !== 'search') tocados.add(x); }, true);
  function formulario() {
    for (const x of tocados) if (!x.isConnected) tocados.delete(x);
    return [...tocados].some((x) => visible(x) && (/^(checkbox|radio)$/.test(x.type) || String(x.isContentEditable ? x.textContent : x.value || '').trim()));
  }
  // Vuelve a pintar la pantalla actual (las apps la arman al cambiar el #).
  const reiniciar = () => { try { w.dispatchEvent(new HashChangeEvent('hashchange', { oldURL: location.href, newURL: location.href })); } catch (e) { /* nada */ } };
  // Bota la copia guardada de la app (no las fotos ni los mapas, ni 'cfx-offline', ni la sesión) y recarga. Primero mira que el servidor responda:
  //   sin eso, borrar la copia dejaría la app sin abrir. solo = nadie lo pidió: 1 vez cada 10 min y nunca con algo a medio hacer.
  async function recargarLimpio(solo, archivo) {
    try {
      const vivo = await Promise.race([f0.call(w, RAIZ + 'version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.ok), dormir(8000)]);
      if (!vivo || escribiendo || (solo && (formulario() || paso('recarga') !== 1))) return false;
      if (archivo) await Promise.race([f0.call(w, archivo, { cache: 'reload' }).catch(() => 0), dormir(5000)]);
      if (w.caches) for (const k of await caches.keys()) {
        if (/foto|imagen|tesela/.test(k)) continue;
        if (/meta/.test(k)) await (await caches.open(k)).delete(RAIZ + 'actual'); else await caches.delete(k);
      }
      if (escribiendo || (solo && formulario())) return false;
      guardar(); location.reload(); return true;
    } catch (e) { return false; }
  }

  const COLOR = 'background:var(--cfx-tarjeta,#fff);color:var(--cfx-texto,#111827);font:500 15px/1.4 var(--cfx-letra,system-ui,sans-serif);';
  const BOTON = 'min-height:44px;padding:0 16px;border:0;border-radius:12px;background:var(--brand,#2563eb);color:var(--brand-ink,#fff);font:700 15px var(--cfx-letra,system-ui,sans-serif);cursor:pointer;';
  const nodo = (tag, estilo, texto) => { const x = d.createElement(tag); x.style.cssText = estilo; if (texto) x.textContent = texto; return x; };
  const boton = (texto, fn) => { const b = nodo('button', BOTON, texto); b.type = 'button'; b.onclick = fn; return b; };
  let barra = null;
  // Aviso simple arriba, con un botón y ✕. Uno a la vez; dentro del diálogo abierto si lo hay (fuera de él no se podría tocar).
  function aviso(k, texto, bt, fn) {
    try {
      if (barra && barra.isConnected) { if (barra.dataset.k === k) return; barra.remove(); }
      const alto = (w.CFX_FIJO && w.CFX_FIJO.arriba && w.CFX_FIJO.arriba()) || 0;
      barra = nodo('div', COLOR + 'position:fixed;left:12px;right:12px;top:' + (Math.max(0, alto) + 8) + 'px;margin:0 auto;max-width:460px;box-sizing:border-box;z-index:2147482500;display:flex;flex-wrap:wrap;align-items:center;gap:8px;' +
        'padding:12px;border:1px solid var(--cfx-borde,#dce3ea);border-radius:16px;box-shadow:0 10px 30px -10px rgba(0,0,0,.5)');
      barra.id = 'cfxRec'; barra.dataset.k = k; barra.setAttribute('role', 'alert');
      const x = nodo('button', 'width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar');
      const este = barra; x.onclick = () => este.remove();
      barra.append(nodo('span', 'flex:1 1 180px;min-width:0', texto), boton(bt, () => { este.remove(); fn(); }), x);
      ([...d.querySelectorAll('dialog[open]')].pop() || d.body || d.documentElement).appendChild(barra);
    } catch (e) { /* avisar nunca rompe la app */ }
  }
  // Nada que mostrar: mensaje a pantalla completa. Va en <html>, por si es el <body> el que se vacía.
  function pantalla() {
    if (d.getElementById('cfxRecP')) return;
    const p = nodo('div', COLOR + 'background:var(--cfx-fondo,#fff);position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center'); p.id = 'cfxRecP'; p.setAttribute('role', 'alert');
    const t = nodo('p', 'margin:0;max-width:320px', 'No pudimos mostrar esta pantalla. Lo que ya guardaste sigue ahí.');
    const b = boton('Reintentar', async () => {
      b.disabled = true; b.textContent = 'Reintentando…'; reiniciar(); await dormir(1500);
      if (!vacia()) { p.remove(); return; }
      if (await recargarLimpio(false)) return;
      t.textContent = 'Todavía no hay respuesta. Revisa tu internet y prueba de nuevo.'; b.disabled = false; b.textContent = 'Reintentar';
    });
    p.append(t, b); d.documentElement.appendChild(p);
  }

  // Un archivo de la app no cargó al abrir → limpiar y recargar 1 vez. true = quedó anotado en espera de saber si se arregla.
  let fallaron = 0;
  function archivoMalo(u, q) {
    try {
      if (activo !== true || d.readyState === 'complete' || new URL(u, location.href).origin !== location.origin) return false;
      fallaron++; anotar(q.t, q.m, q.d, { espera: 60000 });
      const l = (json(KP) || []).filter((x) => x.m !== q.m).concat({ t: q.t, m: limpio(q.m).trim().slice(0, 300), d: limpio(q.d).slice(0, 600) }).slice(-10);
      try { sessionStorage.setItem(KP, JSON.stringify(l)); } catch (e) { /* nada */ }
      if (fallaron === 1) setTimeout(async () => {
        if (await recargarLimpio(true, u)) return;
        cerrarPendientes(false);
        aviso('archivo', 'Una parte de la app no cargó.', 'Reintentar', async () => { if (!(await recargarLimpio(false, u))) aviso('archivo2', 'Todavía no hay respuesta. Revisa tu internet y prueba de nuevo.', 'Entendido', () => {}); });
      }, 300);
      return true;
    } catch (e) { return false; }
  }
  function cerrarPendientes(si) { const l = json(KP) || []; try { sessionStorage.removeItem(KP); } catch (e) { /* nada */ } l.forEach((q) => resolver(q, si)); }

  // Una parte de la pantalla quedó "cargando" para siempre después de un error: mismo círculo a la vista, sin nada viajando.
  let tParte = 0, otraFalla = false;
  const cargando = () => [...d.querySelectorAll('.spin,.spinner,.cfx-esq')].filter((x) => !x.closest('button') && visible(x));
  const quieta = () => vuelo === 0 && Date.now() - tResp > 2500;
  function fallo() {
    if (activo !== true) return;
    if (!tBlanco) vigilar(); // un error al tocar un botón también puede vaciar la pantalla, sin cambiar de página
    if (tParte) { otraFalla = true; return; } // falló algo más mientras se miraba: al terminar se vuelve a mirar
    otraFalla = false;
    const fin = () => { tParte = 0; if (otraFalla) fallo(); };
    tParte = setTimeout(() => {
      const antes = quieta() ? cargando() : [];
      if (!antes.length) { fin(); return; }
      tParte = setTimeout(() => { const siguen = quieta() ? cargando().filter((x) => antes.includes(x)) : []; if (siguen.length) levantarParte(siguen); fin(); }, 3000);
    }, 5000);
  }
  function levantarParte(l) {
    const pg = pagina(), q = { t: 'js', m: 'Una parte de la pantalla no terminó de cargar', d: pg };
    anotar(q.t, q.m, q.d, { espera: 30000 });
    if (formulario() || d.querySelector('dialog[open]') || paso('parte:' + pg) !== 1) { resolver(q, false); cambiarPorBoton(l); return; }
    reiniciar();
    setTimeout(() => { const siguen = cargando(); resolver(q, !siguen.length); if (siguen.length) cambiarPorBoton(siguen); }, 5000);
  }
  const cambiarPorBoton = (l) => l.forEach((x) => {
    if (x.nextElementSibling && x.nextElementSibling.dataset.cfxRec) return;
    const c = nodo('div', 'display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px;text-align:center;color:var(--cfx-texto,inherit)'); c.dataset.cfxRec = '1';
    c.append(nodo('span', '', 'Esta parte no cargó.'), boton('Reintentar', () => { reiniciar(); setTimeout(() => { if (c.isConnected && visible(c) && !formulario()) recargarLimpio(false); }, 2500); }));
    x.style.display = 'none'; x.after(c);
  });

  // Página en blanco: pasados 8 s de abrir, cambiar de pantalla, un error o volver a la app no hay nada que ver (ni texto, ni campos, ni imágenes).
  let tBlanco = 0;
  const vacia = () => {
    const b = d.body; if (!b) return true;
    if (b.innerText.trim()) return false;
    // Lo que flota y es chico (la campana, el ✨ del Asistente, la barrita de carga) sigue ahí aunque la pantalla se haya ido: no cuenta.
    const flota = (x) => { let h = x; while (h.parentElement && h.parentElement !== b) h = h.parentElement; const c = h.getBoundingClientRect(); return getComputedStyle(h).position === 'fixed' && c.width * c.height < w.innerWidth * w.innerHeight / 4; };
    return ![...b.querySelectorAll('img,svg,canvas,video,iframe,input,button,.cfx-esq')].some((x) => (x.offsetWidth || x.getBoundingClientRect().width) && !flota(x));
  };
  const vigilar = () => { clearTimeout(tBlanco); tBlanco = setTimeout(() => { tBlanco = 0; if (d.visibilityState === 'visible' && d.documentElement.style.visibility !== 'hidden' && vacia()) {
    const q = { t: 'blanco', m: 'La página quedó en blanco', d: pagina() };
    anotar(q.t, q.m, q.d, activo === true ? { espera: 60000 } : null);
    if (activo === true) levantar(q);
  } }, 8000); };
  // En blanco: 1) se vuelve a pintar la pantalla · 2) se recarga limpia · 3) mensaje con "Reintentar".
  async function levantar(q) {
    const n = paso('blanco');
    if (n === 1) { reiniciar(); await dormir(3000); if (!vacia()) { resolver(q, true); return; } paso('blanco'); }
    if (n <= 2) { try { sessionStorage.setItem(KP, JSON.stringify([q])); } catch (e) { /* nada */ } if (await recargarLimpio(true)) return; cerrarPendientes(false); }
    resolver(q, false); pantalla();
  }
  w.addEventListener('load', vigilar); w.addEventListener('hashchange', vigilar);
  try { new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (e.duration > 3000) anotar('pegada', 'La página se congeló más de 3 segundos', pagina()); })).observe({ type: 'longtask', buffered: true }); } catch (e) { /* Safari y Firefox no lo miden */ }

  w.addEventListener('pagehide', () => { if (tGuardar) guardar(); saliendo = true; });
  w.addEventListener('pageshow', () => { saliendo = false; });
  w.addEventListener('online', () => { if (activo === null) preguntar(); else enviar(); });
  d.addEventListener('visibilitychange', () => { if (d.visibilityState === 'hidden') { if (tGuardar) guardar(); enviar(); } else if (activo === true && !tBlanco) vigilar(); });
  w.addEventListener('load', () => setTimeout(preguntar, 2000));
  // Después de recargar por un problema: ¿quedó bien?
  if (json(KP)) w.addEventListener('load', () => {
    const ver = (ultima) => { if (fallaron || !json(KP) || d.visibilityState !== 'visible') return; if (!vacia()) cerrarPendientes(true); else if (!ultima) setTimeout(ver, 4000, true); else cerrarPendientes(false); };
    setTimeout(ver, 3000, false);
  });

  w.CFX_ERRORES = { anotar: (t, m, x) => anotar(t, m, x), falla, enviar, limpio, activo: () => activo === true, pendientes: () => cola.map((x) => Object.assign({}, x)) };
})();
