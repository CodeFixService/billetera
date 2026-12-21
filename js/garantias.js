/* CodeFix · Núcleo · 🛡️ Garantías (G209 d · módulo 'garantias'; SQL: sql/garantias.sql). Antes solo en BiciTaller; ahora sirve a cualquier venta o servicio.
   Panel del negocio: CFX_GARANTIAS.panel(zona, { rpc: (f, a) => datos, probar?: (k) => abre el módulo, link?: (token) => 'https://…', negocio?: 'Nombre' })
   - ➕ Dar garantía (qué, cliente, WhatsApp, qué cubre, meses) → 📲 WhatsApp con el link del cliente · ✏️ Corregir · responder reclamos · 🗑️ Borrar (dueño) · CFX_FILTRO.
   En la pantalla de una orden/venta: CFX_GARANTIAS.boton(el, { rpc, ref_tipo: 'venta', ref_id: '123', que, nombre, tel, link? }) → "🛡️ Dar garantía" o "Garantía hasta …".
   Página pública: CFX_GARANTIAS.publico(zona, { rpc, token? }) → muestra las garantías guardadas en este teléfono (#garantia=<token> en la dirección la guarda)
   y deja "usarla" en 1 toque (reclamo). Si no hay ninguna, no muestra nada. */
(function () {
  'use strict';
  if (window.CFX_GARANTIAS && !window.CFX_GARANTIAS.cargador) return;
  const CSS = '.cfx-ga{display:grid;gap:10px;min-width:0;max-width:760px;margin:0 auto}.cfx-ga h3{margin:4px 0;font-size:16px}.cfx-ga p{margin:2px 0}' +
    '.cfx-ga-c{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:var(--cfx-radio,14px);padding:12px;display:grid;gap:8px;min-width:0;background:var(--cfx-tarjeta,transparent)}' +
    '.cfx-ga-k{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cfx-ga-k div{border:1px solid var(--cfx-borde,#d4d4d8);border-radius:12px;padding:8px;min-width:0}' +
    '.cfx-ga-k b{display:block;font-size:18px;font-variant-numeric:tabular-nums}.cfx-ga-sut{color:var(--cfx-texto-2,#71717a);font-size:13px;overflow-wrap:anywhere}' +
    '.cfx-ga input,.cfx-ga textarea,.cfx-ga select{width:100%;box-sizing:border-box;min-height:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;padding:8px 10px}' +
    '.cfx-ga textarea{min-height:64px;resize:vertical}.cfx-ga label{display:grid;gap:4px;font-size:13px;color:var(--cfx-texto-2,#71717a);min-width:0}' +
    '.cfx-ga-bt{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;min-width:44px;border-radius:12px;border:1px solid var(--cfx-borde,#d4d4d8);background:var(--cfx-campo,transparent);color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:6px 12px;box-sizing:border-box;text-decoration:none}' +
    '.cfx-ga-bt.pri{border:0;background:var(--brand,var(--marca,#059669));color:#fff;font-weight:800}.cfx-ga-bt.anc{width:100%}.cfx-ga-bt:disabled{opacity:.5}' +
    '.cfx-ga-dos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cfx-ga-l{display:grid;gap:8px}.cfx-ga-acc{display:flex;flex-wrap:wrap;gap:6px}' +
    '.cfx-ga-cab{display:flex;align-items:flex-start;gap:8px;min-width:0}.cfx-ga-cab>div{flex:1;min-width:0}.cfx-ga-cab b{overflow-wrap:anywhere}' +
    '.cfx-ga-est{flex:none;font-size:12px;font-weight:700;border-radius:999px;padding:3px 9px;border:1px solid currentColor;white-space:nowrap}' +
    '.cfx-ga-est.vig{color:#16a34a}.cfx-ga-est.pronto{color:#d97706}.cfx-ga-est.venc{color:var(--cfx-texto-2,#71717a)}.cfx-ga-est.rec{color:#dc2626}.cfx-ga-off{opacity:.6}' +
    '@media (max-width:420px){.cfx-ga-dos{grid-template-columns:1fr}.cfx-ga-k b{font-size:16px}}';
  function estilo() { if (!document.getElementById('cfx-ga-css')) { const s = document.createElement('style'); s.id = 'cfx-ga-css'; s.textContent = CSS; document.head.appendChild(s); } }
  function h(tag, at, ...hijos) {
    const e = document.createElement(tag);
    Object.entries(at || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v); });
    hijos.flat(Infinity).forEach((x) => { if (x != null && x !== false) e.append(x.nodeType ? x : String(x)); });
    return e;
  }
  const fecha = (d) => { const p = String(d || '').slice(0, 10).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ''; };
  const aviso = (t) => (window.CFX_AVISO ? window.CFX_AVISO(t) : window.CFX_DIALOGO ? window.CFX_DIALOGO.avisar(t) : console.log(t));
  const confirmar = (t) => (window.CFX_DIALOGO && window.CFX_DIALOGO.confirmar ? window.CFX_DIALOGO.confirmar(t) : Promise.resolve(false));
  const wa = (t) => { let d = String(t || '').replace(/\D/g, ''); if (d.length === 9 && d[0] === '9') d = '56' + d; else if (d.length === 8) d = '569' + d; return d.length >= 10 ? d : ''; };
  const CUBRE = [['trabajo', 'El trabajo'], ['repuestos', 'Los repuestos'], ['producto', 'El producto'], ['servicio', 'El servicio'], ['todo', 'Todo'], ['bici', 'La bici']];
  const CUBRE_T = Object.fromEntries(CUBRE);
  // Estado a la vista: reclamo abierto · vencida · vence pronto (≤ 30 días) · vigente.
  const estado = (g) => g.reclamo === 'abierto' ? ['rec', 'Reclamo'] : g.dias < 0 ? ['venc', 'Vencida'] : g.dias <= 30 ? ['pronto', 'Vence pronto'] : ['vig', 'Vigente'];
  const linkDe = (o, token) => (typeof o.link === 'function' ? o.link(token) : location.origin + location.pathname.replace(/[^/]*$/, '') + '#garantia=' + token);

  function enviar(o, g) {
    const n = wa(g.telefono), url = linkDe(o, g.token);
    const txt = 'Hola ' + (String(g.nombre || '').split(' ')[0] || '') + ', tu garantía de ' + g.que + (o.negocio ? ' en ' + o.negocio : '') + ' vale hasta el ' + fecha(g.hasta) + '. Aquí la ves y la usas si la necesitas: ' + url;
    const acc = h('div', { class: 'cfx-ga-acc' },
      n ? h('a', { class: 'cfx-ga-bt pri', href: 'https://wa.me/' + n + '?text=' + encodeURIComponent(txt), target: '_blank', rel: 'noopener' }, '📲 Enviar por WhatsApp') : null,
      h('button', { type: 'button', class: 'cfx-ga-bt', onclick: () => { try { navigator.clipboard.writeText(url).then(() => aviso('📋 Link copiado')); } catch (e) { aviso(url); } } }, '📋 Copiar link'));
    return acc;
  }

  // ➕ / ✏️ Formulario. base = datos para una garantía nueva (ref_tipo, ref_id, que, nombre, tel).
  function formulario(z, o, g, base, listo) {
    const v = g || base || {};
    const f = {
      que: h('input', { maxlength: '120', placeholder: 'Ej: bici Trek, zapatillas, reparación de pantalla', value: v.que || '', 'aria-label': 'Qué cubre' }),
      nombre: h('input', { maxlength: '80', placeholder: 'Nombre del cliente', value: v.nombre || '', 'aria-label': 'Nombre del cliente' }),
      tel: h('input', { inputmode: 'tel', maxlength: '20', placeholder: '9 1234 5678', value: v.telefono || v.tel || '', 'aria-label': 'WhatsApp del cliente' }),
      cubre: h('select', { 'aria-label': 'Qué cubre' }, CUBRE.map(([k, t]) => h('option', { value: k, selected: (v.cubre || 'trabajo') === k }, t))),
      meses: h('input', { inputmode: 'numeric', maxlength: '2', value: String(v.meses || 3), 'aria-label': 'Meses' }),
      desde: h('input', { type: 'date', value: (v.desde || '').slice(0, 10), 'aria-label': 'Desde' }),
      detalle: h('textarea', { maxlength: '300', placeholder: 'Qué cubre y qué no (opcional)', 'aria-label': 'Detalle' }, v.detalle || '')
    };
    const bt = h('button', { type: 'button', class: 'cfx-ga-bt pri anc', onclick: async () => {
      bt.disabled = true;
      try {
        const r = await o.rpc('cfx_garantia_guardar', { p: { id: g ? g.id : null, ref_tipo: v.ref_tipo || '', ref_id: v.ref_id || null, cliente_uid: v.cliente_uid || null,
          que: f.que.value, nombre: f.nombre.value, tel: f.tel.value, cubre: f.cubre.value, meses: f.meses.value, desde: f.desde.value, detalle: f.detalle.value } });
        z.replaceChildren(h('div', { class: 'cfx-ga-c' }, h('p', null, '✅ Garantía guardada: vale hasta el ' + fecha(r.hasta) + '.'), enviar(o, r),
          h('button', { type: 'button', class: 'cfx-ga-bt anc', onclick: () => (listo ? listo(r) : z.replaceChildren()) }, 'Listo')));
      } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'garantias'); aviso('⚠️ ' + (e.message || e)); } finally { bt.disabled = false; }
    } }, g ? 'Guardar cambios' : '🛡️ Dar garantía');
    z.replaceChildren(h('div', { class: 'cfx-ga-c' }, h('h3', null, g ? '✏️ Corregir garantía' : '🛡️ Garantía nueva'),
      h('label', null, '¿De qué es?', f.que), h('div', { class: 'cfx-ga-dos' }, h('label', null, 'Cliente', f.nombre), h('label', null, 'WhatsApp', f.tel)),
      h('div', { class: 'cfx-ga-dos' }, h('label', null, 'Cubre', f.cubre), h('label', null, 'Meses', f.meses)), h('label', null, 'Desde (vacío = hoy)', f.desde),
      h('label', null, 'Detalle', f.detalle), bt,
      h('button', { type: 'button', class: 'cfx-ga-bt anc', onclick: () => z.replaceChildren() }, 'Cancelar')));
    f.que.focus();
  }

  function tarjeta(g, o, d, recargar) {
    const [cls, txt] = estado(g), zona = h('div'), acc = h('div', { class: 'cfx-ga-acc' });
    acc.append(h('button', { type: 'button', class: 'cfx-ga-bt', onclick: () => zona.replaceChildren(h('div', { class: 'cfx-ga-c' }, enviar(o, g))) }, '📲 Link'),
      h('button', { type: 'button', class: 'cfx-ga-bt', onclick: () => formulario(zona, o, g, null, recargar) }, '✏️ Corregir'));
    if (g.reclamo === 'abierto') {
      const resp = h('textarea', { maxlength: '300', placeholder: 'Respuesta para el cliente (opcional)', 'aria-label': 'Respuesta' });
      const responder = async (est) => { try { await o.rpc('cfx_garantia_resolver', { p_id: g.id, p_estado: est, p_resp: resp.value }); aviso(est === 'resuelto' ? '✅ Reclamo resuelto' : 'Respondido'); recargar(); } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'garantias'); aviso('⚠️ ' + (e.message || e)); } };
      acc.append(h('button', { type: 'button', class: 'cfx-ga-bt pri', onclick: () => zona.replaceChildren(h('div', { class: 'cfx-ga-c' }, h('label', null, 'Respuesta', resp),
        h('div', { class: 'cfx-ga-acc' }, h('button', { type: 'button', class: 'cfx-ga-bt pri', onclick: () => responder('resuelto') }, '✅ Resuelto'),
          h('button', { type: 'button', class: 'cfx-ga-bt', onclick: () => responder('rechazado') }, '❌ No lo cubre')))) }, '💬 Responder reclamo'));
    }
    if (d.dueno) acc.append(h('button', { type: 'button', class: 'cfx-ga-bt', 'aria-label': 'Borrar garantía', onclick: async () => {
      if (!await confirmar('¿Borrar la garantía de "' + g.que + '"? El link del cliente deja de funcionar.')) return;
      try { await o.rpc('cfx_garantia_borrar', { p_id: g.id }); recargar(); } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'garantias'); aviso('⚠️ ' + (e.message || e)); } } }, '🗑️'));
    return h('div', { class: 'cfx-ga-c' + (cls === 'venc' ? ' cfx-ga-off' : ''), 'data-cfx-estado': cls, 'data-cfx-fecha': g.created_at, 'data-cfx-nombre': g.nombre, 'data-cfx-buscar': [g.que, g.telefono].join(' ') },
      h('div', { class: 'cfx-ga-cab' }, h('div', null, h('b', null, g.que), h('div', { class: 'cfx-ga-sut' }, [g.nombre, g.telefono].filter(Boolean).join(' · '))), h('span', { class: 'cfx-ga-est ' + cls }, txt)),
      h('div', { class: 'cfx-ga-sut' }, 'Cubre: ' + (CUBRE_T[g.cubre] || g.cubre) + ' · ' + g.meses + (g.meses === 1 ? ' mes' : ' meses') + ' · hasta ' + fecha(g.hasta) + (g.dias >= 0 ? ' (' + g.dias + ' días)' : '')),
      g.detalle ? h('div', { class: 'cfx-ga-sut' }, g.detalle) : null,
      g.reclamo === 'abierto' ? h('div', null, '🛎️ ' + (g.reclamo_nota || 'El cliente usó la garantía')) : g.reclamo ? h('div', { class: 'cfx-ga-sut' }, (g.reclamo === 'resuelto' ? '✅ Reclamo resuelto' : '❌ Reclamo no cubierto') + (g.respuesta ? ': ' + g.respuesta : '')) : null,
      acc, zona);
  }

  async function panel(z, o) {
    o = Object.assign({}, o || {});
    estilo();
    z.replaceChildren(h('p', { class: 'cfx-ga-sut' }, 'Cargando…'));
    let d;
    try { d = await o.rpc('cfx_garantia_lista', {}); } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'garantias'); z.replaceChildren(h('p', { class: 'cfx-ga-sut' }, '⚠️ ' + (e.message || e))); return; }
    const recargar = () => panel(z, o);
    const R = h('div', { class: 'cfx-ga' });
    if (!d.activo) {
      R.append(h('div', { class: 'cfx-ga-c' }, h('h3', null, '🛡️ Garantías'),
        h('p', null, 'Da garantía a lo que vendes o al trabajo que haces: el cliente la ve en su link, sabe hasta cuándo vale y la usa en 1 toque si la necesita.'),
        typeof o.probar === 'function' ? h('button', { type: 'button', class: 'cfx-ga-bt pri anc', onclick: () => o.probar('garantias') }, '🧩 Ver el módulo') : null));
      z.replaceChildren(R); return;
    }
    const cu = d.cuenta || {};
    R.append(h('div', { class: 'cfx-ga-k' },
      h('div', null, h('small', { class: 'cfx-ga-sut' }, 'Vigentes'), h('b', null, String(cu.vigentes || 0))),
      h('div', null, h('small', { class: 'cfx-ga-sut' }, 'Vencen en 30 días'), h('b', null, String(cu.vencen || 0))),
      h('div', null, h('small', { class: 'cfx-ga-sut' }, 'Reclamos'), h('b', null, String(cu.reclamos || 0)))));
    const form = h('div');
    R.append(h('button', { type: 'button', class: 'cfx-ga-bt pri anc', onclick: () => formulario(form, o, null, null, recargar) }, '➕ Dar garantía'), form);
    const lista = h('div', { class: 'cfx-ga-l' }), barra = h('div');
    (d.lista || []).forEach((g) => lista.append(tarjeta(g, o, d, recargar)));
    R.append(h('div', { class: 'cfx-ga-c' }, h('h3', null, 'Tus garantías'), (d.lista || []).length ? [barra, lista] : h('p', { class: 'cfx-ga-sut' }, 'Aún no das garantías.')));
    z.replaceChildren(R);
    if ((d.lista || []).length && window.CFX_FILTRO && window.CFX_FILTRO.montar) {
      window.CFX_FILTRO.montar(barra, { en: lista, buscar: 'Buscar garantía, cliente o teléfono…', fecha: true, orden: true, clave: 'cfx-garantias', min: 4,
        grupos: [{ k: 'estado', t: 'Estado', op: [['activas', 'Vigentes', ['vig', 'pronto', 'rec']], ['rec', 'Reclamos'], ['pronto', 'Vencen pronto'], ['venc', 'Vencidas']] }],
        inicial: { g: { estado: 'activas' }, o: '', f: '' }, vacio: 'Ninguna garantía coincide' });
    }
  }

  // Botón para la pantalla de una orden / venta / reserva: muestra la garantía de esa cosa o deja darla.
  async function boton(el, o) {
    o = Object.assign({}, o || {});
    if (!el || !o.rpc || !o.ref_id) return;
    estilo();
    let g = null;
    try { g = await o.rpc('cfx_garantia_de', { p_tipo: o.ref_tipo || '', p_ref: String(o.ref_id) }); } catch (e) { el.replaceChildren(); return; }
    const zona = h('div');
    const pintar = (x) => {
      const R = h('div', { class: 'cfx-ga' });
      if (x) {
        const [cls, txt] = estado(x);
        R.append(h('div', { class: 'cfx-ga-c' }, h('div', { class: 'cfx-ga-cab' }, h('div', null, h('b', null, '🛡️ Garantía'), h('div', { class: 'cfx-ga-sut' }, (CUBRE_T[x.cubre] || x.cubre) + ' · hasta ' + fecha(x.hasta))),
          h('span', { class: 'cfx-ga-est ' + cls }, txt)), enviar(o, x),
          h('button', { type: 'button', class: 'cfx-ga-bt', onclick: () => formulario(zona, o, x, null, pintar) }, '✏️ Corregir'), zona));
      } else {
        R.append(h('button', { type: 'button', class: 'cfx-ga-bt anc', onclick: () => formulario(zona, o, null, { ref_tipo: o.ref_tipo || '', ref_id: String(o.ref_id), que: o.que, nombre: o.nombre, tel: o.tel, cliente_uid: o.cliente_uid },
          pintar) }, '🛡️ Dar garantía'), zona);
      }
      el.replaceChildren(R);
    };
    pintar(g);
  }

  // ---------- Página pública ----------
  const GUARDA = 'cfx-garantias';
  const leer = () => { try { return JSON.parse(localStorage.getItem(GUARDA) || '[]').filter((t) => /^[0-9a-f]{20,40}$/.test(t)); } catch (e) { return []; } };
  const guardar = (t) => { try { localStorage.setItem(GUARDA, JSON.stringify([t].concat(leer().filter((x) => x !== t)).slice(0, 10))); } catch (e) { /* sin espacio */ } };

  async function publico(z, o) {
    o = Object.assign({}, o || {});
    if (!z || !o.rpc) return;
    estilo();
    const m = /(?:^|[#&?])garantia=([0-9a-f]{20,40})/.exec((location.hash || '') + '&' + (location.search || ''));
    const nueva = o.token || (m && m[1]);
    if (nueva) guardar(nueva);
    const l = leer();
    if (!l.length) { z.replaceChildren(); return; }
    const vs = (await Promise.all(l.map((t) => o.rpc('cfx_garantia_ver', { p_token: t }).then((g) => g && Object.assign(g, { token: t })).catch(() => null)))).filter(Boolean);
    if (!vs.length) { z.replaceChildren(); return; }
    const R = h('div', { class: 'cfx-ga' }, h('h3', null, '🛡️ Tus garantías'));
    vs.forEach((g) => {
      const [cls, txt] = estado(g), zona = h('div');
      const usar = g.dias >= 0 && g.reclamo !== 'abierto' ? h('button', { type: 'button', class: 'cfx-ga-bt pri anc', onclick: () => {
        const nota = h('textarea', { maxlength: '300', placeholder: 'Cuéntanos qué pasó', 'aria-label': 'Qué pasó' });
        const env = h('button', { type: 'button', class: 'cfx-ga-bt pri anc', onclick: async () => {
          env.disabled = true;
          try {
            const r = await o.rpc('cfx_garantia_reclamar', { p_token: g.token, p_nota: nota.value });
            if (r && r.ok) { zona.replaceChildren(h('p', null, '✅ Listo: el negocio recibió tu aviso y te va a contactar.')); usar.hidden = true; } else aviso('⚠️ ' + ((r && r.error) || 'No se pudo enviar'));
          } catch (e) { window.CFX_ERRORES && CFX_ERRORES.falla(e, 'garantias'); aviso('⚠️ ' + (e.message || e)); } finally { env.disabled = false; }
        } }, 'Enviar');
        zona.replaceChildren(h('label', null, '¿Qué pasó?', nota), env); nota.focus();
      } }, '🛡️ Usar mi garantía') : null;
      R.append(h('div', { class: 'cfx-ga-c' }, h('div', { class: 'cfx-ga-cab' }, h('div', null, h('b', null, g.que), h('div', { class: 'cfx-ga-sut' }, g.negocio || '')), h('span', { class: 'cfx-ga-est ' + cls }, txt)),
        h('div', { class: 'cfx-ga-sut' }, 'Cubre: ' + (CUBRE_T[g.cubre] || g.cubre) + ' · vale hasta el ' + fecha(g.hasta) + (g.dias >= 0 ? ' (quedan ' + g.dias + ' días)' : '')),
        g.detalle ? h('div', { class: 'cfx-ga-sut' }, g.detalle) : null,
        g.reclamo === 'abierto' ? h('p', null, '🛎️ Ya avisaste: el negocio te va a contactar.') : g.reclamo ? h('p', { class: 'cfx-ga-sut' }, (g.reclamo === 'resuelto' ? '✅ Resuelto' : '❌ No lo cubre la garantía') + (g.respuesta ? ': ' + g.respuesta : '')) : null,
        usar, zona));
    });
    z.replaceChildren(R);
    if (nueva) z.scrollIntoView({ block: 'start' });
  }

  window.CFX_GARANTIAS = { panel, boton, publico };
})();
