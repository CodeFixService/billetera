/* CodeFix · Núcleo · 🧠 CFX_IA (G208, bloques 1-3) · Motor de inteligencia UNIVERSAL. Mismo archivo en cada app (módulo 'ia', llega APAGADO).
   Corre en el teléfono de quien lo usa (sin servidores ni cuentas nuevas, gratis). Nada se guarda solo: siempre se aprieta Guardar.
   1) 🧩 ACCIONES · CFX_IA.acciones() = las que registran los módulos + AUTOMÁTICAS: cada opción del ☰ Más / Ajustes (CFX_MENU, CFX_AJUSTES)
      y cada botón de la barra de abajo. Módulo nuevo en el Más = la IA ya lo puede usar, sin código.
        CFX_IA.registrar({ k, t, d, frases: ['anotar fiado', …], cat, hacer: async (datos, ctx) => … })   // acción con datos (opcional)
        CFX_IA.hacer(k, datos)  → abre la opción y LLENA SOLA los campos VACÍOS que aparezcan (fecha, hora, monto, teléfono, correo, RUT, patente, nombre).
   2) 💬 ENTENDER · CFX_IA.entender(texto) → { intencion: { k, t, score }, alternativas, datos, pregunta }
        CFX_IA.extraer(texto) → { fecha, hora, monto, montos, telefono, correo, rut, patente, porcentaje, cantidad, nombre } (español de Chile:
        "mañana a las 5", "el viernes", "25/12", "5 lucas", "$12.500", "+56 9…", RUT con dígito verificador, patentes BBBB12 y AB1234).
        Reglas propias (sinónimos chilenos, tildes, errores de una letra) + 🧠 IA avanzada opcional (modelo multilingüe en el teléfono con
        Transformers.js; ~120 MB una sola vez, por wifi, solo si la persona la activa). Sin ella funciona igual.
   3) 📸 FOTO → DATOS · CFX_IA.foto(file, { tipo: 'auto'|'cuaderno'|'boleta'|'patente'|'producto', alAvance }) → { tipo, texto, datos, lineas, total }
        OCR con Tesseract.js en el teléfono (la foto no se sube). Cuaderno de fiados → [{ nombre, monto, abono }] · boleta → total, RUT, folio, fecha ·
        patente · producto → [{ nombre, precio }]. La app puede usar el resultado: CFX_IA.al('foto:cuaderno', (r) => …) → botón "Usar en la app".
   4) 🔎 BUSCAR (G209) · CFX_IA.buscar(texto) → filas de tus datos (clientes, productos…) con las fuentes del 🔎 buscador; tolera 1 letra mal.
   5) ☀️ COACH (G209) · CFX_IA.coach() → consejos del día (Análisis nocturno, cfx_ia_coach). La hoja los muestra al abrir sin texto: Abrir · WhatsApp · Listo (hasta mañana).
   6) 💬 CHAT (G209) · CFX_IA.conversar(texto) → un turno con contexto ("y a Pedro también", "lo mismo mañana", "¿qué puedes hacer?"). La hoja es una conversación
      (burbujas tú/asistente; últimos 20 en sessionStorage). CFX_IA.historial() · CFX_IA.olvidar().
   UI: CFX_IA.abrir({ texto }) → hoja 🧠 Asistente (escribir, 🎤 dictar, 📸 foto). También sale en el 🔎 buscador del inicio, en el ☰ Más (🧠 Inteligencia)
       y en el ✨ botón flotante (G211 b, ayuda.js: se mueve, se agranda/achica, se quita y se vuelve a poner en ☰ Más → Botón flotante).
   IA avanzada: transformers.min.js (trae onnxruntime adentro; transformers.web.min.js es para bundlers y falla en el navegador).
   Eventos: 'cfx-ia-datos' (detail: { k, datos, texto }) al abrir una opción con datos, para que cualquier módulo los use. */
