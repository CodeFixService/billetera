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
   API: CFX_ERRORES.anotar(tipo, mensaje, donde) · .activo() · .enviar() · .pendientes() · .limpio(texto) */
(function () {
  'use strict';
  if (window.CFX_ERRORES) return;
  const w = window, d = document, f0 = w.fetch, K = 'cfx-err-cola', KA = 'cfx-err-on', KY = 'cfx-err-yo', MAX = 40, LOTE = 20;
  const RUIDO = /ResizeObserver loop|^Script error\.?$|Failed to fetch|NetworkError|Load failed|AbortError|aborted|cancelad|extension:\/\/|Non-Error promise rejection|Sin internet|offline/i;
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
  function anotar(tipo, mensaje, donde) {
    try {
      const m = limpio(mensaje).trim().slice(0, 300), dd = limpio(donde).slice(0, 600), ahora = Date.now();
      if (activo === false || !m || local() || saliendo) return false;
      const l1 = dd.split('\n')[0], x = cola.find((q) => q.t === tipo && q.m === m && q.d.split('\n')[0] === l1);
      if (x) { x.n = Math.min(x.n + 1, 1000); x.u = ahora; if (!tGuardar) tGuardar = setTimeout(guardar, 1000); } // repetido: no se escribe en cada vuelta
      else {
        if (cola.length >= MAX) return false;
        const cfg = conf();
        cola.push({ t: tipo, m, d: dd, p: pagina(), b: navegador().slice(0, 120), v: String((cfg && cfg.VERSION) || (w.Core && w.Core.version) || '').slice(0, 20), n: 1, u: ahora });
        guardar();
      }
      pronto(3000);
      return true;
    } catch (e) { return false; /* capturar nunca rompe la app */ }
  }

  // ---------- Envío ----------
  const pronto = (ms) => { if (!tEnviar) tEnviar = setTimeout(() => { tEnviar = 0; enviar(); }, ms); };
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
    if (enviando || activo !== true || !cola.length || !cfg || !f0 || local() || navigator.onLine === false) return false;
    enviando = true; let ok = false;
    try {
      const lote = cola.slice(0, LOTE).map((x) => ({ x, n: x.n }));
      const envio = { p_lote: lote.map((q) => ({ t: q.x.t, m: q.x.m, d: q.x.d, p: q.x.p, b: q.x.b, v: q.x.v, n: q.n, u: q.x.u, y: yo })) }, tk = sesion(cfg);
      let r = await rpc(cfg, 'cfx_error_lote', envio, tk);
      if (tk && (r.status === 401 || r.status === 403)) r = await rpc(cfg, 'cfx_error_lote', envio); // sesión vencida o cerrada: igual llega, sin cuenta
      ok = r.ok;
      // Solo sale del teléfono lo que la base confirmó; lo que se repitió mientras viajaba sigue en la cola.
      if (ok) { lote.forEach((q) => { q.x.n -= q.n; }); cola = cola.filter((x) => x.n > 0); guardar(); }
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
      if (/^(SCRIPT|LINK)$/.test(el.tagName) && u && navigator.onLine !== false && !/extension:\/\//.test(u) && (el.tagName === 'SCRIPT' || /stylesheet/.test(el.rel))) anotar('recurso', 'No cargó ' + corto(u), corto(u));
      return;
    }
    const lugar = corto(e.filename) + ':' + (e.lineno || 0) + ':' + (e.colno || 0), pila = e.error && e.error.stack ? '\n' + e.error.stack : '';
    if (e.message && !RUIDO.test(e.message) && !RUIDO.test(lugar + pila)) anotar('js', e.message, lugar + pila);
  }, true);
  w.addEventListener('unhandledrejection', (e) => {
    const r = e && e.reason, m = r && r.message ? r.message : (typeof r === 'string' ? r : ''), p = r && r.stack ? String(r.stack) : 'promesa';
    if (m && !(r && r.code === 'P0001') && !RUIDO.test(m) && !RUIDO.test(p)) anotar('promesa', m, p);
  });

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
  async function revisar(s, metodo, r) {
    let j = null;
    try { j = JSON.parse((await r.text()).slice(0, 4000)); } catch (e) { /* no era JSON */ }
    const cod = String((j && (j.code || j.error_code || j.statusCode)) || ''), msg = (j && (j.message || j.msg || j.error_description || j.error)) || '';
    if (cod === 'P0001' || cod === 'PGRST116') return;
    if (s.tipo === 'sesion' && r.status < 500 && !s.refresco) return; // clave mal escrita, correo ya usado…
    anotar(s.tipo, r.status + (cod ? ' · ' + cod : '') + ' · ' + (typeof msg === 'string' && msg ? msg : 'sin detalle'), metodo + ' ' + s.que);
  }
  if (f0) w.fetch = function (a, o) {
    const p = f0.apply(this, arguments);
    try {
      const s = servicio(typeof a === 'string' ? a : (a && (a.url || a.href)) || '');
      if (s) {
        const metodo = String((o && o.method) || (a && a.method) || 'GET').toUpperCase();
        p.then((r) => { if (r && r.status >= 400) revisar(s, metodo, r.clone()).catch(() => {}); },
          (e) => { if (navigator.onLine !== false && !(e && e.name === 'AbortError')) setTimeout(() => anotar('red', 'La consulta no llegó al servidor', metodo + ' ' + s.que), 300); }); // 300 ms: si era porque la página se iba, saliendo ya es true
      }
    } catch (e) { /* mirar nunca cambia la consulta */ }
    return p;
  };

  // Página en blanco: pasados 8 s de abrir o cambiar de pantalla no hay nada que ver (ni texto, ni campos, ni imágenes).
  let tBlanco = 0;
  const vacia = () => {
    const b = d.body; if (!b) return true;
    if (b.innerText.trim()) return false;
    return ![...b.querySelectorAll('img,svg,canvas,video,iframe,input,button,.cfx-esq')].some((x) => x.offsetWidth || x.getBoundingClientRect().width);
  };
  const vigilar = () => { clearTimeout(tBlanco); tBlanco = setTimeout(() => { if (d.visibilityState === 'visible' && d.documentElement.style.visibility !== 'hidden' && vacia()) anotar('blanco', 'La página quedó en blanco', pagina()); }, 8000); };
  w.addEventListener('load', vigilar); w.addEventListener('hashchange', vigilar);
  try { new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (e.duration > 3000) anotar('pegada', 'La página se congeló más de 3 segundos', pagina()); })).observe({ type: 'longtask', buffered: true }); } catch (e) { /* Safari y Firefox no lo miden */ }

  w.addEventListener('pagehide', () => { if (tGuardar) guardar(); saliendo = true; });
  w.addEventListener('pageshow', () => { saliendo = false; });
  w.addEventListener('online', () => { if (activo === null) preguntar(); else enviar(); });
  d.addEventListener('visibilitychange', () => { if (d.visibilityState === 'hidden') { if (tGuardar) guardar(); enviar(); } });
  w.addEventListener('load', () => setTimeout(preguntar, 2000));

  w.CFX_ERRORES = { anotar, enviar, limpio, activo: () => activo === true, pendientes: () => cola.map((x) => Object.assign({}, x)) };
})();
