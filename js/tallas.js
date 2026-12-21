/* CodeFix · Núcleo · 📏 Guía de tallas (G209 d · módulo 'tallas'; SQL: sql/tallas.sql).
   Página pública / producto: CFX_TALLAS.publico(zona, { rpc, llave, guia?: 'bici'|'ropa'|'zapatos' }) → "📏 ¿Cuál es mi talla?": el cliente pone sus medidas y ve su talla.
   Panel del dueño: CFX_TALLAS.panel(zona, { rpc, probar?(k), guia? }) → qué guías muestra, corregir los rangos de cada tabla, nota y vista previa.
   Sin guia parte en la 1.ª útil (ropa/zapatos antes que bici). CFX_TALLAS.guiaDe(rubro, nombre…) → 'bici'|'zapatos'|'ropa'|null.
   CFX_TALLAS.calcular(guia, medidas, tablas?) → { talla, extra } (sin red; lo usa la prueba).
   Plantillas: 🚲 bici (altura → talla según tipo; con entrepierna calcula el cuadro: montaña ×0,226″ · ruta ×0,665 cm · urbana ×0,685 cm),
   👕 ropa (contorno de pecho), 👟 zapatos (largo del pie → talla EU que se usa en Chile). */
(function () {
  'use strict';
  if (window.CFX_TALLAS && !window.CFX_TALLAS.cargador) return;
  const CSS = '.cfx-ta{display:grid;gap:10px;min-width:0;max-width:760px;margin:0 auto}.cfx-ta h3{margin:4px 0;font-size:16px}.cfx-ta p{margin:2px 0}' +
    '.cfx-ta-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;display:grid;gap:8px;min-width:0;background:var(--cfx-tarjeta,transparent)}' +
    '.cfx-ta-sut{color:var(--cfx-texto-2,#71717a);font-size:13px;overflow-wrap:anywhere}' +
    '.cfx-ta input,.cfx-ta select,.cfx-ta textarea{width:100%;box-sizing:border-box;min-height:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 10px}' +
    '.cfx-ta label{display:grid;gap:4px;font-size:13px;color:var(--cfx-texto-2,#71717a);min-width:0}.cfx-ta label.cfx-ta-chk{display:flex;align-items:center;gap:8px;color:inherit;font-size:14px;min-height:44px}' +
    '.cfx-ta label.cfx-ta-chk input{width:22px;min-height:22px;flex:none}' +
    '.cfx-ta-bt{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;min-width:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px 12px;box-sizing:border-box}' +
    '.cfx-ta-bt.pri{border:0;background:var(--brand,var(--marca,#059669));color:#fff;font-weight:800}.cfx-ta-bt.anc{width:100%}.cfx-ta-bt.on{background:var(--brand,var(--marca,#059669));color:#fff;border-color:transparent}' +
    '.cfx-ta-dos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cfx-ta-pl{display:flex;flex-wrap:wrap;gap:6px}' +
    '.cfx-ta-res{font-size:22px;font-weight:800;text-align:center}.cfx-ta-fila{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:6px}' +
    '.cfx-ta details summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700}' +
    '@media (max-width:420px){.cfx-ta-dos{grid-template-columns:1fr}}';
  function estilo() { if (!document.getElementById('cfx-ta-css')) { const s = document.createElement('style'); s.id = 'cfx-ta-css'; s.textContent = CSS; document.head.appendChild(s); } }
  function h(tag, at, ...hijos) {
    const e = document.createElement(tag);
    Object.entries(at || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v); });
    hijos.flat(Infinity).forEach((x) => { if (x != null && x !== false) e.append(x.nodeType ? x : String(x)); });
    return e;
  }
  const aviso = (t) => (window.CFX_AVISO ? window.CFX_AVISO(t) : window.CFX_DIALOGO ? window.CFX_DIALOGO.avisar(t) : console.log(t));
  const n = (v) => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(x) ? x : 0; };
  // Tablas de fábrica: [talla, desde, hasta] (bici: altura cm · ropa: pecho cm · zapatos: largo del pie cm).
  const FABRICA = {
    bici_mtb: [['XS', 148, 157], ['S', 158, 167], ['M', 168, 177], ['L', 178, 187], ['XL', 188, 197], ['XXL', 198, 210]],
    bici_ruta: [['XS (47-49)', 150, 159], ['S (50-52)', 160, 169], ['M (53-55)', 170, 179], ['L (56-58)', 180, 189], ['XL (59-61)', 190, 200]],
    bici_urbana: [['S', 150, 164], ['M', 165, 177], ['L', 178, 189], ['XL', 190, 205]],
    ropa: [['XS', 78, 85], ['S', 86, 93], ['M', 94, 101], ['L', 102, 109], ['XL', 110, 117], ['XXL', 118, 125]],
    zapatos: [['35', 21.5, 22.4], ['36', 22.5, 23], ['37', 23.1, 23.7], ['38', 23.8, 24.4], ['39', 24.5, 25], ['40', 25.1, 25.7], ['41', 25.8, 26.4], ['42', 26.5, 27], ['43', 27.1, 27.7], ['44', 27.8, 28.4], ['45', 28.5, 29], ['46', 29.1, 29.7]]
  };
  const NOMBRES = { bici: '🚲 Bici', ropa: '👕 Ropa', zapatos: '👟 Zapatos' };
  const TIPOS_BICI = [['mtb', 'Montaña'], ['ruta', 'Ruta'], ['urbana', 'Urbana']];
  const TABLAS_T = { bici_mtb: '🚲 Bici de montaña (altura, cm)', bici_ruta: '🚲 Bici de ruta (altura, cm)', bici_urbana: '🚲 Bici urbana (altura, cm)', ropa: '👕 Ropa (pecho, cm)', zapatos: '👟 Zapatos (largo del pie, cm)' };

  // Busca la fila que contiene v; entre dos filas, la más cercana; fuera de la tabla → null.
  function buscar(tabla, v) {
    if (!(v > 0) || !tabla || !tabla.length) return null;
    const t = tabla.slice().sort((a, b) => n(a[1]) - n(b[1]));
    if (v < n(t[0][1]) - 3 || v > n(t[t.length - 1][2]) + 3) return null;
    let mejor = null, dist = Infinity;
    t.forEach((f) => { const d = v < n(f[1]) ? n(f[1]) - v : v > n(f[2]) ? v - n(f[2]) : 0; if (d < dist) { dist = d; mejor = f; } });
    return mejor ? String(mejor[0]) : null;
  }
  function calcular(guia, m, tablas) {
    m = m || {}; const T = Object.assign({}, FABRICA, tablas || {});
    if (guia === 'bici') {
      const tipo = ['mtb', 'ruta', 'urbana'].includes(m.tipo) ? m.tipo : 'mtb';
      const talla = buscar(T['bici_' + tipo], n(m.altura));
      const e = n(m.entrepierna); let extra = '';
      if (e >= 50 && e <= 110) extra = tipo === 'mtb' ? 'Cuadro ≈ ' + Math.round(e * 0.226) + '″ (' + Math.round(e * 0.574) + ' cm)' : 'Cuadro ≈ ' + Math.round(e * (tipo === 'ruta' ? 0.665 : 0.685)) + ' cm';
      return { talla, extra };
    }
    if (guia === 'ropa') return { talla: buscar(T.ropa, n(m.pecho)), extra: '' };
    if (guia === 'zapatos') return { talla: buscar(T.zapatos, n(m.pie)), extra: n(m.pie) > 0 ? 'Talla EU (la que se usa en Chile)' : '' };
    return { talla: null, extra: '' };
  }

  // Calculadora (la ve el cliente y el dueño en la vista previa).
  function calculadora(z, d, guiaInicial) {
    const guias = (d.guias || []).filter((g) => NOMBRES[g]);
    if (!guias.length) { z.replaceChildren(); return; }
    // G212: parte en la guía pedida (rubro del negocio); si no, en la 1.ª útil para cualquier negocio (bici solo si es la única o la piden).
    let g = guias.includes(guiaInicial) ? guiaInicial : (guias.find((k) => k !== 'bici') || guias[0]);
    const zona = h('div', { class: 'cfx-ta-c' });
    const pl = h('div', { class: 'cfx-ta-pl' });
    const pintar = () => {
      pl.replaceChildren(...(guias.length > 1 ? guias.map((k) => h('button', { type: 'button', class: 'cfx-ta-bt' + (k === g ? ' on' : ''), onclick: () => { g = k; pintar(); } }, NOMBRES[k])) : []));
      const res = h('div', { class: 'cfx-ta-res', 'aria-live': 'polite' }), extra = h('p', { class: 'cfx-ta-sut' });
      const f = {};
      let campos;
      if (g === 'bici') {
        f.tipo = h('select', { 'aria-label': 'Tipo de bici' }, TIPOS_BICI.map(([k, t]) => h('option', { value: k }, t)));
        f.altura = h('input', { inputmode: 'decimal', placeholder: 'Ej: 172', 'aria-label': 'Tu altura en cm' });
        f.entrepierna = h('input', { inputmode: 'decimal', placeholder: 'Opcional, ej: 80', 'aria-label': 'Entrepierna en cm' });
        campos = [h('label', null, 'Tipo de bici', f.tipo), h('div', { class: 'cfx-ta-dos' }, h('label', null, 'Tu altura (cm)', f.altura), h('label', null, 'Entrepierna (cm)', f.entrepierna)),
          h('p', { class: 'cfx-ta-sut' }, 'Entrepierna: de pie y descalzo, del piso a la entrepierna.')];
      } else if (g === 'ropa') {
        f.pecho = h('input', { inputmode: 'decimal', placeholder: 'Ej: 96', 'aria-label': 'Contorno de pecho en cm' });
        campos = [h('label', null, 'Contorno de pecho (cm)', f.pecho), h('p', { class: 'cfx-ta-sut' }, 'Mide con una huincha bajo los brazos, por la parte más ancha.')];
      } else {
        f.pie = h('input', { inputmode: 'decimal', placeholder: 'Ej: 26', 'aria-label': 'Largo del pie en cm' });
        campos = [h('label', null, 'Largo del pie (cm)', f.pie), h('p', { class: 'cfx-ta-sut' }, 'Pisa una hoja, marca el talón y el dedo más largo, y mide.')];
      }
      const calc = () => {
        const r = calcular(g, Object.fromEntries(Object.entries(f).map(([k, x]) => [k, x.value])), d.tablas);
        const algo = Object.entries(f).some(([k, x]) => k !== 'tipo' && x.value);
        res.textContent = r.talla ? 'Tu talla: ' + r.talla : algo ? 'Fuera de la tabla: pregúntanos' : '';
        extra.textContent = r.talla ? r.extra : '';
      };
      Object.values(f).forEach((x) => x.addEventListener(x.tagName === 'SELECT' ? 'change' : 'input', calc));
      zona.replaceChildren(pl, ...campos, res, extra, d.nota ? h('p', { class: 'cfx-ta-sut' }, d.nota) : null);
    };
    pintar();
    z.replaceChildren(zona);
  }

  // G212: guía según el rubro o nombre del negocio ('bici' | 'zapatos' | 'ropa' | null = la 1.ª útil).
  function guiaDe(...txt) {
    const t = txt.filter(Boolean).join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (/bici|cicl|mtb|ebike/.test(t)) return 'bici';
    if (/zapat|calzad|zapatill/.test(t)) return 'zapatos';
    if (/ropa|vestu|moda|textil|boutique|polera/.test(t)) return 'ropa';
    return null;
  }

  async function publico(z, o) {
    o = Object.assign({}, o || {});
    if (!z || !o.rpc || !o.llave) return;
    estilo();
    let d = null;
    try { d = await o.rpc('cfx_tallas_ver', { p_llave: String(o.llave) }); } catch (e) { d = null; }
    if (!d || !(d.guias || []).length) { z.replaceChildren(); return; }
    const cuerpo = h('div');
    const det = h('details', { class: 'cfx-ta-c' }, h('summary', null, '📏 ¿Cuál es mi talla?'), cuerpo);
    det.addEventListener('toggle', () => { if (det.open && !cuerpo.childNodes.length) calculadora(cuerpo, d, o.guia); });
    z.replaceChildren(h('div', { class: 'cfx-ta' }, det));
  }

  async function panel(z, o) {
    o = Object.assign({}, o || {});
    estilo();
    z.replaceChildren(h('p', { class: 'cfx-ta-sut' }, 'Cargando…'));
    let d;
    try { d = await o.rpc('cfx_tallas_cfg', {}); } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'tallas'); z.replaceChildren(h('p', { class: 'cfx-ta-sut' }, '⚠️ ' + (e.message || e))); return; }
    const R = h('div', { class: 'cfx-ta' });
    if (!d.activo) {
      R.append(h('div', { class: 'cfx-ta-c' }, h('h3', null, '📏 Guía de tallas'),
        h('p', null, 'Tu cliente pone sus medidas en tu página y ve su talla: bici (altura y entrepierna), ropa y zapatos. Menos cambios y devoluciones.'),
        typeof o.probar === 'function' ? h('button', { type: 'button', class: 'cfx-ta-bt pri anc', onclick: () => o.probar('tallas') }, '🧩 Ver el módulo') : null));
      z.replaceChildren(R); return;
    }
    const previa = h('div');
    if (d.dueno) {
      const ch = {}; Object.keys(NOMBRES).forEach((k) => { ch[k] = h('input', { type: 'checkbox', checked: (d.guias || []).includes(k) }); });
      const filas = {};
      const tablas = h('div', { class: 'cfx-ta' }, Object.keys(FABRICA).map((k) => {
        const propia = (d.tablas || {})[k];
        filas[k] = (propia && propia.length ? propia : FABRICA[k]).map((f) => [h('input', { maxlength: '12', value: f[0], 'aria-label': 'Talla' }), h('input', { inputmode: 'decimal', value: String(f[1]), 'aria-label': 'Desde' }), h('input', { inputmode: 'decimal', value: String(f[2]), 'aria-label': 'Hasta' })]);
        return h('details', { class: 'cfx-ta-c' }, h('summary', null, TABLAS_T[k] + (propia && propia.length ? ' · tuya' : '')),
          h('div', { class: 'cfx-ta-fila cfx-ta-sut' }, h('span', null, 'Talla'), h('span', null, 'Desde'), h('span', null, 'Hasta')),
          filas[k].map((r) => h('div', { class: 'cfx-ta-fila' }, r)),
          h('button', { type: 'button', class: 'cfx-ta-bt', onclick: () => { filas[k] = FABRICA[k].map((f) => [h('input', { value: f[0] }), h('input', { value: String(f[1]) }), h('input', { value: String(f[2]) })]); filas[k].fabrica = true; aviso('Al guardar vuelve a la tabla de fábrica'); } }, '↩️ Volver a la de fábrica'));
      }));
      const nota = h('textarea', { maxlength: '300', placeholder: 'Nota para el cliente (ej: si estás entre dos tallas, elige la más grande)', 'aria-label': 'Nota' }, d.nota || '');
      const bt = h('button', { type: 'button', class: 'cfx-ta-bt pri anc', onclick: async () => {
        const tb = {};
        Object.entries(filas).forEach(([k, fs]) => {
          if (fs.fabrica) return;
          const t = fs.map((r) => [r[0].value.trim(), n(r[1].value), n(r[2].value)]).filter((r) => r[0] && r[2] > 0);
          if (JSON.stringify(t) !== JSON.stringify(FABRICA[k])) tb[k] = t;
        });
        bt.disabled = true;
        try { d = await o.rpc('cfx_tallas_guardar', { p: { guias: Object.keys(ch).filter((k) => ch[k].checked), tablas: tb, nota: nota.value } }); aviso('✅ Guía guardada'); calculadora(previa, d, o.guia); }
        catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'tallas'); aviso('⚠️ ' + (e.message || e)); } finally { bt.disabled = false; }
      } }, 'Guardar');
      R.append(h('div', { class: 'cfx-ta-c' }, h('h3', null, '📏 Qué guías muestras'), Object.keys(NOMBRES).map((k) => h('label', { class: 'cfx-ta-chk' }, ch[k], NOMBRES[k])),
        h('label', null, 'Nota', nota)), h('h3', null, 'Tus tablas (opcional)'), tablas, bt);
    }
    R.append(h('h3', null, '👀 Así la ve tu cliente'), previa);
    z.replaceChildren(R);
    calculadora(previa, d, o.guia);
  }

  window.CFX_TALLAS = { panel, publico, calcular, guiaDe, FABRICA };
})();