(function () {
  'use strict';
  if (window.CFX_IA && !window.CFX_IA.cargador) return;
  const PEND = (window.CFX_IA && window.CFX_IA._pend) || [];
  const IC = (e, n, c) => (window.CodeFixIconos ? window.CodeFixIconos.ic(n, c) : e);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const aviso = (t) => (window.CFX_AVISO ? window.CFX_AVISO(t, { tipo: 'ok' }) : window.CFX_DIALOGO ? window.CFX_DIALOGO.avisar(t) : console.log(t));
  const pesos = (n) => '$' + Math.round(Number(n) || 0).toLocaleString('es-CL');

  // ---------- Texto ----------
  const norm = (s) => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]*>/g, ' ');
  const PARADAS = new Set(('a al algo algun alguna ante con contra de del desde donde el ella en entre era es esa ese eso esta este esto fue ha hay la las le les lo los me mi mis muy ' +
    'nos o para pero por que se si sin sobre su sus te ti tu tus un una unas uno unos y ya yo quiero quisiera necesito puedo podria favor porfa porfavor hola ' +
    'dame ver veo mira como cual cuales mas menos hacer hago tengo tiene tienen voy vamos ir abrir abre ensename muestrame mostrar quien quienes cuanto cuanta cuantos cuantas').split(' '));
  // Sinónimos (Chile) → concepto. Se aplican a lo que escribe la persona y al texto de cada acción.
  const SIN = {};
  Object.entries({
    caja: 'caja efectivo cuadrar cuadratura cierre turno arqueo',
    cobrar: 'cobrar cobro cobros cobranza deben debe debo deuda deudas deudor deudores fiado fiados fiar fio moroso morosos atrasado atrasados',
    abono: 'abono abonos abonar pago pagos pagar pague pago parcial',
    vender: 'vender venta ventas vendi vendido boleta boletas facturar',
    reservar: 'reservar reserva reservas cita citas agendar agenda agendo agende turno',
    cliente: 'cliente clientes comprador compradores gente persona personas',
    producto: 'producto productos stock inventario repuesto repuestos mercaderia articulo articulos bodega',
    promo: 'promo promos promocion promociones oferta ofertas descuento descuentos cupon cupones rebaja liquidacion',
    numeros: 'estadistica estadisticas numeros reporte reportes ganancia ganancias resumen gane ganado ingresos informe',
    regalo: 'giftcard giftcards gift regalo regalos tarjeta',
    plan: 'plan premium pro modulo modulos suscripcion',
    horario: 'horario horarios atencion apertura',
    equipo: 'equipo trabajador trabajadores barbero barberos mecanico mecanicos empleado empleados vendedor vendedores',
    redes: 'redes instagram tiktok facebook whatsapp wsp',
    estacionamiento: 'estacionamiento estacionamientos parking auto autos patente patentes arriendo arriendos',
    gasto: 'gasto gastos luz agua arriendo sueldo sueldos proveedor proveedores cuenta cuentas',
    contador: 'contador contadora sii impuestos',
    mensaje: 'mensaje mensajes chat escribir conversar',
    servicio: 'servicio servicios precio precios corte cortes arreglo arreglos mantencion',
    foto: 'foto fotos imagen escanear escaneo leer camara'
  }).forEach(([c, ws]) => ws.split(' ').forEach((w) => { SIN[w] = c; }));
  const raiz = (w) => (w.length > 5 && /es$/.test(w) ? w.slice(0, -2) : w.length > 4 && /s$/.test(w) ? w.slice(0, -1) : w);
  function grupos(s) {  // cada palabra útil → [palabra, #concepto?]
    const out = [];
    norm(s).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).forEach((w) => {
      if (!w || w.length < 2 || PARADAS.has(w) || /^\d+$/.test(w)) return;
      const g = [raiz(w)], c = SIN[w] || SIN[raiz(w)]; if (c) g.push('#' + c);
      if (!out.some((x) => x[0] === g[0])) out.push(g);
    });
    return out;
  }
  const fichas = (s) => [].concat(...grupos(s));
  function lev1(a, b) {  // ¿a lo más 1 letra de diferencia?
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  const parecido = (q, w) => q === w ? 1 : q[0] === '#' || w[0] === '#' ? 0 : (q.length >= 5 && w.length >= 5 && (q.startsWith(w.slice(0, 5)) || w.startsWith(q.slice(0, 5)))) ? 0.8 : (q.length >= 5 && lev1(q, w)) ? 0.75 : 0;

  // ---------- 1) Acciones ----------
  const PROPIAS = [];
  const OYENTES = {};
  function registrar(a) { [].concat(a || []).forEach((x) => { if (!x || !x.k || !x.t) return; const i = PROPIAS.findIndex((y) => y.k === x.k); if (i >= 0) PROPIAS.splice(i, 1); PROPIAS.push(x); }); }
  PEND.forEach((p) => { if (p[0] === 'registrar') registrar(p[1]); else if (p[0] === 'al') (OYENTES[p[1]] = OYENTES[p[1]] || []).push(p[2]); });
  const limpio = (s) => String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/[^\p{L}\p{N}$%.,:;!?¿¡()'"/+\- ]/gu, ' ').replace(/\s+/g, ' ').trim();
  function acciones() {
    const out = [], vistos = new Set();
    const push = (x) => { const t = limpio(x.t); if (!t) return; const n = norm(t); if (vistos.has(n) || /^(salir|cerrar sesion)$/.test(n)) return; vistos.add(n); x.t = t; out.push(x); };
    PROPIAS.forEach((a) => push(Object.assign({ origen: 'modulo' }, a)));
    // ☰ Más y Ajustes armados (núcleo ayuda.js los anota en CFX_BUSCAR_REG con sus opciones y cómo abrirlas)
    (window.CFX_BUSCAR_REG || []).filter((r) => r.el && r.el.isConnected).forEach((r) => (r.L() || []).forEach((s) => {
      if (!s || !s.t || s.k === 'salir' || s.k === 'ia') return;
      push({ k: 'm:' + s.k, t: s.t, d: s.d || '', g: s.grupo || '', origen: 'menu', abrir: () => r.abrir(s.k) });
    }));
    // Barra de abajo (y lo que pasó al ⋯ Más)
    const nav = document.querySelector('nav.cfx-barra');
    if (nav) [...nav.querySelectorAll(':scope > button, :scope > a')].concat(nav.cfxExtras || []).forEach((b, i) => {
      if (b.hidden || b.classList.contains('cfx-mas') || b.classList.contains('cfx-menu-app')) return;
      const t = limpio((b.getAttribute('aria-label') || b.textContent || '').replace(/\d+/g, '')); if (!t || /^m[aá]s$/i.test(t) || t === '+') return;
      push({ k: 'b:' + (b.dataset.v || b.dataset.r || b.dataset.k || b.dataset.tab || i), t, d: 'Pantalla', g: 'Pantalla', origen: 'barra', abrir: () => b.click() });
    });
    return out;
  }

  // ---------- 2) Extraer datos ----------
  const NUM = { un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, quince: 15, veinte: 20, treinta: 30, cuarenta: 40, cincuenta: 50, cien: 100 };
  const DIAS = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function rutOk(r) {
    const m = String(r).replace(/[.\s]/g, '').toUpperCase().match(/^(\d{7,8})-?([\dK])$/); if (!m) return null;
    let s = 0, f = 2; for (let i = m[1].length - 1; i >= 0; i--) { s += +m[1][i] * f; f = f === 7 ? 2 : f + 1; }
    const dv = 11 - (s % 11), c = dv === 11 ? '0' : dv === 10 ? 'K' : String(dv);
    return c === m[2] ? (+m[1]).toLocaleString('es-CL') + '-' + c : null;
  }
  function extraer(texto, hoy) {
    const H = hoy ? new Date(hoy) : new Date(), T = String(texto || ''), n = norm(T), D = {};
    // correo · teléfono · RUT · patente (antes que los montos, para no confundirlos)
    const co = T.match(/[\w.+-]+@[\w-]+\.[\w.]{2,}/); if (co) D.correo = co[0].toLowerCase();
    const te = T.replace(/[()\s-]/g, '').match(/(?:\+?56)?(9\d{8})(?!\d)/); if (te) D.telefono = '+56' + te[1];
    let sinRut = T;
    const ru = T.match(/\b\d{1,2}\.?\d{3}\.?\d{3}\s?-\s?[\dkK]\b/g) || [];
    for (const r of ru) { const v = rutOk(r); if (v) { D.rut = v; sinRut = sinRut.replace(r, ' '); break; } }
    const U = ' ' + norm(sinRut).toUpperCase() + ' ';
    const pa = U.match(/[^A-Z0-9]([B-DF-HJ-LPR-TV-Z]{2})[\s·.-]?([B-DF-HJ-LPR-TV-Z]{2})[\s·.-]?(\d{2})(?=[^A-Z0-9])/) || U.match(/[^A-Z0-9]([A-Z]{2})()[\s·.-]?(\d{4})(?=[^A-Z0-9])/);
    if (pa) { D.patente = pa[1] + pa[2] + pa[3]; sinRut = norm(sinRut).toUpperCase().replace(pa[0].slice(1), ' '); }
    // %
    const pc = n.match(/(\d{1,3})\s?(%|por ?ciento)/); if (pc) D.porcentaje = +pc[1];
    // fecha
    let f = null;
    if (/\bpasado manana\b/.test(n)) f = new Date(H.getFullYear(), H.getMonth(), H.getDate() + 2);
    else if (/\bmanana\b/.test(n) && !/\b(de|en|por|la) manana\b/.test(n.replace(/\bmanana en la manana\b/, 'manana'))) f = new Date(H.getFullYear(), H.getMonth(), H.getDate() + 1);
    else if (/\bmanana en la manana\b|\bmanana por la manana\b/.test(n)) f = new Date(H.getFullYear(), H.getMonth(), H.getDate() + 1);
    else if (/\bhoy\b/.test(n)) f = new Date(H.getFullYear(), H.getMonth(), H.getDate());
    else if (/\bayer\b/.test(n)) f = new Date(H.getFullYear(), H.getMonth(), H.getDate() - 1);
    if (!f) { const m = n.match(/\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/); if (m && +m[2] >= 1 && +m[2] <= 12 && +m[1] >= 1 && +m[1] <= 31) { let y = m[3] ? +m[3] : H.getFullYear(); if (y < 100) y += 2000; f = new Date(y, +m[2] - 1, +m[1]); if (!m[3] && f < new Date(H.getFullYear(), H.getMonth(), H.getDate() - 1)) f.setFullYear(y + 1); } }
    if (!f) { const m = n.match(new RegExp('\\b(\\d{1,2}) de (' + MESES.join('|') + ')(?: (?:de |del )?(\\d{4}))?')); if (m) { const y = m[3] ? +m[3] : H.getFullYear(); f = new Date(y, MESES.indexOf(m[2]), +m[1]); if (!m[3] && f < new Date(H.getFullYear(), H.getMonth(), H.getDate() - 1)) f.setFullYear(y + 1); } }
    if (!f) { const m = n.match(new RegExp('\\b(?:el |este |proximo |el proximo )?(' + DIAS.join('|') + ')\\b')); if (m) { const w = DIAS.indexOf(m[1]); let k = (w - H.getDay() + 7) % 7; if (k === 0 || /proximo/.test(m[0])) k = k || 7; f = new Date(H.getFullYear(), H.getMonth(), H.getDate() + k); } }
    if (!f) { const m = n.match(/\bel (\d{1,2})\b(?!\s*(?:de la|%|:|lucas?|mil|pesos))/); if (m && +m[1] >= 1 && +m[1] <= 31) { f = new Date(H.getFullYear(), H.getMonth(), +m[1]); if (f < new Date(H.getFullYear(), H.getMonth(), H.getDate())) f.setMonth(f.getMonth() + 1); } }
    if (f && !isNaN(f)) D.fecha = iso(f);
    // hora
    let h = null, mi = 0;
    const hm = n.match(/\b(\d{1,2})[:.h](\d{2})\s*(am|pm|hrs?|horas)?\b/);
    const al = n.match(/\b(?:a las|a la|las|tipo|como a las)\s+(\d{1,2}|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)(?:\s+y\s+(media|cuarto))?\s*(am|pm|de la manana|de la tarde|de la noche|hrs?)?\b/);
    const ap = n.match(/\b(\d{1,2})\s*(am|pm)\b/);
    if (hm && +hm[1] < 24 && +hm[2] < 60) { h = +hm[1]; mi = +hm[2]; if (hm[3] === 'pm' && h < 12) h += 12; }
    else if (al) { h = NUM[al[1]] || +al[1]; mi = al[2] === 'media' ? 30 : al[2] === 'cuarto' ? 15 : 0; const s = al[3] || ''; if (/pm|tarde|noche/.test(s) && h < 12) h += 12; else if (!s && h >= 1 && h <= 7) h += 12; }
    else if (ap) { h = +ap[1]; if (ap[2] === 'pm' && h < 12) h += 12; }
    else if (/\bmediodia\b/.test(n)) h = 12;
    if (h != null && h < 24) D.hora = String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0');
    // montos ($12.500 · 12.500 · 5 lucas · 5 mil · cinco lucas · 3k)
    const montos = [];
    let resto = (D.patente ? norm(sinRut) : n).replace(/\b\d{1,2}[:.h]\d{2}\b/g, ' ').replace(/\b\d{1,2}[/-]\d{1,2}([/-]\d{2,4})?\b/g, ' ').replace(/\b\d{1,3}\s?(%|por ?ciento)/g, ' ')
      .replace(/(?:\+?56)?\s?9\s?\d{4}\s?\d{4}/g, ' ').replace(/\b\d{1,2}\.?\d{3}\.?\d{3}\s?-\s?[\dk]\b/g, ' ');
    resto = resto.replace(/\$\s?(\d{1,3}(?:\.\d{3})+|\d+)(?:\s?(mil|lucas?|k))?/g, (x, a, b) => { montos.push(+a.replace(/\./g, '') * (b ? 1000 : 1)); return ' '; });
    resto = resto.replace(/\b(\d+(?:[.,]\d)?)\s?(mil|lucas?|k)\b/g, (x, a, b) => { montos.push(Math.round(+a.replace(',', '.') * 1000)); return ' '; });
    resto = resto.replace(/\b(un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|quince|veinte|treinta|cuarenta|cincuenta|cien)\s(mil|lucas?)\b/g, (x, a) => { montos.push(NUM[a] * 1000); return ' '; });
    resto = resto.replace(/\b(\d{1,3}(?:\.\d{3})+)\b/g, (x, a) => { montos.push(+a.replace(/\./g, '')); return ' '; });
    resto = resto.replace(/\b(\d{4,7})\s?(pesos|clp)?\b/g, (x, a) => { montos.push(+a); return ' '; });
    if (montos.length) { D.monto = montos[0]; if (montos.length > 1) D.montos = montos; }
    // cantidad (número suelto que no fue otra cosa)
    const ca = resto.replace(/\b(?:a las|las|el)\s+\d{1,2}\b/g, ' ').match(/\b(\d{1,3})\b/) || resto.match(/\b(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\b(?!\s(mil|lucas?))/);
    if (ca) D.cantidad = NUM[ca[1]] || +ca[1];
    // nombre ("para Juan", "a nombre de Ana Pérez", "cliente Pedro", "le debe Juan")
    const nm = T.match(/(?:a nombre de|para|cliente|de parte de|se llama|le fi[eé] a|me debe|le debe)\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)?)/) ||
      T.match(/\S\s+(?:de|a|con)\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)?)/);
    if (nm && !DIAS.includes(norm(nm[1]).split(' ')[0]) && !MESES.includes(norm(nm[1]).split(' ')[0])) D.nombre = nm[1].replace(/\s+(Hoy|Ma[ñn]ana|El|La|Los|Las|Por|Para|Con|De)$/, '');
    return D;
  }

  // ---------- 2) Entender ----------
  const PREGUNTA = /\?|^\s*¿|^\s*(que|cuanto|cuanta|cuantos|cuantas|como|donde|cuando|cual|cuales|quien|hay|tengo|puedo|se puede)\b/;
  let MODELO = null, EMB = null, EMBC = new Map();
  const MOD_ID = 'Xenova/paraphrase-multilingual-MiniLM-L12-v2', TF = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
  const quiereModelo = () => { try { return localStorage.getItem('cfx-ia-modelo') === '1'; } catch (e) { return false; } };
  const modelo = {
    get listo() { return !!EMB; },
    get cargando() { return !!MODELO && !EMB; },
    // Carga el modelo (1 vez; queda en la caché del navegador). alAvance(0..100).
    cargar(alAvance) {
      if (MODELO) return MODELO;
      try { localStorage.setItem('cfx-ia-modelo', '1'); } catch (e) { /* sin almacenamiento */ }
      let caido = '';   // sitio que no respondió (para el aviso)
      MODELO = import(TF).then(async (T) => {
        // Datos móviles: el modelo (~118 MB) se baja por trozos de 4 MB; si un trozo se corta se reintenta solo ese
        // trozo (no todo desde cero). Lo demás (archivos chicos, sondeos con Range) va directo con reintentos.
        const f0 = (T.env && T.env.fetch) || window.fetch.bind(window);
        const host = (u) => { try { return new URL(String(u && u.url || u)).host; } catch (x) { return ''; } };
        const espera = (i) => new Promise((r) => setTimeout(r, 1500 * (i + 1)));
        const corte = (u) => { caido = host(u) || caido; return new TypeError('Failed to fetch'); };
        const conRango = (op, r) => { const h = new Headers((op && op.headers) || undefined); if (r) h.set('Range', r); return h; };
        const reintenta = async (u, op, n) => {
          for (let i = 0; ; i++) {
            try { return await f0(u, op); } catch (e) { if (i >= n) throw corte(u); await espera(i); }
          }
        };
        if (T.env) T.env.fetch = async (u, op) => {
          const url = String(u && u.url || u);
          if (conRango(op).has('Range') || !/\.onnx(\?|$)/.test(url) || (op && op.method && op.method !== 'GET')) return reintenta(u, op, 3);
          const pr = await reintenta(url, { headers: conRango(op, 'bytes=0-0'), cache: 'no-store' }, 3);
          const tot = parseInt((pr.headers.get('content-range') || '').split('/')[1], 10);
          if (pr.status !== 206 || !tot) return pr.status === 200 ? pr : reintenta(u, op, 3);
          await pr.arrayBuffer().catch(() => {});
          const fin = pr.url || url;   // URL final (CDN de Hugging Face) para no pasar por la redirección en cada trozo
          const CH = 4 << 20; let pos = 0;
          const cuerpo = new ReadableStream({ async pull(c) {
            if (pos >= tot) { c.close(); return; }
            const hasta = Math.min(tot, pos + CH) - 1;
            for (let i = 0; ; i++) {
              const v = i < 2 ? fin : url;
              try {
                const r = await f0(v, { headers: conRango(op, 'bytes=' + pos + '-' + hasta), cache: 'no-store' });
                if (r.status !== 206) throw new Error('HTTP ' + r.status);
                const b = new Uint8Array(await r.arrayBuffer());
                if (b.length !== hasta - pos + 1) throw new Error('trozo incompleto');
                c.enqueue(b); pos = hasta + 1; return;
              } catch (e) { if (i >= 5) { c.error(corte(v)); return; } await espera(i); }
            }
          } });
          return new Response(cuerpo, { status: 200, headers: { 'content-length': String(tot), 'content-type': 'application/octet-stream' } });
        };
        const vistos = {};
        EMB = await T.pipeline('feature-extraction', MOD_ID, { dtype: 'q8', progress_callback: (p) => {
          if (!alAvance || !p || p.status !== 'progress' || !p.total) return; vistos[p.file] = [p.loaded, p.total];
          const v = Object.values(vistos), a = v.reduce((s, x) => s + x[0], 0), b = v.reduce((s, x) => s + x[1], 0); alAvance(Math.round(a / Math.max(1, b) * 100)); } });
        return EMB;
      }).catch((e) => {
        MODELO = null; EMB = null;
        const m = String((e && e.message) || e);
        const red = navigator.onLine === false ? 'Estás sin internet.' : /fetch|network|load failed/i.test(m)
          ? 'Se cortó la descarga' + (caido ? ' desde ' + caido : '') + '. Prueba con wifi y, si usas bloqueador de anuncios o DNS privado, permite huggingface.co, hf.co y cdn.jsdelivr.net.' : '';
        throw new Error('No se pudo cargar la IA avanzada. ' + (red || '(' + m + ').') + ' Sigue funcionando con la IA básica.');
      });
      return MODELO;
    },
    apagar() { try { localStorage.removeItem('cfx-ia-modelo'); } catch (e) { /* nada */ } MODELO = null; EMB = null; EMBC = new Map(); }
  };
  async function vec(t) {
    if (EMBC.has(t)) return EMBC.get(t);
    const r = await EMB(t, { pooling: 'mean', normalize: true }); const v = Array.from(r.data); EMBC.set(t, v); if (EMBC.size > 600) EMBC.delete(EMBC.keys().next().value); return v;
  }
  const coseno = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
  async function entender(texto, o) {
    o = o || {};
    const A = (o.acciones || acciones()), Q = grupos(texto), datos = extraer(texto, o.hoy);
    // idf: lo raro pesa más
    const docs = A.map((a) => { const t = fichas([a.t, (a.frases || []).join(' ')].join(' ')); return { a, w: new Set(t.concat(fichas([a.d, a.g].join(' ')))), t: new Set(t) }; });
    const df = {}; docs.forEach((x) => x.w.forEach((w) => { df[w] = (df[w] || 0) + 1; }));
    const idf = (w) => Math.log(1 + (docs.length + 1) / ((df[w] || 0) + 1));
    // Cada palabra pesa lo que su forma más rara; la que no sale en ninguna opción (ej. "plata") pesa poco.
    const peso = (g) => (g.some((q) => df[q]) ? Math.max(...g.filter((q) => df[q]).map(idf)) : 0.3 * idf(g[0]));
    const tot = Q.reduce((s, g) => s + peso(g), 0) || 1;
    let L = docs.map((x) => {
      let s = 0, enT = 0;
      // Palabra en el título (o en sus frases) vale 1; en la descripción, 0.6.
      Q.forEach((g) => { let best = 0; g.forEach((q) => x.w.forEach((w) => { const p = parecido(q, w) * (x.t.has(w) ? 1 : 0.6); if (p > best) best = p; })); s += best * peso(g); if (best >= 0.75) enT++; });
      return { a: x.a, lex: Math.min(1, s / tot * (enT === Q.length && Q.length ? 1.15 : 1)) };
    });
    if (EMB && Q.length) {
      try {
        const qv = await vec(norm(texto));
        for (const x of L) { const v = await vec(norm([x.a.t, x.a.d, (x.a.frases || []).join('. ')].filter(Boolean).join('. '))); x.sem = Math.max(0, coseno(qv, v)); }
      } catch (e) { /* sigue con lo básico */ }
    }
    L.forEach((x) => { x.score = x.sem != null ? 0.55 * x.lex + 0.45 * x.sem : x.lex; });
    L = L.filter((x) => x.score > 0.18).sort((a, b) => b.score - a.score);
    const it = (x) => ({ k: x.a.k, t: x.a.t, d: x.a.d || '', g: x.a.g || '', score: Math.round(x.score * 100) / 100 });
    return { texto: String(texto || ''), intencion: L[0] && L[0].score >= 0.3 ? it(L[0]) : null, alternativas: L.slice(0, 5).map(it), datos, pregunta: PREGUNTA.test(norm(texto)), avanzada: !!EMB };
  }

  // ---------- 1) Hacer: abrir la opción y llenar sola los campos vacíos ----------
  const TIPOS = [
    ['fecha', (i) => i.type === 'date'], ['hora', (i) => i.type === 'time'], ['correo', (i) => i.type === 'email' || /correo|mail/i.test(i.name + i.placeholder + i.id)],
    ['telefono', (i) => i.type === 'tel' || /whats|tel[eé]f|celular|fono|\+56/i.test(i.name + i.placeholder + i.id)], ['rut', (i) => /\brut\b/i.test(i.name + ' ' + i.placeholder + ' ' + i.id)],
    ['patente', (i) => /patente/i.test(i.name + i.placeholder + i.id)], ['monto', (i) => /monto|precio|total|valor|abono|\$|pesos/i.test(i.name + i.placeholder + i.id + (i.labels && i.labels[0] ? i.labels[0].textContent : ''))],
    ['nombre', (i) => i.type === 'text' && /nombre|cliente/i.test(i.name + i.placeholder + i.id + (i.labels && i.labels[0] ? i.labels[0].textContent : ''))]];
  function llenar(raiz, datos) {
    let n = 0; const usados = new Set();
    raiz.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=password]):not([disabled]):not([readonly])').forEach((i) => {
      if (i.value || !i.getClientRects().length || i.dataset.cfxIa) return;
      const t = TIPOS.find(([k, f]) => datos[k] != null && !usados.has(k) && f(i)); if (!t) return;
      const v = t[0] === 'monto' ? String(datos.monto) : t[0] === 'telefono' && i.type !== 'tel' && /^\d*$/.test(i.placeholder || '') ? datos.telefono.replace('+56', '') : String(datos[t[0]]);
      i.value = v; i.dataset.cfxIa = '1'; usados.add(t[0]); n++;
      i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true }));
      i.style.transition = 'box-shadow .3s'; i.style.boxShadow = '0 0 0 3px rgba(124,58,237,.45)'; setTimeout(() => { i.style.boxShadow = ''; }, 1800);
    });
    return n;
  }
  async function hacer(k, datos, texto) {
    const a = acciones().find((x) => x.k === k); if (!a) throw new Error('Esa opción ya no está en esta pantalla');
    datos = datos || {};
    try { document.dispatchEvent(new CustomEvent('cfx-ia-datos', { detail: { k, datos, texto: texto || '' } })); } catch (e) { /* nada */ }
    if (a.hacer) return a.hacer(datos, { texto });
    if (a.abrir) a.abrir();
    if (!Object.keys(datos).length) return 0;
    // Llena lo que aparezca en los próximos 4 s (hojas que se abren, pantallas que cambian).
    let total = 0; const fin = Date.now() + 4000;
    await new Promise((ok) => {
      const paso = () => { const h = [...document.querySelectorAll('.cfx-hoja-m:not(.cfx-hm-tapada), dialog[open]')].pop() || document.body; total += llenar(h, datos); if (Date.now() < fin) setTimeout(paso, 350); else ok(); };
      setTimeout(paso, 250);
    });
    if (total) aviso('🧠 Llené ' + total + (total === 1 ? ' dato' : ' datos') + '. Revísalo y guarda.');
    return total;
  }

  // ---------- 3) Foto → datos ----------
  let tess;
  const TESS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  const cargarTess = () => tess || (tess = new Promise((ok, no) => {
    if (window.Tesseract) return ok(window.Tesseract);
    const s = document.createElement('script'); s.src = TESS; s.crossOrigin = 'anonymous';
    s.onload = () => ok(window.Tesseract); s.onerror = () => { tess = null; no(new Error('No se pudo cargar el lector de fotos. Revisa tu conexión.')); };
    document.head.appendChild(s);
  }));
  async function achicar(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('Esa imagen no se pudo abrir')); i.src = url; });
      const k = Math.min(1, 1600 / Math.max(img.width, 1)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      const g = c.getContext('2d'); g.filter = 'grayscale(1) contrast(1.3)'; g.drawImage(img, 0, 0, c.width, c.height);
      return c;
    } finally { URL.revokeObjectURL(url); }
  }
  const aNum = (s) => { const m = norm(s).match(/(\d+(?:[.,]\d{3})*)(?:\s?(mil|lucas?|k))?/); if (!m) return null; const b = +m[1].replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.'); return Math.round(m[2] ? b * 1000 : b); };
  // Lee el texto de una foto ya pasada a texto (sirve también sin cámara: pegar el texto).
  function leerTexto(texto, tipo) {
    const T = String(texto || ''), lineas = T.split(/\r?\n/).map((l) => l.trim()).filter(Boolean), datos = extraer(T), out = { tipo: tipo || 'auto', texto: T, datos, lineas: [], total: null };
    const u = norm(T);
    if (out.tipo === 'auto') {
      const conMonto = lineas.filter((l) => /[a-záéíóúñ]{3,}.*\d{3,}|\d{3,}.*[a-záéíóúñ]{3,}/i.test(l)).length;
      out.tipo = /\b(boleta|factura|total|iva|folio|rut)\b/.test(u) && /\btotal\b/.test(u) ? 'boleta' : (datos.patente && lineas.length <= 3) ? 'patente' : conMonto >= 2 ? 'cuaderno' : 'texto';
    }
    if (out.tipo === 'boleta') {
      const t = lineas.map((l) => norm(l)).find((l) => /\btotal\b/.test(l) && !/sub ?total/.test(l)); if (t) out.total = aNum(t.split('total').pop());
      const fo = u.match(/(?:folio|n[°º o]\.?|nro\.?|numero)\s*:?\s*(\d{3,10})/); if (fo) out.datos.folio = +fo[1];
      if (out.total) out.datos.monto = out.total;
    } else if (out.tipo === 'cuaderno' || out.tipo === 'producto') {
      lineas.forEach((l) => {
        const m = l.match(/^(.*?[A-Za-zÁÉÍÓÚÑáéíóúñ]{2,}.*?)[\s:=.\-–—$]*(\$?\s?\d[\d.,]*\s?(?:mil|lucas?|k)?)\s*$/i); if (!m) return;
        const nombre = m[1].replace(/[\s:=.\-–—$]+$/, '').trim(), monto = aNum(m[2]); if (!nombre || !monto) return;
        const abono = /\b(abono|abon[oó]|pag[oó]|pago|-)\b/i.test(l) || /^\s*-/.test(m[2]);
        out.lineas.push(out.tipo === 'producto' ? { nombre, precio: monto } : { nombre: nombre.replace(/\b(abono|abon[oó]|pag[oó]|pago)\b/ig, '').trim() || nombre, monto, abono });
      });
      out.total = out.lineas.reduce((s, x) => s + (x.abono ? -(x.monto || 0) : (x.monto || x.precio || 0)), 0) || null;
    }
    return out;
  }
  async function foto(file, o) {
    o = o || {};
    if (!file || !/^image\//.test(file.type || 'image/')) throw new Error('Elige una foto');
    const T = await cargarTess(), lienzo = await achicar(file);
    const w = await T.createWorker('spa', 1, { logger: (x) => { if (o.alAvance && x && x.status === 'recognizing text') o.alAvance(Math.round((x.progress || 0) * 100)); } });
    try { const { data } = await w.recognize(lienzo); return leerTexto(data.text, o.tipo); } finally { w.terminate(); }
  }
  function al(evento, fn) { (OYENTES[evento] = OYENTES[evento] || []).push(fn); }

  // ---------- UI: hoja 🧠 Asistente ----------
  const css = document.createElement('style');
  css.textContent =
    '.cfxia{display:grid;gap:12px;min-width:0}.cfxia *{box-sizing:border-box}.cfxia p{margin:4px 0}.cfxia .cfxia-sub{color:var(--cfx-texto-2,#5b6472);font-size:13px}' +
    '.cfxia-caja{display:flex;gap:6px;align-items:stretch}.cfxia-caja textarea{flex:1;min-height:52px;resize:vertical;font:inherit;padding:10px 12px;border-radius:12px}' +
    '.cfxia-btns{display:flex;flex-wrap:wrap;gap:8px}.cfxia-btns button,.cfxia-btns a{flex:1 1 120px;min-height:44px}.cfxia-btns a{display:flex;align-items:center;justify-content:center;border-radius:10px;border:1px solid var(--cfx-borde,rgba(100,116,139,.3));color:inherit}' +
    '.cfxia-res{border:1px solid var(--cfx-borde,rgba(100,116,139,.3));border-radius:14px;padding:12px;display:grid;gap:8px}' +
    '.cfxia-chips{display:flex;flex-wrap:wrap;gap:6px}.cfxia-chips span{font-size:13px;padding:4px 10px;border-radius:99px;background:var(--cfx-fondo-2,rgba(100,116,139,.12))}' +
    '.cfxia-op{display:flex;gap:8px;align-items:center;justify-content:space-between;width:100%;text-align:left;min-height:48px;padding:8px 12px;border-radius:12px;font:inherit;cursor:pointer;' +
    'border:1px solid var(--cfx-borde,rgba(100,116,139,.3));background:var(--cfx-tarjeta,transparent);color:inherit}.cfxia-op small{color:var(--cfx-texto-2,#5b6472)}' +
    '.cfxia-op.on{border-color:var(--brand,#7c3aed);box-shadow:0 0 0 2px rgba(124,58,237,.25)}.cfxia-bar{height:6px;border-radius:9px;background:var(--cfx-fondo-2,rgba(100,116,139,.15));overflow:hidden}' +
    '.cfxia-bar i{display:block;height:100%;background:var(--brand,#7c3aed)}.cfxia-tab{width:100%;border-collapse:collapse;font-size:14px}.cfxia-tab td{padding:6px 4px;border-bottom:1px solid var(--cfx-borde,rgba(100,116,139,.2))}' +
    '.cfxia-tab td:last-child{text-align:right;white-space:nowrap}.cfxia details summary{cursor:pointer;font-weight:600}' +
    '.cfxia-chat{display:flex;flex-direction:column;gap:6px;max-height:40vh;overflow-y:auto}.cfxia-chat:empty{display:none}.cfxia-chat p{max-width:85%;margin:0;padding:8px 12px;border-radius:14px;overflow-wrap:anywhere;white-space:pre-wrap}' +
    '.cfxia-chat .yo{align-self:flex-end;background:var(--brand,#7c3aed);color:#fff;border-bottom-right-radius:4px}.cfxia-chat .ia{align-self:flex-start;background:var(--cfx-fondo-2,rgba(100,116,139,.14));border-bottom-left-radius:4px}';
  document.head.appendChild(css);
  const DATO = { fecha: ['📅', 'calendario', (v) => new Date(v + 'T12:00').toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' })], hora: ['🕐', 'reloj', (v) => v],
    monto: ['💵', 'billete', pesos], telefono: ['📞', 'telefono', (v) => v], correo: ['✉️', 'correo', (v) => v], rut: ['🪪', 'carnet', (v) => v], patente: ['🚗', 'auto', (v) => v],
    porcentaje: ['％', 'etiqueta', (v) => v + '%'], cantidad: ['#', 'apps', (v) => '× ' + v], nombre: ['👤', 'usuario', (v) => v], folio: ['🧾', 'recibo', (v) => 'N° ' + v] };
  const chips = (D) => { const k = Object.keys(D).filter((x) => DATO[x]); return k.length ? '<div class="cfxia-chips">' + k.map((x) => '<span>' + IC(DATO[x][0] + ' ', DATO[x][1]) + esc(DATO[x][2](D[x])) + '</span>').join('') + '</div>' : ''; };
  // ---------- 4a) 🔎 Buscar en tus datos (G209) ----------
  // CFX_IA.buscar(texto, { fuentes?, max? }) → [{ fuente, t, d, ico, img, ir, accion }] usando las MISMAS fuentes del 🔎 buscador (CFX_BUSCAR.fuentes()).
  // Palabras útiles (sin paradas ni números; si hay nombre, el nombre). Si una no trae nada, reintenta: raíz · sin tildes · sin la última letra · letras cambiadas.
  const NO_BUSCAR = new Set('busca buscar busco encuentra encontrar encuentrame dato datos'.split(' '));
  function variantes(w) {
    const n = norm(w), out = [raiz(n), n, n.slice(0, -1)];
    for (let i = 0; i < n.length - 1; i++) out.push(n.slice(0, i) + n[i + 1] + n[i] + n.slice(i + 2));  // "jaun" → "juan"
    return out.filter((v, i) => v && v.length >= 2 && v !== w && out.indexOf(v) === i);
  }
  async function buscar(texto, o) {
    o = o || {};
    const F = o.fuentes || (window.CFX_BUSCAR && window.CFX_BUSCAR.fuentes ? window.CFX_BUSCAR.fuentes() : []), max = o.max || 5;
    const nombre = extraer(texto).nombre;
    let P = norm(texto).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).filter((w, i, a) => w.length >= 2 && !PARADAS.has(w) && !NO_BUSCAR.has(w) && !/^\d+$/.test(w) && a.indexOf(w) === i);
    const sinConcepto = P.filter((w) => !SIN[w] && !SIN[raiz(w)]);
    if (nombre) P = [nombre]; else if (sinConcepto.length) P = sinConcepto;
    if (!P.length) return [];
    const nf = (x) => norm(x).replace(/\s+/g, ' ').trim();
    const una = async (f, q) => { if (q.length < (f.min || 2)) return []; try { return (await f.buscar(q, nf)) || []; } catch (e) { return []; } };
    const porFuente = await Promise.all(F.filter((f) => f && typeof f.buscar === 'function').map(async (f) => {
      const L = new Map();
      for (const w of P) {
        let R = await una(f, w);
        if (!R.length) for (const v of variantes(w)) { R = await una(f, v); if (R.length) break; }
        R.forEach((x) => { if (!x || !x.t) return; const key = nf(x.t + '|' + (x.d || '')); const y = L.get(key); if (y) y._n++; else L.set(key, { fuente: f.t || f.k || '', t: x.t, d: x.d || '', ico: x.ico || f.ico || '', img: x.img || '', ir: x.ir || '', accion: x.accion || null, _n: 1 }); });
      }
      return [...L.values()].sort((a, b) => b._n - a._n).slice(0, max);
    }));
    let out = [].concat(...porFuente);
    if (EMB && out.length > 1) {
      try { const qv = await vec(norm(texto)); for (const x of out) x._s = coseno(qv, await vec(norm(x.t + '. ' + x.d))); out = out.sort((a, b) => b._s - a._s); } catch (e) { /* sigue el orden normal */ }
    }
    return out.map((x) => { delete x._n; delete x._s; return x; });
  }

  // ---------- 4b) ❓ Preguntas con respuesta (G209) ----------
  // CFX_IA.responder(texto, { rpc?, fuentes?, resumen? }) → { tema, titulo, texto, filas: [{ t, d }], accion } o null (no es pregunta / no calza un tema).
  // Números de cfx_ia_resumen() (Análisis nocturno) y, para "¿cuánto me debe Juan?", de buscar(). accion = texto para entender() ("Abrir").
  let RES = null, RES_T = 0;
  async function resumen(o) {
    if (o.resumen !== undefined) return o.resumen;
    const rpc = o.rpc || (window.CFX_AYUDA && window.CFX_AYUDA.rpc);
    if (!rpc) return null;
    if (o.rpc) { try { return await rpc('cfx_ia_resumen'); } catch (e) { return null; } } // rpc propio: sin caché
    if (RES && Date.now() - RES_T < 300000) return RES.v;
    try { RES = { v: await rpc('cfx_ia_resumen') }; RES_T = Date.now(); return RES.v; } catch (e) { return null; }
  }
  const TEMAS = [
    ['debe', /\b(debe|deben|debo|deuda|deudas|fiado|fiados|fie|fiao)\b/],
    ['acaba', /(se (me )?(acaba|acaban|esta acabando|estan acabando|agota|agotan)|\bstock\b|reponer|queda poco|quedan pocos|por acabarse)/],
    ['riesgo', /(no (han )?(vuelve|vuelven|vuelto|viene|vienen|regresa|regresan)|dejaron de|en riesgo|perdidos|se fueron)/],
    ['semana', /(semana|proxima semana|proximos dias|vendere)/],
    ['ventas', /\b(vendi|vendido|vendimos|venta|ventas|gane|ganado|ganancia|ganancias|facture|facturado|ingresos|cuanto llevo)\b/],
  ];
  const fechaC = (c) => { try { return c ? new Date(c).toLocaleDateString('es-CL', { day: 'numeric', month: 'short' }) : ''; } catch (e) { return ''; } };
  async function responder(texto, o) {
    o = o || {};
    const n = norm(texto).replace(/[¿?¡!.,]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!PREGUNTA.test(n) && !/\?/.test(String(texto)) && !/^(dime|muestrame|mostrar|ver|quiero saber)\b/.test(n)) return null;
    const T = TEMAS.find((x) => x[1].test(n)); if (!T) return null;
    const tema = T[0];
    if (tema === 'debe') {
      const nombre = extraer(texto).nombre;
      const L = (await buscar(texto, { fuentes: o.fuentes })).filter((x) => !nombre || norm(x.t).includes(norm(nombre).split(' ')[0]));
      const conDeuda = L.filter((x) => /deb|fiad|deud|\$/.test(norm(x.d)));
      const F = (conDeuda.length ? conDeuda : L).slice(0, 5).map((x) => ({ t: x.t, d: x.d, ir: x.ir, accion: x.accion }));
      return { tema, titulo: nombre ? '💰 ¿Cuánto debe ' + nombre + '?' : '💰 ¿Quién me debe?',
        texto: F.length ? (nombre && F[0].d ? F[0].t + ': ' + F[0].d : 'Esto encontré en tus datos:') : 'No encontré deudas' + (nombre ? ' de ' + nombre : '') + ' en tus datos.',
        filas: F, accion: 'fiado cobrar' };
    }
    const R = await resumen(o), r = (R && R.resumen) || null;
    const sin = { tema, titulo: '📊 Tus números', texto: 'Aún no hay números: se calculan cada noche.', filas: [], accion: null };
    if (!R) return sin;
    const cuando = fechaC(R.calculado) ? 'Calculado el ' + fechaC(R.calculado) + '.' : '';
    if (tema === 'acaba') {
      const A = R.acaba || []; if (!A.length && !r) return sin;
      return { tema, titulo: '📦 Lo que se te acaba', texto: A.length ? (R.acaba_total || A.length) + ' producto(s) se acaban pronto. ' + cuando : 'Nada se acaba pronto al ritmo actual. ' + cuando,
        filas: A.map((x) => ({ t: x.nombre, d: 'Quedan ' + x.stock + ' · ~' + x.dias + ' día(s) · vendes ' + x.semana + '/semana' })), accion: 'productos stock' };
    }
    if (tema === 'riesgo') {
      const A = R.riesgo || []; if (!A.length && !r) return sin;
      return { tema, titulo: '👥 Clientes que no vuelven', texto: A.length ? (R.riesgo_total || A.length) + ' cliente(s) dejaron de venir más de lo normal. ' + cuando : 'Ningún cliente frecuente se ha alejado. ' + cuando,
        filas: A.map((x) => ({ t: x.nombre, d: 'Hace ' + x.dias + ' días (venía cada ' + x.cada + ')' + (x.total ? ' · ' + pesos(x.total) : ''), tel: x.tel || '' })), accion: 'clientes' };
    }
    if (tema === 'semana') {
      const s = R.semana; if (!s) return sin;
      return { tema, titulo: '🔮 Tu semana', texto: 'Próximos 7 días: ~' + pesos(s.monto) + ' en ~' + s.pedidos + ' venta(s). Tu mejor día: ' + s.mejor_dia + '. ' + cuando,
        filas: [{ t: 'Semana pasada', d: pesos(s.pasada) + ' · ' + s.pedidos_pasada + ' venta(s)' }], accion: 'ventas' };
    }
    if (!r) return sin;
    const dif = r.ventas_prev ? Math.round((r.ventas30 - r.ventas_prev) / r.ventas_prev * 100) : null;
    return { tema, titulo: '💵 Tus ventas', texto: 'Últimos 30 días: ' + pesos(r.ventas30) + ' en ' + r.pedidos30 + ' venta(s)' + (dif == null ? '.' : ' (' + (dif >= 0 ? '↑ ' : '↓ ') + Math.abs(dif) + '% vs los 30 anteriores).') + ' ' + cuando,
      filas: [{ t: '30 días antes', d: pesos(r.ventas_prev) }, { t: 'Clientes', d: r.clientes + ' (' + r.recurrentes + ' volvieron)' }], accion: 'ventas' };
  }

  // ---------- 5b) ☀️ Coach en la app (G209) ----------
  // CFX_IA.coach({ rpc?, datos?, todos? }) → { consejos: [{ k, ico, t, d, accion, tel?, wa? }], calculado } o null (sin datos / módulo apagado).
  // Consejos de cfx_ia_coach() (Análisis nocturno). Los marcados "Listo" hoy no salen (localStorage, por fecha) salvo { todos: true }.
  // CFX_IA.coach.listo(k) oculta ese consejo hasta mañana.
  const hoyS = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const ocultos = () => { try { const x = JSON.parse(localStorage.getItem('cfx-ia-coach') || 'null'); return x && x.f === hoyS() && Array.isArray(x.k) ? x.k : []; } catch (e) { return []; } };
  async function coach(o) {
    o = o || {};
    let D = o.datos;
    if (D === undefined) { const rpc = o.rpc || (window.CFX_AYUDA && window.CFX_AYUDA.rpc); if (!rpc) return null; try { D = await rpc('cfx_ia_coach'); } catch (e) { return null; } }
    if (!D || !Array.isArray(D.coach)) return null;
    const fuera = o.todos ? [] : ocultos();
    return { consejos: D.coach.filter((x) => x && x.t && !fuera.includes(x.k)), calculado: D.calculado || null };
  }
  coach.listo = (k) => { const L = ocultos(); if (!L.includes(k)) L.push(k); try { localStorage.setItem('cfx-ia-coach', JSON.stringify({ f: hoyS(), k: L })); } catch (e) { /* sin almacenamiento */ } };
  const waUrl = (x) => 'https://wa.me/' + String(x.tel || '').replace(/\D/g, '') + (x.wa ? '?text=' + encodeURIComponent(x.wa) : '');

  // ---------- 6) 💬 Conversación (G209) ----------
  // CFX_IA.conversar(texto, { acciones?, fuentes?, rpc?, resumen?, hoy? }) → un turno del chat con contexto:
  //   { tipo: 'respuesta'|'accion'|'opciones'|'datos'|'capacidades'|'ayuda', texto (burbuja), entender?, respuesta?, datos?, filas?, seguido? }
  //   Orden: "¿qué puedes hacer?" → lista con ejemplos de ESTA app · seguimiento ("y a Pedro también", "lo mismo mañana") → la última intención
  //   con los datos nuevos encima · responder() → entender() + buscar() → ayuda. Historial (últimos 20) y contexto en sessionStorage 'cfx-ia-chat'.
  //   CFX_IA.historial() → [{ de: 'yo'|'ia', t }] · CFX_IA.olvidar() borra la conversación.
  const CHAT_K = 'cfx-ia-chat';
  let CHAT = null;
  const chat = () => { if (CHAT) return CHAT; try { CHAT = JSON.parse(sessionStorage.getItem(CHAT_K) || 'null'); } catch (e) { CHAT = null; } if (!CHAT || !Array.isArray(CHAT.h)) CHAT = { h: [], c: null }; return CHAT; };
  const guardarChat = () => { const c = chat(); c.h = c.h.slice(-20); try { sessionStorage.setItem(CHAT_K, JSON.stringify(c)); } catch (e) { /* sin almacenamiento */ } };
  const decir = (de, t) => { chat().h.push({ de, t: String(t || '') }); guardarChat(); };
  const historial = () => chat().h.slice();
  const olvidar = () => { CHAT = { h: [], c: null }; try { sessionStorage.removeItem(CHAT_K); } catch (e) { /* nada */ } };
  const CAPAZ = /(que (puedes|sabes|podes) hacer|que haces|para que sirves|como (te uso|funcionas|funciona esto)|^ayuda$|^help$|en que me (puedes )?ayudar)/;
  const SEGUIR = /^(y|e)\s|^(tambien|lo mismo|igual|otra vez|de nuevo|ahora)\b|\btambien\b|\blo mismo\b|\bigual que\b/;
  const ejemplo = (a) => (a.frases && a.frases[0]) || a.t.toLowerCase();
  async function conversar(texto, o) {
    o = o || {};
    const t = String(texto == null ? '' : texto).trim(), n = norm(t).replace(/[¿?¡!.,]/g, ' ').replace(/\s+/g, ' ').trim(), C = chat();
    if (!n) return { tipo: 'ayuda', texto: 'Escríbeme qué necesitas.' };
    const A = o.acciones || acciones();
    if (CAPAZ.test(n)) {
      const L = A.filter((a) => a.origen === 'modulo').concat(A.filter((a) => a.origen !== 'modulo')).slice(0, 6);
      return { tipo: 'capacidades', texto: 'Abro opciones de esta app con los datos listos (tú guardas), respondo sobre tus números y busco en tus datos. Por ejemplo:',
        filas: L.map((a) => ({ k: a.k, t: a.t, d: '«' + ejemplo(a) + '»' })).concat([{ t: '¿Cuánto vendí este mes?', d: 'Tus números (se calculan cada noche)' }]) };
    }
    const nuevos = extraer(t, o.hoy);
    if (!nuevos.nombre) { const m = t.match(/^\s*[yYeE]\s+(?:a\s+|al\s+|de\s+)?([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)/); if (m && !DIAS.includes(norm(m[1])) && !MESES.includes(norm(m[1]))) nuevos.nombre = m[1]; }
    // Seguimiento de una pregunta: "¿cuánto me debe Juan?" → "¿y Pedro?"
    if (C.c && C.c.tema === 'debe' && SEGUIR.test(n) && nuevos.nombre) {
      const x = await responder('¿cuánto me debe ' + nuevos.nombre + '?', o);
      if (x) { const e = await entender(x.accion || t, Object.assign({}, o, { acciones: A })); return { tipo: 'respuesta', seguido: true, texto: x.titulo + ' ' + x.texto, respuesta: x, entender: Object.assign(e, { texto: t }) }; }
    }
    // Seguimiento de una acción: misma intención, solo cambian los datos nuevos
    if (C.c && C.c.int && SEGUIR.test(n) && Object.keys(nuevos).length && A.some((a) => a.k === C.c.int.k)) {
      const datos = Object.assign({}, C.c.datos || {}, nuevos);
      C.c = { int: C.c.int, datos }; guardarChat();
      return { tipo: 'accion', seguido: true, texto: 'Lo mismo: ' + C.c.int.t + ', con los datos nuevos. Tócala para abrirla con todo listo.',
        entender: { texto: t, intencion: C.c.int, alternativas: [C.c.int], datos, pregunta: false, avanzada: !!EMB } };
    }
    const [x, e, L] = await Promise.all([responder(t, o).catch(() => null), entender(t, Object.assign({}, o, { acciones: A })), buscar(t, o).catch(() => [])]);
    if (x) { C.c = { tema: x.tema }; guardarChat(); return { tipo: 'respuesta', texto: x.titulo + ' ' + x.texto, respuesta: x, entender: e, datos: L }; }
    if (e.intencion) { C.c = { int: e.intencion, datos: e.datos }; guardarChat(); return { tipo: 'accion', texto: 'Entendí: ' + e.intencion.t + '. Tócala para abrirla con los datos listos.', entender: e, datos: L }; }
    if (L.length) return { tipo: 'datos', texto: 'Esto encontré en tus datos:', entender: e, datos: L };
    if (e.alternativas.length) return { tipo: 'opciones', texto: '¿Es alguna de estas?', entender: e, datos: L };
    const ej = A.slice(0, 3).map((a) => '«' + ejemplo(a) + '»').join(', ');
    return { tipo: 'ayuda', texto: 'No te entendí.' + (ej ? ' Prueba con ' + ej + ' o' : '') + ' escribe "¿qué puedes hacer?".', entender: e, datos: [] };
  }

  function abrir(o) {
    o = o || {};
    const H = window.CFX_MENU && window.CFX_MENU.hoja ? window.CFX_MENU.hoja(IC('🧠 ', 'chispa') + 'Asistente') : null;
    const z = H ? H.zona : document.body.appendChild(document.createElement('div'));
    const w = document.createElement('div'); w.className = 'cfxia'; z.prepend(w);
    const voz = !!(window.CodeFixVoz && window.CodeFixVoz.escuchar);
    w.innerHTML = '<p class="cfxia-sub">Escribe o dicta lo que necesitas, o saca una foto. Te llevo a la opción con los datos listos (tú revisas y guardas).</p>' +
      '<div class="cfxia-chat" id="cfxiaH" aria-live="polite"></div>' +
      '<div class="cfxia-caja"><textarea id="cfxiaQ" data-sin-voz rows="2" placeholder="Ej.: anotar fiado de Juan 5 lucas · reservar mañana a las 5 · abrir caja"></textarea></div>' +
      '<div class="cfxia-btns"><button type="button" class="si" data-ia="ir">' + IC('✨ ', 'chispa') + 'Entender</button>' +
      (voz ? '<button type="button" data-ia="voz">' + IC('🎤 ', 'microfono') + 'Dictar</button>' : '') +
      '<button type="button" data-ia="foto">' + IC('📸 ', 'camara') + 'Foto</button><input type="file" accept="image/*" capture="environment" hidden id="cfxiaF"></div>' +
      '<div class="cfxia-btns" id="cfxiaHb" hidden><button type="button" data-ia="olvidar">🗑️ Nueva conversación</button></div>' +
      '<div id="cfxiaC"></div><div id="cfxiaR"></div>' +
      '<details class="cfxia-av"><summary>' + IC('🧠 ', 'chispa') + 'IA avanzada <span class="cfxia-sub" id="cfxiaMs"></span></summary>' +
      '<p class="cfxia-sub">Entiende mejor frases distintas. Corre en tu teléfono: se descarga una sola vez (~120 MB, mejor con wifi). Tus datos no salen del teléfono.</p>' +
      '<div class="cfxia-btns"><button type="button" data-ia="mod">Activar</button></div><div id="cfxiaMb"></div></details>';
    const q = w.querySelector('#cfxiaQ'), R = w.querySelector('#cfxiaR'), C = w.querySelector('#cfxiaC'), HL = w.querySelector('#cfxiaH');
    const burbujas = () => { HL.innerHTML = historial().map((m) => '<p class="' + (m.de === 'yo' ? 'yo' : 'ia') + '">' + esc(m.t) + '</p>').join(''); w.querySelector('#cfxiaHb').hidden = !HL.innerHTML; HL.scrollTop = HL.scrollHeight; };
    burbujas();
    let ultT = '';
    let dia = [];
    const pintarDia = () => {
      if (!dia.length) { C.innerHTML = ''; return; }
      C.innerHTML = '<div class="cfxia-res" style="margin-bottom:10px"><p><b>☀️ Tu día</b></p>' + dia.map((x, i) => '<div style="display:grid;gap:4px;padding:6px 0;border-bottom:1px solid var(--cfx-borde,rgba(100,116,139,.2))">' +
        '<p style="margin:0">' + esc(x.ico || '•') + ' <b>' + esc(x.t) + '</b>' + (x.d ? '<br><small class="cfxia-sub">' + esc(x.d) + '</small>' : '') + '</p><div class="cfxia-btns">' +
        (x.accion ? '<button type="button" class="si" data-coach="' + i + '">' + IC('➡️ ', 'flecha') + 'Abrir</button>' : '') +
        (x.tel ? '<a class="btn" style="text-decoration:none" target="_blank" rel="noopener" href="' + esc(waUrl(x)) + '">💬 WhatsApp</a>' : '') +
        '<button type="button" data-listo="' + i + '">✔️ Listo</button></div></div>').join('') + '</div>';
    };
    const estMod = () => { w.querySelector('#cfxiaMs').textContent = EMB ? '· ✅ activa' : MODELO ? '· ⏳ cargando' : '· apagada'; const b = w.querySelector('[data-ia=mod]'); b.textContent = EMB ? 'Apagar' : 'Activar'; b.disabled = !!MODELO && !EMB; };
    estMod();
    let ult = null, datos = [], turno = 0, resp = null;
    const pintar = (r, pre) => {
      ult = r;
      const ops = r.alternativas || [];
      R.innerHTML = '<div class="cfxia-res">' + (r.intencion ? '<p>' + IC('✅ ', 'ok', 'verde') + 'Entendí: <b>' + esc(r.intencion.t) + '</b>' + (r.intencion.g ? ' <small class="cfxia-sub">· ' + esc(r.intencion.g) + '</small>' : '') + '</p>'
        : '<p>' + IC('🤔 ', 'ayuda') + (ops.length ? '¿Es alguna de estas?' : 'No encontré una opción para eso. Prueba con otras palabras (ej. "caja", "clientes", "promo").') + '</p>') +
        chips(r.datos) +
        ops.map((x, i) => '<button type="button" class="cfxia-op' + (i === 0 && r.intencion ? ' on' : '') + '" data-k="' + esc(x.k) + '"><span>' + esc(x.t) + (x.d ? '<br><small>' + esc(x.d) + '</small>' : '') + '</span>' +
          '<span style="width:56px"><span class="cfxia-bar"><i style="width:' + Math.round(x.score * 100) + '%"></i></span></span></button>').join('') +
        (Object.keys(r.datos || {}).length ? '<div class="cfxia-btns"><button type="button" data-ia="copiar">' + '📋 Copiar datos</button></div>' : '') +
        (r.avanzada ? '<p class="cfxia-sub">' + IC('🧠 ', 'chispa') + 'Con IA avanzada</p>' : '') + '<div id="cfxiaD"></div></div>';
      datos = []; const yo = ++turno;
      const conResp = (x) => { const Z = R.querySelector('.cfxia-res'); if (yo !== turno || !Z || !x) return; resp = x;
        Z.insertAdjacentHTML('afterbegin', '<div class="cfxia-res" style="margin:0 0 10px"><p><b>' + esc(x.titulo) + '</b></p><p>' + esc(x.texto) + '</p>' +
          (x.filas.length ? '<table class="cfxia-tab">' + x.filas.map((f) => '<tr><td>' + esc(f.t) + '</td><td>' + esc(f.d || '') + '</td></tr>').join('') + '</table>' : '') +
          (x.accion ? '<div class="cfxia-btns"><button type="button" class="si" data-ia="resp">' + IC('➡️ ', 'flecha') + 'Abrir</button></div>' : '') + '</div>'); };
      const conDatos = (L) => { const Z = R.querySelector('#cfxiaD'); if (yo !== turno || !Z || !L || !L.length) return; datos = L;
        Z.innerHTML = '<p class="cfxia-sub" style="margin-top:10px">' + IC('🔎 ', 'buscar') + 'En tus datos</p>' + L.map((x, i) => '<button type="button" class="cfxia-op" data-dato="' + i + '">' +
          (x.img ? '<img src="' + esc(x.img) + '" alt="" style="width:32px;height:32px;border-radius:8px;object-fit:cover">' : '') + '<span style="flex:1">' + esc(x.t) + (x.d ? '<br><small>' + esc(x.d) + '</small>' : '') + '</span>' +
          '<small class="cfxia-sub">' + esc(x.fuente) + '</small></button>').join(''); };
      resp = null;
      if (pre) { conResp(pre.respuesta); conDatos(pre.datos); return; }
      if (r.texto) responder(r.texto).then(conResp, () => {});
      if (r.texto) buscar(r.texto).then(conDatos, () => {});
    };
    const pintarFoto = (f) => {
      ult = { datos: f.datos, foto: f };
      const usos = OYENTES['foto:' + f.tipo] || [];
      const NOM = { cuaderno: '📒 Cuaderno de cuentas', boleta: '🧾 Boleta', patente: '🚗 Patente', producto: '🏷️ Productos', texto: '📄 Texto' };
      R.innerHTML = '<div class="cfxia-res"><p><b>' + esc(NOM[f.tipo] || f.tipo) + '</b>' + (f.total ? ' · total ' + pesos(f.total) : '') + '</p>' + chips(f.datos) +
        (f.lineas.length ? '<table class="cfxia-tab">' + f.lineas.map((x) => '<tr><td>' + esc(x.nombre) + (x.abono ? ' <small class="cfxia-sub">abono</small>' : '') + '</td><td>' + (x.abono ? '− ' : '') + pesos(x.monto || x.precio) + '</td></tr>').join('') + '</table>' : '') +
        '<details><summary>Texto leído</summary><pre style="white-space:pre-wrap;font-size:12px">' + esc(f.texto) + '</pre></details>' +
        '<div class="cfxia-btns">' + usos.map((u, i) => '<button type="button" class="si" data-uso="' + i + '">' + esc(u.t || 'Usar en la app') + '</button>').join('') +
        '<button type="button" data-ia="copiar">' + '📋 Copiar</button><button type="button" data-ia="buscar">' + IC('✨ ', 'chispa') + '¿Dónde lo uso?</button></div></div>';
    };
    const pintarCap = (c) => { ult = { datos: {} }; R.innerHTML = '<div class="cfxia-res">' + c.filas.map((f) => '<button type="button" class="cfxia-op" ' + (f.k ? 'data-k="' + esc(f.k) + '"' : 'data-ej="' + esc(f.t) + '"') + '><span>' + esc(f.t) + '<br><small>' + esc(f.d) + '</small></span></button>').join('') + '</div>'; };
    // Cada mensaje es un turno de conversación (CFX_IA.conversar): burbuja tuya → burbuja del asistente → tarjeta con lo que se puede hacer.
    const ir = async () => {
      const t = q.value.trim(); if (!t) return q.focus();
      ultT = t; q.value = ''; C.innerHTML = ''; decir('yo', t); burbujas(); R.innerHTML = '<p class="cfxia-sub">Pensando…</p>';
      try {
        const c = await conversar(t); decir('ia', c.texto); burbujas();
        if (c.tipo === 'capacidades') pintarCap(c);
        else if (c.tipo === 'ayuda') R.innerHTML = '';
        else pintar(c.entender, c);
      } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'ia'); R.innerHTML = '<p class="cfxia-sub">⚠️ ' + esc(e.message || e) + '</p>'; }
    };
    w.addEventListener('click', async (ev) => {
      const b = ev.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.listo) { const x = dia[+b.dataset.listo]; if (x) { coach.listo(x.k); dia = dia.filter((y) => y !== x); pintarDia(); } return; }
      if (b.dataset.coach) { const x = dia[+b.dataset.coach]; if (!x || !x.accion) return;
        try { const e = await entender(x.accion); if (e.intencion) { if (H) H.cerrar(); await hacer(e.intencion.k, {}, x.accion); } else { q.value = x.accion; C.innerHTML = ''; pintar(e); } } catch (z) { window.CFX_ERRORES && CFX_ERRORES.falla(z, 'ia'); aviso('⚠️ ' + (z.message || z)); } return; }
      if (b.dataset.ej) { q.value = b.dataset.ej; return ir(); }
      if (b.dataset.k) { const t = ultT || q.value.trim(); if (H) H.cerrar(); try { await hacer(b.dataset.k, ult && ult.datos, t); } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'ia'); aviso('⚠️ ' + (e.message || e)); } return; }
      if (b.dataset.dato) { const x = datos[+b.dataset.dato]; if (!x) return; if (H) H.cerrar();
        if (x.ir) { if (/^#/.test(x.ir)) { if (location.hash === x.ir) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = x.ir; } else location.href = x.ir; }
        else if (x.accion) x.accion(); return; }
      if (b.dataset.uso) { const u = (OYENTES['foto:' + ult.foto.tipo] || [])[+b.dataset.uso]; if (u) { if (H) H.cerrar(); (u.fn || u)(ult.foto); } return; }
      const a = b.dataset.ia;
      if (a === 'ir') return ir();
      if (a === 'olvidar') { olvidar(); burbujas(); R.innerHTML = ''; return q.focus(); }
      if (a === 'resp' && resp && resp.accion) { try { const e = await entender(resp.accion); if (e.intencion) { if (H) H.cerrar(); await hacer(e.intencion.k, {}, resp.accion); } else pintar(e); } catch (x) { window.CFX_ERRORES && CFX_ERRORES.falla(x, 'ia'); aviso('⚠️ ' + (x.message || x)); } return; }
      if (a === 'voz') { try { const t = await window.CodeFixVoz.escuchar(); if (t) { q.value = t; ir(); } } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'ia'); aviso('🎤 ' + (e.message || 'No se pudo escuchar')); } return; }
      if (a === 'foto') return w.querySelector('#cfxiaF').click();
      if (a === 'copiar' && ult) { const D = ult.foto ? [ult.foto.lineas.map((x) => x.nombre + '\t' + (x.abono ? '-' : '') + (x.monto || x.precio)).join('\n'), ult.foto.total ? 'Total\t' + ult.foto.total : ''].filter(Boolean).join('\n') || ult.foto.texto : Object.entries(ult.datos || {}).map(([k, v]) => k + ': ' + v).join('\n');
        try { await navigator.clipboard.writeText(D); aviso('📋 Copiado'); } catch (e) { aviso('No se pudo copiar'); } return; }
      if (a === 'buscar' && ult && ult.foto) { q.value = { cuaderno: 'anotar fiado cobrar', boleta: 'gasto boleta caja', patente: 'patente acceso', producto: 'productos stock' }[ult.foto.tipo] || ult.foto.texto.slice(0, 80); const r = await entender(q.value); r.datos = ult.datos; pintar(r); return; }
      if (a === 'mod') {
        if (EMB) { modelo.apagar(); estMod(); return; }
        const mb = w.querySelector('#cfxiaMb'); mb.innerHTML = '<div class="cfxia-bar"><i style="width:0"></i></div>'; estMod();
        try { await modelo.cargar((p) => { const i = mb.querySelector('i'); if (i) i.style.width = p + '%'; }); mb.innerHTML = '<p class="cfxia-sub">✅ Lista. Ya entiende mejor.</p>'; if (q.value.trim()) ir(); }
        catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'ia'); mb.innerHTML = '<p class="cfxia-sub">⚠️ ' + esc(e.message || e) + '</p>'; }
        estMod();
      }
    });
    w.querySelector('#cfxiaF').onchange = async (ev) => {
      const f = ev.target.files && ev.target.files[0]; ev.target.value = ''; if (!f) return;
      R.innerHTML = '<p class="cfxia-sub">📸 Leyendo la foto en tu teléfono…</p><div class="cfxia-bar"><i style="width:0"></i></div>';
      try { pintarFoto(await foto(f, { alAvance: (p) => { const i = R.querySelector('.cfxia-bar i'); if (i) i.style.width = p + '%'; } })); } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'ia'); R.innerHTML = '<p class="cfxia-sub">⚠️ ' + esc(e.message || e) + '</p>'; }
    };
    q.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ir(); } });
    if (o.texto) { q.value = o.texto; ir(); } else { setTimeout(() => q.focus(), 120); coach().then((c) => { if (c && c.consejos.length && !R.innerHTML) { dia = c.consejos; pintarDia(); } }, () => {}); }
    if (quiereModelo() && !MODELO) modelo.cargar().then(estMod, estMod);
    return { zona: w, cerrar: H ? H.cerrar : () => w.remove() };
  }

  window.CFX_IA = { listo: () => Promise.resolve(window.CFX_IA), registrar, acciones, entender, extraer, buscar, responder, coach, conversar, historial, olvidar, hacer, llenar, foto, leerTexto, al, abrir, modelo, rutOk, norm, version: 1 };
  if (quiereModelo()) setTimeout(() => { if (!MODELO) modelo.cargar().catch(() => {}); }, 4000);  // ya la activó antes: se prepara sola (está en caché)
})();
